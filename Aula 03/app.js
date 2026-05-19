/************************************************
* Objetivo: Criar um sistema que permite o calculo de juros utilizando
* boas práticas com funções
* Data: 11/02/2026
* Autor: May
* Versão: 1.0.2.26
**************************************************/

// import da biblioteca do readline
const readline = require('readline')

//import o objeto de entrada de dados
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Entrada do nome do cliente
entradaDeDados.question('Digite o nome do cliente: ', function(nome){
    let nomeCliente = nome
    //entrada do nome do produto 
    entradaDeDados.question('Digite o nome do produto: ', function(produto){
        let nomeProduto = produto
        //entrada do valor da compra
        entradaDeDados.question('Digite o valor da compra: ', function(capital){
            let capitalProduto = capital
            //entrada da taxa de juros
            entradaDeDados.question('Digite a taxa de juros a ser aplicada na compra: ', function(taxa){
                let taxaCompra = taxa
                //entrada do tempo de pagamento
                entradaDeDados.question('Digite o tempo para realizar o pagamento: ', function(tempo){
                    let tempoPagamento = tempo

                    //import da biblioteca que realiza calculos financeiros
                    let calculos = require('./modulo/calculos.js')

                    // let percentual = Number(taxaCompra) / 100
                    // let montante = Number(capitalProduto) * ((1 + percentual) ** Number(tempo))

                    let montante = calculos.calcularJurosCompostos(capitalProduto, taxaCompra, tempoPagamento)


                    if(montante){
                        console.log('O montante final é: ' + montante.toFixed(2))
                        entradaDeDados.close()
                    }else{
                        console.log('ERRO: Devido a problemas no calculo de juros, o programa encerrou.')
                        entradaDeDados.close()
                    }
                })
            })
        })
    })
})

