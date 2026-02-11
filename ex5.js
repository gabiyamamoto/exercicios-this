/* Exercício 5: Refatorando o "Truque Antigo"
Antes das Arrow Functions, os programadores usavam var self = this ou var that = this para não perder o contexto.

O que fazer: Refatore (reescreva) o código abaixo para o padrão moderno do ES6, eliminando a variável self e utilizando uma Arrow Function.
const usuario = {
    username: "dev_javascript",
    tags: ['js', 'programação', 'web'],
    listarTags: function() {
        var self = this; // O "truque antigo"
        this.tags.forEach(function(tag) {
            console.log(self.username + " marcou a tag: " + tag);
        });
    }
};

usuario.listarTags(); */

const usuario = {
    username: "dev_javascript",
    tags: ['js', 'programação', 'web'],
    listarTags: function() {
        this.tags.forEach((tag) => {
            console.log(this.username + " marcou a tag: " + tag);
        });
    }
};

usuario.listarTags();