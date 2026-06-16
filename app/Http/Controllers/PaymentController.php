<?php

namespace App\Http\Controllers;

use App\Mail\AccountCreatedMail;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class PaymentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'mobile' => 'required',
            'plan_name' => 'required',
            'amount' => 'required',
            'payment_id' => 'required',
            'address' => 'required',
        ]);

        DB::beginTransaction();

        try {

            $user = auth()->user();

            if (! $user) {

                $user = User::where('email', $request->email)->first();

                if (! $user) {
                    throw new \Exception('User not found.');
                }
            }

            $order = Order::create([
                'user_id' => $user->id,
                'plan_name' => $request->plan_name,
                'amount' => $request->amount,
                'status' => 'paid',
                'razorpay_payment_id' => $request->payment_id,
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Payment successful',
                'order' => $order,
            ]);

        } catch (\Exception $e) {

            DB::rollBack();

            Log::error('Payment Store Error', [
                'message' => $e->getMessage(),
                'line' => $e->getLine(),
                'file' => $e->getFile(),
            ]);

            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // public function failed(Request $request)
    // {
    //     try {

    //         $request->validate([
    //             'name' => 'required',
    //             'email' => 'required|email',
    //             'mobile' => 'required',
    //             'plan_name' => 'required',
    //             'amount' => 'required',
    //             'address' => 'required',
    //             'payment_id' => 'nullable',
    //         ]);

    //         // User Create / Update
    //         $user = User::updateOrCreate(
    //             [
    //                 'email' => $request->email,
    //             ],
    //             [
    //                 'name' => $request->name,
    //                 'phone_number' => $request->mobile,
    //                 'company_name' => $request->company_name,
    //                 'gst_no' => $request->gst_number,
    //                 'address' => $request->address,
    //                 'role' => 'customer',
    //             ]
    //         );

    //         // Failed Order Log
    //         $order = Order::create([
    //             'user_id' => $user->id,

    //             'plan_name' => $request->plan_name,
    //             'amount' => $request->amount,

    //             'status' => 'failed',

    //             'razorpay_payment_id' => $request->payment_id,
    //             'failure_code' => $request->failure_code,
    //             'failure_reason' => $request->failure_reason,
    //         ]);

    //         return response()->json([
    //             'success' => false,
    //             'message' => 'Failed payment logged successfully',
    //             'order' => $order,
    //         ]);

    //     } catch (\Exception $e) {

    //         return response()->json([
    //             'success' => false,
    //             'message' => $e->getMessage(),
    //         ], 500);
    //     }
    // }

    public function RegisterPrice(Request $request)
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'phone_number' => ['required', 'digits:10'],
            'company_name' => ['nullable', 'string', 'max:255'],
            'gst_no' => ['nullable', 'string', 'max:50'],
            'address' => ['required', 'string', 'max:1000'],
        ]);

        DB::beginTransaction();

        try {

            $password = Str::random(10);

            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'phone_number' => $request->phone_number,
                'company_name' => $request->company_name,
                'gst_no' => $request->gst_no,
                'address' => $request->address,
                'password' => Hash::make($password),
            ]);

            Auth::login($user);

            // Send Credentials Email
            Mail::to($user->email)
                ->send(new AccountCreatedMail($user, $password));

            DB::commit();

            return redirect()->back();

        } catch (\Exception $e) {

            DB::rollBack();

            \Log::error('RegisterPrice Error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Unable to create account.',
            ], 500);
        }
    }
}
