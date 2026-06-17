const cadastrarProduto = require('./cadastrarProduto');
const carregarProdutos = require('./carregarProdutos');
const salvarProdutos = require('./salvarProdutos');
const entradaProduto = require('./entradaProduto');
const rl = require('../readline/rl');

async function consultarProdutos() {
    
    console.log("\n=== Consulta de Produtos ===");

     
    console.log("\n========================"); 
    console.log("1 - Listar Todos");
    console.log("2 - Buscar por Id");
    console.log("3 - Buscar por Endereço");
    console.log("4 - Excluir Produto");
    console.log("5 - Voltar");

    const respostaMenu = Number(
        await rl.question(
            "Digite a opção desejada: "
        )
    );
    switch (respostaMenu) {

        case 1:
            console.clear();
            if (produtos.length === 0) {
                console.log("Nenhum produto cadastrado.");
                return;
            }
            produtos.forEach((produto, index) => {

                console.log(`\nId: ${produto.id}`
                );
                console.log(
                    `Descrição: ${produto.descricao}`
                );
                console.log(
                    `Endereço: ${produto.endereco}`
                );
                console.log(
                    `Estoque: ${produto.estoque}`
                );


            });
            break;

        case 2:
            console.clear();
            console.log("\n=== Buscar por Id ===");
            const idBusca = Number(
                await rl.question(
                    "Digite o ID do produto: "
                )
            );
            let produtoEncontrado = produtos.find((p) => p.id === idBusca);
            if (produtoEncontrado) {
                console.log(`\nId: ${produtoEncontrado.id}`);
                console.log(`Descrição: ${produtoEncontrado.descricao}`);
                console.log(`Endereço: ${produtoEncontrado.endereco}`);
                console.log(`Estoque: ${produtoEncontrado.estoque}`);
            } else {
                console.log("Produto não encontrado.");
            }
            break;

        case 3:
            console.clear();
            console.log("\n=== Buscar por Endereço ===");
            const enderecoBusca = await rl.question(
                "Digite o endereço do produto: "
            );
            let produtosEncontrado = produtos.filter((p) => p.endereco === enderecoBusca);
            if (produtosEncontrado.length > 0) {
                produtosEncontrado.forEach((produto) => {
                    console.log(`\nId: ${produto.id}`);
                    console.log(`Descrição: ${produto.descricao}`);
                    console.log(`Endereço: ${produto.endereco}`);
                    console.log(`Estoque: ${produto.estoque}`);
                });
            } else {
                console.log("Nenhum produto encontrado com o endereço informado.");
            }
            break;

        case 4:
            console.clear();
            
            break;

        case 5:
            console.clear();
           
            return;

        default:
            console.log("Opção inválida!");
    }

    await rl.question(
        "\nPressione ENTER para voltar ao menu de consulta..."
    );
    console.clear();
    await consultarProdutos();


}

module.exports = consultarProdutos;