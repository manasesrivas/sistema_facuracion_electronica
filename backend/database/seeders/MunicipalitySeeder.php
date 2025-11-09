<?php

namespace Database\Seeders;

use App\Models\Municipality;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MunicipalitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Municipality::insert(
            [
                ['name' => 'Otro'],
                ['name' => 'AHUACHAPAN NORTE'],
                ['name' => 'AHUACHAPAN CENTRO'],
                ['name' => 'AHUACHAPAN SUR'],
                ['name' => 'SANTA ANA NORTE'],
                ['name' => 'SANTA ANA CENTRO'],
                ['name' => 'SANTA ANA ESTE'],
                ['name' => 'SANTA ANA OESTE'],
                ['name' => 'SONSONATE NORTE'],
                ['name' => 'SONSONATE CENTRO'],
                ['name' => 'SONSONATE ESTE'],
                ['name' => 'SONSONATE OESTE'],
                ['name' => 'CHALATENANGO NORTE'],
                ['name' => 'CHALATENANGO CENTRO'],
                ['name' => 'CHALATENANGO SUR'],
                ['name' => 'LA LIBERTAD NORTE'],
                ['name' => 'LA LIBERTAD CENTRO'],
                ['name' => 'LA LIBERTAD OESTE'],
                ['name' => 'LA LIBERTAD ESTE'],
                ['name' => 'LA LIBERTAD COSTA'],
                ['name' => 'LA LIBERTAD SUR'],
                ['name' => 'SAN SALVADOR NORTE'],
                ['name' => 'SAN SALVADOR OESTE'],
                ['name' => 'SAN SALVADOR ESTE'],
                ['name' => 'SAN SALVADOR CENTRO'],
                ['name' => 'SAN SALVADOR SUR'],
                ['name' => 'CUSCATLAN NORTE'],
                ['name' => 'CUSCATLAN SUR'],
                ['name' => 'LA PAZ OESTE'],
                ['name' => 'LA PAZ CENTRO'],
                ['name' => 'LA PAZ ESTE'],
                ['name' => 'CABAÑAS OESTE'],
                ['name' => 'CABAÑAS ESTE'],
                ['name' => 'SAN VICENTE NORTE'],
                ['name' => 'SAN VICENTE SUR'],
                ['name' => 'USULUTAN NORTE'],
                ['name' => 'USULUTAN ESTE'],
                ['name' => 'USULUTAN OESTE'],
                ['name' => 'SAN MIGUEL NORTE'],
                ['name' => 'SAN MIGUEL CENTRO'],
                ['name' => 'SAN MIGUEL OESTE'],
                ['name' => 'MORAZAN NORTE'],
                ['name' => 'MORAZAN SUR'],
                ['name' => 'LA UNION NORTE'],
                ['name' => 'LA UNION SUR']

            ]
        );
    }
}
