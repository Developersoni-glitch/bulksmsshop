<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ContactForm;
use Inertia\Inertia;
use App\Mail\ContactInquiryMail;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactThankYouMail;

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

       $contact = ContactForm::create([
            'name' => $request->name,
            'mobile_no' => $request->mobile_no,
            'email' => $request->email,
            'subject' => $request->subject,
            'message' => $request->message,
        ]);

        // Admin mail
        Mail::to('ravi982134@gmail.com')
            ->send(new ContactInquiryMail([
                'name' => $request->name,
                'mobile_no' => $request->mobile_no,
                'email' => $request->email,
                'subject' => $request->subject,
                'message' => $request->message,
            ]));


            // Customer mail
                Mail::to($contact->email)
            ->send(new ContactThankYouMail($contact));

        return back()->with('success', 'Message sent successfully!');

         } catch (\Throwable $e) {
               dd($e->getMessage());

        return back()->withErrors([
            'error' => 'Something went wrong: ' . $e->getMessage()
        ]);
    }
}

}

