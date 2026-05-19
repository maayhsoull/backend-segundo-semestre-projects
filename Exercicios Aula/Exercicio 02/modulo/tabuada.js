/*******************************************************************
 * Objetivo: Arquivo responsável por gerar a tabuada de um numero
 * Data: 25/02/2025 
 * Autor: May
 * Versão: 1.0.2.2026 
 * **************************************************************** */

//import da biblioteca de calculos matematicos
const calculosMatematicos = require('./calcular.js')


//função para imprimir a tabuada usando while
const gerarTabuada = function(tabuada){
    //recebe a tabuada a ser gerada
    let tab = Number(tabuada)
    let cont = 0
    let resultado

    //repetição para gerar a tabuada até 10
    while(cont <= 10){
        resultado = calculosMatematicos.multiplicar(tab, cont)
        console.log(`${tab} X ${cont} = ${resultado}`)

        //cont = cont + 1
        //cont++
        cont += 1
    }
}

const gerarTabuadaFor = function(tabuada){
    //recebe a tabuada a ser gerada
    let tab = Number(tabuada)
    let resultado

    //repetição para gerar a tabuada até 10
    for(let cont = 0; cont <= 10; cont++){

        resultado = calculosMatematicos.multiplicar(tab, cont)
        console.log(`${tab} X ${cont} = ${resultado}`)

    }
}

gerarTabuadaFor(2)

