<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'customer_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30'],
            'address' => ['required', 'string', 'max:500'],
            'quantity' => ['required', 'integer', 'min:1', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $product = Product::findOrFail($validated['product_id']);

        if (! $product->is_available) {
            return response()->json([
                'message' => 'Maaf, stok produk ini sedang habis.',
            ], 422);
        }

        $totalPrice = $product->harga * $validated['quantity'];

        $order = Order::create([
            'order_code' => Order::generateCode(),
            'product_id' => $product->id,
            'product_name' => $product->nama,
            'customer_name' => $validated['customer_name'],
            'phone' => $validated['phone'],
            'address' => $validated['address'],
            'quantity' => $validated['quantity'],
            'unit_price' => $product->harga,
            'total_price' => $totalPrice,
            'notes' => $validated['notes'] ?? null,
            'status' => 'Menunggu Konfirmasi',
        ]);

        $waNumber = config('services.whatsapp.number', '6285191333190');
        $formattedTotal = 'Rp' . number_format($totalPrice, 0, ',', '.');
        $message = implode("\n", [
            "Halo Berkah Jaya, saya ingin konfirmasi pesanan:",
            "Kode Pesanan: {$order->order_code}",
            "Nama: {$order->customer_name}",
            "No. HP: {$order->phone}",
            "Produk: {$order->product_name}",
            "Jumlah: {$order->quantity} pak",
            "Total: {$formattedTotal}",
            "Alamat: {$order->address}",
            $order->notes ? "Catatan: {$order->notes}" : null,
        ]);
        $whatsappUrl = 'https://wa.me/' . $waNumber . '?text=' . rawurlencode($message);

        return response()->json([
            'message' => 'Pesanan berhasil disimpan.',
            'data' => $order,
            'whatsapp_url' => $whatsappUrl,
        ], 201);
    }

    public function track(string $code)
    {
        $order = Order::where('order_code', strtoupper(trim($code)))->first();

        if (! $order) {
            return response()->json([
                'message' => 'Kode pesanan tidak ditemukan. Periksa kembali kode Anda (contoh: BJ-001).',
            ], 404);
        }

        return response()->json([
            'data' => [
                'order_code' => $order->order_code,
                'product_name' => $order->product_name,
                'customer_name' => $order->customer_name,
                'address' => $order->address,
                'quantity' => $order->quantity,
                'total_price' => $order->total_price,
                'status' => $order->status,
                'created_at' => $order->created_at,
            ],
        ]);
    }

    public function adminIndex(Request $request)
    {
        $query = Order::orderByDesc('id');

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        return response()->json(['data' => $query->get()]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(Order::STATUSES)],
        ]);

        $order->update(['status' => $validated['status']]);

        return response()->json(['data' => $order->fresh()]);
    }
}
