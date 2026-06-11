<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ContactForm; 
use Inertia\Inertia;

class ContactFormController extends Controller
{
    public function ContactForm(Request $request)
{
     $search = $request->search;

        $contacts = ContactForm::when($search, function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('message', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/ContactForm', [
            'contacts' => $contacts,
            'filters' => [
                'search' => $search,
            ],
        ]);
    
}
}
