<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function Dashboard() {
   $totalOrders = Order::where('status', 'paid')->count();

   $totalUsers = User::where('role', 'customer')->count();

        return Inertia::render('Admin/Dashboard', [
            'totalOrders' => $totalOrders,
            'totalUsers' => $totalUsers,
        ]);

    }
}
