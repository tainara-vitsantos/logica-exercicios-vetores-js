/*
 Escreva um algoritmo que leia uma lista com 4 frutas e que remova o último elemento
da lista de frutas. Em seguida, exiba a lista atualizada.
Exemplo:
Lista original digitada pelo usuário: ['Maçã','Banana','Morango','Pera']
Lista atualizada: ['Maçã','Banana','Morango']*/

let frutas = new Array(4)

for (let i = 0; i < frutas.length; i++) {
    frutas[i]= prompt('Digite uma fruta')
}

for (let i = 0; i < frutas.length; i++){
    console.log(` Lista original: ${frutas[i]}`)
}

frutas.pop()


for (let i = 0; i < frutas.length; i++) {
console.log(`Lista atualizada: ${frutas[i]}`)
}
