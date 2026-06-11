<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Otp;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use App\Mail\AccountCreatedMail;
use Illuminate\Support\Facades\DB;

class OtpVerificationController extends Controller
{
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'otp' => 'required|digits:6',
        ]);

        $email = session('verify_email');

        if (!$email) {
            return response()->json([
                'message' => 'Session expired'
            ], 400);
        }

        $otpRecord = Otp::where('email', $email)
            ->where('otp', $request->otp)
            ->first();

        if (!$otpRecord) {
            throw ValidationException::withMessages([
                'otp' => 'Invalid OTP',
            ]);
        }

    if ($otpRecord->expires_at < now()) {

    Otp::where('email', $email)->delete();

    session()->forget([
        'register_data',
        'verify_email',
        'otp',
        'otp_expires_at'
    ]);

    throw ValidationException::withMessages([
        'otp' => 'OTP expired. Please register again.',
    ]);
}

        $data = session('register_data');

        if (!$data) {
            return response()->json([
                'message' => 'Registration session expired'
            ], 400);
        }

        // Check if user already exists
$existingUser = User::where('email', $data['email'])->first();

if ($existingUser) {
    return response()->json([
        'message' => 'User already exists'
    ], 400);
}
          // Generate password AFTER OTP verify
        $password = Str::random(10);

        DB::beginTransaction();
        try {
        // CREATE USER ONLY AFTER OTP SUCCESS
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'phone_number' => $data['phone_number'],
             'password' => Hash::make($password),
            'role' => 'customer',
            'email_verified_at' => now(),
        ]);

     Mail::to($user->email)
    ->send(new AccountCreatedMail($user, $password));

        // Send email AFTER USER CREATION
        // Mail::raw(
        //     "Welcome to our system!\n\nYour account details:\nEmail: {$user->email}\nPassword: {$password}",
        //     function ($message) use ($user) {
        //         $message->to($user->email)
        //             ->subject('Account Created Successfully');
        //     }
        // );

          DB::commit();

        } catch (\Exception $e) {

   DB::rollBack();

    return response()->json([
        'message' => $e->getMessage()
    ], 500);
}

        // cleanup
        Otp::where('email', $email)->delete();
        session()->forget(['register_data', 'verify_email']);

        Auth::login($user);

       return response()->json([
    'message' => 'Account created successfully',
    'redirect' => '/dashboard'
]);
    }
}