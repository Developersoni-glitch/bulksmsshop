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
use App\Models\Otp;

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
        // if (session()->pull('email_verified_for_payment')) {
        //     $user->update([
        //         'email_verified_at' => now()
        //     ]);
        // }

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


public function RegisterPrice(Request $request)
{

dd($request->all());
    try {

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'phone_number' => $request->phone_number,
            'company_name' => $request->company_name,
            'gst_no' => $request->gst_no,
            'address' => $request->address,
            'password' => bcrypt($request->password ?? '123456'),
        ]);

        auth()->login($user);

        return response()->json([
            'user' => $user,
            'message' => 'Registered successfully'
        ]);

    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Server error',
            'error' => $e->getMessage()
        ], 500);
    }
}
}
