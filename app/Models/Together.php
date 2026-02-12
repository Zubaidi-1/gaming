<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Together extends Model
{
    /** @use HasFactory<\Database\Factories\TogetherFactory> */
    use HasFactory;
    protected $fillable = [
        'game_name',
        'description',
        'platform',
        'contact_info',
        'user_id',
        'scheduled_time',
        'players_wanted',
        'players_joined',
        'is_public',
        'group_name',
    ];
}
