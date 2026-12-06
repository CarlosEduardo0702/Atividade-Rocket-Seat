

const quantidade = document.getElementById("quantidade");
const minimo = document.getElementById("minimo");
const maximo = document.getElementById("maximo");
const repetir = document.getElementById("repetir");
const botao = document.getElementById("sortear");
const numeros = document.getElementById("numeros");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    const qtd = Number(quantidade.value);
    const min = Number(minimo.value);
    const max = Number(maximo.value);

    numeros.innerHTML = "";
    mensagem.textContent = "";

    if (
        quantidade.value === "" ||
        minimo.value === "" ||
        maximo.value === ""
    ) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    if (!Number.isInteger(qtd) || qtd < 1) {
        mensagem.textContent = "Digite uma quantidade válida!";
        return;
    }

    if (
        !Number.isInteger(min) ||
        !Number.isInteger(max) ||
        min > max
    ) {
        mensagem.textContent = "Verifique o intervalo dos números!";
        return;
    }

    const totalNumeros = max - min + 1;

    if (!repetir.checked && qtd > totalNumeros) {
        mensagem.textContent = "Não existem números suficientes nesse intervalo!";
        return;
    }

    let sorteados = [];

    while (sorteados.length < qtd) {

        const numero = Math.floor(
            Math.random() * (max - min + 1)
        ) + min;

        if (repetir.checked || !sorteados.includes(numero)) {
            sorteados.push(numero);
        }
    }

    sorteados.forEach(function(numero) {

        const elemento = document.createElement("div");

        elemento.classList.add("numero");
        elemento.textContent = numero;

        numeros.appendChild(elemento);
    });

});
