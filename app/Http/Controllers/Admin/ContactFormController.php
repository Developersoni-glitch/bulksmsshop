<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ContactForm; 
use Inertia\Inertia;

class ContactFormController extends Controller
{
public function contactForm(Request $request)
{
    $query = ContactForm::query();

    if ($request->search) {
        $query->where(function ($q) use ($request) {
            $q->where('name', 'like', '%' . $request->search . '%')
              ->orWhere('email', 'like', '%' . $request->search . '%')
              ->orWhere('message', 'like', '%' . $request->search . '%')
              ->orWhere('mobile_no', 'like', '%' . $request->search . '%');
        });
    }

    if ($request->from_date) {
        $query->whereDate('created_at', '>=', $request->from_date);
    }

    if ($request->to_date) {
        $query->whereDate('created_at', '<=', $request->to_date);
    }

    $contacts = $query
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/ContactForm', [
        'contacts' => $contacts,
        'filters' => [
            'search' => $request->search,
            'from_date' => $request->from_date,
            'to_date' => $request->to_date,
        ],
    ]);
}
}
