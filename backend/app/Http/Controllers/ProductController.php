<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
        public function index(){
        $products = Product::with('brand')->get();
        
        if($products->isEmpty()){
            $data = [
                'message' => 'No hay productos',
                'status' => 200
            ];
            return response()->json($data, 200);
        }
        return response()->json($products, 200);


    }

    public function show($id){
        $product = Product::with(['brand', 'category'])->findOrFail($id);
        return response()->json($product);
    }

    public function store(Request $request){
        $product = Product::create($request->all());

        if(!$product){
            $data = [
                'message' => 'error al guardar el producto', 
                'status' => 500
            ];
            return response()->json($data, 500);
        }

        return response()->json(['message' => 'todo bien', 'status' => 201]);
    }

    public function update(Request $request, $id){
        Product::findOrFail($id)->update($request->all());
        return response()->json(['message' => 'todo bien', 'status' => 201]);
    }

    public function delete($id){
        Product::findOrFail($id)->delete();
        return response()->json(['message' => 'todo sale bien', 'status' => 200]);
    }

    public function getByName($name){
        $product = Product::select('name', 'id')->where('name', 'like', '%'.$name.'%')->get();
        return response()->json(
            $product,
            200
        );
    }
    
}
