<?php

namespace App\Enums;

enum SituacaoEnum: int
{
    case EM_VOTACAO = 1;
    case EM_DESENVOLVIMENTO = 2;
    case ATENDIDAS = 3;
    case ARQUIVADAS = 4;

    // Por exemplo de uso:
    // $situacao = SituacaoEnum::EM_VOTACAO;
    // echo $situacao->value;
    // echo $situacao->getDescricao();
    public function getDescricao(): string
    {
        return match ($this) {
            self::EM_VOTACAO => 'Em Votação',
            self::EM_DESENVOLVIMENTO => 'Em Desenvolvimento',
            self::ATENDIDAS => 'Atendidas',
            self::ARQUIVADAS => 'Arquivadas',
        };
    }
}