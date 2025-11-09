<?php

namespace Database\Seeders;

use App\Models\ClientType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class clientTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ClientType::create(
            [
                ['name' => 'Juridica'],
                ['name' => 'Persona naturales'],
                ['name' => 'Clientes varios'],
                ['name' => 'Contribuyente'],
                ['name' => 'Gobierno'],
            ]
        );
    }
}
