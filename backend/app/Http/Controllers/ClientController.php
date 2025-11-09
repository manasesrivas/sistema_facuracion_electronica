<?php

namespace App\Http\Controllers;

use App\Models\BusinessActivity;
use App\Models\Client;
use App\Models\ClientType;
use App\Models\District;
use App\Models\Municipality;
use App\Models\Province;
use Illuminate\Http\Request;

class ClientController extends Controller
{
      public function index(){
        $clients = Client::all();

        if($clients->isEmpty()){
            $data = [
                'message' => 'no hay clientes',
                'status' => 200
            ];
            return response()->json($data, 200);
        }
        return response()->json($clients, 200);
    }

    
    public function store(Request $request){
        
        $client = Client::create($request->all());
        
        if(!$client){
            $data = [
                'message' => 'error al guardar el producto', 
                'status' => 500
            ];
            return response()->json($data, 500);
        }
    }

    public function show($id){
        return response()->json(Client::findOrFail($id));
    }

    public function update(Request $request, $id){
        Client::findOrFail($id)->update($request->all());
        return response()->json(200);
    }

    public function getByName($name){
        $client = Client::select('name', 'id')->where('name', 'like', '%'.$name.'%')->get();
        return response()->json(
            $client,
            200
        );
    }
}
