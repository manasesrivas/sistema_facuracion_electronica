<?php

namespace App\Http\Controllers;

use App\Models\BusinessActivity;
use Illuminate\Http\Request;

class BusinessActivityController extends Controller
{
    public function create(Request $request){
        BusinessActivity::create($request->name);
        return response()->json([
            'status' => 200
        ]);
    }
}
