/*Faça um algoritmo que leia 6 números e armazene em um vetor. Depois, some os 3
primeiros elementos deste vetor.
*/

let numeros = new Array(6)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

let soma = numeros[0]+ numeros[1]+ numeros[2]

for (let i = 0; i < numeros.length; i++) {
    console.log(`A somas dos três primeiros é: ${soma}`)
}

