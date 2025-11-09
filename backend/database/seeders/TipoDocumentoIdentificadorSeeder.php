<?php

namespace Database\Seeders;

use App\Models\TipoDocumentoIdentificador;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TipoDocumentoIdentificadorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        TipoDocumentoIdentificador::insert(
            [
                [
                    'code' => '36',
                    'name' => 'NIT'
                ],
                [
                    'code' => '13',
                    'name' => 'DUI'
                ],
                [
                    'code' => '37',
                    'name' => 'Otro'
                ],
                [
                    'code' => '03',
                    'name' => 'Pasaporte'
                ],
                [
                    'code' => '02',
                    'name' => 'Carnet de Residente'
                ]

            ]
        );
    }
}
