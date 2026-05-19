/********************************************************
* Objetivo: Desenvolver uma aplicação para a empresa Viva
Moda
* Data:04/02/2026
* Autor: May
* Versão: 1.0.2.26
*********************************************************/

//import da biblioteca
const readline = require('readline')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//formata numeros em reais
const formatador = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

//solitiando dados ao usuário
console.log('\n******************* BEM-VINDO *******************')
entradaDeDados.question('Digite o nome do cliente: ', function (nome) {
    let nomeCliente = nome
    entradaDeDados.question('Digite o nome do produto: ', function (nomeProduto) {
        let nomeProdutoVar = nomeProduto
        entradaDeDados.question('Informe o valor da compra: ', function (valor) {
            let valorCompra = valor
            entradaDeDados.question('Informe a taxa de juros: ', function (taxa) {
                let taxaDeJuros = taxa
                //questiona o usuário como ele deseja calcular o tempo
                entradaDeDados.question('O tempo de pagamento será em meses ou em anos? Digite 1 para meses e 2 para anos: ', function (escolha) {
                    let escolhaTempo = escolha
                    entradaDeDados.question('Informe o tempo de pagamento: ', function (tempo) {
                        let tempoPagamento = tempo
                        console.log(`*******************************************************`)

                        //iniciando tratamento de dados
                        //verifica se há campos vazios
                        if (nomeCliente == "" || valorCompra == "" || taxaDeJuros == "" || tempoPagamento == "" || escolhaTempo == "") {
                            console.log('ERRO: é obrigatório o preenchimento de todos os dados !!!')

                        //verifica se há digitação incorreta 
                        } else if (isNaN(valorCompra) || isNaN(taxaDeJuros) || isNaN(tempoPagamento) || isNaN(escolhaTempo)) {
                            console.log('Não é possível calcular o valor de juros com entrada de letras nos campos acima')

                        //verifica se usuário escolheu incorretamente
                        } else if (escolhaTempo < 0 || escolhaTempo > 2) {
                            console.log('Escolha incorreta! Escolha apenas 1 ou 2')

                        } else if (escolhaTempo == 1) {
                            //calculo de juros compostos baseado em meses
                            let taxaAplicada = taxaDeJuros / 100
                            let valorFinalCompra = (valorCompra * Math.pow((1 + taxaAplicada),tempoPagamento))
                            let valorAcrescimo = valorFinalCompra - valorCompra

                            console.log('\n******************* VIVA MODA  *******************')
                            console.log(`Muito obrigado por realizar a sua compra conosco Sr(a) ${nomeCliente}.`)
                            console.log(`A compra do produto ${nomeProdutoVar}, tem um valor de: ${formatador.format(valorCompra)}.`)
                            console.log(`A sua compra será parcelada em ${tempoPagamento} vezes e o Sr(a) pagará: ${formatador.format(valorFinalCompra.toFixed(2))}`)
                            console.log(`O acréscimo realizado ao valor de: ${formatador.format(valorCompra)} será de ${formatador.format(valorAcrescimo)}.`)
                            console.log(`\nMuito obrigado por escolher a Viva Moda.`)
                            console.log(`*******************************************************`)

                        // realiza calculo de anos em meses
                        } else if (escolhaTempo == 2) {
                            // converte anos em meses
                            let tempoPagamentoConvertido = Number(tempoPagamento) * 12
                            let taxaAplicada = taxaDeJuros / 100
                            //calculo de juros compostos
                            let valorFinalCompra = (valorCompra * Math.pow((1 + taxaAplicada), tempoPagamentoConvertido))
                            let valorAcrescimo = valorFinalCompra - valorCompra

                            console.log('\n******************* VIVA MODA *******************')
                            console.log(`Muito obrigado por realizar a sua compra conosco Sr(a) ${nomeCliente}.`)
                            console.log(`A compra do produto ${nomeProdutoVar}, tem um valor de: ${formatador.format(valorCompra)}.`)
                            console.log(`A sua compra será parcelada em ${tempoPagamentoConvertido} vezes e o Sr(a) pagará: ${formatador.format(valorFinalCompra.toFixed(2))}`)
                            console.log(`O acréscimo realizado ao valor de: ${formatador.format(valorCompra)} será de ${formatador.format(valorAcrescimo)}.`)
                            console.log(`\nMuito obrigado por escolher a Viva Moda.`)
                            console.log(`*******************************************************`)

                        }
                    })
                })
            })
        })
    })
})



