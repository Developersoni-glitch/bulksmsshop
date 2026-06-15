<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\SettingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class SettingController extends Controller
{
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
}
