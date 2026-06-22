<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ContactForm;
use Inertia\Inertia;
use App\Mail\ContactInquiryMail;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactThankYouMail;
use App\Services\SettingService;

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
        'designation' => 'nullable|string',
        'company' => 'nullable|string',
        'product_interest' => 'nullable|string',
        'message' => 'required',
    ]);

    try {

        $contact = ContactForm::create([
            'name' => $request->name,
            'mobile_no' => $request->mobile_no,
            'email' => $request->email,
            'designation' => $request->designation,
            'company' => $request->company,
            'product_interest' => $request->product_interest,
            'message' => $request->message,
        ]);



   
        // Admin mail
        Mail::to(SettingService::get('mail_username'))
            ->send(new ContactInquiryMail([
                'name' => $request->name,
                'mobile_no' => $request->mobile_no,
                'email' => $request->email,
                'designation' => $request->designation,
                'company' => $request->company,
                'product_interest' => $request->product_interest,
                'message' => $request->message,
            ]));

        // Customer mail
        Mail::to($contact->email)
            ->send(new ContactThankYouMail($contact));

        return back()->with('success', 'Message sent successfully!');

        MailConfigService::apply();


    } catch (\Throwable $e) {

        return back()->withErrors([
            'error' => 'Something went wrong: ' . $e->getMessage()
        ]);
    }
}

}

