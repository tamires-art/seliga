// VARIÁVEIS

let tempo = 0;
let tempoInicial = 0;
let intervalo = null;
let pausado = false;

// SELETORES HTML

const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const campoTempo = document.querySelector("#tempoInicial");

const botaoIniciar = document.querySelector("#iniciar");
const botaoPausar = document.querySelector("#pausar");
const botaoReiniciar = document.querySelector("#reiniciar");

const progresso = document.querySelector("#progresso");

// FUNÇÃO PARA INICIAR E CONTINUAR

botaoIniciar.addEventListener("click", function() {

    // DESAFIO 2: Impedir que existam vários intervalos rodando ao mesmo tempo
    if (intervalo !== null) {
        alert("A contagem já está em andamento!");
        return;
    }

    // Se NÃO estiver pausado, inicia uma nova contagem do zero
    if (!pausado) {
        // DESAFIO 1: Verificar se o tempo informado é válido
        if (
            campoTempo.value.trim() === "" ||
            !Number.isInteger(Number(campoTempo.value)) ||
            Number(campoTempo.value) <= 0
        ) {
            alert("Digite um tempo inteiro maior que zero!");
            return;
        }

        tempoInicial = Number(campoTempo.value);
        tempo = tempoInicial;
    }

    pausado = false;
    mensagem.textContent = "Contagem em andamento!";
    atualizarContador();

    // DESAFIO 3: Criar a contagem utilizando setInterval()
    intervalo = setInterval(function() {
        tempo--;
        atualizarContador();
    }, 1000);
});

// FUNÇÃO PARA PAUSAR

botaoPausar.addEventListener("click", function() {

    // Só pausa se a contagem realmente estiver rodando
    if (intervalo !== null) {
        // DESAFIO 4: Interromper temporariamente a contagem
        clearInterval(intervalo);
        intervalo = null;
        pausado = true;
        mensagem.textContent = "Contagem pausada!";
    }
});

// FUNÇÃO PARA REINICIAR

botaoReiniciar.addEventListener("click", function() {
    clearInterval(intervalo);
    intervalo = null;
    pausado = false;

    contador.classList.remove("pulsar");

    // DESAFIO 5: Parar a contagem e recuperar o tempo inicial
    if (tempoInicial > 0) {
        tempo = tempoInicial;
        contador.className = "";
        mensagem.textContent = "Contagem reiniciada!";
        atualizarContador();
    } else {
        tempo = 0;
        contador.textContent = "00:00";
        progresso.style.width = "0%";
        mensagem.textContent = "Informe um tempo para começar!";
    }
});

// FUNÇÃO DE ATUALIZAÇÃO

function atualizarContador() {

    // DESAFIO 6: Atualizar o número apresentado na página
    contador.innerText = tempo;

    // DESAFIO 7: Atualizar a barra de progresso (usando o seletor #progresso correto)
    let porcentagem = (tempo / tempoInicial) * 100;
    progresso.style.width = porcentagem + "%";

    // Mensagens diferentes conforme o andamento da contagem
    if (tempo > 0) {
        if (porcentagem <= 25) {
            mensagem.textContent = "Reta final! Prepare-se!";
        } else if (porcentagem <= 50) {
            mensagem.textContent = "Metade do tempo já passou!";
        } else {
            mensagem.textContent = "Contagem em andamento!";
        }
    }

    // DESAFIO 8: Verificar se o tempo chegou a zero
    if (tempo <= 0) {
        clearInterval(intervalo);
        intervalo = null;
        pausado = false;

        // DESAFIO 9: Apresentar a mensagem final
        mensagem.innerText = "Tempo esgotado!";
    }
}