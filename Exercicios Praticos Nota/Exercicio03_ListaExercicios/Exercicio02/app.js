/*******************************************************************************************
 * Objetivo: Arquivo responsável por solicitar dados ao professor e retornar valores de média
 * Data: 27/02/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *****************************************************************************************/

//import da biblioteca readline
const readline = require('readline')

//criação da interface para entrada de dados 
//criação do objeto para manipular a entrada de dados 
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('informe o nome do professor(a): ', function (professor) {
    let nomeProfessor = professor
    entradaDeDados.question('informe o genero do professor(a) feminino ou masculino: ', function (generoProf) {
        let generoProfessor = generoProf
        entradaDeDados.question('informe o nome do aluno(a): ', function (aluno) {
            let nomeAluno = aluno
            entradaDeDados.question('informe o genero do aluno(a) feminino ou masculino: ', function (generoAl) {
                let generoAluno = generoAl
                entradaDeDados.question('informe o nome do curso: ', function (curso) {
                    let nomeCurso = curso
                    entradaDeDados.question('informe o nome da disciplina: ', function (disciplina) {
                        let nomeDisciplina = disciplina
                        entradaDeDados.question('informe a primeira nota: ', function (notaI) {
                            let nota1 = notaI.replaceAll(',', '.')
                            entradaDeDados.question('informe a segunda nota: ', function (notaII) {
                                let nota2 = notaII.replaceAll(',', '.')
                                entradaDeDados.question('informe a terceira nota: ', function (notaIII) {
                                    let nota3 = notaIII.replaceAll(',', '.')
                                    entradaDeDados.question('informe a quarta nota: ', function (notaIV) {
                                        let nota4 = notaIV.replaceAll(',', '.')

                                        const calculos = require('./modulo/calcular.js')
                                        let validarDados = calculos.validarDados(nomeProfessor, generoProfessor, nomeAluno,
                                            generoAluno, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4)

                                        let saidaDeDados = require('./modulo/saidaDeDados.js')

                                        //caso a validação de dados seja verdadeira
                                        if (validarDados) {

                                            //irá chamar as funções da pasta modulo
                                            let media = calculos.calcularMedia(nota1, nota2, nota3, nota4)
                                            let classificacao = calculos.gerarClassificacao(nota1, nota2, nota3, nota4)

                                            //caso a classificação seja exame a saida de dados será diferente da de reprovado e aprovado
                                            if (classificacao == 'Exame') {

                                                entradaDeDados.question('O aluno está de recuperação, informe a nota do exame: ', function (exame) {
                                                    let exameAluno = exame.replaceAll(',', '.')
                                                    let mediaFinalExame = calculos.gerarNovaMedia(media, exameAluno)

                                                    let saida = saidaDeDados.gerarSaidaDeDadosExame(nomeProfessor, generoProfessor, nomeAluno,
                                                        generoAluno, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4, media, classificacao, mediaFinalExame.toFixed(2))

                                                    console.log(saida)
                                                    entradaDeDados.close()
                                                })
                                            } else {
                                                let saida = saidaDeDados.gerarSaidaDeDados(nomeProfessor, generoProfessor, nomeAluno,
                                                    generoAluno, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4, media, classificacao)

                                                console.log(saida)
                                                entradaDeDados.close()
                                            }
                                        }
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})