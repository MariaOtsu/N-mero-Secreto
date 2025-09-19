//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.


const nomes = [];
const listaNomes = document.getElementById('listaAmigos');
const nomeSelecionado = document.getElementById('resultado');

function adicionarAmigo() {
    const nomeElemento = document.getElementById('amigo');
    const nome = nomeElemento.value.trim(); 

    if (nome) { 
        nomes.push(nome); 
        atualizaListaNomes();
        nomeElemento.value = '';
    } else {
        alert('Digite um nome');
    }
}

function atualizaListaNomes() {
    listaNomes.innerHTML = ''; 
    nomes.forEach((nome, index) => {
        const li = document.createElement('li');
        li.textContent = `${nome}`;
        listaNomes.appendChild(li);
    });
}

function sortearAmigo() {
    if (nomes.length === 0) {
       alert ('Digite nomes à lista') ;
       return;
    }

    const numAleat = Math.floor(Math.random() * nomes.length);
    const nomeSorteado = nomes[numAleat]; 
    
    nomeSelecionado.textContent = 'O amigo secreto sorteado é: ' + nomeSorteado; 
}

