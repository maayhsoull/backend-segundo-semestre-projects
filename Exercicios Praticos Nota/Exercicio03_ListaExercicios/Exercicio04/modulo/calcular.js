/*********************************************************************************
 * Objetivo: Arquivo responsável por calcular o fatorial de um número
 * Data: 05/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/

// const { validarDados } = require("../../Exercicio02/modulo/calcular")

//função criada para calcular o fatorial
const calcularFatorial = function (numero) {
    let numeroFatorial = Number(numero)
    let fatorial = numeroFatorial

    while (numeroFatorial > 1) {

        numeroFatorial--

        fatorial *= numeroFatorial
    }

    return fatorial
}

//função criada para a saida de dados 
const saidaDeDadosFatorial = function (numero) {
    let numeroFatorial = Number(numero)
    let calculoFatorial = calcularFatorial(numeroFatorial)
    let resultado
    let saida = `${numeroFatorial}`

    while (numeroFatorial > 1) {

        resultado = numeroFatorial - 1

        saida += `x${resultado}`

        numeroFatorial--

    }

    saida += ` = ${calculoFatorial}`

    return saida
}

//função criada para validar os dados de entrada 
const validarDado = function (numero) {
    let numeroFatorial = numero

    if (numeroFatorial == '' || isNaN(numeroFatorial)) {
        console.log('ERRO: Caractere inválido ou campo vazio, digite novamente!')
        return false
    } else if (numeroFatorial == 0 || numeroFatorial == 1) {
        console.log('ERRO: Não é possivel calcular o fatorial de 0 ou 1, digite novamente!')
        return false
    }
}

module.exports = {
    saidaDeDadosFatorial,
    validarDado
}
