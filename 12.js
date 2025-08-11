//Escreva um algoritmo que receba uma lista de 8 números e armazene-os em um vetor. Em seguida, o usuário deverá digitar um outro número que será armazenado em uma variável comum. O algoritmo deverá usar esse último número para pesquisar se há ou não, ocorrências dele no vetor digitado. Lista digitada pelo usuário: [10, 12, 3, 14, 25, 42, 7, 19] Número de pesquisa: 14 . Saída: o número 14 está contido no vetor.*/
 
let numeros = new Array(8)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

let numeroVetor = parseInt(prompt("Digite o número a ser pesquisado:"))

if (numeros.includes(numeroVetor)) {
    console.log(`O número ${numeroVetor} está contido no vetor.`)
} else {
    console.log(`O número ${numeroVetor} não está contido no vetor.`)
}
