import { VotosEntity } from "./votos.interface";

export class ChamadoEntity {
    constructor(
        public id: number,
        public titulo: string,
        public descricao: string,
        public status: string | number,
        public votos: VotosEntity[],
        public created_at: string,
        public updated_at: string
    ) { }
}