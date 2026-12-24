<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::orderByDesc('unggulan')
            ->orderBy('id')
            ->get();

        return response()->json(['data' => $products]);
    }

    public function adminIndex()
    {
        $products = Product::orderByDesc('id')->get();

        return response()->json(['data' => $products]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:120'],
            'kategori' => ['required', 'string', 'max:40'],
            'isi' => ['required', 'integer', 'min:1'],
            'harga' => ['required', 'integer', 'min:0'],
            'tebal' => ['nullable', 'string', 'max:40'],
            'cocok' => ['nullable', 'string', 'max:120'],
            'ket' => ['nullable', 'string', 'max:500'],
            'foto' => ['nullable', 'string', 'max:120'],
            'is_available' => ['sometimes', 'boolean'],
            'unggulan' => ['sometimes', 'boolean'],
        ]);

        $baseSlug = Str::slug($validated['nama']);
        $slug = $baseSlug;
        $i = 1;
        while (Product::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }

        $product = Product::create([
            ...$validated,
            'slug' => $slug,
            'is_available' => $validated['is_available'] ?? true,
            'unggulan' => $validated['unggulan'] ?? false,
        ]);

        return response()->json(['data' => $product], 201);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:120'],
            'kategori' => ['required', 'string', 'max:40'],
            'isi' => ['required', 'integer', 'min:1'],
            'harga' => ['required', 'integer', 'min:0'],
            'tebal' => ['nullable', 'string', 'max:40'],
            'cocok' => ['nullable', 'string', 'max:120'],
            'ket' => ['nullable', 'string', 'max:500'],
            'foto' => ['nullable', 'string', 'max:120'],
            'is_available' => ['sometimes', 'boolean'],
            'unggulan' => ['sometimes', 'boolean'],
        ]);

        $product->update($validated);

        return response()->json(['data' => $product->fresh()]);
    }

    public function toggleStock(Product $product)
    {
        $product->update([
            'is_available' => ! $product->is_available,
        ]);

        return response()->json(['data' => $product->fresh()]);
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json(['message' => 'Produk berhasil dihapus.']);
    }
}
