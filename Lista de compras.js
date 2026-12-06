
const form = document.getElementById("form");
const input = document.getElementById("item");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

let produtos = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = input.value.trim();

    if (nome === "") {
        mensagem.textContent = "Digite um produto!";
        return;
    }

    produtos.push({
        nome: nome,
        concluido: false
    });

    input.value = "";
    mensagem.textContent = "Produto adicionado!";

    mostrarProdutos();
});

function mostrarProdutos() {
    lista.innerHTML = "";

    produtos.forEach(function(produto, index) {
        const li = document.createElement("li");

        if (produto.concluido) {
            li.classList.add("concluido");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = produto.concluido;

        checkbox.addEventListener("change", function() {
            produto.concluido = checkbox.checked;
            mostrarProdutos();
        });

        const nome = document.createElement("span");
        nome.textContent = produto.nome;

        const botao = document.createElement("button");
        botao.textContent = "Remover";
        botao.classList.add("remover");

        botao.addEventListener("click", function() {
            produtos.splice(index, 1);
            mensagem.textContent = "Produto removido!";
            mostrarProdutos();
        });

        li.appendChild(checkbox);
        li.appendChild(nome);
        li.appendChild(botao);

        lista.appendChild(li);
    });
}
