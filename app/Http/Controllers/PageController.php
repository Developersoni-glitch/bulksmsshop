<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ContactForm;
use Inertia\Inertia;

class PageController extends Controller
{
  
public function ContactUs()
{
    return Inertia::render('Contact');
}

  public function SubmitContact(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'mobile_no' => 'required',
            'email' => 'required|email',
            'subject' => 'required',
            'message' => 'required',
        ]);

          try {

        ContactForm::create([
            'name' => $request->name,
            'mobile_no' => $request->mobile_no,
            'email' => $request->email,
            'subject' => $request->subject,
            'message' => $request->message,
        ]);

        return back()->with('success', 'Message sent successfully!');

         } catch (\Throwable $e) {

        return back()->withErrors([
            'error' => 'Something went wrong: ' . $e->getMessage()
        ]);
    }
}

}

