import readlineSync from "readline-sync";
import { ProdutoServico } from "./src/models/produtoServico";
import { dadosCriacaoProduto } from "./src/dto/dadosCriacaoProduto";

export class Menu {

    private produtoServico = new ProdutoServico();

    public iniciar(): void {

        while (true) {

            console.log("\n=== LILIA BOTANICA ===");
            console.log("1 - Criar Produto");
            console.log("2 - Listar Produtos");
            console.log("3 - Buscar Produto por Código");
            console.log("4 - Remover Produto");
            console.log("0 - Sair");

            const opcao = readlineSync.question("Escolha uma opcao: ");

            switch (opcao) {

                case "1":
                    this.menuCriarProduto();
                    break;

                case "2":
                    console.log(this.produtoServico.listarTodos());
                    break;

                case "3":
                    const codigoBusca = Number(readlineSync.question("Codigo: "));
                    const encontrado = this.produtoServico.buscarPorCodigo(codigoBusca);
                    console.log(encontrado ?? "Produto nao encontrado.");
                    break;

                case "4":
                    const codigoRemover = Number(readlineSync.question("Codigo: "));
                    const removido = this.produtoServico.removerProduto(codigoRemover);
                    console.log(removido ? "Produto removido." : "Produto nao encontrado.");
                    break;

                case "0":
                    console.log("Desligando sistema...");
                    return;

                default:
                    console.log("Opcao invalida.");
            }
        }
    }

    private menuCriarProduto(): void {

        const tipo = readlineSync.question("Tipo do produto: ");
        const codigo = Number(readlineSync.question("Codigo: "));
        const nome = readlineSync.question("Nome: ");
        const preco = Number(readlineSync.question("Preco: "));
        const estoque = Number(readlineSync.question("Estoque: "));

        let iluminacao: string = "";
        let clima: string = "";
        let solo: string = "";
        let regiao: string = "";

        if (tipo.toLowerCase() === "habitat") {
            iluminacao = readlineSync.question("Iluminaçao: ");
            clima = readlineSync.question("Clima: ");
            solo = readlineSync.question("Solo: ");
            regiao = readlineSync.question("Regiao: ");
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

        try {
            this.produtoServico.criarProduto(dados);
            console.log("Produto criado com sucesso!");
        } catch (e: any) {
            console.log("Erro:", e.message);
        }
    }
}

const menu = new Menu();
menu.iniciar();