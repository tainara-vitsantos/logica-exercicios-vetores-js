//Escreva um algoritmo que receba uma lista de 8 números e substitua todas as ocorrências de um número par pela letra “P”.

let numeros = new Array(8)

for (let i = 0; i < numeros.length; i++) {
    numeros[i]= parseInt(prompt('Digite um número'))
}

for (let i = 0; i < numeros.length; i++){
    console.log(` Lista original: ${numeros[i]}`)
}

for (let i = 0; i < numeros.length; i++){
    if (numeros[i] % 2 == 0)
        {numeros[i] = 'P'}
}
    
for (let i = 0; i < numeros.length; i++) {
    console.log(`Lista atualizada: ${numeros[i]}`)
}


