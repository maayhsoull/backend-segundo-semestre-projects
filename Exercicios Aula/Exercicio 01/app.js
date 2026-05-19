// aplicação solicita o nome de usuario, 3 valores, some os tres valores e mostre no final
//o nome e a soma dos valores.


// inicio do programa
console.log(`*** Verificação de numeros ***`)

//import da biblioteca
var readline = require('readline')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//entrada de dados do usuário
entradaDeDados.question('Por gentileza digite o seu nome: ', function(nomeUsuario){
    entradaDeDados.question('Digite o primeiro numero: ', function(numero1){
        entradaDeDados.question('Digite o segundo numero: ', function(numero2){
            entradaDeDados.question('Digite o terceiro numero: ', function(numero3){
                
                //Soma os tres valores.. A classe number convete uma string para numero
                var soma = Number(numero1) + Number(numero2) + Number(numero3)

                //retorno ao usuário
                console.log(`${nomeUsuario} a soma dos numeros resulta em: ${soma}`)
            })
        })
    })

})