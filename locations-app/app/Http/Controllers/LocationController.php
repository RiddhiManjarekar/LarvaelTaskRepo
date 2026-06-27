<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Location;

class LocationController extends Controller
{
    //For Admin
    public function index()
    {
        $locations = Location::with('user')
            ->latest()
            ->get();

        return response()->json($locations);
    }

    public function getLocationById($id)
    {
        $location = Location::with('user')->find($id);

        if (!$location) {
            return response()->json([
                'message' => 'Location Not Found'
            ], 404);
        }

        return response()->json($location);
    }

    //For Vendors
    public function addLocations(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string'
        ]);
        $vendorId = Auth::id();
        $validated['user_id'] = $vendorId;

        $location = Location::create($validated);

        return response()->json([
            'message' => 'Location Added Successfully',
            'location' => $location
        ], 201);
    }


    public function getVendorLocations()
    {
        $vendorId = Auth::id();
        $locations = Location::where('user_id', $vendorId)
            ->latest()
            ->get();

        return response()->json($locations);
    }


    public function updateLocation(Request $request, $id)
    {
        $vendorId = Auth::id();
        $location = Location::where('id', $id)
            ->where('user_id', $vendorId)
            ->first();

        if (!$location) {
            return response()->json([
                'message' => 'Location Not Found'
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string'
        ]);

        $location->update($validated);

        return response()->json([
            'message' => 'Location Updated',
            'location' => $location
        ]);
    }


    public function deleteLocation($id)
    {
        $vendorId = Auth::id();
        $location = Location::where('id', $id)
            ->where('user_id', $vendorId)
            ->first();

        if (!$location) {
            return response()->json([
                'message' => 'Location Not Found'
            ], 404);
        }

        $location->delete();

        return response()->json([
            'message' => 'Location Deleted'
        ]);
    }

}
