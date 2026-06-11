<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class Customers extends Controller
{
   public function customers(Request $request)
{
    $search = $request->search;

    $customers = User::query()
        ->when($search, function ($query) use ($search) {
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone_number', 'like', "%{$search}%");
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/Customers', [
        'customers' => $customers,
        'filters' => [
            'search' => $search,
        ],
    ]);
}
}
