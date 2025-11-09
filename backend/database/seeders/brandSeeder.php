<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class brandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Brand::insert(
            [
                ['name' => 'Lays'],     // 1
                ['name' => 'Doritos'],  // 2
                ['name' => 'Cheetos'],  // 3
                ['name' => 'Pringles'], // 4
                ['name' => 'Fritos'],   // 5
                ['name' => 'Takis'],    // 6
                ['name' => 'Sabritas'], // 7
            ]
        );
    }
}
