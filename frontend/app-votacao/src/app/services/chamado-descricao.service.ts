import { Injectable } from '@angular/core';
import axiosInstance from '../axios.config';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ChamadoDescricaoService {
    private readonly apiUrl = `${environment.apiUrl}/chamado-descricao`;

    async postCriarChamadoDescricao(chamadoDescricao: any): Promise<any> {
        try {
            const response = await axiosInstance.post(`${this.apiUrl}`, chamadoDescricao);
            return response.data;
        } catch (error) {
            console.error('Erro ao criar chamado descricao:', error);
            throw error;
        }
    }

    async getBuscarChamadoDescricaoPorId(id: number): Promise<any> {
        try {
            const response = await axiosInstance.get(`${this.apiUrl}/${id}`);
            return response.data;
        } catch (error) {
            console.error('Erro ao buscar chamado descricao por id:', error);
            throw error;
        }
    }

    async putAtualizarChamadoDescricao(id: number, chamadoDescricao: any): Promise<any> {
        try {
            const response = await axiosInstance.put(`${this.apiUrl}/${id}`, chamadoDescricao);
            return response.data;
        } catch (error) {
            console.error('Erro ao atualizar chamado descricao:', error);
            throw error;
        }
    }
}