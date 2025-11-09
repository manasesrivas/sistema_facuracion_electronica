<?php

namespace App\Http\Controllers;

use App\Models\Municipality;
use Illuminate\Http\Request;

class MunicipalityController extends Controller
{
    public function create(Request $request){
        Municipality::create($request->name);
        return response()->json([
            'status', 200
        ]);
    }
}
