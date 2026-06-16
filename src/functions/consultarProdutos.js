const cadastrarProduto = require('./cadastrarProduto');
const carregarProdutos = require('./carregarProdutos');
const salvarProdutos = require('./salvarProdutos');
const entradaProduto = require('./entradaProduto');


async function consultarProdutos() {
    
    console.log("\n=== Produtos Cadastrados ===");

    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }
    produtos.forEach((produto, index) => {
        const id = index + 1;
        console.log(`\nID: ${id}`);
        console.log(
            `Descrição: ${produto.descricao}`
        );
        console.log(
            `Endereço: ${produto.endereco}`
        );
        console.log(
            `Estoque: ${produto.estoque}`
        );
        
        /*1 - Listar Todos
        2 - Buscar por Descrição
        3 - Buscar por Endereço
        4 - Excluir Produto
        5 - Voltar*/
    });
    console.log("\n========================"); 
    console.log("1 - Listar Todos");
    console.log("2 - Buscar por Descrição");
    console.log("3 - Buscar por Endereço");
    console.log("4 - Excluir Produto");
    console.log("5 - Voltar");
}

module.exports = consultarProdutos;