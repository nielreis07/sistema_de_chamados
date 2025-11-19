<?php

namespace App\Http\Services;

use App\Enums\SituacaoEnum;
use App\Models\Chamados;
use Exception;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Throwable;

class ChamadosService
{
    public function criarChamados(array $data)
    {
        $chamado = new Chamados();
        $chamado->fill($data);
        $chamado->save();
        return $chamado;
    }

    public function buscarTodosChamados()
    {
        $chamados = Chamados::with(['votos' => function($query){
            $query->select('chamado_id', DB::raw('COUNT(*) as total_votos'))->groupBy('chamado_id');
        }])->get();

        if($chamados->isEmpty()){
            throw new Exception('Nenhum chamado encontrado', 404);
        }
        
        return $chamados;
    }

    public function atualizarChamados(array $data, $id)
{
    $chamado = Chamados::findOrFail($id);

    try {
        $camposPermitidos = ['titulo', 'descricao', 'status'];
        $dadosFiltrados = Arr::only($data, $camposPermitidos);

        $statusMap = [
            1 => SituacaoEnum::EM_VOTACAO,
            2 => SituacaoEnum::EM_DESENVOLVIMENTO,
            3 => SituacaoEnum::ATENDIDAS,
            4 => SituacaoEnum::ARQUIVADAS,
        ];

        $transicoesValidas = [
            SituacaoEnum::EM_VOTACAO->value,
            SituacaoEnum::EM_DESENVOLVIMENTO->value,
            SituacaoEnum::ATENDIDAS->value,
        ];

        if (isset($dadosFiltrados['status'])) {
            $novoStatus = $dadosFiltrados['status'];

            if (is_int($novoStatus)) {
                $novoStatus = $statusMap[$novoStatus]->value ?? null;
            }

            if ($novoStatus && !in_array($novoStatus, $transicoesValidas)) {
                throw new Exception("Transição inválida: não é possível ir de '{$chamado->status}' para '{$novoStatus}'.");
            }

            $dadosFiltrados['status'] = $novoStatus;
        }

        $chamado->fill($dadosFiltrados);
        $chamado->save();

        return $chamado;

    } catch (Throwable $e) {
        throw new Exception('Erro ao atualizar chamado: ' . $e->getMessage(), 500);
    }
}


    public function statusChamados($id)
    {
        $chamado = Chamados::findOrFail($id);
        if($chamado->status == 'finalizado'){
            return ['aprovado', 'reprovado'];
        }
        return [$chamado->status];
    }

    public function deletarChamados($id)
    {
        $chamado = Chamados::findOrFail($id);
        $chamado->delete();
        return $chamado;
    }

   public function buscarDescricaoChamadoPorId($id)
{
    try {
        $chamado = Chamados::findOrFail($id);
        if(!$chamado){
            throw new Exception('Chamado não encontrado', 404);
        }
    $dados = [
        'titulo' => $chamado->titulo,
        'descricao' => $chamado->descricao,
        'votos' => $chamado->votos
    ];
    return $dados;
        } catch (Exception $e) {
            throw new Exception('Erro ao buscar descricao do chamado por id: ' . $e->getMessage(), 500);
        }
    }
}