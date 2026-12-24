<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('nama');
            $table->string('kategori')->default('kulit_dimsum');
            $table->unsignedInteger('isi')->default(40);
            $table->unsignedInteger('harga');
            $table->string('tebal')->nullable();
            $table->string('cocok')->nullable();
            $table->text('ket')->nullable();
            $table->string('foto')->nullable();
            $table->boolean('is_available')->default(true);
            $table->boolean('unggulan')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
