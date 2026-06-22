<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <meta property="og:description" content="Premium Bulk SMS Service Provider In India. Bulk SMS Shop – Test our SMS Online. Bulk SMS Api provider for OTP, Promotional, Transaction, DLT  SMS. Test Our Service for free " />
    <meta property="og:url" content="https://www.bulksmsshop.com" />
    <meta property="og:site_name" content="Best Bulk SMS Service Provider in India - SMS Gateway | BULK SMS SHOP." />

    <meta name="google-site-verification" content="aq2WGITS4PshY9_J_rJnu-dLuwke-OBrjFwIE1Q2IG4" />


    <!-- FAVICON -->
    <link rel="icon" type="image/x-icon" href="{{ asset('assets/img/favicon.png') }}">

    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <script src="https://checkout.razorpay.com/v1/checkout.js"></script>

    <!-- Global site tag (gtag.js) - Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-MP96FDF6J7"></script>


    <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'G-MP96FDF6J7');
    </script>


    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
