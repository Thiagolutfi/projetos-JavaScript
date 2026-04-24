// Crie uma função que valide se um número é positivo, negativo ou zero.

function validadorNumero(numero) {
    if (numero > 0) {
        return "Positivo";
    }else if (numero < 0) {
        return "Negativo";
    }else {
        return "O número é zero.";
    }
}

console.log(validadorNumero(-3));
        
//Implemente uma função que verifique se uma pessoa é maior de idade.

function validadorIdade (idade) {
    return 18 <= idade ? "Maior de idade" : "Menor de idade";
}

console.log(validadorIdade(19));

//Desenvolva uma função que valide se uma string é vazia ou não.

function validadorString (string) {
    return string === "" ? "Srting vazia" : "String não vazia";
}

console.log(validadorString("Com texto."));
console.log(validadorString(""));

//Crie uma função que determine se um ano é bissexto

function verificarAnoBissexto(ano) {
    if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
        return "Ano bissexto";
    } else {
        return "Não é bissexto";
    }
}

console.log(verificarAnoBissexto(2025));

//Implemente uma função que calcule a média de dois números, interrompendo a execução se algum dos números não for válido.

function caculadorMedia (num1, num2) {
    if (isNaN(num1) || isNaN(num2)) {
        return "Um dos números não é valido";
    }else {
        return (num1 + num2) / 2;
    }
}

console.log(caculadorMedia(8,5));
//Desenvolva uma função que receba um array como parâmetro e retorne o seu tamanho.

function tamanhoLista() {
    return tamanhoLista.length;
}

const listaEx = [1,2,3,4,5,6,7,8,9,10];
console.log(caculadorMedia(listaEx));

//Crie um array e utilize a função includes para verificar se um elemento específico está presente

const array = [0,2,4,5,6,7];
let chute = prompt("Digite um numero para saber se esta na lista ou não: ");
if (array.includes(chute)) {
    alert("Está incluso.");
}else {
    alert("Não esta incluso.");
}


//Implemente uma função que receba um array e um elemento, e retorne se o elemento está presente no array.

function numeroEstaNaLista(lista, elemento) {
    return lista.includes(elemento);

}


//Crie um array de strings e utilize includes para verificar se uma determinada string está presente.

const palavras = ["maçã", "banana", "laranja", "uva"];
console.log("A palavra 'banana' está no array?", palavras.includes("banana"));

//Desenvolva uma função que receba um array de objetos representando estudantes de um curso e um objeto que representa um estudante procurado. Depois retorne se o objeto está presente no array.

function verificarObjetoNoArray(arr, objeto) {
    return arr.some(item => JSON.stringify(item) === JSON.stringify(objeto));

}

//Crie uma função que receba um array de números e retorne a soma dos elementos pares e o produto dos elementos ímpares.

function calcularSomaProduto(array) {
    let somaPares = 0;
    let produtoImpares = 1;

    for (let numero of array) {
        if (numero % 2 === 0) {
            somaPares += numero;
        } else {
            produtoImpares *= numero;
        }
    }

    return {
        somaPares,
        produtoImpares
    };
}