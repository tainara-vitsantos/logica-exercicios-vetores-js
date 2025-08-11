
/*Crie um programa que solicite a entrada de 5 números pelo usuário, armazenando-os em um vetor, e então monte outro vetor com os valores do primeiro multiplicados por 2, e exiba os valores dos dois vetores na tela.*/

let numeros = new Array(5)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

for (let i = 0; i < numeros.length; i++) {
    console.log(`O dobro de ${numeros[i]} é ${numeros[i] * 2 }`)
}
