<?php

namespace App\Http\Controllers;

use App\Http\Services\ChamadosService;
use Exception;
use Illuminate\Http\Request;

class ChamadosController extends Controller
{
    public function criarChamados(Request $request)
    {
        try{
            $chamadoService = new ChamadosService();
            $chamado = $chamadoService->criarChamados($request->all());
            return response()->json($chamado, 201);
        } catch (Exception $e) {
            dd($e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function buscarTodosChamados()
    {
        try{
            $chamadoService = new ChamadosService();
            $chamados = $chamadoService->buscarTodosChamados();
            return response()->json($chamados, 200);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function atualizarChamados(Request $request, $id)
    {
        try{
            $chamadoService = new ChamadosService();
            $chamado = $chamadoService->atualizarChamados($request->all(), $id);
            return response()->json($chamado, 200);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function statusChamados($id)
    {
        try{
            $chamadoService = new ChamadosService();
            $statusChamados = $chamadoService->statusChamados($id);
            return response()->json($statusChamados, 200);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

        public function buscarDescricaoChamadoPorId($id)
    {
        try{
            $chamadoService = new ChamadosService();
            $descricaoChamado = $chamadoService->buscarDescricaoChamadoPorId($id);
            return response()->json($descricaoChamado, 200);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function deletarChamados($id)
    {
        try{
            $chamadoService = new ChamadosService();
            $chamado = $chamadoService->deletarChamados($id);
            return response()->json($chamado, 200);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
