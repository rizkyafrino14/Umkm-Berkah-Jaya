<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /** Seed the Berkah Jaya catalog currently represented by the website. */
    public function run(): void
    {
        $products = [
            [
                'slug' => 'kulit-bulat-7cm',
                'nama' => 'Kulit Bulat 7 cm',
                'kategori' => 'kulit_dimsum',
                'isi' => 50,
                'harga' => 9000,
                'tebal' => '± 0,5 mm',
                'cocok' => 'Siomay mini',
                'ket' => 'Ukuran sekali suap, pas untuk jualan porsian.',
                'foto' => 'kulit-bulat-kecil',
                'is_available' => true,
                'unggulan' => false,
            ],
            [
                'slug' => 'kulit-bulat-8-5cm',
                'nama' => 'Kulit Bulat 8,5 cm',
                'kategori' => 'kulit_dimsum',
                'isi' => 40,
                'harga' => 10000,
                'tebal' => '± 0,6 mm',
                'cocok' => 'Dimsum ayam & udang',
                'ket' => 'Ukuran serbaguna, paling gampang dibentuk.',
                'foto' => 'kulit-bulat',
                'is_available' => true,
                'unggulan' => true,
            ],
            [
                'slug' => 'kulit-kotak-9cm',
                'nama' => 'Kulit Kotak 9 cm',
                'kategori' => 'kulit_dimsum',
                'isi' => 40,
                'harga' => 11000,
                'tebal' => '± 0,6 mm',
                'cocok' => 'Pangsit & dimsum mentai',
                'ket' => 'Bentuk kotak untuk lipatan yang lebih bervariasi.',
                'foto' => 'kulit-kotak',
                'is_available' => true,
                'unggulan' => false,
            ],
            [
                'slug' => 'kulit-lumpia-reguler',
                'nama' => 'Kulit Lumpia Reguler',
                'kategori' => 'kulit_lumpia',
                'isi' => 50,
                'harga' => 12000,
                'tebal' => 'Tipis lentur',
                'cocok' => 'Lumpia Semarang & piscok',
                'ket' => 'Renyah saat digoreng dan tidak mudah sobek saat digulung.',
                'foto' => null,
                'is_available' => true,
                'unggulan' => false,
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(['slug' => $product['slug']], $product);
        }
    }
}
