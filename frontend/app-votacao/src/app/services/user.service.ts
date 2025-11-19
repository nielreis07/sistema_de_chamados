import { Injectable } from '@angular/core';
import axiosInstance from '../axios.config';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly apiUrl = `${environment.apiUrl}/user`;

  async postCriarUser(user: any): Promise<any> {
    const response = await axiosInstance.post(`${this.apiUrl}`, user);
    return response.data;
  }

  async getBuscarTodosUsers(): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      throw error;
    }
  }

  async getBuscaUserPorId(id: number): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar usuário por id:', error);
      throw error;
    }
  }

  async putAtualizarUser(id: number, user: any): Promise<any> {
    try {
      const response = await axiosInstance.put(`${this.apiUrl}/${id}`, user);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      throw error;
    }
  }

  async deleteDeletarUser(id: number): Promise<any> {
    try {
      const response = await axiosInstance.delete(`${this.apiUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }
}
