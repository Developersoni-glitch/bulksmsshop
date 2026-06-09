<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function Dashboard() {
   $totalOrders = Order::where('status', 'paid')->count();

        return Inertia::render('Admin/Dashboard', [
            'totalOrders' => $totalOrders
        ]);

    }
}
