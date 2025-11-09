<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\Municipalities;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProvinceController;
use App\Models\Province;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/create', [AuthController::class, 'createUser']);
Route::post('/login', [AuthController::class, 'loginUser']);

Route::get('/products', [ProductController::class, "index"]);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::post('/products', [ProductController::class, "store"]);
Route::put('/products/{id}', [ProductController::class, "update"]);

Route::get('/products/getByName/{name}', [ProductController::class, "getByName"]);

Route::delete('/products/{id}', [ProductController::class, "delete"]);

Route::get('/clients', [ClientController::class, 'index']);
Route::post('/clients', [ClientController::class, 'store']);
Route::get('/clients/{id}', [ClientController::class, 'show']);
Route::put('/clients/{id}', [ClientController::class, 'update']);
Route::get('/clients/getByName/{name}', [ClientController::class, 'getByName']);



Route::get('/categories', [CategoryController::class, 'index']);

Route::get('/brands', [BrandController::class, 'index']);

Route::get('/municipalities', [Municipalities::class, 'index']);
Route::post('/municipalities', [Municipalities::class, 'store']);