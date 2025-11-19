import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import axiosInstance from '../axios.config';

@Injectable({
  providedIn: 'root'
})
export class VotoService {

  private readonly apiUrl = `${environment.apiUrl}/votos`;

  async postCriarVoto(dados: any): Promise<any> {
    try {
      const response = await axiosInstance.post(`${this.apiUrl}`, dados);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar voto:', error);
      throw error;
    }
  }

  async getBuscarTodosVotos(): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar votos:', error);
      throw error;
    }
  }

  async getBuscarVotosPorChamadoId(chamadoId: number): Promise<any> {
    try {
      const response = await axiosInstance.get(`${this.apiUrl}/${chamadoId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar votos por chamado:', error);
      throw error;
    }
  }

  async putAtualizarVoto(id: number, voto: any): Promise<any> {
    try {
      const response = await axiosInstance.put(`${this.apiUrl}/${id}`, voto);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar voto:', error);
      throw error;
    }
  }

  async deleteDeletarVoto(id: number): Promise<any> {
    try {
      const response = await axiosInstance.delete(`${this.apiUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao deletar voto:', error);
      throw error;
    }
  }
}