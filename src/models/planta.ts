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

    calcularDesconto(): number {
        return this.preco * 0.05;
    }
}