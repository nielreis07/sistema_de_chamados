<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Chamados extends Model
{
    use HasFactory;
    protected $table = 'chamados';
    protected $primaryKey = 'id';
    protected $fillable = ['titulo', 'descricao', 'status', 'user_id'];

    //muitos votos para um chamado
    public function votos()
    {
        return $this->hasMany(Votos::class, 'chamado_id', 'id');
    }
}