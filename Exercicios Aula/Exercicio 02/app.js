/**************************************************************************
* Objetivo: Arquivo respnsável pela entrada e saída de dados da aplicação
* Data:20/02/2026
* Autor: May
* Versão: 1.0.2.26
******************************************************************************/

//import da biblioteca para calculos
const calculosMatematicos = require('./modulo/calcular.js')

let valor1 = 30
let valor2 = 30

let validar = calculosMatematicos.validarDados(valor1, valor2, 'somar')

if(validar){

    let resultado = calculosMatematicos.calcular(valor1, valor2, 'somar')
    console.log(resultado)   

}else{
    console.log('erro')
}
