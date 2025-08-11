/*
Escreva um algoritmo que adicione a fruta 'Laranja' e o número 20 no início de uma lista utilizando o método unshift. 
Em seguida, exiba a lista atualizada.
Exemplo:
Lista original digitada pelo usuário: ['Maçã', 'Banana', 'Morango']
Lista atualizada: ['Laranja', 20, 'Maçã', 'Banana', 'Morango']*/


let frutas = new Array(3)

for (let i = 0; i < frutas.length; i++) {
    frutas[i]= prompt('Digite uma fruta')
}

for (let i = 0; i < frutas.length; i++){
    console.log(` Lista original: ${frutas[i]}`)
}

frutas.unshift('Laranja','20')


for (let i = 0; i < frutas.length; i++) {
console.log(`Lista atualizada: ${frutas[i]}`)
}