<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\SettingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use App\Models\PageSeo;

class SettingController extends Controller
{

public function websiteSetting()
{
    try {

        $settings = [
            'site_name'         => SettingService::get('site_name'),
            'contact_email'     => SettingService::get('contact_email'),
            'contact_phone'     => SettingService::get('contact_phone'),
            'address'           => SettingService::get('address'),

            'meta_title'        => SettingService::get('meta_title'),
            'meta_description'  => SettingService::get('meta_description'),

            'footer_about'      => SettingService::get('footer_about'),
            'copyright_text'    => SettingService::get('copyright_text'),

            'facebook_url'      => SettingService::get('facebook_url'),
            'instagram_url'     => SettingService::get('instagram_url'),
            'twitter_url'       => SettingService::get('twitter_url'),
            'linkedin_url'      => SettingService::get('linkedin_url'),
            'youtube_url'       => SettingService::get('youtube_url'),

            'logo'              => SettingService::get('logo'),
            'favicon'           => SettingService::get('favicon'),

            'stamp1'            => SettingService::get('stamp1'),
            'stamp2'            => SettingService::get('stamp2'),
            'stamp3'            => SettingService::get('stamp3'),
            'stamp4'            => SettingService::get('stamp4'),
            'stamp5'            => SettingService::get('stamp5'),
            'stamp6'            => SettingService::get('stamp6'),
        ];

        return Inertia::render('Admin/Settings/WebsiteSettings', [
            'settings' => $settings,
        ]);

    } catch (\Exception $e) {

        Log::error('Website settings page error: ' . $e->getMessage());

        return back()->with('error', 'Failed to load website settings');
    }
}


public function updateWebsiteSetting(Request $request)
{
    try {

        $request->validate([
            'site_name'         => 'required|string|max:255',
            'contact_email'     => 'nullable|email|max:255',
            'contact_phone'     => 'nullable|string|max:30',
            'address'           => 'nullable|string',

            'footer_about'      => 'nullable|string',
            'copyright_text'    => 'nullable|string',

            'facebook_url'      => 'nullable|url',
            'instagram_url'     => 'nullable|url',
            'linkedin_url'      => 'nullable|url',
            'twitter_url'       => 'nullable|url',
            'youtube_url'       => 'nullable|url',

            'logo'              => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'favicon'           => 'nullable|image|mimes:jpg,jpeg,png,ico,webp|max:1024',

            'stamp1'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'stamp2'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'stamp3'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'stamp4'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'stamp5'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'stamp6'            => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Normal Fields Save
        foreach ($request->except([
            'logo',
            'favicon',
            'stamp1',
            'stamp2',
            'stamp3',
            'stamp4',
            'stamp5',
             'stamp6',
        ]) as $key => $value) {

            SettingService::set($key, $value);
        }

        // Logo Upload
        if ($request->hasFile('logo')) {

            $logo = $request->file('logo')
                ->store('settings', 'public');

            SettingService::set('logo', $logo);
        }

        // Favicon Upload
        if ($request->hasFile('favicon')) {

            $favicon = $request->file('favicon')
                ->store('settings', 'public');

            SettingService::set('favicon', $favicon);
        }

        // Stamp Uploads
        for ($i = 1; $i <= 6; $i++) {

            $field = "stamp{$i}";

            if ($request->hasFile($field)) {

                $path = $request->file($field)
                    ->store('settings/stamps', 'public');

                SettingService::set($field, $path);
            }
        }

        return back()->with(
            'success',
            'Website settings updated successfully.'
        );

    } catch (\Exception $e) {

        Log::error(
            'Website settings update error: ' .
            $e->getMessage()
        );

        return back()->with(
            'error',
            'Failed to update website settings.'
        );
    }
}

    // =========================
    // SMTP PAGE
    // =========================
    public function smtp()
    {
        try {

            $settings = [
                'mail_mailer' => SettingService::get('mail_mailer'),
                'mail_host' => SettingService::get('mail_host'),
                'mail_port' => SettingService::get('mail_port'),
                'mail_username' => SettingService::get('mail_username'),
                'mail_password' => SettingService::get('mail_password'),
                'mail_encryption' => SettingService::get('mail_encryption'),
                'mail_from_address' => SettingService::get('mail_from_address'),
                'mail_from_name' => SettingService::get('mail_from_name'),
            ];

            return Inertia::render('Admin/Settings/SmtpSettings', [
                'settings' => $settings,
            ]);

        } catch (\Exception $e) {
            Log::error('SMTP page error: ' . $e->getMessage());

            return back()->with('error', 'Failed to load settings');
        }
    }

    // =========================
    // UPDATE SMTP SETTINGS
    // =========================
    public function updateSmtp(Request $request)
    {
        $validated = $request->validate([
            'mail_mailer' => 'nullable|string',
            'mail_host' => 'nullable|string',
            'mail_port' => 'nullable|string',
            'mail_username' => 'nullable|string',
            'mail_password' => 'nullable|string',
            'mail_encryption' => 'nullable|string',
            'mail_from_address' => 'nullable|string',
            'mail_from_name' => 'nullable|string',
        ]);

        try {

            foreach ($validated as $key => $value) {
                SettingService::set($key, $value);
            }

            return back()->with('success', 'SMTP settings updated successfully');

        } catch (\Exception $e) {
            Log::error('SMTP update error: ' . $e->getMessage());

            return back()->with('error', 'Failed to update settings');
        }
    }



   // SEO PAGE LOAD
    public function seo()
    {
        $settings = PageSeo::all()->keyBy('page_key');

        return inertia('Admin/Settings/SeoSettings', [
            'settings' => $settings
        ]);
    }


// SEO UPDATE
    public function updateSeo(Request $request)
    {
        $request->validate([
            'page_key' => 'required|string',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            // 'meta_keywords' => 'nullable|string',
        ]);

        PageSeo::updateOrCreate(
            ['page_key' => $request->page_key],
            [
                'meta_title' => $request->meta_title,
                'meta_description' => $request->meta_description,
                // 'meta_keywords' => $request->meta_keywords,
            ]
        );

        return back()->with('success', 'SEO updated successfully');
    }


      // ================= PAYMENT SETTINGS PAGE =================
public function paymentSetting()
{
    try {

        return inertia('Admin/Settings/PaymentSetting', [
            'settings' => [
                'razorpay_key' => SettingService::get('razorpay_key'),
                'razorpay_secret' => SettingService::get('razorpay_secret'),
                'currency' => SettingService::get('currency', 'INR'),
            ]
        ]);

    } catch (\Exception $e) {

        \Log::error('Payment settings page error: ' . $e->getMessage());

        return back()->with('error', 'Failed to load payment settings');
    }
} 
    

      // ================= UPDATE PAYMENT SETTINGS =================
public function paymentUpdate(Request $request)
{
    try {

        $request->validate([
            'razorpay_key' => 'required|string',
            'razorpay_secret' => 'required|string',
            'currency' => 'required|string|max:10',
        ]);

        SettingService::set('razorpay_key', $request->razorpay_key);
        SettingService::set('razorpay_secret', $request->razorpay_secret);
        SettingService::set('currency', $request->currency);

        return back()->with('success', 'Payment settings updated successfully.');

    } catch (\Exception $e) {

        \Log::error('Payment settings update error: ' . $e->getMessage());

        return back()->with('error', 'Failed to update payment settings');
    }
}




}