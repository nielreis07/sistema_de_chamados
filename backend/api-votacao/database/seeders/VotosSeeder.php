<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Chamados;
use App\Models\Votos;

class VotosSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::factory()->count(10)->create();
        $chamados = Chamados::factory()->count(10)->create();

        $userIds = $users->pluck('id')->toArray();
        $chamadoIds = $chamados->pluck('id')->toArray();

        foreach (array_combine($userIds, $chamadoIds) as $userId => $chamadoId) {
            Votos::factory()->create([
                'user_id' => $userId,
                'chamado_id' => $chamadoId,
                'tipo' => 'pro',
            ]);
        }
    }
}