<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Chamados;
use App\Models\User;

class VotosFactory extends Factory
{
    public function definition(): array
    {
        $users = User::pluck('id')->toArray();
        $chamados = Chamados::pluck('id')->toArray();
        
        return [
            'user_id' => fake()->unique()->randomElement($users),
            'chamado_id' => fake()->randomElement($chamados),
            'tipo' => fake()->randomElement(['pro', 'contra']),
        ];
    }
}
