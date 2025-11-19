import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ChamadoService } from '../../services/chamado.service';
import { ChamadoEntity } from '../../interface/chamado.interface';
import { environment } from '../../../environments/environment';
import { Votos } from '../votos/votos';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ChamadoDescricaoService } from '../../services/chamado-descricao.service';

@Component({
  selector: 'app-chamados',
  standalone: true,
  imports: [CommonModule, Votos],
  templateUrl: './chamados.html',
  styleUrl: './chamados.css'
})
export class Chamados implements OnInit {
  private readonly apiUrl = `${environment.apiUrl}/chamados`;
  protected chamados: ChamadoEntity[] = [];
  protected usuarioLogadoId: number = 1;

  constructor(private chamadoService: ChamadoService,
    private authService: AuthService,
    private router: Router,
    private chamadoDescricaoService: ChamadoDescricaoService
  ) { }
  ngOnInit() {
    this.getBuscarTodosChamados();
  }

  async postCriarChamado(titulo: string, descricao: string) {
    const chamado = await this.chamadoService.postCriarChamado({ titulo, descricao });
    this.chamados.push(new ChamadoEntity(
      chamado.id,
      chamado.titulo,
      chamado.descricao,
      chamado.status,
      chamado.votos,
      chamado.created_at,
      chamado.updated_at
    ));
  }

  async buscarDescricaoChamadoPorId(id: number) {
    this.router.navigate(['/chamado-descricao', id]);
  }

  async getBuscarTodosChamados() {
    const chamados = await this.chamadoService.getBuscarTodosChamados();
    console.log('Chamados recebidos:', chamados);
    console.log('Primeiro chamado:', chamados[0]);
    this.chamados = chamados;
  }

  async putAtualizarChamado(id: number, titulo: string, descricao: string) {
    const chamadoAtualizado = await this.chamadoService.putAtualizarChamado(id, { titulo, descricao });
    this.chamados = this.chamados.map(chamado => chamado.id === id ? chamadoAtualizado : chamado);
  }

  async deleteDeletarChamado(id: number) {
    const chamadoDeletado = await this.chamadoService.deletarChamado(id);
    this.chamados = this.chamados.filter(chamado => chamado.id !== id);
  }

  calcularDias(dataCreated: string): number {
    const hoje = new Date();
    const dataCriacao = new Date(dataCreated);
    const diffTime = Math.abs(hoje.getTime() - dataCriacao.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  async onLogout() {
    try {
      await this.authService.logout();
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }
}