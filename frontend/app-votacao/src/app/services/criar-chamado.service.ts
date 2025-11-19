import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import axiosInstance from '../axios.config';
import { CriarChamadoEntity } from '../interface/criar-chamado';

@Injectable({
    providedIn: 'root'
})
export class CriarChamadoService {
    private readonly apiUrl = `${environment.apiUrl}/chamado`;

    async postCriarChamado(chamado: CriarChamadoEntity): Promise<any> {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await axiosInstance.post(
                `${this.apiUrl}/criar-chamado`,
                chamado,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            if ([200, 201].includes(response.status)) {
                window.location.href = '/chamados';
            } else {
                throw new Error('Erro ao criar chamado');
            }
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

    async putAtualizarChamado(id: number, chamado: CriarChamadoEntity): Promise<any> {
        try {
            const response = await axiosInstance.put(`${this.apiUrl}/${id}`, chamado);
            return response.data;
        } catch (error) {
            console.error('Erro ao atualizar chamado:', error);
            throw error;
        }
    }

    async deleteDeletarChamado(id: number): Promise<any> {
        try {
            const response = await axiosInstance.delete(`${this.apiUrl}/${id}`);
            return response.data;
        } catch (error) {
            console.error('Erro ao deletar chamado:', error);
            throw error;
        }
    }
}
