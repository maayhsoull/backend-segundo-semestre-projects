//comentário em linha 
/* comentário em bloco */

//imprime no terminal o conteúdo
console.log('testando o print do console')

//permite criar uma variável
var nome = 'maycao'

console.log(nome)

//formas de concatenar variáveis e string 

console.log('o nome do usuário é: ' + nome)
console.log(`o nome do usuario é: ${nome}`)

//import da biblioteca para captar entrada de dados via terminal 
var readline = require('readline')

//cria uma interface para entrada e saída de dados pelo terminal 
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//função para retornar o nome digitado no terminal 
//o método question após a digitação chama a sua função callback
//para entregar o que foi digitado no terminal através do argumento nomeUsuario
entradaDeDados.question('Favor digitar o seu nome: ', function (nomeUsuario) {
    console.log(` o nome do usuario é ${nomeUsuario}`)
    //Entrada de dados para o e-mail
    entradaDeDados.question('favor digitar o seu e-mail: ', function (emailUsuario) {
        console.log(`o e-mail informado é: ${emailUsuario}`)
    })
})

