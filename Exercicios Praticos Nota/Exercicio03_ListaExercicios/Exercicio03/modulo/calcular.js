/*********************************************************************************
 * Objetivo: Arquivo responsável por realizar calculos e validações de tabuada
 * de imc e sua respectiva classificação
 * Data: 04/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/

//função criada para calcular a tabuada 
const calcularTabuada = function (tabuadaInicial, tabuadaFinal, contadorInicial, contadorFinal) {
    let numeroInicial = Number(tabuadaInicial)
    let numeroFinal = Number(tabuadaFinal)
    let contInicial = Number(contadorInicial)
    let contFinal = Number(contadorFinal)
    let resultado
    let saida = ''

    //enquanto numero inicial for menor que o numero final adicione a string á variável saida
    while (numeroInicial <= numeroFinal) {
        // Adiciona uma string na variavel saida informando qual taduada está sendo iniciada
        saida += `\nTabuada do [${numeroInicial}]\n`

        // Inicia um loop para multiplicar o numeroInicial pelo intervalo solicitado
        for (let i = contInicial; i <= contFinal; i++) {
            //calcula o produto da multiplicação
            resultado = (numeroInicial * i)
            //monta a linha da tabuada
            saida += `${numeroInicial} X ${i} = ${resultado}\n`

        }

        numeroInicial++

    }
    return saida
}

//função criada para validar os dados de entrada
const validarDados = function (tabuadaInicial, tabuadaFinal, contadorInicial, contadorFinal) {
    let numeroInicial = tabuadaInicial
    let numeroFinal = tabuadaFinal
    let contInicial = contadorInicial
    let contFinal = contadorFinal

    if (numeroInicial == '' || numeroFinal == '' || contInicial == '' || contFinal == '') {
        console.log('ERRO: Campo vazio, digite novamente')
        return false
    } else if (isNaN(numeroInicial) || isNaN(numeroFinal) || isNaN(contInicial) || isNaN(contFinal)) {
        console.log('ERRO: Você digitou uma letra, digite novamente de forma correta!')
        return false
    } else if (numeroInicial < 2 || numeroInicial > 100 || numeroFinal < 2 || numeroFinal > 100) {
        console.log('ERRO: não é permitido tabuada abaixo de 2 ou maior que 100, digite novamente!')
        return false
    } else if (contInicial < 1 || contInicial > 50 || contFinal < 1 || contFinal > 50) {
        console.log('ERRO: não é permitido o contador ser menor que 1 e maior que 50, digite novamente!')
        return false
    }
}
module.exports = {
    calcularTabuada,
    validarDados
}