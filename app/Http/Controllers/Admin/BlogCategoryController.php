<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\BlogCategory; 
use Inertia\Inertia;

class BlogCategoryController extends Controller
{
    // ================= LIST + SEARCH =================
public function index(Request $request)
{
    $query = BlogCategory::query();

    //  TRASH TOGGLE
    if ($request->show_trash) {
        $query = BlogCategory::onlyTrashed();
    }

    // SEARCH
    if ($request->search) {
        $query->where('name', 'like', '%' . $request->search . '%')
              ->orWhere('slug', 'like', '%' . $request->search . '%');
    }

    $categories = $query->latest()->paginate(10);

    return Inertia::render('Admin/Blogs/BlogCategory', [
        'categories' => $categories,
        'filters' => $request->only('search', 'show_trash'),
    ]);
}



    // ================= STORE =================
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|unique:blog_categories,slug',
            'description' => 'nullable|string',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
        ]);

        BlogCategory::create([
            'name' => $request->name,
            'slug' => $request->slug,
            'description' => $request->description,
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'status' => 1,
        ]);

        return redirect()->route('admin.blog.categories')
            ->with('success', 'Category created successfully');
    }

    // ================= UPDATE =================
    public function update(Request $request, $id)
    {
        $category = BlogCategory::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|unique:blog_categories,slug,' . $id,
        ]);

        $category->update([
            'name' => $request->name,
            'slug' => $request->slug,
        ]);

        return back()->with('success', 'Category updated successfully');
    }

    // ================= SOFT DELETE =================
    public function destroy($id)
    {
        $category = BlogCategory::findOrFail($id);

        $category->delete(); // soft delete

        return back()->with('success', 'Category deleted successfully');
    }


    // ================= RESTORE =================
    public function restore($id)
    {
        $category = BlogCategory::onlyTrashed()->findOrFail($id);

        $category->restore();

        return back()->with('success', 'Category restored successfully');
    }

    // ================= FORCE DELETE =================
    public function forceDelete($id)
    {
        $category = BlogCategory::onlyTrashed()->findOrFail($id);

        $category->forceDelete();

        return back()->with('success', 'Category permanently deleted');
    }
}
