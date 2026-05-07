let lista = [];
 
function adicionar(nome, preco, imagem, descricao) {

    let produtoExistente = lista.find(function(produto) {
        return produto.nome === nome;
    });

    if (produtoExistente) {

        produtoExistente.quantidade += 1;

    } else {

        let produto = {
            nome: nome,
            preco: preco,
            imagem: imagem,
            descricao: descricao,
            quantidade: 1
        };

        lista.push(produto);
    }

    atualizar();
}
 
function remover(index) {
    lista.splice(index, 1);
    atualizar();
}
 
function limpar() {
    lista = [];
    atualizar();
}

function finalizarCompra() {
    if (lista.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = lista.reduce(function(soma, produto) {
        return soma + (produto.preco * produto.quantidade);
    }, 0);

    alert("Compra finalizada! 🛍️\nTotal: " + total.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }));

    lista = [];
    atualizar();
}
 
function atualizar() {
    let carrinho = document.getElementById("carrinho");
    carrinho.innerHTML = "";
 
    lista.forEach(function(produto, index) {
        carrinho.innerHTML += `
            <div class="card">
                <img src="${produto.imagem}">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <p>R$ ${produto.preco},00</p>
                <p><strong>Quantidade:</strong> ${produto.quantidade}</p>
                <button onclick="remover(${index})">Remover</button>
            </div>
        `;
    });
 
    let total = lista.reduce(function(soma, produto) {
        return soma + (produto.preco * produto.quantidade);
    }, 0);
 
    document.getElementById("total").innerText = total + ",00";
}