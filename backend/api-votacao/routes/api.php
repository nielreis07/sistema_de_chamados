<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChamadosController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\VotosController;
use App\Http\Controllers\ChamadoDescricaoController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json(['message' => 'Hello World']);
});

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

Route::middleware('auth:sanctum')->group(function () {
    
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/user', [AuthController::class, 'user']);
    });

    Route::prefix('user')->group(function () {
        Route::get('/', [UserController::class, 'buscarTodosUsers']);
        Route::get('/{id}', [UserController::class, 'buscarUserPorId']);
        Route::post('/', [UserController::class, 'criarUser']);
        Route::put('/{id}', [UserController::class, 'atualizarUser']);
        Route::delete('/{id}', [UserController::class, 'deletarUser']);
    });

    Route::prefix('chamado')->group(function () {
        Route::post('/criar-chamado', [ChamadosController::class, 'criarChamados']);
        Route::get('/', [ChamadosController::class, 'buscarTodosChamados']);
        Route::get('/descricao/{id}', [ChamadosController::class, 'buscarDescricaoChamadoPorId']);
        Route::get('/status-chamados/{id}', [ChamadosController::class, 'statusChamados']);
        Route::put('/{id}', [ChamadosController::class, 'atualizarChamados']);
        Route::delete('/{id}', [ChamadosController::class, 'deletarChamados']);
    });

    Route::prefix('votos')->group(function () {
        Route::post('/', [VotosController::class, 'criarVoto']);
        Route::get('/', [VotosController::class, 'buscarTodosVotos']);
        Route::get('/{chamado_id}', [VotosController::class, 'contarVotos']);
        Route::put('/{id}', [VotosController::class, 'atualizarVoto']);
        Route::delete('/{id}', [VotosController::class, 'deletarVoto']);
    });

});