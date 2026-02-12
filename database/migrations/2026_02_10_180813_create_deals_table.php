<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('deals', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('title');
            $table->string('dealID');
            $table->string('storeID');
            $table->string('gameID');
            $table->string('sale_price');
            $table->string('normal_price');
            $table->string('isOnSale');
            $table->string('savings');
            $table->string('steam_rating');
            $table->string('thumb');
            $table->string("deal_rating");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('deals');
    }
};
