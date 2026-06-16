const readline = require('readline/promises');
const cadastrarProduto = require('./functions/cadastrarProduto');
const carregarProdutos = require('./functions/carregarProdutos');
const consultarProdutos = require('./functions/consultarProdutos'); 
const entradaProduto = require('./functions/entradaProduto');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout});


async function menu() {

    console.clear();

    console.log("======================");
    console.log("   MENU WMS - TESTES");
    console.log("======================");
    console.log("1- Cadastrar produto");
    console.log("2- Consultar produtos");
    console.log("3- Entrada produto");
    console.log("4- Saida produto");
    console.log("5- Sair");

    const respostaMenu = Number(
        await rl.question(
            "Digite a opção desejada: "
        )
    );

    switch (respostaMenu) {

        case 1:
            console.clear();
            await cadastrarProduto();
            break;

        case 2:
            console.clear();
            await consultarProdutos();
            break;

        case 3:
            console.clear();
            await entradaProduto();
            break;

        case 4:
            console.clear();
            console.log("Saída produto");
            break;

        case 5:
            console.clear();
            console.log("Saindo do Menu...");
            rl.close();
            return;

        default:
            console.log("Opção inválida!");
    }

   /* await rl.question(
        "\nPressione ENTER para voltar ao menu..."
    );*/

    // await menu();
}

async function main() {

    await carregarProdutos();
    await menu();
}

main();