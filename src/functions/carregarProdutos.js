const fs = require('fs/promises');

const cadastrarProduto = require('./cadastrarProduto');
const consultarProdutos = require('./consultarProdutos');
const salvarProdutos = require('./salvarProdutos');

async function carregarProdutos() {
    
    const path = require('path');
    const caminho = path.join(__dirname, '..', 'produtos.json');
    const dados = await fs.readFile(caminho, 'utf8');

    produtos = JSON.parse(dados);
}
module.exports = carregarProdutos;