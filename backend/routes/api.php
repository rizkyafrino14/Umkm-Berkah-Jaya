<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ResellerInquiryController;
use Illuminate\Support\Facades\Route;

// Endpoint publik
Route::get('/products', [ProductController::class, 'index']);
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/orders/track/{code}', [OrderController::class, 'track']);
Route::post('/reseller-inquiries', [ResellerInquiryController::class, 'store']);

// Login Admin
Route::post('/admin/login', [AuthController::class, 'login']);

// Endpoint Admin (terproteksi Sanctum)
Route::prefix('admin')->middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/products', [ProductController::class, 'adminIndex']);
    Route::post('/products', [ProductController::class, 'store']);
    Route::put('/products/{product}', [ProductController::class, 'update']);
    Route::patch('/products/{product}/toggle-stock', [ProductController::class, 'toggleStock']);
    Route::delete('/products/{product}', [ProductController::class, 'destroy']);

    Route::get('/orders', [OrderController::class, 'adminIndex']);
    Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus']);

    Route::get('/reseller-inquiries', [ResellerInquiryController::class, 'adminIndex']);
    Route::patch('/reseller-inquiries/{resellerInquiry}/status', [ResellerInquiryController::class, 'updateStatus']);
});
