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

/* Exercício 2: O Problema do Callback (setTimeout)
O código abaixo tenta exibir o nome de um pet após 1 segundo, mas ele resulta em undefined porque o this perde o contexto dentro da função tradicional do setTimeout.
O que fazer: Corrija o código usando uma Arrow Function para que o this.nome seja acessado corretamente.

const pet = {
    nome: "Rex",
    latir: function() {
        setTimeout(function() {
            console.log(this.nome + " latia: Au Au!");
        }, 1000);
    }
};

pet.latir(); // Atualmente exibe: "undefined latia: Au Au!" */

const pet = {
    nome: "Rex",
    latir: function() {
        setTimeout(() => {
            console.log(this.nome + " latia: Au Au!");
        }, 1000);
    }
};

pet.latir();

/* Exercício 3: O Erro da Arrow Function no Objeto
Um iniciante tentou criar um objeto carro usando Arrow Function para economizar código, mas o this.marca não funciona.
O que fazer: Explique por que o código abaixo falha (comente no código) e altere para o formato de função tradicional (ou método encurtado do ES6) para que ele funcione. */

const carro = {
    marca: "Toyota", 
    exibirMarca: () => { // Dentro do objeto exibirMarca a gente criou uma arrow function. Mas ela está no escopo global, porque objeto não cria escopo. Assim, o this não é capturado e resulta em undefined.
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: undefined"

/* Já no código corrigido, 

const carro = {
    marca: "Toyota",
    exibirMarca() {
        console.log("A marca do carro é: " + this.marca); 👈 this.marca === carro.marca === "Toyota"
    }
};

carro.exibirMarca(); 👈 Executa a função exibirMarca com this apontando para carro. Ou seja, this === carro */
