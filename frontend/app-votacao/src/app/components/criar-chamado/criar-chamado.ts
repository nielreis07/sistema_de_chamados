import { Component } from '@angular/core';
import { CriarChamadoService } from '../../services/criar-chamado.service';
import { CriarChamadoEntity } from '../../interface/criar-chamado';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-criar-chamado',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './criar-chamado.html',
  styleUrls: ['./criar-chamado.css']
})
export class CriarChamado {
  titulo: string = '';
  descricao: string = '';

  constructor(
    private criarChamadoService: CriarChamadoService,
    private authService: AuthService
  ) { }

  async postCriarChamado(titulo: string, descricao: string): Promise<void> {
    try {
      const criarChamado: CriarChamadoEntity = {
        user_id: this.authService.getUser().id,
        titulo,
        descricao,
        status: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const response = await this.criarChamadoService.postCriarChamado(criarChamado);

      console.log('Chamado criado:', response);
      alert('Chamado criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar chamado:', error);
      alert('Erro ao criar chamado. Tente novamente.');
    }
  }

  async getBuscarTodosChamados(): Promise<CriarChamadoEntity[]> {
    return await this.criarChamadoService.getBuscarTodosChamados();
  }

  async getBuscarChamadoPorId(id: number): Promise<CriarChamadoEntity> {
    return await this.criarChamadoService.getBuscarChamadoPorId(id);
  }

  async putAtualizarChamado(
    id: number,
    titulo: string,
    descricao: string,
    status: number
  ): Promise<CriarChamadoEntity> {
    const chamadoAtualizado = await this.criarChamadoService.putAtualizarChamado(
      id, {
      user_id: this.authService.getUser().id,
      titulo,
      descricao,
      status,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    return chamadoAtualizado;
  }

  async deleteDeletarChamado(id: number): Promise<void> {
    await this.criarChamadoService.deleteDeletarChamado(id);
  }
}
