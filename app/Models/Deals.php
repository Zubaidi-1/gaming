<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Deals extends Model
{
    /** @use HasFactory<\Database\Factories\DealsFactory> */
    use HasFactory;
    protected $fillable = [
        'title',
        'dealID',
        'storeID',
        'gameID',
        'sale_price',
        'normal_price',
        'isOnSale',
        'savings',
        'steam_rating',
        'thumb',
        "deal_rating"
    ];
}
