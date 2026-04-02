let carrinho = [];
let total = 0;

function adicionar() {
    let jogo = document.querySelector("input[name='jogo']:checked");
    let qtd = parseInt(document.getElementById("quantidade").value);

    if (!jogo) {
        alert("Escolha um item esportivo!");
        return;
    }

    if (!qtd || qtd <= 0) {
        alert("Quantidade inválida!");
        return;
    }

    let nome = "";
    let preco = 0;

    switch(jogo.value) {
        case "1":
            nome = "Bola de Futebol";
            preco = 200;
            break;
        case "2":
            nome = "Camisa futebol Americano";
            preco = 150;
            break;
        case "3":
            nome = "Luva de Goleiro";
            preco = 180;
            break;
        case "4":
            nome = "Bola de tenis";
            preco = 100;
            break;
        case "5":
            nome = "Camisa basquete";
            preco = 220;
            break;
    }

    let totalItem = preco * qtd;
    carrinho.push(nome + " x" + qtd + " - R$ " + totalItem.toFixed(2));
    total += totalItem;

    mostrarCarrinho();
}

function mostrarCarrinho() {
    let lista = "";
    for (let i = 0; i < carrinho.length; i++) {
        lista += carrinho[i] + "<br>";
    }
    document.getElementById("carrinho").innerHTML = lista;
}

function mostrarParcelas(mostrar) {
    let divParcelas = document.getElementById("parcelasDiv");
    if (mostrar) {
        divParcelas.style.display = "block";
    } else {
        divParcelas.style.display = "none";
    }
}

function finalizar() {
    if (carrinho.length === 0) {
        alert("Carrinho vazio!");
        return;
    }

    let pagamento = document.querySelector("input[name='pagamento']:checked");
    if (!pagamento) {
        alert("Escolha a forma de pagamento!");
        return;
    }

    let forma = pagamento.value === "pix" ? "PIX" :
               pagamento.value === "cartao" ? "Cartão" :
               "Dinheiro";

    let infoParcelas = "";
    if (pagamento.value === "cartao") {
        let parcelas = parseInt(document.getElementById("parcelas").value);
        let valorParcela = total / parcelas;
        infoParcelas = "<br>Parcelas: " + parcelas + "x de R$ " + valorParcela.toFixed(2);
    }

    document.getElementById("carrinho").innerHTML += "<hr>" +
        "Forma de pagamento: " + forma + infoParcelas +
        "<br>Total geral: R$ " + total.toFixed(2);
}
