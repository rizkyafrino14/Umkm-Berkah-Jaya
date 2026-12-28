<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ResellerInquiry;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ResellerInquiryController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'business_name' => ['nullable', 'string', 'max:120'],
            'phone' => ['required', 'string', 'regex:/^[0-9]{10,20}$/'],
            'email' => ['nullable', 'email', 'max:120'],
            'city' => ['required', 'string', 'max:120'],
            'estimated_volume' => ['required', 'string', 'max:120'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $inquiry = ResellerInquiry::create([
            ...$validated,
            'status' => 'Baru',
        ]);

        return response()->json([
            'message' => 'Inquiry reseller berhasil dikirim.',
            'data' => $inquiry,
        ], 201);
    }

    public function adminIndex()
    {
        $inquiries = ResellerInquiry::orderByDesc('id')->get();

        return response()->json(['data' => $inquiries]);
    }

    public function updateStatus(Request $request, ResellerInquiry $resellerInquiry)
    {
        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(ResellerInquiry::STATUSES)],
        ]);

        $resellerInquiry->update(['status' => $validated['status']]);

        return response()->json(['data' => $resellerInquiry->fresh()]);
    }
}
