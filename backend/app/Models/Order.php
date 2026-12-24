<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model
{
    use HasFactory;

    public const STATUSES = [
        'Menunggu Konfirmasi',
        'Diproses',
        'Siap Dikirim/Diambil',
        'Selesai',
    ];

    protected $fillable = [
        'order_code',
        'product_id',
        'product_name',
        'customer_name',
        'phone',
        'address',
        'quantity',
        'unit_price',
        'total_price',
        'notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'unit_price' => 'integer',
            'total_price' => 'integer',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public static function generateCode(): string
    {
        $lastId = (int) static::max('id');
        $next = $lastId + 1;
        do {
            $code = 'BJ-' . str_pad((string) $next, 3, '0', STR_PAD_LEFT);
            $next++;
        } while (static::where('order_code', $code)->exists());

        return $code;
    }
}
