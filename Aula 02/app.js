/************************************************
* Objetivo: Calcular médias escolares
* Data:29/01/2026
* Autor: May
* Versão: 1.0.1.26
**************************************************/

/*
    EXISTEM 3 FORMAS DE CRIAÇÃO DE VARIÁVEIS

    var: Permite a criação de um espaço na memória 
        do tipo variável. Foi utilizado muito 
        em projetos antigos. 
        Recomentação: CASO QUEIRA UTILIZAR, 
        recomenda-se na criação de variáveis globais 
        (inicio do código)

    let: Permite a criaçao de um espaço na memoria
        do tipo variável. a utilização deste padrão 
        é para a criação dentro de blocos de programação local {}.
        Não é recomendado a sua utilização em escopo global
        Estavariável nasce e morre dentro deste bloco.

    const: Permite a criação de um espaço na memória onde
        não sofrerá alteração duante o código. A const
        pode ser utilizado dentro e fora do bloco{}.
        Recomendação: Caso queira diferenciar uma const,
        um var, ou um let: A const pode criar com letras MAIUSCULAS.


*/


//import da biblioteca
const readline = require('readline')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite o nome do aluno: ', function(nome){
    //recebe o nome do aluno que foi digitado
    let nomeAluno = nome
    entradaDeDados.question('Digite a nota 1: ', function(valor1){
        let nota1 = valor1
        entradaDeDados.question('Digite a nota 2: ', function(valor2){
            let nota2 = valor2
            entradaDeDados.question('Digite a nota 3: ', function(valor3){
                let nota3 = valor3
                entradaDeDados.question('Digite a nota 4: ', function(valor4){
                    let nota4 = valor4
                    
                    /*
                        Operadores de Comparação

                        == igual - permite comparar a igualdade de dois conteúdos
                        <  menor - Permite comparar valores menores
                        >  maior - Permite comparar valores maiores
                        >= maiorouigual - Permite comparar valores maiores ou iguais
                        <= menorouigual - Perminte comprar valores menores ou iguais
                        != diferente  - Permite comprar a diferença entre conteúdos 
                        === - Permite comparar o conteúdo e a tipagem de dados 
                        !== - Permite comparar a diferença de conteúdos e a igualdade de tipos de dados
                        ==! -  Permite comparar a igualdade de conteúdos e a diferença de tipos de dados
                        !=! - Permite comparar a diferença de conteúdos e a diferença de tipos de dados


                        Operadores logicos

                        E: AND -> &&
                        OU: OR -> ||
                        NÃO -> NOT -> !

                    */
                   //validação de entrada vazia
                    if(nomeAluno == "" || nota1 == "" || nota2 == "" || nota3 == "" || nota4 == "" ){
                        console.log('ERRO: é obrigatório o preenchimento de todos os dados !!!')
                    
                    //validação e numeros de 0 a 100
                    }else if(nota1 < 0 || nota1 > 100 || nota2 < 0 || nota2 > 100 || nota3 < 0 || nota3 > 100 || nota4 < 0 || nota4 > 100){
                         //QUALQUER NUMERO ABAIXO DE 0 OU MAIOR QUE 100 PRECISA APARECER UMA MENSAGEM DE ERRO
                         console.log("Erro: Somente é permitido a entrada de valores entre 0 e 100.")
                    //AULA 03
                    // isNaN() permite validar se o conteudo da variável tem algum caracere ao inves de numero 
                    }else if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)){
                        console.log("Não é possível calcular a média com entrada e letras nas notas do aluno!!")

                    }
                    else{
                        //CALCULAR A MÉDIA
                        /*
                            Conversoes de tipos de dados
                                parseInt() permite converter um string para numero inteiro
                                parseFloat() permite converter uma string para numero decimal
                                Number() permine converter uma string para numero (inteiro ou decimal) 
                                String() permite converter um conteudo para STRING
                                Boolean() permite converter um conteúdo para booleano                  
                         */
                        let media = (Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4)) / 4

                        let mediaAluno = media
                        let statusAluno 

                        //.toFixed(2) fixa duas casas decimais 

                        if(mediaAluno >= 70){
                            statusAluno = "Aprovado"
                         }else if(mediaAluno < 50 ){
                            statusAluno = "Reprovado"
                         }else{
                            statusAluno = "Recuperação"
                         }

                         console.log(`\nALUNO: ${nomeAluno} \nMÉDIA FINAL: ${mediaAluno.toFixed(2)} \nSTATUS DO ALUNO: ${statusAluno}`)
                        }
                })
            })
        })
    })
})

