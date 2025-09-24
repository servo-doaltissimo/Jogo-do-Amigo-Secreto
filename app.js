let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function padraoDeExibição(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak('Brazilian Portuguese Female', {rate:1.2});
}

function exbirMensagemInicial(){
    padraoDeExibição('h1', 'Jogo da Birrosca Secreta');
    padraoDeExibição('p', 'Escolha um número entre 1 e 10');
}

exbirMensagemInicial();

function vericarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        padraoDeExibição('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto com ${tentativas} ${palavraTentativa}!`;
        padraoDeExibição('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        if (chute > numeroSecreto) {
            padraoDeExibição('p', 'O número secreto é menor');
        }else {
            padraoDeExibição('p','O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

    function gerarNumeroAleatorio(){ 
        let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
        let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

        if (quantidadeDeElementosNaLista == numeroLimite){
            listaDeNumerosSorteados = [];
        }
        if (listaDeNumerosSorteados.includes(numeroEscolhido)){
            return gerarNumeroAleatorio();
        }else {
            listaDeNumerosSorteados.push(numeroEscolhido);
            console.log(listaDeNumerosSorteados);
            return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exbirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);

}