/*************************************************************************
* Objetivo: Arquivo responsável pelas funções de calculos para este projeto
* Data: 11/02/2026
* Autor: May
* Versão: 1.0.2.26
**************************************************************************/

//Criando uma função para calcular o valor da compra parcelada
//Metodo tradicional de criar uma função
function calcularJurosCompostos(valorCompra, taxaJuros, tempoPagto){
    //Recebe os argumentos da\ função em variáveis locais
    // as variáveis (valor, taxa e tempo) são numéricas por conta da conversão
    // Mas os argumentos (valorCompra, taxaJuros, tempoPagto)ainda serão strings
    let valor = Number(valorCompra)
    let taxa  = Number(taxaJuros)
    let tempo = Number(tempoPagto)

    //validação para entradas vazias ou de caracteres invalidos 
    if(valorCompra == '' || isNaN(valorCompra) || tempoPagto == "" || isNaN(tempoPagto)){
        console.log('ERRO: Valores de compra ou tempo de pagamento estão incorretos')
        return false
    } else{

        //chama a função para converter o numero em percentual
        let percentual = calcularPercentual(taxa)

        //validação para o erro do percentual na função calcularPercentual
        if(percentual){
            let montante = valor * ((1+percentual)**tempo)
            return Number(montante.toFixed(2))
        }else{
            console.log('ERRO: Valor da taxa está incorreto')
            return false
        }
    }
    
}

//calcula o percentual de um numero
function calcularPercentual(numero){
    let numeroPercentual = Number(numero)
    
    //validação para verificar se é um numero valido
    if(numero == '' || numero <= 0 || isNaN(numero)){
        return false // não pode processar
    }else{ 
        //processamento do calculo do percentual
        let percentual = numeroPercentual / 100
        return Number(percentual.toFixed(2))
    }
}

//tornando as duas funçõs publicas para este projeto
module.exports = {
    calcularJurosCompostos,
    calcularPercentual
}