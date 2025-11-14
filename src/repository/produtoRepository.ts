import { ProdutoBase } from "../models/produto"

export class produtoRepository {
    private produtos: ProdutoBase[] = [];

    adicionar(produto: ProdutoBase): void {
        this.produtos.push(produto);
        console.log("Produto adicionado com sucesso!");
    }

    listar(): ProdutoBase[] {
        return this.produtos;
    }

    buscarPorCodigo(codigo: number): ProdutoBase | null {
        return this.produtos.find(p => p.codigo === codigo) ?? null;
    }

    atualizar(codigo: number, dados: Partial<ProdutoBase>): boolean {
        const produto = this.buscarPorCodigo(codigo);

        if (!produto) return false;

        if (dados.nome !== undefined) produto.nome = dados.nome;
        if (dados.categoria !== undefined) produto.categoria = dados.categoria;
        if (dados.preco !== undefined) produto.preco = dados.preco;
        if (dados.estoque !== undefined) produto.estoque = dados.estoque;

        return true;
    }

    remover(codigo: number): boolean {
        const index = this.produtos.findIndex(p => p.codigo === codigo);

        if (index === -1) return false;

        this.produtos.splice(index, 1);
        return true;
    }
}