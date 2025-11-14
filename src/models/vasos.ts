import { ProdutoBase } from "./produto"

export class VasoDecorativo extends ProdutoBase {
    constructor(
        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
    ) {
        super(codigo, nome, "Vaso", preco, estoque);
    }

    calcularDesconto(): number {
        return this._preco * 0.10;
    }
}