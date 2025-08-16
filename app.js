let listaNumerosSorteados = [];
let numerosLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

  function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial() {
  exibirTextoNaTela('h1', 'Jogo do Número Secreto');
  exibirTextoNaTela('p', 'Escolha um número de 1 a 100');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Parabéns você Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} tentativas!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }

}
       function gerarNumeroAleatorio() {
         let numeroEscolhido = parseInt(Math.random() * numerosLimite + 1); 
         let quantidadeElementosLista = listaNumerosSorteados.length;

         if(quantidadeElementosLista == numerosLimite){
            listaNumerosSorteados= [];
         }

         if(listaNumerosSorteados.includes(numeroEscolhido)){
          return gerarNumeroAleatorio();
         } else{
          listaNumerosSorteados.push(numeroEscolhido);
          return numeroEscolhido;
         }
} 

function limparCampo() {
  chute = document.querySelector('input');
  chute.value = '';
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  limparCampo();
  tentativas = 1;
  exibirMensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', true)
}