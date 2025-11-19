import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Votos } from '../votos/votos';
import { ChamadoService } from '../../services/chamado.service';
import { ActivatedRoute } from '@angular/router';
import { VotosEntity } from '../../interface/votos.interface';

@Component({
  selector: 'app-chamado-descricao',
  standalone: true,
  imports: [CommonModule, Votos],
  templateUrl: './chamado-descricao.html',
  styleUrls: ['./chamado-descricao.css']
})
export class ChamadoDescricao implements OnInit {
  protected tituloChamado: string = '';
  protected descricaoChamado: string = '';
  protected votosChamado: VotosEntity[] = [];
  protected carregando: boolean = true;
  protected erro: boolean = false;
  protected mensagemErro: string = '';
  protected chamadoId: number = 0;

  constructor(
    private chamadoService: ChamadoService,
    private route: ActivatedRoute,
    public location: Location
  ) { }

  async ngOnInit(): Promise<void> {
    const idParam = this.route.snapshot.params['id'];
    this.chamadoId = Number(idParam);

    console.log('ID capturado:', this.chamadoId, 'Tipo:', typeof this.chamadoId);

    if (!this.chamadoId || isNaN(this.chamadoId)) {
      this.erro = true;
      this.mensagemErro = 'ID do chamado inválido';
      this.carregando = false;
      return;
    }

    try {
      const data = await this.chamadoService.buscarDescricaoChamadoPorId(this.chamadoId);
      console.log('Dados recebidos:', data);

      if (typeof data === 'object' && data !== null) {
        this.tituloChamado = data.titulo ?? 'Título não encontrado';
        this.descricaoChamado = data.descricao ?? 'Descrição não encontrada';
        this.votosChamado = data.votos ?? [];
      } else {
        this.descricaoChamado = typeof data === 'string' ? data : 'Descrição não encontrada';
      }
    } catch (error) {
      console.error('Erro completo:', error);
      this.erro = true;
      this.mensagemErro = 'Erro ao buscar detalhes do chamado.';
    } finally {
      this.carregando = false;
    }
  }

  voltar(): void {
    this.location.back();
  }
}