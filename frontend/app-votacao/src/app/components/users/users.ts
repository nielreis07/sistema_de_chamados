import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import axiosInstance from '../../axios.config';
import { UserEntity } from '../../interface/user.inteface';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  protected users: UserEntity[] = [];
  private readonly apiUrl = `${environment.apiUrl}/user`;

  ngOnInit() {
    this.getBuscarTodosUsers();
  }

  async postCriarUser(name: string, email: string, password: string) {
    try {
      const response = await axiosInstance.post(this.apiUrl, { name, email, password });
      const user = response.data;
      this.users.push(new UserEntity(
        user.id,
        user.name,
        user.email,
        user.password,
        user.created_at,
        user.updated_at
      ));
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      throw error;
    }
  }

  async getBuscarTodosUsers() {
    try {
      const response = await axiosInstance.get(this.apiUrl);
      this.users = response.data;
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
    }
  }

  async getBuscarUserPorId(id: number) {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}/${id}`);
      this.users = response.data;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
    }
  }

  async putAtualizarUser(id: number, name: string, email: string, password: string) {
    try {
      const response = await axiosInstance.put(`${this.apiUrl}/${id}`, { name, email, password });
      const userAtualizado = response.data;
      this.users = this.users.map(user => user.id === id ? userAtualizado : user);
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      throw error;
    }
  }

  async deleteDeletarUser(id: number) {
    try {
      const response = await axiosInstance.delete(`${this.apiUrl}/${id}`);
      this.users = this.users.filter(user => user.id !== id);
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }
}