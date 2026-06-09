<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\Verified;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;

class VerifyEmailController extends Controller
{
    /**
     * Mark the authenticated user's email address as verified.
     */
    public function __invoke(EmailVerificationRequest $request): RedirectResponse
    {
         $user = $request->user();

         if ($user->hasVerifiedEmail()) {
            return redirect()->intended(route('dashboard', absolute: false).'?verified=1');
        }

         if ($user->markEmailAsVerified()) {

            event(new Verified($user));

            Mail::raw(
                "Your email is verified successfully.",
                function ($message) use ($user) {
                    $message->to($user->email)
                        ->subject('Email Verified');
                }
            );
        }

        

        return redirect()->intended(route('dashboard', absolute: false).'?verified=1');
    }
}
