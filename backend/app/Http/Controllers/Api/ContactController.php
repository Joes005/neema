<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    /**
     * Store a new inquiry and send notification email to studio@luvelleinteriors.com.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:50',
            'email' => 'required|email|max:255',
            'location' => 'nullable|string|max:255',
            'projectScope' => 'nullable|string|max:255',
            'budgetRange' => 'nullable|string|max:255',
            'message' => 'nullable|string|max:5000',
            'source' => 'nullable|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Please check the required fields and try again.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        $inquiry = Inquiry::create([
            'name' => $data['name'],
            'phone' => $data['phone'],
            'email' => $data['email'],
            'location' => $data['location'] ?? null,
            'project_scope' => $data['projectScope'] ?? null,
            'budget_range' => $data['budgetRange'] ?? null,
            'message' => $data['message'] ?? null,
            'source' => $data['source'] ?? 'contact_page',
        ]);

        $recipient = env('MAIL_TO_ADDRESS', 'studio@luvelleinteriors.com');

        try {
            Mail::to($recipient)->send(new InquiryReceived($inquiry));
        } catch (\Throwable $e) {
            Log::error('Failed to send inquiry email: ' . $e->getMessage(), [
                'inquiry_id' => $inquiry->id,
                'recipient' => $recipient,
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Your inquiry was saved, but email delivery failed. Please verify SMTP settings or contact us directly at studio@luvelleinteriors.com.',
            ], 500);
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you. Your inquiry has been sent to our studio.',
            'data' => [
                'id' => $inquiry->id,
            ],
        ], 201);
    }
}
