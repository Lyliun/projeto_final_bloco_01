import { ProdutoBase } from "./produto";

export class Habitat extends ProdutoBase {

    private iluminacao: string;
    private clima: string;
    private solo: string;
    private regiao: string;

    constructor(

        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
        
        iluminacao: string,
        clima: string,
        solo: string,
        regiao: string
    ) {

        super(codigo, nome, "Habitat", preco, estoque);
        
        // 2. Inicialização das novas propriedades específicas do Habitat
        this.iluminacao = iluminacao;
        this.clima = clima;
        this.solo = solo;
        this.regiao = regiao;
    }
    
    public calcularDesconto(): number {
        return this.preco * 0.05;
    }
    
    public getDetalhesHabitat(): { iluminacao: string, clima: string, solo: string, regiao: string } {
        return {
            iluminacao: this.iluminacao,
            clima: this.clima,
            solo: this.solo,
            regiao: this.regiao
        };
    }
}