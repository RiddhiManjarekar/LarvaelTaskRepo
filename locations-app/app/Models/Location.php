<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    use HasFactory;

    protected $fillable=['name','user_id','address'];

    public function user(){
        return $this->belongsTo(User::class);
    }
}
