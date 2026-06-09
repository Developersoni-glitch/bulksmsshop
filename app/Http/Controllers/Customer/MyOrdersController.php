<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;


class MyOrdersController extends Controller
{
    public function orders(Request $request)
    {
      $orders = Order::where('user_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->order_number,
                    'service' => $order->service_name,
                    'amount' => '₹' . number_format($order->amount, 2),
                    'status' => $order->status,
                    'date' => $order->created_at->format('d M Y'),
                ];
            });

        return Inertia::render('Customer/MyOrders', [
            'orders' => $orders
        ]);

    }
}
