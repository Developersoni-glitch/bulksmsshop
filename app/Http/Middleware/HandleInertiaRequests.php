<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Services\SettingService;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
{
    return array_merge(parent::share($request), [

        // Auth
        'auth' => [
            'user' => $request->user(),
        ],

        // Flash Messages
        'flash' => [
            'success' => fn () => $request->session()->get('success'),
            'error' => fn () => $request->session()->get('error'),
        ],

        // WEBSITE SETTINGS (ADD THIS)
        'websiteSettings' => [
            'site_name'        => SettingService::get('site_name'),
            'meta_title'       => SettingService::get('meta_title'),
            'meta_description' => SettingService::get('meta_description'),
            'meta_keywords'    => SettingService::get('meta_keywords'),

            'logo'             => SettingService::get('logo'),
            'favicon'          => SettingService::get('favicon'),

            'facebook_url'     => SettingService::get('facebook_url'),
            'instagram_url'    => SettingService::get('instagram_url'),
            'linkedin_url'     => SettingService::get('linkedin_url'),
            'twitter_url'      => SettingService::get('twitter_url'),
            'youtube_url'      => SettingService::get('youtube_url'),

            'copyright_text'   => SettingService::get('copyright_text'),
        ],

    ]);
}
}