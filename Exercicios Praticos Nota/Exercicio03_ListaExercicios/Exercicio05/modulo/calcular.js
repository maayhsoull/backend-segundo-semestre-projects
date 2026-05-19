/*********************************************************************************
 * Objetivo: Arquivo responsável por gerenciar numeros pares e impares
 * Data: 09/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/

//função criada para verificar se o numero é par
const verificarPar = function (numero1, numero2) {
    let primeiroNum = Number(numero1)
    let segundoNum = Number(numero2)
    //variável contadora de quantos numeros pares existentes na sequencia 
    let contador = 0
    //variável para armazenar os numeros pares
    let resultado = ''

    for (let i = primeiroNum; i <= segundoNum; i++) {

        //se o resto da divisão for igual a zero armazene o numero e conte quantos tem
        if (i % 2 == 0) {
            resultado += `${i}\n`
            contador++
        }
    }

    //imprime para o usuário os numeros e a quantidade final
    resultado = resultado + (`Qtde de números encontrados: ${contador}`)

    return resultado
}

const verificarImpar = function (numero1, numero2) {
    let primeiroNum = Number(numero1)
    let segundoNum = Number(numero2)
    let contador = 0
    let resultado = ''


    for (let i = primeiroNum; i <= segundoNum; i++) {

        if (i % 2 != 0) {
            resultado += `${i}\n`
            contador++
        }
    }

    resultado = resultado + (`Qtde de números encontrados: ${contador}`)

    return resultado
}

//valida os dados inseridos conforme solicitado na documentação
const validarDados = function (numero1, numero2, escolha) {
    let primeiroNum = numero1
    let segundoNum = numero2
    let escolhaUsuario = escolha

    if (primeiroNum < 0 || primeiroNum > 500) {
        console.log('ERRO: Numero inicial inválido, insira valores de 0 a 500 apenas!')
        return false
    } else if (segundoNum < 100 || segundoNum > 1000) {
        console.log('ERRO: Numero final inválido, insira valores de 100 a 1000 apenas!')
        return false
    } else if (primeiroNum == '' || segundoNum == '' || escolhaUsuario == '') {
        console.log('ERRO: Preencha todos os campos!')
        return false
    } else if (primeiroNum > segundoNum) {
        console.log('ERRO: Numero inicial maior que numero final, digite novamente!')
        return false
    } else if (primeiroNum == segundoNum) {
        console.log('ERRO: Numero inicial igual ao numero final, digite novamente!')
        return false
    } else {
        return true
    }

}

module.exports = {
    verificarImpar,
    verificarPar,
    validarDados
}