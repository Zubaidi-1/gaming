<?php

namespace App\Console\Commands;

use App\Models\Deals;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class UpdateCheapsharkDeals extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'fetch:update-cheapshark-deals';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $response = Http::get('https://www.cheapshark.com/api/1.0/deals?storeID=1&upperPrice=15');
        $deals = $response->json();
        foreach ($deals as $deal) {
            Deals::updateOrCreate(
                ['dealID' => $deal['dealID']],
                [
                    'title' => $deal['title'],
                    'storeID' => $deal['storeID'],
                    'gameID' => $deal['gameID'],
                    'sale_price' => $deal['salePrice'],
                    'normal_price' => $deal['normalPrice'],
                    'isOnSale' => $deal['isOnSale'],
                    'savings' => $deal['savings'],
                    'steam_rating' => $deal['steamRatingText'],
                    'thumb' => $deal['thumb'],
                    "deal_rating" => $deal['dealRating']
                ]
            );
        }
    }
}
