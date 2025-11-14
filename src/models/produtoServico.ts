import { ProdutoBase } from "./produto"
import { Planta } from "./planta";
import { Suculenta } from "./suculenta";
import { VasoDecorativo } from "./vasos";
import { produtoRepository } from "../repository/produtoRepository";

export class ProdutoServico {

    private repository: produtoRepository;

    constructor() {
        this.repository = new produtoRepository();
    }

    criarProduto(
        tipo: string,
        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
    ): void {

        let novoProduto: ProdutoBase;

        switch (tipo.toLowerCase()) {

            case "planta":
                novoProduto = new Planta(
                    codigo,
                    nome,
                    preco,
                    estoque,
                );
                break;

            case "suculenta":
                novoProduto = new Suculenta(
                    codigo,
                    nome,
                    preco,
                    estoque,
                );
                break;

            case "vaso":
                novoProduto = new VasoDecorativo(
                    codigo,
                    nome,
                    preco,
                    estoque
                );
                break;

            default:
                throw new Error("Tipo de produto inválido.");
        }

        this.repository.adicionar(novoProduto);
    }

    listarTodos(): ProdutoBase[] {
        return this.repository.listar();
    }

    buscarPorCodigo(codigo: number): ProdutoBase | null {
        return this.repository.buscarPorCodigo(codigo);
    }

    atualizarProduto(
        codigo: number,
        novosValores: Partial<{
            nome: string;
            preco: number;
            estoque: number;
            atributoExtra: any;
        }>
    ): boolean {

        const produto = this.repository.buscarPorCodigo(codigo);

        if (!produto) return false;

        if (novosValores.nome !== undefined) produto.nome = novosValores.nome;
        if (novosValores.preco !== undefined) produto.preco = novosValores.preco;
        if (novosValores.estoque !== undefined) produto.estoque = novosValores.estoque;

        return true;
    }

    removerProduto(codigo: number): boolean {
        return this.repository.remover(codigo);
    }
}