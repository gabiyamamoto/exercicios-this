/* Exercício 4: O Contador com setInterval
Imagine que você está criando um contador de segundos para um site. O código abaixo falha porque, a cada segundo, o this.segundos não é encontrado dentro da função do setInterval.
O que fazer: Sem usar variáveis auxiliares (como let self = this), use uma Arrow Function para fazer o contador funcionar.

function Relogio() {
    this.segundos = 0;

    setInterval(function() {
        this.segundos++;
        console.log("Segundos passados: " + this.segundos);
    }, 1000);
}

// const meuRelogio = new Relogio(); 
// Dica: Ao instanciar, ele deve começar a contar 1, 2, 3... */

function Relogio() {
    this.segundos = 0;

    setInterval(() => {
        this.segundos++;
        console.log("Segundos passados: " + this.segundos);
    }, 1000);
}