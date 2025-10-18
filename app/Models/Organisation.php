<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Organisation extends Model
{
  /** @use HasFactory<\Database\Factories\OrganisationFactory> */
  use HasFactory;

  protected $fillable = ['user_id', 'title', 'email', 'phone', 'website'];

  public function owner()
  {
    return $this->belongsTo(User::class, 'user_id');
  }
}
