export abstract class ProdutoBase {
    constructor(
        protected _codigo: number,
        protected _nome: string,
        protected _categoria: string,
        protected _preco: number,
        protected _estoque: number
    ) {}

    get codigo() { return this._codigo; }
    get nome() { return this._nome; }
    get categoria() { return this._categoria; }
    get preco() { return this._preco; }
    get estoque() { return this._estoque; }

    set nome(valor: string) { this._nome = valor; }
    set categoria(valor: string) { this._categoria = valor; }
    set preco(valor: number) { this._preco = valor; }
    set estoque(valor: number) { this._estoque = valor; }

    abstract calcularDesconto(): number;
}