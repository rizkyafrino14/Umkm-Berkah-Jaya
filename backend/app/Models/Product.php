<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'nama',
        'kategori',
        'isi',
        'harga',
        'tebal',
        'cocok',
        'ket',
        'foto',
        'is_available',
        'unggulan',
    ];

    protected function casts(): array
    {
        return [
            'isi' => 'integer',
            'harga' => 'integer',
            'is_available' => 'boolean',
            'unggulan' => 'boolean',
        ];
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
