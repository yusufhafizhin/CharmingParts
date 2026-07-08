<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Smartphone Pro',
                'category' => 'Electronics',
                'price' => 4999000,
                'stock' => 25,
                'icon' => 'smartphone.png',
                'image' => 'smartphone.jpg',
                'description' => 'Smartphone terbaru dengan kamera 108MP dan baterai 5000mAh',
                'specs' => ['ram' => '8GB', 'storage' => '256GB', 'camera' => '108MP', 'battery' => '5000mAh'],
                'is_active' => true,
            ],
            // ... produk lainnya dengan format array
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}