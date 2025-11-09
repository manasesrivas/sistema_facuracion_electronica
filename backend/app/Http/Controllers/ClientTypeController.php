<?php

namespace App\Http\Controllers;

use App\Models\ClientType;
use Illuminate\Http\Request;

class ClientTypeController extends Controller
{
    public function create(Request $request){
        ClientType::create($request->name);
        return response()->json([
            'status' => 200
        ]);
    }
}
