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