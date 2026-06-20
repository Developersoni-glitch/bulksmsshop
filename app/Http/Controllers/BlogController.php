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


public function blogDetail($slug)
{
    $blog = Blog::with('category')
        ->where('slug', $slug)
        ->where('status', 1)
        ->firstOrFail();

    $recentBlogs = Blog::where('status', 1)
        ->where('id', '!=', $blog->id)
        ->latest()
        ->take(4)
        ->get();

    return Inertia::render('BlogDetail', [
        'blog' => $blog,
        'recentBlogs' => $recentBlogs,
    ]);
}


}
