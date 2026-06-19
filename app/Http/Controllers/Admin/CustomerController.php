<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
   public function customers(Request $request)
{
    $search = $request->search;
    $from_date = $request->from_date;
    $to_date = $request->to_date;

    $customers = User::where('role', 'customer')

        ->when($search, function ($query) use ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone_number', 'like', "%{$search}%");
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

    return Inertia::render('Admin/Customers', [
        'customers' => $customers,
        'filters' => [
            'search' => $search,
            'from_date' => $from_date,
            'to_date' => $to_date,
        ],
    ]);
}
}
