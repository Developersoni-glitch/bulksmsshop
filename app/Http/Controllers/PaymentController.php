<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Models\User;
use App\Mail\CustomerWelcomeMail;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
public function store(Request $request)
{
    $request->validate([
        'name'       => 'required|string|max:255',
        'email'      => 'required|email',
        'mobile'     => 'required',
        'plan_name'  => 'required',
        'amount'     => 'required',
        'payment_id' => 'required',
        'address'    => 'required',
    ]);

    DB::beginTransaction();

    try {

        // Check existing user
        $user = User::where('email', $request->email)->first();

        // Create user if not exists
        if (!$user) {

            $plainPassword = Str::random(10);

            $user = User::create([
                'name'         => $request->name,
                'email'        => $request->email,
                'phone_number' => $request->mobile,
                'company_name' => $request->company_name,
                'gst_no'       => $request->gst_number,
                'address'      => $request->address,
                'role'         => 'customer',
                'password'     => Hash::make($plainPassword),
            ]);

            // Send welcome email
            Mail::to($user->email)
                ->send(new CustomerWelcomeMail($user, $plainPassword));
        }

        //  EMAIL VERIFIED FLAG APPLY (IMPORTANT FIX)
        if (session()->pull('email_verified_for_payment')) {
            $user->update([
                'email_verified_at' => now()
            ]);
        }

        // Create order
        $order = Order::create([
            'user_id'             => $user->id,
            'plan_name'           => $request->plan_name,
            'amount'              => $request->amount,
            'status'              => 'paid',
            'razorpay_payment_id' => $request->payment_id,
        ]);

        DB::commit();

        return response()->json([
            'success' => true,
            'message' => 'Payment successful',
            'order'   => $order,
        ]);

    } catch (\Exception $e) {

        DB::rollBack();

        \Log::error('Payment Store Error', [
            'message' => $e->getMessage(),
            'line'    => $e->getLine(),
            'file'    => $e->getFile(),
        ]);

        return response()->json([
            'success' => false,
            'message' => $e->getMessage(),
        ], 500);
    }
}

public function failed(Request $request)
{
    try {

        $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'mobile' => 'required',
            'plan_name' => 'required',
            'amount' => 'required',
            'address' => 'required',
            'payment_id' => 'nullable',
        ]);

        // User Create / Update
        $user = User::updateOrCreate(
            [
                'email' => $request->email,
            ],
            [
                'name' => $request->name,
                'phone_number' => $request->mobile,
                'company_name' => $request->company_name,
                'gst_no' => $request->gst_number,
                'address' => $request->address,
                'role' => 'customer',
            ]
        );

        // Failed Order Log
        $order = Order::create([
            'user_id' => $user->id,

            'plan_name' => $request->plan_name,
            'amount' => $request->amount,

            'status' => 'failed',

            'razorpay_payment_id' => $request->payment_id,
            'failure_code' => $request->failure_code,
            'failure_reason' => $request->failure_reason,
        ]);

        return response()->json([
            'success' => false,
            'message' => 'Failed payment logged successfully',
            'order' => $order,
        ]);

    } catch (\Exception $e) {

        return response()->json([
            'success' => false,
            'message' => $e->getMessage(),
        ], 500);
    }
}


public function sendPassword(Request $request)
{
    $request->validate([
        'email' => 'required|email',
    ]);

    $password = Str::random(8);

    session([
        'verification_email' => $request->email,
        'verification_password' => $password,
    ]);

    Mail::raw(
        "Your verification password is: {$password}",
        function ($message) use ($request) {
            $message->to($request->email)
                ->subject('Email Verification');
        }
    );

    return response()->json([
        'success' => true,
        'message' => 'Password sent successfully',
    ]);
}


public function verifyPassword(Request $request)
{
    if (
        session('verification_email') === $request->email &&
        session('verification_password') === $request->password
    ) {

        session([
            'email_verified_for_payment' => true
        ]);

        return response()->json([
            'success' => true,
        ]);
    }

    return response()->json([
        'success' => false,
        'message' => 'Invalid password',
    ]);
}

}
