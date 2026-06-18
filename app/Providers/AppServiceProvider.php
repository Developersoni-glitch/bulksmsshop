<?php

namespace App\Providers;

use App\Listeners\SendPasswordChangedMail;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Services\SettingService;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
      
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
        Event::listen(
            PasswordReset::class,
            SendPasswordChangedMail::class
        );


        if (\Schema::hasTable('settings')) {

        config([
               // ================= MAIL CONFIG =================
               
            'mail.default' => SettingService::get('mail_mailer', 'smtp'),

            'mail.mailers.smtp.host' =>
                SettingService::get('mail_host'),

            'mail.mailers.smtp.port' =>
                SettingService::get('mail_port'),

            'mail.mailers.smtp.username' =>
                SettingService::get('mail_username'),

            'mail.mailers.smtp.password' =>
                SettingService::get('mail_password'),

            'mail.mailers.smtp.encryption' =>
                SettingService::get('mail_encryption'),

            'mail.from.address' =>
                SettingService::get('mail_from_address'),

            'mail.from.name' =>
                SettingService::get('mail_from_name'),

            // ================= RAZORPAY CONFIG =================
            'razorpay.key' => SettingService::get('razorpay_key'),
            'razorpay.secret' => SettingService::get('razorpay_secret'),
            ]);
    }

 
    }
}
