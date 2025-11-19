<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Aqui você chama todas as seeders do projeto, na ordem correta
        $this->call([
            UsersSeeder::class,
            ChamadosSeeder::class,
            VotosSeeder::class,
        ]);
    }
}
