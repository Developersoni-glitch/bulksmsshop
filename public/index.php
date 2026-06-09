<?php

/**
 * cPanel Direct Deployment Entry Point
 * 
 * This index.php is configured to work when extracted directly into public_html
 * No folder change needed - simply extract ZIP into public_html
 */

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Determine if the application is in maintenance mode...
$storagePath = dirname(__DIR__) . '/storage';
$bootstrapPath = dirname(__DIR__) . '/bootstrap';
$vendorPath = dirname(__DIR__) . '/vendor';

if (file_exists($maintenance = $storagePath.'/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require $vendorPath.'/autoload.php';

// Bootstrap Laravel and handle the request...
/** @var Application $app */
$app = require_once $bootstrapPath.'/app.php';

$app->handleRequest(Request::capture());
