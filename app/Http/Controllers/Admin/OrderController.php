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
    $from_date = $request->from_date;
    $to_date = $request->to_date;

    $orders = Order::with('user')

        ->when($search, function ($query) use ($search) {
            $query->where(function ($q) use ($search) {

                $q->where('order_number', 'like', "%{$search}%")
                    ->orWhere('plan_name', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($user) use ($search) {
                        $user->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%")
                            ->orWhere('phone_number', 'like', "%{$search}%");
                    });

            });
        })

        ->when($from_date, function ($query) use ($from_date) {
            $query->whereDate('created_at', '>=', $from_date);
        })

        ->when($to_date, function ($query) use ($to_date) {
            $query->whereDate('created_at', '<=', $to_date);
        })

        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/Orders', [
        'orders' => $orders,

        'filters' => [
            'search' => $search,
            'from_date' => $from_date,
            'to_date' => $to_date,
        ],
    ]);
}
}
