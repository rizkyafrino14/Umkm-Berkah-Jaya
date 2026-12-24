<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ResellerInquiry extends Model
{
    use HasFactory;

    public const STATUSES = [
        'Baru',
        'Dihubungi',
        'Selesai',
    ];

    protected $fillable = [
        'name',
        'business_name',
        'phone',
        'email',
        'city',
        'estimated_volume',
        'message',
        'status',
    ];
}
