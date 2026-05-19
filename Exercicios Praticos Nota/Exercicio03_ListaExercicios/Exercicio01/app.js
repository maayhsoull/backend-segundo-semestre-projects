/*********************************************************************************
 * Objetivo: Arquivo responsável por solicitar dados ao usuário e retonar valores
 * de imc e sua respectiva classificação
 * Data: 27/02/2026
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

//função criada para gerar um looping no menu imc
const menu = function () {
    console.log('\n**********Calculadora de IMC**************\n')

    //solicitando entrada de dados
    entradaDeDados.question('Insira a sua altura: ', function (altura) {
        //tratativa de dados para que o sistema aceite ponto e virgula
        let alturaUsuario = altura.replaceAll(',', '.')
        console.log(alturaUsuario)
        entradaDeDados.question('Insia o seu peso: ', function (peso) {
            let pesoUsuario = peso.replaceAll(',', '.')


            //chamando o arquivo onde está os calculos e classificações
            let calculo = require('./modulo/calcular.js')

            let dadosTratados = calculo.tratativaDeDados(pesoUsuario, alturaUsuario)
            let imc = calculo.calcularImc(pesoUsuario, alturaUsuario)
            let classificacao = calculo.gerarClassificacao(pesoUsuario, alturaUsuario)

            //se a validação de dados estiver verdadeira irá imprimir na tela para o usuário, caso esteja errada o looping volta retorna ao inicio.
            if (dadosTratados) {
                console.log(`IMC: ${imc.toFixed(2)} \nClassificação: ${classificacao}`)
                console.log('**********************************************')
                entradaDeDados.close()
            } else {
                menu()
            }

        })
    })
}

menu()

