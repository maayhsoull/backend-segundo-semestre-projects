/************************************************************************************************
* Objetivo: Arquivo respnsável pelas funções de calcular (SOMAR SUBTRAIR, MULTIPLICAR E DIVIDIR)
* Data:20/02/2026
* Autor: May
* Versão: 1.0.2.26
**************************************************************************************************/

//toLoweCase() => retorna a string em minusculo
//toUpperCase() => retorna a string em MAIUSCULO

const validarDados = function(valor1, valor2, operador){
    if(valor1 == '' || isNaN(valor1) || valor2 == '' || isNaN(valor2)){
        return false
    }else{
        return true
    }
}

//modelo de função anonima
//Calcular as 4 operações matemáticas
const calcular = function(numero1, numero2, operador){
    let valor1 = Number(numero1)
    let valor2 = Number(numero2)
    let operadorMatematico = String(operador).toUpperCase()
    let resultado = false

    //Condicionais para validar qual o tipo de operação matematica
    // a ausencia da chaves na condicional é pq qualquer condicional que tenha apenas uma linhha de processamento
    //a chaves {} torna-se opcional
    //PROCESSAMENTO
    // if(operadorMatematico == 'SOMAR')
    //     resultado = valor1 + valor2
    // else if (operadorMatematico == 'SUBTRAIR')
    //     resultado = valor1 - valor2
    // else if(operadorMatematico == 'MULTIPLICAR ')
    //     resultado = valor1 * valor2
    // else if(operadorMatematico == 'DIVIDIR')
    //     resultado = valor1 / valor2

    // //saída
    // if(resultado != undefined)
    //     return Number(resultado).toFixed(2)
    // else
    //     return false

    switch (operadorMatematico) {
        case "SOMAR":
            resultado = somar(valor1, valor2)
            break;
        case "SUBTRAIR":
            resultado = subtrair(valor1, valor2)
            break;
        case "MULTIPLICAR":
            resultado = multiplicar(valor1, valor2)
            break;
        case "DIVIDIR":
            resultado = dividir(valor1, valor2)
            break;
        default:
            break;
    }
    
    return resultado
    
}

//exemplo de funções baseada em seta, também é conhecido como (arrow function)
//funções para realizar as operações matematicas
const somar = (numero1, numero2) => Number(numero1) + Number(numero2)
const subtrair = (numero1, numero2) => Number(numero1) - Number(numero2)
const multiplicar = (numero1, numero2) => Number(numero1) * Number(numero2)
const dividir = (numero1, numero2) => Number(numero1) / Number(numero2)



module.exports = {
    calcular,
    validarDados,
    multiplicar,
    somar,
    subtrair,
    dividir
}