const path = require('path');
const fs = require('fs/promises');

const cadastrarProduto = require('./cadastrarProduto');
const carregarProdutos = require('./carregarProdutos');
const consultarProdutos = require('./consultarProdutos');
const entradaProduto = require('./entradaProduto');

async function salvarProdutos(produtos) {
    const caminho = path.join(__dirname, '..', 'produtos.json');
    await fs.writeFile(caminho, JSON.stringify(produtos, null, 2));
}
module.exports = salvarProdutos;