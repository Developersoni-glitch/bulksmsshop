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

$plainPassword = Str::random(10);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($plainPassword),
        'phone_number' => $request->phone_number,
        'role' => 'customer',
        'email_verified_at' => null,
    ]);


    session([
    'verify_email' => $user->email,
    'plain_password' => $plainPassword,
]);


       $otp = rand(100000, 999999);

         Otp::create([
        'email' => $user->email,
        'otp' => $otp,
        'expires_at' => now()->addMinutes(10),
    ]);



    Mail::raw("Your OTP is: $otp", function ($message) use ($user) {
        $message->to($user->email)
            ->subject('OTP Verification');
    });

    session(['verify_email' => $user->email]);

    return redirect()->route('otp.verify.page');

    }



}
