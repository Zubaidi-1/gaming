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
        Schema::create('togethers', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('game_name');
            $table->string('group_name');
            $table->string('description');
            $table->string('platform');
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->dateTime('scheduled_time');
            $table->integer('players_wanted');
            $table->integer('players_joined')->default(0);
            $table->boolean('is_public')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('togethers');
    }
};
