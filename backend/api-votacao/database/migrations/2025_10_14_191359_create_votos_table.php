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
        Schema::create('votos', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('chamado_id')->index();
            $table->bigInteger('user_id')->index();
            $table->enum('tipo', ['pro', 'contra']);

            $table->foreign('chamado_id')->references('id')->on('chamados')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users');
            $table->unique(['chamado_id', 'user_id']);
            $table->index(['chamado_id', 'user_id']);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('votos');
    }
};
