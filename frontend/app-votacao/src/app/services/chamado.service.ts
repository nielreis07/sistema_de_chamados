import { Injectable } from '@angular/core';
import axiosInstance from '../axios.config';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChamadoService {

  private readonly apiUrl = `${environment.apiUrl}/chamado`;

  async postCriarChamado(chamado: any): Promise<any> {
    try {
      const response = await axiosInstance.post(`${this.apiUrl}`, chamado);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar chamado:', error);
      throw error;
    }
  }

  async getBuscarTodosChamados(): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar chamados:', error);
      throw error;
    }
  }

  async getBuscarChamadoPorId(id: number): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar chamado por id:', error);
      throw error;
    }
  }

  async putAtualizarChamado(id: number, chamado: any): Promise<any> {
    try {
      const response = await axiosInstance.put(`${this.apiUrl}/${id}`, chamado);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar chamado:', error);
      throw error;
    }
  }

  async deletarChamado(id: number): Promise<any> {
    try {
      const response = await axiosInstance.delete(`${this.apiUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao deletar chamado:', error);
      throw error;
    }
  }

  async buscarDescricaoChamadoPorId(id: number): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}/descricao/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar descricao do chamado por id:', error);
      throw error;
    }
  }
}
