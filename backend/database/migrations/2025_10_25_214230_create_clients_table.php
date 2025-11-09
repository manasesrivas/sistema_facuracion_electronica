<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('nrc');
            $table->string('nit');
            $table->string('dui');
            $table->string('province_id');      // departamento
            $table->string('address_complement');
            $table->string('municipality_id');  // municipio
            $table->string('phoneNumber');
            $table->string('email');
            $table->string('business_activity');
            // $table->integer('client_type_id');
            $table->integer('tipo_documento_idenficicador_id');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
