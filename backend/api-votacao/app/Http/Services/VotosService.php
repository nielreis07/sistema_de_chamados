<?php

namespace App\Http\Services;

use App\Models\Chamados;
use App\Models\Votos;
use Exception;
use Illuminate\Support\Facades\Auth as FacadesAuth;

class VotosService
{
    public function criarVoto(array $data)
    {
        try {
            $quantidadeVotosPro = $this->contarVotosPro($data['chamado_id']);
            $quantidadeVotosContra = $this->contarVotosContra($data['chamado_id']);
            $chamado = Chamados::find($data['chamado_id']);
            $usuario = FacadesAuth::user();
            
            if(!$chamado){
                throw new Exception('Chamado não encontrado', 404);
            }
            if(!$usuario){
                throw new Exception('Usuário não encontrado', 404);
            }

            $votoExistente = Votos::where('chamado_id', $data['chamado_id'])
                                  ->where('user_id', $usuario->id)
                                  ->first();

            if ($votoExistente) {
                if ($votoExistente->tipo !== $data['tipo']) {
                    $votoExistente->tipo = $data['tipo'];
                    $votoExistente->save();
                    $quantidadeVotosPro = $this->contarVotosPro($data['chamado_id']);
                    $quantidadeVotosContra = $this->contarVotosContra($data['chamado_id']);
                    return [
                        'acao' => 'atualizado',
                        'tipo' => $data['tipo'],
                        'voto' => $votoExistente,
                        'quantidadeVotosPro' => $quantidadeVotosPro,
                        'quantidadeVotosContra' => $quantidadeVotosContra
                    ];
                }
            }

            $voto = new Votos();
            $voto->chamado_id = $data['chamado_id'];
            $voto->user_id = $usuario->id;
            $voto->tipo = $data['tipo'];
            $voto->save();

            return [
                'acao' => 'criado',
                'tipo' => $data['tipo'],
                'voto' => $voto,
                'quantidadeVotosPro' => $quantidadeVotosPro,
                'quantidadeVotosContra' => $quantidadeVotosContra
            ];

        } catch (Exception $e) {
            throw new Exception('Erro ao criar voto: ' . $e->getMessage(), 500);
        }
    }


    public function contarVotosPro($chamado_id)
    {
        $votos = Votos::where('chamado_id', $chamado_id)
        ->where('tipo', 'pro')
        ->groupBy('chamado_id')
        ->count('user_id');
        return $votos;
    }

    public function contarVotosContra($chamado_id)
    {
        $votos = Votos::where('chamado_id', $chamado_id)
        ->where('tipo', 'contra')
        ->groupBy('chamado_id')
        ->count('user_id');
        return $votos;
    }

    public function buscarTodosVotos()
    {
        $votos = Votos::all();
        if($votos->isEmpty()){
            throw new Exception('Nenhum voto encontrado', 404);
        }
        return $votos;
    }

    public function atualizarVoto(array $data, $id)
    {
        try {
            $voto = Votos::find($id);
            if(!$voto){
                throw new Exception('Voto não encontrado', 404);
            }
            $voto->tipo = $data['tipo'];
            $voto->save();
            return $voto;
        } catch (Exception $e) {
            throw new Exception('Erro ao atualizar voto: ' . $e->getMessage(), 500);
        }
    }

    public function deletarVoto($id)
    {
        $voto = Votos::find($id);
        if(!$voto){
            throw new Exception('Voto não encontrado', 404);
        }
        $voto->delete();
        return $voto;
    }
}