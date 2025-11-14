import readline from "readline-sync";
import { ProdutoServico } from "./src/models/produtoServico";

export class Menu {
    private servico: ProdutoServico;

    constructor() {
        this.servico = new ProdutoServico();
    }

    iniciar(): void {
        let opcao = 0;

        do {
            console.log("\n===== LILY BOTANICA =====");
            console.log("1 - Cadastrar produto");
            console.log("2 - Listar produtos");
            console.log("3 - Buscar produto");
            console.log("4 - Atualizar produto");
            console.log("5 - Remover produto");
            console.log("6 - Sair");

            opcao = readline.questionInt("\nEscolha uma opção: ");

            switch (opcao) {
                case 1:
                    this.menuCriarProduto();
                    break;

                case 2:
                    this.menuListarProdutos();
                    break;

                case 3:
                    this.menuBuscarProduto();
                    break;

                case 4:
                    this.menuAtualizarProduto();
                    break;

                case 5:
                    this.menuRemoverProduto();
                    break;

                case 6:
                    console.log("Saindo do sistema...");
                    break;

                default:
                    console.log("Opção inválida! Tente novamente.");
                    break;
            }

        } while (opcao !== 6);
    }

    private menuCriarProduto(): void {
        const tipo = readline.question("Tipo (planta | suculenta | vaso): ");
        const codigo = readline.questionInt("Código: ");
        const nome = readline.question("Nome: ");
        const preco = readline.questionFloat("Preço: ");
        const estoque = readline.questionInt("Estoque: ");

        try {
            this.servico.criarProduto(tipo, codigo, nome, preco, estoque);
            console.log("Produto cadastrado com sucesso!");
        } catch (e: any) {
            console.log("Erro:", e.message);
        }
    }

    private menuListarProdutos(): void {
        const lista = this.servico.listarTodos();

        if (lista.length === 0) {
            console.log("Nenhum produto encontrado.");
            return;
        }

        console.log("\n--- LISTA DE PRODUTOS ---");
        lista.forEach(p => {
            console.log(`${p.codigo} - ${p.nome} | R$${p.preco} | Estoque: ${p.estoque}`);
        });
    }

    private menuBuscarProduto(): void {
        const codigo = readline.questionInt("Código do produto: ");
        const produto = this.servico.buscarPorCodigo(codigo);

        if (!produto) {
            console.log("Produto não encontrado.");
            return;
        }

        console.log("\n--- PRODUTO ENCONTRADO ---");
        console.log(`${produto.codigo} - ${produto.nome}`);
        console.log(`Preço: R$${produto.preco}`);
        console.log(`Estoque: ${produto.estoque}`);
    }

    private menuAtualizarProduto(): void {
        const codigo = readline.questionInt("Código do produto a atualizar: ");
        const nome = readline.question("Novo nome (ou deixe vazio): ");
        const precoStr = readline.question("Novo preço (ou deixe vazio): ");
        const estoqueStr = readline.question("Novo estoque (ou deixe vazio): ");

        const novosValores: any = {};

        if (nome !== "") novosValores.nome = nome;
        if (precoStr !== "") novosValores.preco = parseFloat(precoStr);
        if (estoqueStr !== "") novosValores.estoque = parseInt(estoqueStr);

        const atualizado = this.servico.atualizarProduto(codigo, novosValores);

        console.log(atualizado ? "Produto atualizado!" : "Produto não encontrado.");
    }

    private menuRemoverProduto(): void {
        const codigo = readline.questionInt("Código do produto a remover: ");
        const removido = this.servico.removerProduto(codigo);

        console.log(removido ? "Produto removido!" : "Produto não encontrado.");
    }
}