<?php

use App\Http\Controllers\Admin\AdminAuthController;
// use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\ContactFormController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\BlogCategoryController;
use App\Http\Controllers\Admin\BlogController;
use App\Http\Controllers\BlogController as FrontBlogController;
use App\Http\Controllers\Admin\CertificateController;
use App\Http\Controllers\Auth\OtpVerificationController;
use App\Http\Controllers\Customer\BillingController;
use App\Http\Controllers\Customer\DashboardController as CustomerDashboard;
use App\Http\Controllers\Customer\MyOrdersController;
use App\Http\Controllers\Customer\ProfileController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\PaymentController;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\HomeController;

/* ----------------------Frontend Routes------------------------- */
require __DIR__.'/auth.php';

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });





Route::get('/', [HomeController::class, 'index'])
    ->name('home');

Route::get('/rcs-business-messaging', fn () => Inertia::render('RcsBusinessMessaging'));
Route::get('/promotional-sms', fn () => Inertia::render('PromotionalSms'));
Route::get('/transactional-sms', fn () => Inertia::render('TransactionalSMS'));
Route::get('/international-sms', fn () => Inertia::render('Internationalsms'));
Route::get('/toll-free-number', fn () => Inertia::render('TollFreeNumber'));
Route::get('/voice-call', fn () => Inertia::render('VoiceCall'));
Route::get('/virtual-number', fn () => Inertia::render('VirtualNumber'));
Route::get('/miss-call', fn () => Inertia::render('MissedCall'));
Route::get('/lead-generation-bfsi-cpa-cpl', fn () => Inertia::render('LeadGenerationBFSI'));
Route::get('/lead-generation', fn () => Inertia::render('LeadGeneration'));
Route::get('/affiliate-campaigns', fn () => Inertia::render('AffiliateCampaigns'));

Route::get('/smtp-mail', fn () => Inertia::render('SmtpMailSolution'));
Route::get('/whatsapp-business-api', fn () => Inertia::render('WhatsAppBusinessAPI'));
Route::get('/qrcodes', fn () => Inertia::render('QrCodes'));
Route::get('/pricing', function () {
    return Inertia::render('Pricing', [
        'razorpayKey' => config('razorpay.key')
    ]);
});
Route::get('/payment', fn () => Inertia::render('Payment'));
Route::get('/integrations', fn () => Inertia::render('Integrations'));

// Fronted contact us page
Route::get('/contact-us', [PageController::class, 'ContactUs'])
    ->name('ContactUs');

Route::post('/contact-us', [PageController::class, 'SubmitContact'])->name('SubmitContact');

// Route::get('/about-us', fn () => Inertia::render(component: 'About'));

Route::get('/about-us', [PageController::class, 'AboutUs'])
    ->name('aboutUs');

Route::get('/terms-conditions', fn () => Inertia::render(component: 'TermsConditions'));
Route::get('/privacy-policy', fn () => Inertia::render(component: 'PrivacyPolicy'));
// Route::get('/sitemap', fn () => Inertia::render(component: 'SiteMap'));
Route::get('/dlt-guideline', fn () => Inertia::render(component: 'DltGuideline'));

// landing page bulksms
Route::get('/bulk-sms', function () {
    return Inertia::render('BulkSMSLanding', [
        'razorpayKey' => config('razorpay.key')
    ]);
});




Route::post('/landing-bulksms-form', [PageController::class, 'LandingPageFormTop'])
    ->name('enquiry.store');

    Route::post('/lead-form', [PageController::class, 'LandingLeadForm'])
    ->name('lead.store');


Route::get('/captcha-top', [PageController::class, 'generateTopCaptcha'])
    ->name('captcha-top');

Route::get('/captcha-bottom', [PageController::class, 'generateBottomCaptcha'])
    ->name('captcha-bottom');
    
Route::get('/blog', [FrontBlogController::class, 'Blog'])
    ->name('blogs');


    Route::get('/blog/{slug}', [FrontBlogController::class, 'BlogDetail'])
    ->name('blogsDetail');


// Payment Routes
Route::post('/payment/store', [PaymentController::class, 'store']);
Route::post('/payment/failed', [PaymentController::class, 'failed']);

Route::post('/send-password', [PaymentController::class, 'sendPassword']);
Route::post('/verify-password', [PaymentController::class, 'verifyPassword']);

Route::post('/register-price', [PaymentController::class, 'RegisterPrice']);



/* ----------------------Customers Routes------------------------- */
Route::get('/verify-otp', function () {
    return Inertia::render('Auth/VerifyOtp');
})->name('otp.verify.page');

Route::post('/verify-otp', [OtpVerificationController::class, 'verifyOtp']);
Route::middleware(['auth', 'role:customer'])->group(function () {

    Route::get('/dashboard', [CustomerDashboard::class, 'index'])
        ->name('dashboard');

    Route::get('/orders', [MyOrdersController::class, 'orders'])
        ->name('orders');

    Route::get('/profile', [ProfileController::class, 'index'])
        ->name('profile');
    Route::post('/profile/update', [ProfileController::class, 'update']);
    Route::post('/profile/change-password', [ProfileController::class, 'changePassword']);

    Route::get('/billing', [BillingController::class, 'billing']);

});

/* ----------------------Admin Routes------------------------- */

Route::prefix('admin')->group(function () {

    // Guest Routes
    Route::middleware('guest')->group(function () {
        Route::get('/login', fn () => Inertia::render('Auth/Login'));

        Route::get('/login', fn () => Inertia::render('Admin/Auth/Login')
        )->name('admin.login');

        Route::post('/login', [AdminAuthController::class, 'login']);
    });

    // Protected Admin Routes
    Route::middleware(['auth', 'role:admin'])->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'Dashboard'])->name('admin.dashboard');

        Route::get('/orders', [OrderController::class, 'index'])->name('admin.orders');
        Route::get('/customers', [CustomerController::class, 'customers'])
            ->name('admin.customers');

                Route::get('/contact-form', [ContactFormController::class, 'ContactForm'])
                    ->name('admin.contact-form');

            // Blog Category Routes
            Route::get('/blog/categories', [BlogCategoryController::class, 'index'])->name('admin.blog.categories');
            Route::post('/blog/categories', [BlogCategoryController::class, 'store'])->name('admin.blog.categories');

             Route::post('/blog-categories/{id}/restore',[BlogCategoryController::class, 'restore'])->name('admin.blog.categories.restore');

            Route::put('/blog/categories/{id}', [BlogCategoryController::class, 'update'])->name('admin.blog.categories.update');
            Route::get('/blog/categories/{id}/edit', [BlogCategoryController::class, 'edit'])->name('admin.blog.categories.edit');

            Route::delete('/blog/categories/{id}', [BlogCategoryController::class, 'destroy'])->name('admin.blog.categories.destroy');

            Route::delete('/blog-categories/{id}/force-delete',[BlogCategoryController::class, 'forceDelete'])->name('admin.blog.categories.forceDelete');

                // Blog Listing
                Route::get('/blogs', [BlogController::class, 'index'])
                    ->name('admin.blogs');

                // Store Blog
                Route::post('/blogs', [BlogController::class, 'store'])
                    ->name('admin.blogs.store');


                    Route::post('/editor/upload-image', [BlogController::class, 'upload'])
                   ->name('admin.blogs.editor.upload');

                // Update Blog
                Route::put('/blogs/{blog}', [BlogController::class, 'update'])
                    ->name('admin.blogs.update');

                // Soft Delete
                Route::delete('/blogs/{blog}', [BlogController::class, 'destroy'])
                    ->name('admin.blog.destroy');

                // Restore
                Route::post('/blogs/{id}/restore', [BlogController::class, 'restore'])
                    ->name('admin.blog.restore');

                // Force Delete
                Route::delete('/blogs/{id}/force-delete', [BlogController::class, 'forceDelete'])
                    ->name('admin.blog.forceDelete');


                    
                // Certificate Listing
                Route::get('/certificate', [CertificateController::class, 'index'])
                    ->name('admin.certificate');

                // Store Certificate
                Route::post('/certificate', [CertificateController::class, 'store'])
                    ->name('admin.certificate.store');


                // Update Certificate
                Route::put('/certificate/{id}', [CertificateController::class, 'update'])
                    ->name('admin.certificate.update');

                // Soft Delete Certificate
             Route::delete('/certificate/{id}', [CertificateController::class, 'destroy'])
    ->name('admin.certificate.destroy');

                // Restore
                Route::post('/certificate/{id}/restore', [CertificateController::class, 'restore'])
                    ->name('admin.certificate.restore');

                // Force Delete Certificate
                Route::delete('/certificate/{id}/force-delete', [CertificateController::class, 'forceDelete'])
                    ->name('admin.certificate.forceDelete');


                
                    //Profile route
                    Route::post('/profile/update', [AdminAuthController::class, 'updateProfile'])
                    ->name('admin.profile.update');

                    // Website Setting routes
                    Route::get('/settings/website', [SettingController::class, 'websiteSetting'])
                    ->name('settings.website');

                Route::post('/settings/website', [SettingController::class, 'updateWebsiteSetting'])
                    ->name('settings.website.update');

                // SMTP Settings Page (GET)
                Route::get('/settings/smtp', [SettingController::class, 'smtp'])
                    ->name('smtp');

                // SMTP Settings Update (POST)
                Route::post('/settings/smtp', [SettingController::class, 'updateSmtp'])
                    ->name('smtp.update');


                    // Seo Settings Page 
                    Route::get('/settings/seo', [SettingController::class, 'seo'])
                ->name('settings.seo');

                    Route::post('/settings/seo', [SettingController::class, 'updateSeo'])
                        ->name('settings.seo.update');


            // Payment Settings Page 
                Route::get('/settings/payment', [SettingController::class, 'paymentSetting'])
                ->name('payment.settings');

                Route::post('/settings/payment', [SettingController::class, 'paymentUpdate'])
                ->name('payment.update');
            });




});

Route::fallback(function () {
    return inertia('Errors/NotFound');
});
