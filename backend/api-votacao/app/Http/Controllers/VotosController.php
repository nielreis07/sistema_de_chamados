<?php

namespace App\Http\Controllers;

use App\Http\Services\VotosService;
use Illuminate\Http\Request;

class VotosController extends Controller
{
    public function criarVoto(Request $request)
    {
        $votoService = new VotosService();
        $voto = $votoService->criarVoto($request->all());
        return response()->json($voto, 201);
    }

    public function contarVotos($chamado_id)
    {
        $votoService = new VotosService();
        $quantidadeVotosPro = $votoService->contarVotosPro($chamado_id);
        $quantidadeVotosContra = $votoService->contarVotosContra($chamado_id);
        return response()->json([
            'quantidadeVotosPro' => $quantidadeVotosPro,
            'quantidadeVotosContra' => $quantidadeVotosContra
        ], 200);
    }

    public function buscarTodosVotos()
    {
        $votoService = new VotosService();
        $votos = $votoService->buscarTodosVotos();
        return response()->json($votos, 200);
    }
    
    public function atualizarVoto(Request $request, $id)
    {
        $votoService = new VotosService();
        $voto = $votoService->atualizarVoto($request->all(), $id);
        return response()->json($voto, 200);
    }
    
    public function deletarVoto($id)
    {
        $votoService = new VotosService();
        $voto = $votoService->deletarVoto($id);
        return response()->json($voto, 200);
    }
}
