<?php

namespace App\Console\Commands;

use App\Models\DealStore;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class GetCheapSharkStoreInfo extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'fetch:get-cheap-shark-store-info';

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
        $response = Http::get('https://www.cheapshark.com/api/1.0/stores');
        $stores = $response->json();
        foreach ($stores as $store) {
            DealStore::updateOrCreate(
                ['storeID' => $store['storeID']],
                [
                    'storeName' => $store['storeName'],
                    'isActive' => $store['isActive'],
                    'logo' => $store['images']['logo']
                ]
            );
        }
    }
}
