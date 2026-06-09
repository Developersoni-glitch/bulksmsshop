<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $orders = Order::where('user_id', $user->id)->latest()->get();

        return Inertia::render('Customer/Dashboard', [
            'stats' => [
                'total_orders' => $orders->count(),
                'completed_orders' => $orders->where('status', 'Completed')->count(),
                'pending_orders' => $orders->where('status', 'Pending')->count(),
                'processing_orders' => $orders->where('status', 'Processing')->count(),
            ],

            'recentActivities' => [
                'Order #' . ($orders->first()->order_number ?? '----') . ' updated',
                'Profile updated successfully',
                'Payment received',
                'New notification received',
            ],

            'recentOrders' => $orders->take(3)->map(function ($order) {
                return [
                    'id' => $order->order_number,
                    'service' => $order->service_name,
                    'status' => $order->status,
                    'amount' => '₹' . number_format($order->amount, 2),
                ];
            }),
        ]);
    }
}