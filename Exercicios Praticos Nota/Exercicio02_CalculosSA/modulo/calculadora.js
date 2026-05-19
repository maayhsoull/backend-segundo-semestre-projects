// função de tratativa de dados
function tratativaDeDados(escolha, numero1, numero2) {

    let primeiroOperando = numero1
    let segundoOperando = numero2

    let escolhaUsuario = String(escolha.toLowerCase())

    //verficia se o usuário informa numero ou invés de uma palavra
    if (!isNaN(escolha)) {
        console.log('Informe uma escolha válida, você digitou um numero')
        return false
    
    //verifica se há campos vazios ou se o usuário iseriu algo diferente de numeros no lugar de numeros
    } else if (escolhaUsuario == '' || primeiroOperando == '' || isNaN(primeiroOperando) || segundoOperando == '' || isNaN(primeiroOperando)) {
        console.log('ERRO: Valores inseridos estão incorretos')
        return false

    //verifica se o usuário escreveu uma palavra diferente da solicitada para realizar o calculo
    } else if (escolhaUsuario != 'somar' && escolhaUsuario != 'subtrair' && escolhaUsuario != 'dividir' && escolhaUsuario != 'multiplicar') {
        console.log('ERRO: Escolha uma operação válida!')
        return false
    }
    else {
        return escolhaUsuario
    }
}

//funções para realizar os calculos
function somar(numero1, numero2) {

    let soma = Number(numero1) + Number(numero2)

    return soma
}

function subtracao(numero1, numero2) {

    let subtracao = Number(numero1) - Number(numero2)

    return subtracao
}

function multiplicacao(numero1, numero2) {

    let multiplic = Number(numero1) * Number(numero2)

    return multiplic
}

function divisao(numero1, numero2) {

    //verifica se há numero 0, caso tenha ele não realiza o calculo.
    if (numero1 == '0' || numero2 == '0') {

        console.log('A divisão não pode ser realizada por 0')
        return false

    } else {

        let div = Number(numero1) / Number(numero2)
        return div
    }

}

//esta função verifica se o usuário digitou 2 virgulas ou mais, ou 2 pontos ou mais. Neste caso ele transforma um numero em um array 
//e verifica se há mais de 2 itens. 
// a função não será utilizada no código pois na função tratativaDeDados() já realiza essa verificação no isNAN(), neste caso ficará redundante
//caso utilize esta função.
function numeroValido(numero1, numero2) {

    let stringNumero1 = String(numero1)
    let stringNumero2 = String(numero2)
    
    let x = stringNumero1.split('.')
    let y = stringNumero2.split('.')

    if(x.length > 2 || y.length > 2){
        console.log('ERRO: Numero inserido é inválido')
        return false
    }else{
        console.log('chegou aquiiiiiiiiiii')
        return true
    }

  }

module.exports = {
    tratativaDeDados,
    somar,
    subtracao,
    multiplicacao,
    divisao,
    numeroValido
}