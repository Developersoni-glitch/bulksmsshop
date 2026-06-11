<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $orders = Order::where('user_id', $user->id)->latest()->get();

        return Inertia::render('Customer/Dashboard', [
            'stats' => [
                'total_orders' => $orders->count(),
                'paid_orders' => $orders->where('status', 'paid')->count(),
                'unpaid_orders' => $orders->where('status', 'unpaid')->count(),
                'total_spent' => $orders->where('status', 'paid')->sum('amount'),
            ],

            // 'recentActivities' => [
            //     'Order #' . ($orders->first()->order_number ?? '----') . ' updated',
            //     'Profile updated successfully',
            //     'Payment received',
            //     'New notification received',
            // ],

            'recentOrders' => $orders->take(3)->map(function ($order) {
                return [
                    'id' => $order->order_number,
                    'service' => $order->plan_name,
                    'status' => $order->status,
                    'amount' => '₹'.number_format($order->amount, 2),
                ];
            }),
        ]);
    }
}
