<?php

namespace App\Http\Controllers;

use App\Models\Municipality;
use Illuminate\Http\Request;

class Municipalities extends Controller
{
    public function index(){
        return response()->json(Municipality::all());
    }

    public function store(Request $request){
        $municipality = Municipality::create($request->all());
        return response()->json($municipality, 200);
    }
}
