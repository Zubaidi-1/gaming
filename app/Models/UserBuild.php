<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserBuild extends Model
{
    /** @use HasFactory<\Database\Factories\UserBuildFactory> */
    use HasFactory;
    protected $fillable = [
        'user_id',
        'cpu',
        'gpu',
        'ram',
        'storage',
    ];
}
