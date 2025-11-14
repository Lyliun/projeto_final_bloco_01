import readline from "readline-sync";
import { ProdutoRepository } from "./produtoRepository";
import { ProdutoServico } from "./produtoServico";

export class Menu {
    private servico: produtoServico;

    constructor() {
        const repo = new ProdutoRepository();
        this.servico = new ProdutoServico(repo);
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
                    this.servico.criarProduto();
                    break;
                case 2:
                    this.servico.listarProdutos();
                    break;
                case 3:
                    this.servico.buscarProduto();
                    break;
                case 4:
                    this.servico.atualizarProduto();
                    break;
                case 5:
                    this.servico.removerProduto();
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
}