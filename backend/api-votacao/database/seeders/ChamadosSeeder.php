<?php

namespace Database\Seeders;

use App\Models\Chamados;
use Illuminate\Database\Seeder;
use App\Models\Votos;

class ChamadosSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Chamados::factory(10)->create();
        Votos::factory(10)->create();
    }
}
