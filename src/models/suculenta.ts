import { Planta } from "./planta"

export class Suculenta extends Planta {
    constructor(
        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
    ) {
        super(codigo, nome, preco, estoque);
    }

    calcularDesconto(): number {
        return this.preco * 0.02;
    }
}