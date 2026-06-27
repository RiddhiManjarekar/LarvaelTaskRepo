<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LocationController;


Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::middleware('role:vendor')->group(function () {
        Route::post('/locations', [LocationController::class, 'addLocations']);
        Route::get('/vendor-locations', [LocationController::class, 'getVendorLocations']);
        Route::put('/locations/{id}', [LocationController::class, 'updateLocation']);
        Route::delete('/locations/{id}', [LocationController::class, 'deleteLocation']);
    });

    // Admin Routes
    Route::middleware('role:admin')->group(function () {
        Route::get('/locations', [LocationController::class, 'index']);
        Route::get('/locations/{id}', [LocationController::class, 'getLocationById']);
    });

});