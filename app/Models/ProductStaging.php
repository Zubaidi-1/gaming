<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductStaging extends Model
{
    protected $fillable = [
        'title',
        'url',
        'image_url',
    ];
}
