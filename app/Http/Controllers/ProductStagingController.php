<?php

namespace App\Http\Controllers;

use App\Models\ProductStaging;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ProductStagingController extends Controller
{
    public function index()
    {
        // --- IGNORE ---
    }

    public function store(Request $request)
    {
        // ! CityCenter Product Staging, we get the data from the sitemap and store it in the database, then scrap individual product details.
        $response = Http::get('http://localhost:3000/api/scrape-citycenter-sitemap')->throw()->json();
    }
}
