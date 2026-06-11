<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use Inertia\Inertia;

class OrderController extends Controller
{
public function index(Request $request)
{
   $search = $request->search;

    $orders = Order::with('user')
        ->when($search, function ($query) use ($search) {
            $query->where('order_number', 'like', "%{$search}%")
                ->orWhere('plan_name', 'like', "%{$search}%")
                ->orWhereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('phone_number', 'like', "%{$search}%");
                });
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/Orders', [
        'orders' => $orders,
        'filters' => [
            'search' => $search,
        ],
    ]);
}
}
