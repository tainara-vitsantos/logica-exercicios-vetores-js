//Escreva um algoritmo que receba uma lista de 6 números e retorne a soma de todos os elementos dessa lista.

let numeros = new Array(6)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

let soma = 0

for (let i = 0; i < numeros.length; i++){
    soma += numeros[i]
}
   
for (let i = 0; i < numeros.length; i++) {
    console.log(`A soma da lista original é: ${soma}`)
}
