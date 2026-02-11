/* Exercício 1: O Método Básico
Crie um objeto chamado calculadora. Ele deve ter uma propriedade valor iniciando em 0 e um método chamado adicionar. Esse método deve receber um número e somar ao valor do objeto usando a palavra-chave this.
O que fazer: Complete o código abaixo.
const calculadora = {
    valor: 0,
    adicionar: function(num) {
        // Seu código aqui: Use o 'this' para somar o 'num' ao 'valor'
    }
};

calculadora.adicionar(10);
console.log(calculadora.valor); */

const calculadora = {
    valor: 0,
    adicionar: function(num) {
        console.log(`Resultado ${num} + ${this.valor} = ${this.valor + num}`);
    }
};

calculadora.adicionar(10);