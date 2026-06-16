const cadastrarProduto = require('./cadastrarProduto');
const carregarProdutos = require('./carregarProdutos');
const consultarProdutos = require('./consultarProdutos');
const salvarProdutos = require('./salvarProdutos');
const readline = require('readline/promises');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout});


async function entradaProduto() {
    console.log("\n=== Entrada de Produto ===");

    let idEntrada = await rl.question(
        "\nDigite o número identificador do produto: "
    );

    if (!produtos.some(p => p.id === Number(idEntrada))) {
        console.log("Produto não encontrado! Tente novamente.");

        do {
            idEntrada = await rl.question("\nDigite o número identificador do produto: ");
        } while (!produtos.some(p => p.id === Number(idEntrada)));
    }

    const produto = produtos.find((p) => p.id === Number(idEntrada));
    if (produto) {
        const quantidadeEntrada = Number(
            await rl.question("\nDigite a quantidade de entrada: ")
        );
        produto.estoque += quantidadeEntrada;
            console.log(`\nEntrada registrada! Novo estoque de ${produto.descricao}: ${produto.estoque}`);
        
    };
    await salvarProdutos();
}
module.exports = entradaProduto;