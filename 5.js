//Escreva um algoritmo que receba uma lista de 7 números e retorne a média aritmética desses números.

let numeros = new Array(7)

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

let media = soma / numeros.length
   
for (let i = 0; i < numeros.length; i++) {
    console.log(`A média aritmética da lista original é: ${media}`)
}

