/*******************************************************************************************
 * Objetivo: Arquivo responsável por gerar a daida de dados para o professor e aluno
 * Data: 27/02/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *****************************************************************************************/

//função criada para gerar a saida de dados do professor conforme genero
const gerarGeneroProfessor = function (generoProf) {
    let genero = String(generoProf).toLowerCase()
    let generoProfessor

    if (genero == 'feminino') {
        generoProfessor = 'Professora'
        return generoProfessor
    } else if (genero == 'masculino') {
        generoProfessor = 'Professor'
        return generoProfessor
    } else {
        console.log('ERRO: Genero inválido, digite novamente.')
        return false
    }
}

//função gerada para saida de dados do aluno conforme genero informado
const gerarGeneroAluno = function (generoAl) {
    let genero = String(generoAl).toLowerCase()
    let generoAluno

    if (genero == 'feminino') {
        generoAluno = 'A Aluna'
        return generoAluno
    } else if (genero == 'masculino') {
        generoAluno = 'O Aluno'
        return generoAluno
    } else {
        console.log('ERRO: Genero inválido, digite novamente.')
        return false
    }
}

//gerando saida de dados caso seja aprovado ou reprovado
const gerarSaidaDeDados = function (nomeProfessor, generoProf, nomeAluno, generoAl, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4, media, classificacao) {

    let generoAluno = gerarGeneroAluno(generoAl)
    let generoProfessor = gerarGeneroProfessor(generoProf)

    if (classificacao == 'Aprovado' || classificacao == 'Reprovado') {

        let retorno = `\n${generoAluno} ${nomeAluno} foi ${classificacao} na disciplina ${nomeDisciplina}\nCurso: ${nomeCurso}\n${generoProfessor}: ${nomeProfessor}\nNotas do aluno: ${nota1}, ${nota2}, ${nota3}, ${nota4}\nMédia do final: ${media}`


        return retorno
    }
}

//gerando saida de dados caso esteja de recuperação
const gerarSaidaDeDadosExame = function (nomeProfessor, generoProf, nomeAluno, generoAl, nomeCurso, nomeDisciplina, nota1, nota2, nota3, nota4, media, classificacao, mediaFinalExame) {

    let generoAluno = gerarGeneroAluno(generoAl)
    let generoProfessor = gerarGeneroProfessor(generoProf)


    if (classificacao == 'Exame') {

        let retorno = `${generoAluno} ${nomeAluno} foi ${classificacao} na disciplina ${nomeDisciplina}\nCurso: ${nomeCurso}\n${generoProfessor}: ${nomeProfessor}\nNotas do aluno: ${nota1}, ${nota2}, ${nota3}, ${nota4}\nMédia do final: ${media}\nMédia final do Exame: ${mediaFinalExame}`

        return retorno
    }
}

module.exports = {
    gerarSaidaDeDados,
    gerarSaidaDeDadosExame
}

