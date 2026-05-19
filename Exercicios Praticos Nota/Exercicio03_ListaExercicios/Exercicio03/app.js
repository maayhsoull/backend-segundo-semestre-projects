/*********************************************************************************
 * Objetivo: Arquivo responsável por entrada de dados para tabuada
 * de imc e sua respectiva classificação
 * Data: 04/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/


//import da biblioteca readline
const readline = require('readline')
const { calcular } = require('./modulo/calcular')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Informe a tabuada inicial: ', function (tabuada1) {
    let tabuadaInicial = tabuada1.replaceAll(',', '.')
    entradaDeDados.question('Informe a tabuada final: ', function (tabuada2) {
        let tabuadaFinal = tabuada2.replaceAll(',', '.')
        entradaDeDados.question('Informe o contador inicial: ', function (contador1) {
            let contadorInicial = contador1.replaceAll(',', '.')
            entradaDeDados.question('Informe o contador final: ', function (contador2) {
                let contadorFinal = contador2.replaceAll(',', '.')

                const calcular = require("./modulo/calcular.js")
                let dadosValidados = calcular.validarDados(tabuadaInicial, tabuadaFinal, contadorInicial, contadorFinal)

                //se a validação de dados estiver correta ele segue para a saida de dados 
                if (dadosValidados) {
                    let tabuada = calcular.calcularTabuada(tabuadaInicial, tabuadaFinal, contadorInicial, contadorFinal)

                    console.log(tabuada)
                    entradaDeDados.close()
                } else {
                    entradaDeDados.close()
                }

            })

        })

    })

})