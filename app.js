let listaDeNumerosSorteador = [];
let limiteden = 10;
let numeroAleatorio = gerarNumeroAleatório();
let tentativas = 0;

function exibirTextonaTela (tag, texto) {
       let campo = document.querySelector(tag);
      campo.innerHTML = texto;
       if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
mensageminicial();

function mensageminicial() {
exibirTextonaTela('h1', 'Jogo do número secreto');
exibirTextonaTela('p', 'Escolha um número entre 1 e '+ limiteden);
}

function verificarChute() {
    tentativas++
    let chute = document.querySelector('input').value;
    if (chute == numeroAleatorio) {
        exibirTextonaTela('h1','Parabéns');
        let pt = tentativas > 1? 'tentativas':'tentativa';
        let mensagemt = `você acertou o número secreto com ${tentativas} `+ pt;
        exibirTextonaTela('p',mensagemt);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroAleatorio) {
            exibirTextonaTela('p','O número secreto é menor que '+ chute);
        } else {
            exibirTextonaTela('p','O número secreto é maior que '+ chute);
        }
        limparcampo();
    }
} 

console.log (numeroAleatorio);

function gerarNumeroAleatório() {
    let numeroEscolhido = parseInt(Math.random() * limiteden + 1);
    let qdenl = listaDeNumerosSorteador.length;
    if (qdenl == limiteden) {
        listaDeNumerosSorteador = [];
    }
    
    if (listaDeNumerosSorteador.includes(numeroEscolhido)) {
        return gerarNumeroAleatório();
    } else {
        console.log(listaDeNumerosSorteador);
        listaDeNumerosSorteador.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparcampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarjogo () {
    numeroAleatorio = gerarNumeroAleatório();
    limparcampo();
    mensageminicial();
    tentativas = 0;
    document.getElementById('reiniciar').setAttribute('disabled',true);
    console.log (numeroAleatorio);
}