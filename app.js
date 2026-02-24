let totalGeral;
limpar();

function adicionar() {
    // adicionar os itens
let nomeItem = document.getElementById("produto").value;
let quantidade = document.getElementById("quantidade").value;
let nome = nomeItem.split("-") [0];
let valor = nomeItem.split("R$") [1] ;   
    //calcular o valor total;
let valorTotal = quantidade * valor;        
    //add no carrinho
let itemCarrinho = document.getElementById("lista-produtos");
itemCarrinho.innerHTML = itemCarrinho.innerHTML +  `<span class="texto-azul">${quantidade}x</span> ${nome} <span class="texto-azul">R$${valor}</span>
        </section>`;

    //add valor total
    totalGeral = totalGeral + valorTotal;
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$ ${totalGeral}`;



}


function limpar() {
totalGeral = 0
document.getElementById("valor-total").textContent = "" 
document.getElementById("lista-produtos").textContent = "" 
}