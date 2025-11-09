<?php

namespace Database\Seeders;

use App\Models\Province;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProvinceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Province::insert(
            [
                ['name' => 'Otro'],
                ['name' => 'Ahuachapán'],
                ['name' => 'Santa Ana'],
                ['name' => 'Sonsonate'],
                ['name' => 'Chalatenango'],
                ['name' => 'La Libertad'],
                ['name' => 'San Salvador'],
                ['name' => 'Cuscatlán'],
                ['name' => 'La Paz'],
                ['name' => 'Cabañas'],
                ['name' => 'San Vicente'],
                ['name' => 'Usulután'],
                ['name' => 'San Miguel'],
                ['name' => 'Morazán'],
                ['name' => 'La Unión']
            ]
        );
    }
}
