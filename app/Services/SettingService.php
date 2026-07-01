<?php
namespace App\Services;

use App\Models\MessageLogs;
use App\Models\Setting;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class SettingService
{

    public static function sendsmsfunction($data)
    {

        $phone      = $data['phone'];
        $message    = $data['message'];
        $templateid = $data['templateid'];

        $header   = 'GTECHM';
        $entityid = 1101424890000010089;

        $data1 = [
            "dest"            => [$phone],
            "text"            => $message,
            "send"            => $header,
            "dlt_entity_id"   => $entityid,
            "dlt_template_id" => $templateid,
            "type"            => "PM",
            "dcs"             => "0",
            "udhi_inc"        => "0",
            "dlr_req"         => "1",
            "app_country"     => "1",
            "cust_ref"        => "123",
        ];

        $messagelog = MessageLogs::create([
            'mobile'  => $phone,
            'message' => $message,
            'status'  => 'created',
        ]);

        $data2 = [
            'ver'      => '1.0',
            'key'      => 'BQZrQjPnDqWSDZUdCDoS1g==',
            'encrypt'  => 0,
            'messages' => [$data1],
        ];
        //   dd($data2);
        // return true;

        $curl = curl_init();
        curl_setopt_array($curl, [
            CURLOPT_URL            => 'https://japi.instaalerts.zone/httpapi/JsonReceiver',
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_ENCODING       => '',
            CURLOPT_MAXREDIRS      => 10,
            CURLOPT_TIMEOUT        => 0,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_HTTP_VERSION   => CURL_HTTP_VERSION_1_1,
            CURLOPT_CUSTOMREQUEST  => 'POST',
            CURLOPT_POSTFIELDS     => json_encode($data2),
            CURLOPT_HTTPHEADER     => [
                'Content-Type: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_SSL_VERIFYHOST => 0,
        ]);

        $response = curl_exec($curl);

// dd([
//     'response' => $response,
//     'error' => curl_error($curl),
//     'errno' => curl_errno($curl),
//     'http_code' => curl_getinfo($curl, CURLINFO_HTTP_CODE),
// ]);

        if (curl_errno($curl)) {
            $error_msg = curl_error($curl);
            curl_close($curl);
            Log::channel('smslogs')->error("SMS CURL Error", ['phone' => $phone, 'error' => $error_msg]);
            $messagelog->update(['status' => $error_msg]);
            return ['success' => false, 'error' => $error_msg];
        }

        curl_close($curl);

        // Decode JSON response
        $result = json_decode($response, true);
        $messagelog->update(['status' => $response]);
        // Log the response for debugging
        Log::channel('smslogs')->info("SMS API Response", ['phone' => $phone, 'response' => $result]);

        return $result;
    }

    public static function all()
    {
        return Cache::rememberForever('settings', function () {
            return Setting::pluck('value', 'key')->toArray();
        });
    }

    public static function get($key, $default = null)
    {
        $settings = self::all();

        return $settings[$key] ?? $default;
    }

    public static function set($key, $value)
    {
        Setting::updateOrCreate(
            ['key' => $key],
            ['value' => $value]
        );

        Cache::forget('settings');
    }

    public static function clearCache()
    {
        Cache::forget('settings');
    }
}
