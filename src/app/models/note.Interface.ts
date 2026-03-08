export interface Note {
    id: string,
    descricao: string,
    dataCriacao: string,

    color: string // Propriedade que será gerada dinamicamente no frontend para armazenar a cor aleatória da nota (não é salva no backend)
}