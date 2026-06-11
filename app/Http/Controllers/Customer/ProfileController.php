<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Mail\PasswordChangedMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function index()
    {
        return Inertia::render('Customer/Profile');
    }

    public function update(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'phone_number' => 'nullable',
            'address' => 'nullable',
        ]);

        $user = auth()->user();

        $user->update([
            'name' => $request->name,
            'phone_number' => $request->phone_number,
            'address' => $request->address,
        ]);

        return back()->with('success', 'Profile updated successfully');
    }

    public function changePassword(Request $request)
    {
        try {

            $request->validate([
                'current_password' => 'required',
                'password' => 'required|min:6|confirmed',
            ]);

            $user = auth()->user();

            // check current password
            if (! Hash::check($request->current_password, $user->password)) {
                return back()->withErrors([
                    'current_password' => 'Current password is incorrect',
                ]);
            }

            // update password
            $user->update([
                'password' => Hash::make($request->password),
            ]);

            // send email (safe)
            try {
                Mail::to($user->email)->send(new PasswordChangedMail($user));
            } catch (\Exception $mailError) {
                Log::error('Password change mail failed', [
                    'error' => $mailError->getMessage(),
                    'user_id' => $user->id,
                ]);
            }

            // LOGOUT USER AFTER PASSWORD CHANGE
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect('/')->with('success', 'Password changed. Please login again.');

        } catch (\Exception $e) {

            Log::error('Password change failed', [
                'error' => $e->getMessage(),
                'user_id' => auth()->id(),
            ]);

            return back()->with('error', 'Something went wrong. Please try again.');
        }
    }
}
