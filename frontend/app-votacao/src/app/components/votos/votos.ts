import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { VotoService } from '../../services/voto.service';
import { VotosEntity } from '../../interface/votos.interface';

@Component({
  selector: 'app-votos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './votos.html',
  styleUrl: './votos.css'
})
export class Votos implements OnInit {

  @Input() chamadoId!: number;
  @Input() usuarioId: number = 1;

  protected votos: VotosEntity[] = [];
  protected usuarioVotouPro: boolean = false;
  protected usuarioVotouContra: boolean = false;
  protected quantidadeVotosPro: number = 0;
  protected quantidadeVotosContra: number = 0;
  protected carregando: boolean = true;

  constructor(
    private votoService: VotoService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    console.log('Votos Component - chamadoId:', this.chamadoId, 'usuarioId:', this.usuarioId);

    if (!this.chamadoId) {
      console.error('chamadoId não foi fornecido para o componente de votos');
      this.carregando = false;
      return;
    }
    this.carregarVotos();
  }

  async carregarVotos() {
    try {
      this.carregando = true;
      console.log('Carregando votos para chamado:', this.chamadoId);

      const resultado = await this.votoService.getBuscarVotosPorChamadoId(this.chamadoId);
      console.log('Votos carregados:', resultado);

      if (Array.isArray(resultado)) {
        this.votos = resultado;
        this.quantidadeVotosPro = this.votos.filter(v => v.tipo === 'pro').length;
        this.quantidadeVotosContra = this.votos.filter(v => v.tipo === 'contra').length;
        this.verificarVotoUsuario();
      } else if (typeof resultado === 'number') {
        this.quantidadeVotosPro = resultado;
        this.quantidadeVotosContra = 0;
        this.votos = [];
      } else {
        this.quantidadeVotosPro = resultado.quantidadeVotosPro;
        this.quantidadeVotosContra = resultado.quantidadeVotosContra;
        this.votos = [];
      }

      console.log('Usuário votou Pro?', this.usuarioVotouPro,
        '| Contra?', this.usuarioVotouContra,
        '| Pro:', this.quantidadeVotosPro,
        '| Contra:', this.quantidadeVotosContra);

    } catch (error) {
      console.error('Erro ao carregar votos do chamado', this.chamadoId, ':', error);
      this.quantidadeVotosPro = 0;
      this.quantidadeVotosContra = 0;
      this.votos = [];
    } finally {
      this.carregando = false;
      this.cdr.detectChanges();
    }
  }

  verificarVotoUsuario() {
    this.usuarioVotouPro = this.votos.some(voto => voto.user_id === this.usuarioId && voto.tipo === 'pro');
    if (this.usuarioVotouPro) {
      this.usuarioVotouContra = true;
      this.usuarioVotouPro = false;
      this.removerVoto('pro');
      this.adicionarVoto('contra');
    }
    this.usuarioVotouContra = this.votos.some(voto => voto.user_id === this.usuarioId && voto.tipo === 'contra');
  }

  async toggleVotoPro() {
    if (this.carregando) {
      console.log('Aguarde... processando voto anterior');
      return;
    }
    if (!this.chamadoId) {
      console.error('Não é possível votar: chamadoId não definido');
      return;
    }
    console.log('Toggle voto PRO - Estado atual:', { usuarioVotouPro: this.usuarioVotouPro, usuarioVotouContra: this.usuarioVotouContra });

    this.carregando = true;

    try {
      if (this.usuarioVotouPro) {
        await this.removerVoto('pro');
      } else {
        if (this.usuarioVotouContra) {
          await this.removerVoto('contra');
        }
        await this.adicionarVoto('pro');
      }
    } catch (error) {
      console.error('Erro no toggleVotoPro:', error);
    } finally {
      this.carregando = false;
      this.cdr.detectChanges();
    }
  }

  async toggleVotoContra() {
    if (this.carregando) {
      console.log('Aguarde... processando voto anterior');
      return;
    }
    if (!this.chamadoId) {
      console.error('Não é possível votar: chamadoId não definido');
      return;
    }
    console.log('Toggle voto CONTRA - Estado atual:', { usuarioVotouPro: this.usuarioVotouPro, usuarioVotouContra: this.usuarioVotouContra });

    this.carregando = true;

    try {
      if (this.usuarioVotouContra) {
        await this.removerVoto('contra');
      } else {
        if (this.usuarioVotouPro) {
          await this.removerVoto('pro');
        }
        await this.adicionarVoto('contra');
      }
    } catch (error) {
      console.error('Erro no toggleVotoContra:', error);
    } finally {
      this.carregando = false;
      this.cdr.detectChanges();
    }
  }

  async adicionarVoto(tipo: 'pro' | 'contra') {
    try {
      console.log('Adicionando voto...', { chamadoId: this.chamadoId, usuarioId: this.usuarioId, tipo });

      const voto = await this.votoService.postCriarVoto({
        chamado_id: this.chamadoId,
        user_id: this.usuarioId,
        tipo: tipo
      });

      console.log('Voto criado:', voto);

      this.votos.push(new VotosEntity(
        voto.id,
        voto.chamado_id,
        voto.user_id,
        voto.created_at,
        voto.tipo
      ));

      this.quantidadeVotosPro = voto.quantidadeVotosPro;
      this.quantidadeVotosContra = voto.quantidadeVotosContra;

      if (tipo === 'pro') {
        this.usuarioVotouPro = true;
        this.usuarioVotouContra = false;
      } else {
        this.usuarioVotouContra = true;
        this.usuarioVotouPro = false;
      }

      console.log('Novo estado:', {
        quantidadeVotosPro: this.quantidadeVotosPro,
        quantidadeVotosContra: this.quantidadeVotosContra,
        usuarioVotouPro: this.usuarioVotouPro,
        usuarioVotouContra: this.usuarioVotouContra
      });

    } catch (error: any) {
      console.error('Erro ao adicionar voto:', error);
      if (error?.response) {
        console.error('Resposta do servidor:', error.response.data);
      }
      await this.carregarVotos();
    }
  }

  async removerVoto(tipo: 'pro' | 'contra') {
    try {
      console.log('Removendo voto tipo', tipo, '...');

      const votoUsuario = this.votos.find(voto => voto.user_id === this.usuarioId && voto.tipo === tipo);

      if (!votoUsuario) {
        return;
      }

      const voto = await this.votoService.deleteDeletarVoto(votoUsuario.id);
      console.log('Voto removido:', voto);

      this.votos = this.votos.filter(voto => voto.id !== votoUsuario.id);
      this.quantidadeVotosPro = voto.quantidadeVotosPro;
      this.quantidadeVotosContra = voto.quantidadeVotosContra;

      if (tipo === 'pro') {
        this.usuarioVotouPro = false;
      } else {
        this.usuarioVotouContra = false;
      }

      console.log('Voto removido. Novo estado:', {
        quantidadeVotosPro: this.quantidadeVotosPro,
        quantidadeVotosContra: this.quantidadeVotosContra,
        usuarioVotouPro: this.usuarioVotouPro,
        usuarioVotouContra: this.usuarioVotouContra
      });
    } catch (error: any) {
      console.error('Erro ao remover voto:', error);
      if (error?.response) {
        console.error('Resposta do servidor:', error.response.data);
      }
      await this.carregarVotos();
    }
  }
}