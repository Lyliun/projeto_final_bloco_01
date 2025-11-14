export class ProdutoJaExisteException extends Error {
    constructor(codigo: number) {
        super(`Ja existe um produto com o codigo ${codigo}`);
        this.name = "ProdutoJaExisteException";
    }
}

export class ProdutoNaoEncontradoException extends Error {
    constructor(codigo: number) {
        super(`Produto com código ${codigo} não foi encontrado`);
        this.name = "ProdutoNaoEncontradoException";
    }
}

export class TipoInvalidoException extends Error {
    constructor(tipo: string) {
        super(`Tipo de produto invalido: ${tipo}`);
        this.name = "TipoInvalidoException";
    }
}