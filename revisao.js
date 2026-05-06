/**
 * RAM:
 * 
 */

//criação da variável nome
nome = "Rondinele"

//imprimir o valor da variável nome
console.log(nome)

let soma = 4 + 4
console.log(soma)

const pi = 3.14

let saldo = 0
console.log(saldo)

saldo = saldo + 100
console. log(saldo)

saldo = saldo - 50
console.log(saldo)

let idade = 16

if (idade >= 18){
    console.log("Entrada permitida")
}else {
    console.log("Entrada negada, chame o responsável")
}

let nota = 4.9999999999

if (nota >= 7){
    console.log("Aprovado")
}else if (nota >=5){
    console.log("Recuperação")
}else{
    console.log("Reprovado")
}

/**
 * 
 * nota >=7
 * 
 * Edinelson é professor
 * Voçê passou na matéria do edinelson
 */


let temIngresso = false 
idade = 18
let vip = true

if (temIngresso == true && idade >= 18){
    console.log("Entrada permitida");
if (vip == true){
    console.log("Entrada VIP");
}else{
    console.log("Entrada na área vip negada");
    
}
}else {
    console.log("Entrada negada");
}

let contador = 100

while (contador <= 100 && contador > 0){
    console.log(contador)
    contador = contador - 1
}