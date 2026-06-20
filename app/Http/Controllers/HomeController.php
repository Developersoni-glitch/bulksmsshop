<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Blog;
use Inertia\Inertia;

class HomeController extends Controller
{
     public function index()
    {
        $latestBlogs = Blog::with('category')
            ->where('status', 1)
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Welcome', [
            'latestBlogs' => $latestBlogs,
        ]);
    }
}
