import { ProdutoBase } from "./produto"

export class Planta extends ProdutoBase {

    constructor(
        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
    ) {
        super(codigo, nome, "Planta", preco, estoque);
    }

    // Polimorfismo: cada tipo de produto calcula um desconto diferente
    calcularDesconto(): number {
        // Exemplo: plantas têm desconto de 5%
        return this.preco * 0.05;
    }
}