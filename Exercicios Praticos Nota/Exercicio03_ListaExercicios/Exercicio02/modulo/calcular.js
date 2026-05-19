/*******************************************************************************************
 * Objetivo: Arquivo responsável por gerar calculo de média escolar para empresa calculos/sa
 * Data: 27/02/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *****************************************************************************************/

//função criada para calcular a média do aluno
const calcularMedia = (nota1, nota2, nota3, nota4) => ((Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4)) / 4)

//função criada para gerar a classificação do aluno com base na média
const gerarClassificacao = function (nota1, nota2, nota3, nota4) {
    let media = calcularMedia(nota1, nota2, nota3, nota4)
    let classificacao

    if (media > 70) {
        classificacao = 'Aprovado'
        return classificacao
    } else if (media >= 50 && media <= 69) {
        classificacao = 'Exame'
        return classificacao
    } else if (media < 50) {
        classificacao = 'Reprovado'
        return classificacao
    }
}

//função criada para gerar uma nova nota para o aluno caso ele esteja de exame (recuperação)
const gerarNovaMedia = (media, exame) => (Number(media) + Number(exame)) / 2

//função criada para validar os dados de entrada
const validarDados = function (nomeProfessor, generoProfessor, nomeAl, generoAl, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4) {
    let nomeProf = String(nomeProfessor).toLowerCase()
    let generoProf = String(generoProfessor).toLowerCase()
    let nomeAluno = String(nomeAl).toLowerCase()
    let generoAluno = String(generoAl).toLowerCase()
    let nomeDoCurso = String(nomeCurso).toLowerCase()
    let nomeDaDisciplina = String(nomeDisciplina).toLowerCase()
    let notaI = nota1
    let notaII = nota2
    let notaIII = nota3
    let notaIV = nota4

    if (nomeProf == '' || generoProf == '' || nomeAluno == '' || generoAluno == '' || nomeDoCurso == '' || nomeDaDisciplina == '' || !isNaN(nomeProf) ||
        !isNaN(generoProf) || !isNaN(nomeAluno) || !isNaN(generoAluno) || !isNaN(nomeDoCurso) || !isNaN(nomeDaDisciplina)) {
        console.log('ERRO: Campos sem preenchimento ou com o preenchimento incorreto! Tente novamente!')
        return false

    } else if (notaI == '' || notaII == '' || notaIII == '' || notaIV == '' || isNaN(notaI) || isNaN(notaII) || isNaN(notaIII) || isNaN(notaIV)) {
        console.log('ERRO: Campos sem preenchimento ou com o preenchimento incorreto! Tente novamente!')
        return false
    } else if (generoProf != 'feminino' || generoProf != 'masculino' || generoAluno != 'feminino' || generoAluno != 'masculino') {
        console.log('ERRO: Genero incorreto, digite novamente!')
        return false
    }
}



module.exports = {
    calcularMedia,
    gerarClassificacao,
    gerarNovaMedia,
    validarDados
}