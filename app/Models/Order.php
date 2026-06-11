<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Order extends Model
{
    protected $guarded = [];

     // AUTO GENERATE ORDER NUMBER
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($order) {
            $order->order_number = 'ORD-' . date('Ymd') . '-' . strtoupper(uniqid());
        });
    }


public function user()
{
    return $this->belongsTo(User::class, 'user_id');
}

}
