<?php 

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Votos extends Model
{
    use HasFactory;
    protected $table = 'votos';
    protected $primaryKey = 'id';
    protected $fillable = ['chamado_id', 'user_id', 'tipo'];

    public function getCreatedAtAttribute($value)
    {
        return Carbon::parse($value)->format('d/m/Y H:i:s');
    }

    //um voto de varios usuarios para um chamado
    public function chamado()
    {
        return $this->belongsTo(Chamados::class, 'chamado_id');
    }

    //um voto para um usuario em cada chamado
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    
}