/* Exercício 3: O Erro da Arrow Function no Objeto
Um iniciante tentou criar um objeto carro usando Arrow Function para economizar código, mas o this.marca não funciona.
O que fazer: Explique por que o código abaixo falha (comente no código) e altere para o formato de função tradicional (ou método encurtado do ES6) para que ele funcione. */

const carro = {
    marca: "Toyota", 
    exibirMarca: () => { // Dentro da propriedade exibirMarca a gente criou uma arrow function. E em arrow functions, o this é definido lexicalmente, ou seja, onde ele foi criado. Nesse caso, este objeto foi criado no escopo global, o this aqui será o this global, e não o objeto carro.
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: undefined"

/* Já no código corrigido, a propriedade exibirMarca recebe como valor uma função. E no momento em que chamamos essa função com "carro.exibirMarca()", o js define o valor de this como sendo o objeto antes do ponto, no caso, "carro". Assim:

const carro = {
    marca: "Toyota",
    exibirMarca() {
        console.log("A marca do carro é: " + this.marca); 👈 this.marca === carro.marca === "Toyota"
    }
};

carro.exibirMarca(); 👈 Executa a função exibirMarca com this apontando para carro. Ou seja, this === carro */