import { ProdutoServico } from "../models/produtoServico";
import { 
    ProdutoJaExisteException, 
    ProdutoNaoEncontradoException, 
    TipoInvalidoException 
} from "../exceptions/produtoExceptions";
import { dadosCriacaoProduto } from "../dto/dadosCriacaoProduto";

export class ProdutoController {

    private servico: ProdutoServico;

    constructor(servico: ProdutoServico) {
        this.servico = servico;
    }

    criarProduto(
        tipo: string,
        codigo: number,
        nome: string,
        preco: number,
        estoque: number,
        iluminacao: string,
        clima: string,
        solo: string,
        regiao: string
    ): string {

        try {
            const existente = this.servico.buscarPorCodigo(codigo);
            if (existente) {
                throw new ProdutoJaExisteException(codigo);
            }

            const dados: dadosCriacaoProduto = {
                tipo,
                codigo,
                nome,
                preco,
                estoque,
                iluminacao,
                clima,
                solo,
                regiao
            };

            this.servico.criarProduto(dados);
            return "Produto criado com sucesso.";

        } catch (erro: any) {
            if (erro instanceof ProdutoJaExisteException) return erro.message;
            if (erro instanceof TipoInvalidoException) return erro.message;
            return "Erro inesperado ao criar produto.";
        }
    }

    listarProdutos(): string {
        const produtos = this.servico.listarTodos();

        if (produtos.length === 0) {
            return "Nenhum produto cadastrado.";
        }

        return produtos
            .map(p => `${p.codigo} - ${p.nome} | R$${p.preco} | Estoque: ${p.estoque}`)
            .join("\n");
    }

    buscarProduto(codigo: number): string {
        try {
            const produto = this.servico.buscarPorCodigo(codigo);

            if (!produto) throw new ProdutoNaoEncontradoException(codigo);

            return `Encontrado: ${produto.codigo} - ${produto.nome}`;
        } catch (erro: any) {
            if (erro instanceof ProdutoNaoEncontradoException) return erro.message;
            return "Erro inesperado ao buscar produto.";
        }
    }

    atualizarProduto(codigo: number, dados: any): string {
        try {
            const produto = this.servico.buscarPorCodigo(codigo);

            if (!produto) throw new ProdutoNaoEncontradoException(codigo);

            this.servico.atualizarProduto(codigo, dados);
            return "Produto atualizado com sucesso.";

        } catch (erro: any) {
            if (erro instanceof ProdutoNaoEncontradoException) return erro.message;
            return "Erro inesperado ao atualizar produto.";
        }
    }

    removerProduto(codigo: number): string {
        try {
            const removido = this.servico.removerProduto(codigo);

            if (!removido) throw new ProdutoNaoEncontradoException(codigo);

            return "Produto removido com sucesso.";

        } catch (erro: any) {
            if (erro instanceof ProdutoNaoEncontradoException) return erro.message;
            return "Erro inesperado ao remover produto.";
        }
    }
}