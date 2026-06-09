<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Otp;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class OtpVerificationController extends Controller
{
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'otp' => 'required',
        ]);

        $email = session('verify_email');

        if (!$email) {
            return response()->json([
                'success' => false,
                'message' => 'Verification session expired. Please register again.',
            ], 422);
        }

        $otpRecord = Otp::where('email', $email)
            ->where('otp', $request->otp)
            ->first();

        if (!$otpRecord) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid OTP',
            ], 422);
        }

        if ($otpRecord->expires_at < now()) {
            return response()->json([
                'success' => false,
                'message' => 'OTP has expired',
            ], 422);
        }

        $user = User::where('email', $email)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found',
            ], 404);
        }

        // Email verify
        $user->update([
            'email_verified_at' => now(),
        ]);

        // Send credentials email
        Mail::raw(
            "Welcome to our platform!\n\n".
            "Your account has been verified successfully.\n\n".
            "Login Credentials:\n".
            "Email: {$user->email}\n".
            "Password: " . session('plain_password'),
            function ($message) use ($user) {
                $message->to($user->email)
                    ->subject('Your Account Credentials');
            }
        );

        // Delete OTP
        $otpRecord->delete();

        // Clear temporary session values
        session()->forget([
            'verify_email',
            'plain_password',
        ]);

        // Auto login user
        Auth::login($user);

        return response()->json([
            'success' => true,
            'message' => 'Email verified successfully',
            'redirect' => route('dashboard'),
        ]);
    }
}