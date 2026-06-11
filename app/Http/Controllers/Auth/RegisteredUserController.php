<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Otp;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;


class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {


    $request->validate(
    [
        'name' => 'required|min:3',
        'phone_number' => 'required|digits:10',
        'email' => 'required|email|unique:users,email',
        // 'password' => 'required|min:8',
    ],
    [
        'name.required' => 'Please enter your full name.',
        'name.min' => 'Name must be at least 3 characters.',

        'phone_number.required' => 'Please enter your mobile number.',
        'phone_number.digits' => 'Mobile number must be exactly 10 digits.',

        'email.required' => 'Please enter your email address.',
        'email.email' => 'Please enter a valid email address.',
        'email.unique' => 'This email is already registered.',

        // 'password.required' => 'Please enter a password.',
        // 'password.min' => 'Password must be at least 8 characters long.',
    ]
);

$otp = rand(100000, 999999);

    // Store temporary data in session (NOT DB)
    session([
        'register_data' => [
            'name' => $request->name,
            'email' => $request->email,
            'phone_number' => $request->phone_number,
        ],
        'otp' => $otp,
        'otp_expires_at' => now()->addMinutes(10),
    ]);

    // Save OTP in DB (optional but recommended)
    Otp::updateOrCreate(
        ['email' => $request->email],
        [
            'otp' => $otp,
            'expires_at' => now()->addMinutes(10),
        ]
    );

    

    try {

      if (!$request->email) {
        throw new \Exception("Email missing");
    }

    // Send OTP email
    Mail::raw("Your OTP is: $otp", function ($message) use ($request) {
        $message->to($request->email)
              ->subject('OTP Verification');
    });

    } catch (\Exception $e) {
    return back()->withErrors([
        'email' => 'Email send failed: ' . $e->getMessage()
    ]);
}

    session(['verify_email' => $request->email]);

    return redirect()
        ->route('otp.verify.page')
        ->with('success', 'OTP sent to your email. Please verify.');
}

    



}
