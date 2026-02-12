<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Retailer extends Model
{
    /** @use HasFactory<\Database\Factories\RetailerFactory> */
    use HasFactory;
    protected $fillable = [
        'name',
        'website',
        'contact_email',
        'contact_phone',
        'has_sitemap',
        'sitemap_url',
    ];
}
