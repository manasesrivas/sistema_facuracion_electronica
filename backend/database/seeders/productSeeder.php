<?php

namespace Database\Seeders;

use App\Models\Product;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class productSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */

    public function run(): void
    {   
        $start = Carbon::createFromFormat('Y-m-d', '2024-01-01');
        $end = Carbon::createFromFormat('Y-m-d', '2025-9-31');
        $expiry_date = Carbon::createFromTimestamp(Carbon::createFromFormat('Y-m-d', '2027-8-20')->timestamp);
        Product::create([
            'name' => 'Clasicas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 1,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'BBQ',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 1,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Queso',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 1,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Sal y Limon',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 1,
            'category_id' => 1
        ]);

        Product::create([
            'name' => 'Horneadas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 1,
            'category_id' => 1
        ]);

        Product::create([
            'name' => 'Nacho Cheese',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 2,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Cool Ranch',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 2,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Dinamita (chile, limon, fuego)',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 2,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Queso',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 2,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Tapatio',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 2,
            'category_id' => 1
        ]);

        Product::create([
            'name' => 'Crunchy',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 3,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Flaming Hot',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 3,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Bolitas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 3,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Plomitas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 3,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Jalapeno',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 3,
            'category_id' => 1
        ]);

        Product::create([
            'name' => 'Original',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 4,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Sour Cream & Onion',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 4,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'BBQ',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 4,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Cheddar Cheese',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 4,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Pizza',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 4,
            'category_id' => 1
        ]);
        
        Product::create([
            'name' => 'Clasicos de Maiz',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 5,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'BBQ',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 5,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Chili Cheese',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 5,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Natural',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 5,
            'category_id' => 1
        ]);

        Product::create([
            'name' => 'Fuego',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 6,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Nitro',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 6,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Crunshy Fajita',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 6,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Guacamole',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 6,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Blue Heat',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 6,
            'category_id' => 1
        ]);


        Product::create([
            'name' => 'Clasicas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 7,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Adobadas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 7,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Queso',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 7,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Onduladas',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 7,
            'category_id' => 1
        ]);
        Product::create([
            'name' => 'Chips',
            'unit_measurement' => 'gr',
            'quantity' => 20,
            'price' => 25,
            'date_added' => Carbon::createFromTimestamp(rand($start->timestamp, $end->timestamp)),
            'stock' => 12,
            'expiry_date' => $expiry_date,
            'brand_id' => 7,
            'category_id' => 1
        ]);

    }
}
