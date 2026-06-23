<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ContactForm;
use Inertia\Inertia;
use App\Mail\ContactInquiryMail;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactThankYouMail;
use App\Services\SettingService;
use App\Models\Certifcation;

class PageController extends Controller
{

public function AboutUs()
{
    $certificates = Certifcation::latest()->get();

    return Inertia::render('About',[
        'certificates' => $certificates,
    ]);
}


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


// landing page form submit 

public function LandingPageFormTop(Request $request) {
    try {

        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'mobile'  => 'required|string|max:20',
            'product' => 'required|string',
            'message' => 'nullable|string',
        ]);

        // Save DB
         $contact = ContactForm::create([
            'name' => $request->name,
            'email' => $request->email,
            'mobile_no' => $request->mobile,
            'product_interest' => $request->product,
            'message' => $request->message,
        ]);

        // Admin mail
        Mail::to(SettingService::get('mail_username'))
            ->send(new ContactInquiryMail([
                'name' => $request->name,
                'mobile_no' => $request->mobile,
                'email' => $request->email,
                'product_interest' => $request->product,
                'message' => $request->message,
            ]));

        // Customer mail
        Mail::to($contact->email)
            ->send(new ContactThankYouMail($contact));

        return back()->with('success', 'Message sent successfully!');

        MailConfigService::apply();


        return back()->with('success', 'Enquiry submitted successfully.');

    } catch (\Illuminate\Validation\ValidationException $e) {

        throw $e; // Inertia validation errors properly handle karega

    } catch (\Exception $e) {

        \Log::error('Enquiry Form Error: ' . $e->getMessage());

        return back()->with('error', 'Something went wrong. Please try again later.');
    }
}


public function LandingLeadForm(Request $request) {
try {

        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'mobile'  => 'required|string|max:20',
            'sms_requirement' => 'required|string',
            'message' => 'nullable|string',
        ]);

        // Save DB
         $contact = ContactForm::create([
            'name' => $request->name,
            'email' => $request->email,
            'mobile_no' => $request->mobile,
            'company' => $request->company_name,
            'product_interest' => $request->sms_requirement,
            'message' => $request->message,
        ]);

        // Admin mail
        Mail::to(SettingService::get('mail_username'))
            ->send(new ContactInquiryMail([
                'name' => $request->name,
                'mobile_no' => $request->mobile,
                'email' => $request->email,
                'company' => $request->company_name,
                'product_interest' => $request->sms_requirement,
                'message' => $request->message,
            ]));

        // Customer mail
        Mail::to($contact->email)
            ->send(new ContactThankYouMail($contact));

        return back()->with('success', 'Message sent successfully!');

        MailConfigService::apply();


        return back()->with('success', 'Enquiry submitted successfully.');

    } catch (\Illuminate\Validation\ValidationException $e) {

        throw $e; // Inertia validation errors properly handle karega

    } catch (\Exception $e) {

        \Log::error('Enquiry Form Error: ' . $e->getMessage());

        return back()->with('error', 'Something went wrong. Please try again later.');
    }
}
}

