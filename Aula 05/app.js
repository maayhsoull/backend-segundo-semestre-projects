/***********************************************************************************
 * Objetivo: Arquivo responsável pela criação da API do projeto de Estdos e Cidades
 * Data: 01/04/2026
 * Autor: May
 * Versão: 1.0
 * 
 * Instalação do EXPRESS - npm install express --save
 *      Dependencia responsável pela utilização do protocolo HTTP para criar uma API
 *      precisa fazer na pasta principal
 *  
 * Instalação do CORS    - npm install cors --save
 *      Dependencia responsável pela configração a ser realizada para a permissão 
 *      de acesso da API
 * 
 * *********************************************************************************/

//Import das dependencias para criar a API 
const express = require('express')
const cors    = require('cors')

//criando um obj para manipular o express
const app = express()

//conjunto de permissões a serem aplicadas no CORS da API
const corsOptions = {
    origin: ['*'], //origem da requisição, podendo ser um ip ou um * que significa todos
    methods: 'GET', //methods são os verbos que serão liberados na API (GET, POST, PUT, DELETE)
    allowedHeaders: ['Content-Type', 'Autorization'] //permissoes do cabeçalho do CORS
}

//configura as permissoes da API atraves do CORS 
app.use(cors(corsOptions))

//response -> retornos da API
//request -> chegada de dados na API

//import do arquivo de funções
const estadosCidades = require('./modulo/funcoes.js')

//chama a função que retrna a lista de estados
let estados = estadosCidades.getListaDeEstados()

//Criando EndPoints para a API 
app.get('/v1/senai/estados', function(request, response){

    response.json(estados)
    response.status(200)
})

app.get('/v1/senai/dados/estado/:uf', function(request, response){
    let sigla = request.params.uf
    let estado = estadosCidades.getDadosEstados(sigla)

    response.json(estado)
    response.status(200)
})

//Retorna dados dos estados filtrando pelo uf
app.get("/v1/senai/dados/estado", function (request, response) {

    // let sigla = request.params.uf
    let sigla = request.query.uf
    let estado = estadosCidades.getDadosEstados(sigla)

    //Caso o estado seja encontrado, a API retorna os dados em formato JSON com status 200 (OK).
    //Caso o estado não seja encontrado (ou seja, a função retorna false), 
    //a API retorna uma mensagem de erro em JSON com status 404 (Not Found)
    if (estado) {
        response.status(200)
        response.json(estado)
    } else {
        response.status(404)
        response.json({ "message": "O estado informado não foi encontrado" })
    }

})

//Retorna dados da capital de cada estado filtrando pelo uf
app.get("/v1/senai/capital/estado/:uf", function (request, response) {

    let sigla = request.params.uf
    let estado = estadosCidades.getCapitalEstado(sigla)

    if (estado) {
        response.status(200)
        response.json(estado)
    } else {
        response.status(404)
        response.json({ "message": "O estado informado não foi encontrado" })
    }

})

//Retorna dados dos estados que forma capitais do Brasil
app.get("/v1/senai/estados/capital/brasil", function (request, response) {

    let estados = estadosCidades.getCapitalPais()

    response.status(200)
    response.json(estados)

})

//Retorna dados dos estados filtrando pela região
app.get("/v1/senai/estados/regiao/:regiao", function (request, response) {

    let sigla = request.params.regiao
    let regiao = estadosCidades.getEstadosRegiao(sigla)

    if (regiao) {
        response.status(200)
        response.json(regiao)
    } else {
        response.status(404)
        response.json({ "message": "A região informada não foi encontrado" })
    }

})

//Retorna dados das cidades filtrando pelo Estado
app.get("/v1/senai/cidades/estados/:uf", function (request, response) {

    let sigla = request.params.uf
    let regiao = estadosCidades.getCidade(sigla)

    if (regiao) {
        response.status(200)
        response.json(regiao)
    } else {
        response.status(404)
        response.json({ "message": "O estado informado não foi encontrado" })
    }

})

app.get('/v1/senai/estados', function (request, response) {

    let estados = estadosCidades.getListaDeEstados()

    response.status(200)
    response.json(estados)

})


app.get('/v1/senai/help', function (request, response) {

    let docAPI = {
        "API - description": "API para manipular dados de Estados e Cidades",
        "date": "2026-04-02",
        "Development": "May Martins",
        "version": "1.0",
        "Endpoints": [
            {
                "id": 1,
                "Rota 1": "/v1/senai/estados",
                "obs": "Retorna a lista de todos os estados",
            },
            {
                "id": 2,
                "Rota 2": "/v1/senai/dados/estado/sp",
                "obs": "Retorna os dados do estado filtrando pela sigla do estado",
            },
            {
                "id": 3,
                "Rota 3": "/v1/senai/capital/estado/:sp",
                "obs": "Retorna os dados da capital filtrando pela sigla do estado",
            },
            {
                "id": 4,
                "Rota 4": "/v1/senai/estados/capital/brasil",
                "obs": "Retorna todos os estados que formaram capital do Brasil",
            },
            {
                "id": 5,
                "Rota 5": "/v1/senai/estados/regiao/sul",
                "obs": "Retorna todos os estados que é referente a uma região",
            },
            {
                "id": 6,
                "Rota 6": "/v1/senai/cidades/estados/sp",
                "obs": "Retorna todas as cidades filtrando pela sigla do estado",
            }
        ]
    }

    response.status(200)
    response.json(docAPI)
})

app.get('/v1/senai/cidades', function(request, response){
    response.json({"message": "testando minha api de cidades"})
    response.status(200)
})


//serve para inicializar a API para receber requisições 
app.listen(8080, function(){
    console.log('API funcionando e aguardando novas requisisções...')
})