let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("input[type='text']");
let dados = [];

async function iniciarBusca(){
    // Carrega os dados do JSON apenas na primeira busca
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    let termoBusca = campoBusca.value.toLowerCase();

    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar){
    cardContainer.innerHTML = ""; // Limpa os cards antigos
    for(let dado of dadosParaRenderizar){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }

}