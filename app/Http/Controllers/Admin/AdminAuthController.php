<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminAuthController extends Controller
{
public function login(Request $request)
{
    $credentials = $request->validate([
    'email' => ['required', 'email'],
    'password' => ['required'],
], [
    'email.required' => 'Email is required.',
    'email.email' => 'Enter a valid email address.',
    'password.required' => 'Password is required.',
]);

    if (!Auth::attempt($credentials)) {
        return back()->withErrors([
            'email' => 'Invalid credentials',
        ]);
    }

    if (Auth::user()->role !== 'admin') {
        Auth::logout();

        return back()->withErrors([
            'email' => 'Admin access only',
        ]);
    }

    $request->session()->regenerate();

    return redirect('/admin/dashboard');
}
}
