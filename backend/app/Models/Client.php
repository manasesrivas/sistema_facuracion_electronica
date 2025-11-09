<?php

namespace App\Models;

use App\Http\Controllers\BusinessActivityController;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Symfony\Component\CssSelector\Node\FunctionNode;

class Client extends Model
{
    use HasFactory;
    protected $guarded = [];

    public function provincia(){
        return $this->hasOne(Province::class);
    }

    public Function municipality(){
        return $this->hasOne(Municipality::class);
    }

    // public function businessActivity(){
    //     return $this->hasOne(BusinessActivity::class);
    // }

    public function clientType(){
        return $this->hasOne(ClientType::class);
    }

    public function tipoDocumentoIdentificador(){
        return $this->hasOne(TipoDocumentoIdentificador::class);
    }
}

