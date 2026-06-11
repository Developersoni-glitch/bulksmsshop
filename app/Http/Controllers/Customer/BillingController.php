<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Inertia\Inertia;

class BillingController extends Controller
{
    public function billing()
    {
        $user = auth()->user();

        $billings = Order::where('user_id', $user->id)
            ->where('status', 'paid')
            ->latest()
            ->get();

        return Inertia::render('Customer/Billing', [
            'billings' => $billings,

            'company' => [
                'name' => $user->name,
                'company_name' => $user->company_name,
                'gst_number' => $user->gst_number,
                'email' => $user->email,
                'phone_number' => $user->phone_number,
                'address' => $user->address,
                'country' => $user->country ?? 'India',
            ],
        ]);
    }
}
