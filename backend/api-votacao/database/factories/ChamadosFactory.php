<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Chamados;
use App\Models\User;

class ChamadosFactory extends Factory
{
    public function definition(): array
    {
        return [
            'titulo' => $this->faker->sentence(),
            'descricao' => $this->faker->paragraph(),
            'status' => $this->faker->randomElement([0, 1]),    
            'user_id' => User::factory()->create()->id,
        ];
    }
}