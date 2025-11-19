import { ChamadoEntity } from "./chamado.interface";
import { VotosEntity } from "./votos.interface";

export class ChamadoDescricaoEntity {
    constructor(
        public chamado: ChamadoEntity,
        public votos: VotosEntity[]
    ) {
    }
}