let listaDeNumerosSorteados = []; // Lista para armazenar números já sorteados
let numeroLimite = 1000; // Limite para o número secreto
let numeroSecreto = gerarNumeroAleatorio(); // Gera o número secreto inicialmente
let tentativas = 1; // Contador de tentativas

// Função para exibir texto na tela e falar o texto
function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag); // Seleciona o elemento HTML pela tag
  campo.innerHTML = texto; // Atualiza o conteúdo do elemento com o texto fornecido
  responsiveVoice.speak(texto, "Brazilian Portuguese Female", { rate: 1.2 }); // Fala o texto em voz alta
}

// Função para exibir a mensagem inicial
function exibirMensagemInicial() {
  exibirTextoNaTela("h1", "Jogo do número secreto");
  exibirTextoNaTela("p", "Escolha um número entre 1 e 1000");
}
exibirMensagemInicial();

// Função para verificar o chute do usuário
function verificarChute() {
  let chute = document.querySelector("input").value; // Obtém o valor do input

  //Caso o chute seja igual ao número secreto
  if (chute == numeroSecreto) {
    // Verifica se o chute está correto
    exibirTextoNaTela("h1", "Acertou!");
    let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa"; // Define a palavra correta com base no número de tentativas
    let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`; // Mensagem final com o número de tentativas

    exibirTextoNaTela("p", mensagemTentativas); // Exibe a mensagem final
    document.getElementById("reiniciar").removeAttribute("disabled"); // Habilita o botão de reiniciar

    // Caso o chute seja diferente do número secreto
  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela("p", "O número secreto é menor");
    } else {
      exibirTextoNaTela("p", "O número secreto é maior");
    }
    tentativas++; // Incrementa o contador de tentativas
    limparCampo(); // Limpa o campo de input
  }
}

// Função para gerar um número aleatório único
function gerarNumeroAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); // Gera um número aleatório entre 1 e o número máximo
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; // Obtém a quantidade de elementos na lista de números sorteados

  if (quantidadeDeElementosNaLista == numeroLimite) {
    // Verifica se todos os números possíveis já foram sorteados
    listaDeNumerosSorteados = []; // Reseta a lista de números sorteados
  }

  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    // Verifica se o número já foi sorteado
    return gerarNumeroAleatorio(); // Chama a função novamente para gerar um novo número
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido); // Adiciona o número à lista de números sorteados
    console.log(listaDeNumerosSorteados); // Exibe a lista de números sorteados no console (para fins de depuração)
    return numeroEscolhido; // Retorna o número sorteado
  }
}

// Função para limpar o campo de input
function limparCampo() {
  chute = document.querySelector("input"); // Seleciona o campo de input
  chute.value = ""; // Limpa o valor do campo de input
}

// Função para reiniciar o jogo
function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio(); // Gera um novo número secreto
  limparCampo(); // Limpa o campo de input
  tentativas = 1; // Reseta o contador de tentativas
  exibirMensagemInicial(); // Exibe a mensagem inicial
  document.getElementById("reiniciar").setAttribute("disabled", true); // Desabilita o botão de reiniciar
}
