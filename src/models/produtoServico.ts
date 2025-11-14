import { ProdutoBase } from "./produto";
import { Planta } from "./planta";
import { Habitat } from "./habitat";
import { VasoDecorativo } from "./vasos";
import { produtoRepository } from "../repository/produtoRepository";
import { dadosCriacaoProduto } from "../dto/dadosCriacaoProduto";

export class ProdutoServico {

    private repository: produtoRepository;

    constructor() {
        this.repository = new produtoRepository();
    }

    criarProduto(dados: dadosCriacaoProduto): void {

        const {
            tipo,
            codigo,
            nome,
            preco,
            estoque,
            iluminacao,
            clima,
            solo,
            regiao
        } = dados;

        let novoProduto: ProdutoBase;

        switch (tipo.toLowerCase()) {

            case "planta":
                novoProduto = new Planta(
                    codigo,
                    nome,
                    preco,
                    estoque
                );
                break;

            case "habitat":
                novoProduto = new Habitat(
                    codigo,
                    nome,
                    preco,
                    estoque,
                    iluminacao ?? "",
                    clima ?? "",
                    solo ?? "",
                    regiao ?? ""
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
                throw new Error("Tipo de produto invalido.");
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