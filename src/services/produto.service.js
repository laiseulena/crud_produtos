import produtoRepository from "../repository/produto.repository.js";

async function createProdutoService(novoProduto) {
    const produtoSalvo  = await produtoRepository.createProdutoRepository(novoProduto);

    if (!produtoSalvo) {
        throw new Error("Erro ao criar novo produto!");
    }

    return produtoSalvo;
}

async function readAllProdutoService() {
    const produtos = await produtoRepository.readAllProdutoRepository();
    
    return produtos;
}

async function deleteProdutoService(id) {
    const mensagemRetorno = await produtoRepository.deleteProdutoRepository(id);
    
    if (!mensagemRetorno) {  //se não houver retorno, significa que houve algum erro na exclusão do produto (!)
        throw new Error("Erro ao deletar produto!");
    }
    return mensagemRetorno;
}

async function updateProdutoService(id, produtoAtualizado) {
    const produtodoRetorno = await produtoRepository.
    updateProdutoRepository(id, produtoAtualizado);

    if (!produtodoRetorno) {
        throw new Error("Erro ao atualizar produto!");
    }
    return produtodoRetorno;
}
export default {
    createProdutoService,
    readAllProdutoService,
    deleteProdutoService,
    updateProdutoService
}

// codigo que chama a função de criar produto no repository