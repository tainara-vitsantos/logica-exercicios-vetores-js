/*Faça um algoritmo que receba o nome de uma pessoa, em seguida substitua todas as ocorrências de letra “’a” por “i”. Por exemplo: se o usuário digitar “Amanda”, a saída deverá ser “Imindi”.*/

let nome = prompt("Digite seu nome:")
let semA = " "

for (let i = 0; i < nome.length; i++) {
    let letra = nome[i]

    if (letra == 'a') {
        semA += 'i'
    } else if (letra == 'A') {
        semA += 'I'
    } else {
        semA += letra
    }
}

console.log(`Nome original ${nome}\nNome sem o A ${semA}`)
