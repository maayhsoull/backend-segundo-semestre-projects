/*********************************************************************************
 * Objetivo: Arquivo responsável pelas funções de pesquisar sobre estado e cidade
 * Data: 18/03/2026
 * Autor: May
 * Versão: 1.0.2.2026 
 * *******************************************************************************/

let estadosCidades = require('./estados_cidades.js')

//Função que retorna uma lista de todos os estados do Brasil
const getListaDeEstados = function () {
    //declaração de variáveis
    let lista = estadosCidades.estados
    let contador = 0
    let listaSigla = {}
    let uf = []

    //repetição para retornar a quantidade de siglas.
    lista.forEach(function (listaEstados) {
        uf.push(listaEstados.sigla)
        listaSigla.uf = uf
        listaSigla.quantidade = uf.length // .length para que retorne a quantidade de itens no array. 
    })

    return listaSigla

}

//função para retornar as infomações referentes a um estado do brasil 
const getDadosEstados = function (sigla) {
    let lista = estadosCidades.estados
    let uf = sigla
    let status = false
    let estado = {}

    lista.forEach(function (itemUf) {
        if (String(itemUf.sigla).toLowerCase() == String(uf).toLowerCase()) { //transformado em string para que pudesse usar a função .toLowerCase()
            estado.sigla = itemUf.sigla
            estado.descricao = itemUf.nome
            estado.capital = itemUf.capital
            estado.regiao = itemUf.regiao
            status = true // verificador de que encontrou a uf
        }

    })

    if (!status) { // caso não encontre a uf retorna falso
        return false
    }

    return estado // retorna o obj

}

//função para retornar as infomações referentes a capital de um estado 
const getCapitalEstado = function (sigla) {
    let lista = estadosCidades.estados
    let capitalEstado = sigla
    let status = false
    let estado = {}

    lista.forEach(function (itemCapital) {
        if (String(itemCapital.sigla).toLowerCase() == String(capitalEstado).toLowerCase()) {
            estado.sigla = itemCapital.sigla
            estado.descricao = itemCapital.nome
            estado.capital = itemCapital.capital
            status = true
        }

    })

    //caso o status seja diferente de falso ele retorna falso 
    if (!status) {
        return false
    }

    return estado

}

//função para retornar os estados de uma região
const getEstadosRegiao = function (regiao) {
    let lista = estadosCidades.estados
    let regiaoEstado = String(regiao).toUpperCase()
    let status = false
    let listaRegiao = { "regiao": regiaoEstado }
    let estados = []



    lista.forEach(function (itemRegiao) {

        if (String(itemRegiao.regiao).toUpperCase() == String(regiaoEstado).toUpperCase()) {
            // o JSON é declarado dentro do if, pois assim ele cria um obj a cada volta. S
            // e fosse declarado do lado de fora ele iria substituir os dados e sempre repetir
            // o mesmo que encontrar. Não sobrescreve.
            let estado = {
                uf: itemRegiao.sigla,
                descricao: itemRegiao.nome
            }
            status = true
            estados.push(estado)
        }
    })

    if (!status) {
        return false
    }

    listaRegiao.estados = estados

    return listaRegiao
}

const getCapitalPais = function () {
    let lista = estadosCidades.estados
    let listaCapitais = {}
    let capitais = []
    let status = false

    //foreach que varre a lista de estados e realiza uma condicional, caso encontre a capital 
    //cria um JSON informando a capital do pais e o ano que era true
    lista.forEach(function (capital) {
        if(capital.capital_pais){
            let listaCapitalPais = {
                capital_atual: capital.capital_pais.capital,
                uf: capital.sigla,
                descricao: capital.nome,
                capital: capital.capital,
                regiao: capital.regiao,
                capital_pais_ano_inicio: capital.capital_pais.ano_inicio,
                capital_pais_ano_termino: capital.capital_pais.ano_fim
            }
            status = true
            //adiciona o json a array
            capitais.push(listaCapitalPais)
        }        
    })

    if(!status){
        return false 
    }

    listaCapitais.capitais = capitais
    return listaCapitais
}

const getCidade = function(sigla){
    let lista = estadosCidades.estados
    let uf = sigla
    let status = false
    let estado = {}
    let cidadesArray = []

    //foreach que varre a lista de estados e retorna um estado
    //cria uma condicional onde cria outro foreach para varrer as cidades e adicionar o nome da cidade no array
    //fora da condicional ele adiciona as outras informações no JSON
    lista.forEach(function(estados){
        
        if (String(estados.sigla).toLowerCase() == String(uf).toLowerCase()) {
            estados.cidades.forEach(function(cidades){
                cidadesArray.push(cidades.nome)
            })

            estado.uf = uf
            estado.descricao = estados.nome
            estado.quantidade_cidades = cidadesArray.length
            estado.cidades = cidadesArray
            status = true
        }
    })

    if(!status){
        return false
    }else{
        return estado
    }
}

module.exports = {
    getListaDeEstados,
    getDadosEstados,
    getCapitalEstado,
    getEstadosRegiao,
    getCapitalPais,
    getCidade
}

console.log(getCapitalPais())