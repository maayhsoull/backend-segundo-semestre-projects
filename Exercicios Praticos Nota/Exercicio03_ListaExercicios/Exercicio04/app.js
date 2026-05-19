/*********************************************************************************
 * Objetivo: Arquivo responsável por coletar dados e imprimir na tela o fatorial
 * de um numero
 * Data: 05/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/

//import da biblioteca readline
const readline = require('readline')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Infome o numero para calculo de fatorial: ', function(numero){
    let numeroFatorial = numero.replace(',','.')

    let calcular = require('./modulo/calcular.js')
    let dadosValidados = calcular.validarDado(numeroFatorial)
    let fatorial = calcular.saidaDeDadosFatorial(numeroFatorial)

    if(dadosValidados){
        console.log(`\nO fatorial do numero é: ${fatorial}`)
        entradaDeDados.close()
    }else{
        entradaDeDados.close()
    }
})