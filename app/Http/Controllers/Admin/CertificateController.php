<?php

namespace App\Http\Controllers\Admin;

use App\Models\Certifcation;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;


class CertificateController extends Controller
{
       /* ================= LISTING ================= */
  public function index(Request $request)
{
    $search = $request->search;
    $from_date = $request->from_date;
    $to_date = $request->to_date;
    $showTrash = $request->show_trash;

    $certifications = Certifcation::query()

        ->when($showTrash, function ($query) {
            $query->onlyTrashed();
        })

        ->when($search, function ($query) use ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('cert_name', 'like', "%{$search}%");
            });
        })

        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/Certificate', [
        'certifications' => $certifications,
        'filters' => [
            'search' => $search,
            'show_trash' => (bool) $showTrash,
        ],
    ]);
}


    /* ================= STORE ================= */
  public function store(Request $request)
{
         $request->validate([
            'cert_name' => 'required|string|max:255',
            'image' => 'nullable|image|max:2048',
        ]);
    try {

   
        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('certificates', 'public');
        }

        Certifcation::create([
            'cert_name' => $request->cert_name,
            'image' => $imagePath,
        ]);

        return redirect()->route('admin.certificate')
            ->with('success', 'Certificate created successfully');

    } catch (\Exception $e) {
        return back()->with('error', $e->getMessage());
    }
}

    /* ================= UPDATE ================= */
    public function update(Request $request, $id)
    {
        try {
            $certificate = Certifcation::findOrFail($id);

          $request->validate([
            'cert_name' => 'required|string|max:255',
            'image' => 'nullable|image|max:2048',
        ]);

            $imagePath = $certificate->image;

            if ($request->hasFile('image')) {

                // delete old image
                if ($certificate->image) {
                    Storage::disk('public')->delete($certificate->image);
                }

                $imagePath = $request->file('image')->store('certificates', 'public');
            }

            $certificate->update([
                'cert_name' => $request->cert_name,
                'image' => $imagePath,
            ]);

            return redirect()->route('admin.certificate')
                ->with('success', 'Certificate updated successfully');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }


    /* ================= SOFT DELETE ================= */
    public function destroy($id)
    {
        try {
           Certifcation::findOrFail($id)->delete();

            return redirect()->route('admin.certificate')
                ->with('success', 'Certificate moved to trash');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= RESTORE ================= */
    public function restore($id)
    {
        try {
          Certifcation::withTrashed()->findOrFail($id)->restore();

          return redirect()->route('admin.certificate')
          ->with('success', 'Certificate restored successfully');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /* ================= FORCE DELETE ================= */
    public function forceDelete($id)
    {
        try {
            $certificate = Certifcation::withTrashed()->findOrFail($id);

           if ($certificate->image) {
                Storage::disk('public')->delete($certificate->image);
            }

           $certificate->forceDelete();

           return redirect()->route('admin.certificate')
          ->with('success', 'Certificate permanently deleted');

        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
