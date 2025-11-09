<?php

namespace Database\Seeders;

use App\Models\UnitMeasurement;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UnitMeasurementSeed extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        UnitMeasurement::insert(
            [
                ['name' => 'metro'],
                ['name' => 'Yarda 1'],
                ['name' => 'milímetro'],
                ['name' => 'kilómetro cuadrado'],
                ['name' => 'Hectárea'],
                ['name' => 'metro cuadrado'],
                ['name' => 'Vara cuadrada 2'],
                ['name' => 'metro cúbico'],
                ['name' => 'Barril 3'],
                ['name' => 'Galón 1, 4'],
                ['name' => 'Litro'],
                ['name' => 'Botella '],
                ['name' => 'Mililitro'],
                ['name' => 'Tonelada'],
                ['name' => 'Quintal 1'],
                ['name' => 'Arroba 1'],
                ['name' => 'Kilogramo'],
                ['name' => 'Libra 1'],
                ['name' => 'Onza troy 5'],
                ['name' => 'Onza 1'],
                ['name' => 'Gramo'],
                ['name' => 'Miligramo'],
                ['name' => 'Megawatt'],
                ['name' => 'Kilowatt'],
                ['name' => 'Watt'],
                ['name' => 'Megavoltio-amperio'],
                ['name' => 'Kilovoltio-amperio'],
                ['name' => 'Voltio-amperio'],
                ['name' => 'Gigawatt-hora'],
                ['name' => 'Megawatt-hora'],
                ['name' => 'Kilowatt-hora'],
                ['name' => 'Watt-hora'],
                ['name' => 'Kilovoltio'],
                ['name' => 'Voltio'],
                ['name' => 'Millar'],
                ['name' => 'Medio millar'],
                ['name' => 'Ciento'],
                ['name' => 'Docena'],
                ['name' => 'Unidad'],
                ['name' => 'Otra 6']

            ]
        );
    }
}
