<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DealStore extends Model
{
    /** @use HasFactory<\Database\Factories\DealStoreFactory> */
    use HasFactory;
    protected $fillable = [
        'storeID',
        'storeName',
        'isActive',
        'logo'
    ];
}
