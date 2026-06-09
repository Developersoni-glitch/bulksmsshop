<?php

use App\Http\Controllers\Admin\AdminAuthController;
// use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Auth\OtpVerificationController;
use App\Http\Controllers\Customer\DashboardController as CustomerDashboard;
use App\Http\Controllers\Customer\MyOrdersController;
use App\Http\Controllers\Customer\ProfileController;
use App\Http\Controllers\Customer\BillingController;




/*----------------------Frontend Routes-------------------------*/
require __DIR__.'/auth.php';

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/rcs-business-messaging', fn () => Inertia::render('RcsBusinessMessaging'));
Route::get('/promotional-sms', fn () => Inertia::render('PromotionalSms'));
Route::get('/transactional-sms', fn () => Inertia::render('TransactionalSMS'));
Route::get('/international-sms', fn () => Inertia::render('Internationalsms'));
Route::get('/toll-free-number', fn () => Inertia::render('TollFreeNumber'));
Route::get('/voice-call', fn () => Inertia::render('VoiceCall'));
Route::get('/virtual-number', fn () => Inertia::render('VirtualNumber'));
Route::get('/miss-call', fn () => Inertia::render('MissedCall'));
Route::get('/lead-generation-bfsi-cpa-cpl', fn () => Inertia::render('LeadGenerationBFSI'));
Route::get('/smtp-mail', fn () => Inertia::render('SmtpMailSolution'));
Route::get('/whatsapp-business-api', fn () => Inertia::render('WhatsAppBusinessAPI'));
Route::get('/qrcodes', fn () => Inertia::render('QrCodes'));
Route::get('/pricing', fn () => Inertia::render('Pricing'));
Route::get('/payment', fn () => Inertia::render('Payment'));
Route::get('/contact-us', fn () => Inertia::render('Contact'));
Route::get('/about-us', fn () => Inertia::render(component: 'About'));
Route::get('/terms-conditions', fn () => Inertia::render(component: 'TermsConditions'));
Route::get('/privacy-policy', fn () => Inertia::render(component: 'PrivacyPolicy'));
Route::get('/sitemap', fn () => Inertia::render(component: 'SiteMap'));
Route::get('/dlt-guideline', fn () => Inertia::render(component: 'DltGuideline'));


Route::get('/blog', function (Request $request) {
    return Inertia::render('Blog', [
        'initialSearch' => $request->search ?? '',
    ]);
});

Route::get('/blog/{slug}', fn ($slug) => Inertia::render('BlogDetail', [
    'slug' => $slug
]));



// Route::get('/php-website-design-development', fn () => Inertia::render('PhpWebsiteDesignDevelopment'));
// Route::get('/e-commerce-website-design-development-services', fn () => Inertia::render('ECommerceWebsiteDesignDevelopmentServices'));
// Route::get('/psd-to-html-conversion-services', fn () => Inertia::render('PsdToHtmlConversionServices'));
// Route::get('/psd-to-bootstrap-conversion-services', fn () => Inertia::render('PsdToBootstrapConversionServices'));
// Route::get('/psd-to-wordpress-conversion-services', fn () => Inertia::render('PsdToWordpressConversionServices'));
// Route::get('/psd-to-html5-conversion-services', fn () => Inertia::render('PsdToHtml5ConversionServices'));
// Route::get('/sketch-to-html-conversion-services', fn () => Inertia::render('SketchToHtmlConversionServices'));
// Route::get('/comingsoon', fn () => Inertia::render('Comingsoon'));
// Route::get('/digitalization-of-document', fn () => Inertia::render('DigitalizationOfDocument'));

/* ─── Affiliate ─── */
// Route::get('/retail-marketing', fn () => Inertia::render('RetailMarketing'));
// Route::get('/target-marketing', fn () => Inertia::render('TargetMarketing'));
// Route::get('/lead-generation', fn () => Inertia::render('LeadGeneration'));


// Payment Routes
Route::post('/payment/store', [PaymentController::class, 'store']);
Route::post('/payment/failed', [PaymentController::class, 'failed']);

Route::post('/send-password', [PaymentController::class, 'sendPassword']);
Route::post('/verify-password', [PaymentController::class, 'verifyPassword']);


/*----------------------Customers Routes-------------------------*/
Route::get('/verify-otp', function () {
    return Inertia::render('Auth/VerifyOtp');
})->name('otp.verify.page');

Route::post('/verify-otp', [OtpVerificationController::class, 'verifyOtp']);

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

        Route::get('/dashboard', [CustomerDashboard::class, 'index'])
        ->name('dashboard');

            Route::get('/orders', [MyOrdersController::class, 'orders'])
            ->name('orders');


            Route::get('/profile', [ProfileController::class, 'index'])
            ->name('profile');

        Route::get('/billing', [BillingController::class, 'index'])
        ->name('billing');



});





/*----------------------Admin Routes-------------------------*/

Route::prefix('admin')->group(function () {

    // Guest Routes
    Route::middleware('guest')->group(function () {

        Route::get('/login', fn () =>
            Inertia::render('Admin/Auth/Login')
        )->name('admin.login');

        Route::post('/login', [AdminAuthController::class, 'login']);
    });

    // Protected Admin Routes
    Route::middleware(['admin'])->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'Dashboard']);

        Route::get('/orders', [OrderController::class, 'index']);

    });

});










