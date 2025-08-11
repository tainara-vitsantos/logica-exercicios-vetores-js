// Crie um algoritmo para ler 5 números inteiros, armazene-os em um vetor, e mostre a quantidade de números pares e ímpares deste vetor.



let numeros = new Array(5)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

let pares = 0
let impares = 0 

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 == 0) {
        pares++
    } else {
        impares++
    }
}


for (let i = 0; i < numeros.length; i++) {
    console.log(`Lista atualizada:\nPares:${pares}\nImpares:${impares}`)
}