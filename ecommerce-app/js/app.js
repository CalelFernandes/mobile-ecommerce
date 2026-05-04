let produtos = [];
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function mostrarPagina(id) {
    let paginas = document.querySelectorAll(".pagina");

    paginas.forEach(function(pagina) {
        pagina.classList.add("d-none");
    });

    document.getElementById(id).classList.remove("d-none");

    if (id === "carrinho") {
        mostrarCarrinho();
    }
}

function carregarProdutos() {
    fetch("https://fakestoreapi.com/products")
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            produtos = dados;
            mostrarProdutos();
        })
        .catch(function() {
            document.getElementById("listaProdutos").innerHTML = "<p>Erro ao carregar produtos.</p>";
        });
}

function mostrarProdutos() {
    let lista = document.getElementById("listaProdutos");
    lista.innerHTML = "";

    produtos.forEach(function(produto) {
        let coluna = document.createElement("div");
        coluna.className = "col-12 col-md-6 col-lg-4";

        coluna.innerHTML = `
            <div class="card card-produto">
                <img src="${produto.image}" class="card-img-top" alt="${produto.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${produto.title}</h5>
                    <p class="card-text preco">R$ ${produto.price.toFixed(2)}</p>
                    <button class="btn btn-success mt-auto" onclick="adicionarCarrinho(${produto.id})">
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        `;

        lista.appendChild(coluna);
    });
}

function adicionarCarrinho(id) {
    let produto = produtos.find(function(item) {
        return item.id === id;
    });

    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Produto adicionado ao carrinho!");
}

function mostrarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    let total = document.getElementById("totalCarrinho");

    lista.innerHTML = "";

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>O carrinho está vazio.</p>";
        total.textContent = "";
        return;
    }

    let valorTotal = 0;

    carrinho.forEach(function(produto, index) {
        valorTotal += produto.price;

        let item = document.createElement("div");
        item.className = "item-carrinho";

        item.innerHTML = `
            <h5>${produto.title}</h5>
            <p>R$ ${produto.price.toFixed(2)}</p>
            <button class="btn btn-danger btn-sm" onclick="removerItem(${index})">Remover</button>
        `;

        lista.appendChild(item);
    });

    total.textContent = "Total: R$ " + valorTotal.toFixed(2);
}

function removerItem(index) {
    carrinho.splice(index, 1);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    mostrarCarrinho();
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}

carregarProdutos();