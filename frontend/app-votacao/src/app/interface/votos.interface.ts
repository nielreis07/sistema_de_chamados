export class VotosEntity {
    constructor(
        public id: number,
        public chamado_id: number,
        public user_id: number,
        public created_at: string,
        public tipo: string
    ) {
    }
}