/*
Escreva um algoritmo que leia uma lista (vetor) com 4 números e adicione o número
10 ao final da lista. Em seguida, exiba a lista atualizada.
Exemplo:
Lista original digitada pelo usuário: [5, 8, 3, 1]
Lista atualizada: [5, 8, 3, 1, 10]*/

let numeros = new Array(4)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

numeros.push(10)


for (let i = 0; i < numeros.length; i++) {
console.log(`Lista atualizada: ${numeros[i]}`)
}