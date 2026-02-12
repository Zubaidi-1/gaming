<?php

namespace Database\Seeders;

use App\Models\Retailer;
use App\Models\User;
use App\Models\UserBuild;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        //    Retailer::factory()->create([
        //     'name' => 'CityCenter',
        //     'website' => 'https://citycenter.jo',
        //     'sitemap_url' => 'https://citycenter.jo/sitemap.xml',
        //     'has_sitemap' => true,
        // ]);

        UserBuild::factory()->create([
            'user_id' => 3,
            'cpu' => 'Intel Core i9-13900K',
            'gpu' => 'NVIDIA GeForce RTX 4090',
            'ram' => '32GB DDR5',
            'storage' => '1TB NVMe SSD',
        ]);
    }
}
