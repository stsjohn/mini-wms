const readline = require('readline/promises');
const fs = require('fs/promises');

const salvarProdutos = require('./salvarProdutos');
const consultarProdutos = require('./consultarProdutos');
const carregarProdutos = require('./carregarProdutos');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function cadastrarProduto() {

    console.log("\n=== Cadastro de Produto ===");

    const descricao = await rl.question(
        "Digite o nome do produto: "
    );

    let endereco = await rl.question(
        "Digite o endereço do produto: "
    );

    if (produtos.some(p => p.endereco === endereco)) {
        console.log("Endereço já cadastrado! Tente novamente.");
        do {
            const novoEndereco = await rl.question(
                "Digite o endereço do produto: "
            );
            endereco = novoEndereco;
        } while (produtos.some(p => p.endereco === endereco));
    }

    const estoque = Number(await rl.question(
        "Digite a quantidade em estoque: "
    )
    );

    const produto = {
        id,
        descricao,
        endereco,
        estoque
    };

    produtos.push(produto);
    await salvarProdutos(produtos);
    console.log("\nProduto cadastrado com sucesso!");
}
module.exports = cadastrarProduto;