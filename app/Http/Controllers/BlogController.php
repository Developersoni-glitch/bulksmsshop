<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Blog;
use App\Models\BlogCategory;
use Inertia\Inertia;

class BlogController extends Controller
{
public function Blog(Request $request)
{
    $blogs = Blog::with('category')
        ->where('status', 1)
        ->when($request->search, function ($q, $search) {
         $q->where(function ($sub) use ($search) {
        $sub->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(6);

    return Inertia::render('Blog', [
        'blogs' => $blogs,
        'search' => $request->search ?? '',
    ]);
}
}
