<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Blog;
use App\Models\BlogCategory;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BlogController extends Controller
{
    /* ================= LISTING ================= */
    public function index(Request $request)
    {
        $search = $request->search;
        $from_date = $request->from_date;
        $to_date = $request->to_date;
        $showTrash = $request->show_trash;

        $blogs = Blog::with('category')

            ->when($showTrash, function ($query) {
                $query->onlyTrashed();
            })

            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('meta_title', 'like', "%{$search}%")
                        ->orWhere('meta_description', 'like', "%{$search}%")
                        ->orWhereHas('category', function ($cat) use ($search) {
                            $cat->where('name', 'like', "%{$search}%");
                        });
                });
            })

            ->when($from_date, function ($query) use ($from_date) {
                $query->whereDate('created_at', '>=', $from_date);
            })

            ->when($to_date, function ($query) use ($to_date) {
                $query->whereDate('created_at', '<=', $to_date);
            })

            ->latest()
            ->paginate(10)
            ->withQueryString();

        $categories = BlogCategory::select('id', 'name')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Blogs/BlogListing', [
            'blogs' => $blogs,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'from_date' => $from_date,
                'to_date' => $to_date,
                'show_trash' => (bool) $showTrash,
            ],
        ]);
    }

    /* ================= STORE ================= */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'slug' => 'required|string|unique:blogs,slug',
                'category_id' => 'required|exists:blog_categories,id',
                'description' => 'nullable|string',
                'meta_title' => 'nullable|string|max:255',
                'meta_description' => 'nullable|string',
                'status' => 'required|boolean',
                'image' => 'nullable|image|max:2048',
            ]);

            $imagePath = null;

            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('blogs', 'public');
            }

            Blog::create([
                'title' => $request->title,
                'slug' => Str::slug($request->slug),
                'category_id' => $request->category_id,
                'description' => $request->description,
                'meta_title' => $request->meta_title,
                'meta_description' => $request->meta_description,
                'status' => $request->status,
                'image' => $imagePath, // ONLY PATH STORE (BEST PRACTICE)
            ]);

            return redirect()->route('admin.blogs')
                ->with('success', 'Blog created successfully');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= UPDATE ================= */
    public function update(Request $request, $id)
    {
        try {
            $blog = Blog::findOrFail($id);

            $request->validate([
                'title' => 'required|string|max:255',
                'slug' => 'required|string|unique:blogs,slug,' . $id,
                'category_id' => 'required|exists:blog_categories,id',
                'description' => 'nullable|string',
                'meta_title' => 'nullable|string|max:255',
                'meta_description' => 'nullable|string',
                'status' => 'required|boolean',
                'image' => 'nullable|image|max:2048',
            ]);

            $imagePath = $blog->image;

            if ($request->hasFile('image')) {

                // delete old image
                if ($blog->image) {
                    Storage::disk('public')->delete($blog->image);
                }

                $imagePath = $request->file('image')->store('blogs', 'public');
            }

            $blog->update([
                'title' => $request->title,
                'slug' => Str::slug($request->slug),
                'category_id' => $request->category_id,
                'description' => $request->description,
                'meta_title' => $request->meta_title,
                'meta_description' => $request->meta_description,
                'status' => $request->status,
                'image' => $imagePath,
            ]);

            return redirect()->route('admin.blogs')
                ->with('success', 'Blog updated successfully');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= IMAGE UPLOAD ================= */
    public function upload(Request $request)
    {
        $request->validate([
            'image' => 'required|image',
        ]);

        $path = $request->file('image')->store('blogs', 'public');

        return response()->json([
            'url' => asset('storage/' . $path)
        ]);
    }

    /* ================= SOFT DELETE ================= */
    public function destroy($id)
    {
        try {
            Blog::findOrFail($id)->delete();

            return redirect()->route('admin.blogs')
                ->with('success', 'Blog moved to trash');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= RESTORE ================= */
    public function restore($id)
    {
        try {
            Blog::withTrashed()->findOrFail($id)->restore();

            return redirect()->route('admin.blogs')
                ->with('success', 'Blog restored successfully');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= FORCE DELETE ================= */
    public function forceDelete($id)
    {
        try {
            $blog = Blog::withTrashed()->findOrFail($id);

            if ($blog->image) {
                Storage::disk('public')->delete($blog->image);
            }

            $blog->forceDelete();

            return redirect()->route('admin.blogs')
                ->with('success', 'Blog permanently deleted');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}