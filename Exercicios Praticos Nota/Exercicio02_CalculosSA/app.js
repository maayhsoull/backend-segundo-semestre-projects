/************************************************
* Objetivo: Criar um sistema que calcule as principais operações matemáticas
* Data: 13/02/2026
* Autor: May
* Versão: 1.0.2.26
**************************************************/

//import da biblioteca
var readline = require('readline')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
console.log('Digite a operação desejada \n somar - subtrair - divivir - multiplicar \n')
entradaDeDados.question('Insira a operação desejada : ', function (escolha) {
    let escolhaUsuario = escolha
    entradaDeDados.question('Insira o primeiro numero: ', function (numero1) {
        //realiza a alteração de virgula para ponto
        let numero1Usuario = numero1.replaceAll(',', '.')
        console.log(numero1Usuario)
        entradaDeDados.question('Insira o segundo numero: ', function (numero2) {
            //realiza a alteração de virgula para ponto
            let numero2Usuario = numero2.replaceAll(',', '.')

            //chama o arquivo contendo as funções
            let calculo = require('./modulo/calculadora.js')

            //chama a função de tratar os dados
            let dadosTratados = calculo.tratativaDeDados(escolhaUsuario, numero1Usuario, numero2Usuario)

            if (dadosTratados == false) {
                entradaDeDados.close()

            } 
            else {
                //realiza os calculos conforme solicitado pelo usuário
                switch (dadosTratados) {
                    case 'somar':
                        let calculoSoma = calculo.somar(numero1Usuario, numero2Usuario)
                        console.log('Sua operação resultou em: ' + calculoSoma.toFixed(2))
                        //fecha o terminal
                        entradaDeDados.close()
                        break
                    case 'subtrair':
                        let calculoSubtracao = calculo.subtracao(numero1Usuario, numero2Usuario)
                        console.log('Sua operação resultou em: ' + calculoSubtracao.toFixed(2))
                        entradaDeDados.close()
                        break
                    case 'multiplicar':
                        let calculoMultiplicacao = calculo.multiplicacao(numero1Usuario, numero2Usuario)
                        console.log('Sua operação resultou em: ' + calculoMultiplicacao.toFixed(2))
                        entradaDeDados.close()
                        break
                    case 'dividir':

                        let calculoDivisao = calculo.divisao(numero1Usuario, numero2Usuario)

                        if (calculoDivisao == false) {
                            entradaDeDados.close()
                            break
                        } else {
                            console.log('Sua operação resultou em: ' + calculoDivisao.toFixed(2))
                            entradaDeDados.close()
                            break
                        }
                }
            }
        })
    })
})