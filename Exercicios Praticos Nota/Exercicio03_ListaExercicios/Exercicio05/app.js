/***********************************************************************************
 * Objetivo: Arquivo responsável pela entrada e saida de dadospara verificar numeros
 * pares e impares
 * Data: 09/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *********************************************************************************/

//import da biblioteca readline
const readline = require('readline')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite o primeiro numero: ', function (numero1) {
    let primeiroNum = numero1
    entradaDeDados.question('Digite o segundo numero: ', function (numero2) {
        let segundoNum = numero2
        entradaDeDados.question('1 - Lista de pares\n2 - Lista de impares\n3 - Verificar lista completa\nDigite a sua escolha: ', function (escolha) {
            let escolhaUsuario = escolha

            const verificarNumeros = require('./modulo/calcular.js')
            let verificarImpares = verificarNumeros.verificarImpar(primeiroNum, segundoNum)
            let verificarPares = verificarNumeros.verificarPar(primeiroNum, segundoNum)
            let dadosValidados = verificarNumeros.validarDados(primeiroNum, segundoNum, escolhaUsuario)

            if (dadosValidados) {
                if (escolhaUsuario == '1') {
                    console.log(`\nLista de números Pares\n${verificarPares}`)
                    entradaDeDados.close()
                } else if (escolhaUsuario == '2') {
                    console.log(`\nLista de números Impares\n${verificarImpares}`)
                    entradaDeDados.close()
                } else if (escolhaUsuario == '3') {
                    console.log(`\nLista completa:\nLista de números Pares\n${verificarPares}\nLista de números Impares\n${verificarImpares}`)
                    entradaDeDados.close()
                }
            } else {
                entradaDeDados.close()
            }
        })
    })
})

