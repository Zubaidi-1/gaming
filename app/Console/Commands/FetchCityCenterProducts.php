<?php

namespace App\Console\Commands;

use App\Models\ProductStaging;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class FetchCityCenterProducts extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'fetch:citycenter-products';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Fetch citycenter products (sitemap) from Node service';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Fetching citycenter products from Node service...');
        // ! CityCenter Product Staging, we get the data from the sitemap and store it in the database, then scrap individual product details.
        $response = Http::get('http://localhost:3000/api/scrape-citycenter-sitemap')->throw()->json();
        $this->info('Fetched products: ' . count($response));
        // ! Store the products in the database
        foreach ($response as $product) {
            ProductStaging::create([
                'url' => $product['url'] ?? null,
            ]);
        }
    }
}
