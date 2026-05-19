/*************************************************************************************************************
 * Objetivo: Arquivo responsável pela validação tratamento e manipulação de dados para o CRUD de nacionalidade
 * data: 06/05/2026
 * Autor: May
 * Versão: 1.0 
 *************************************************************************************************************/
/*
 ************************ANOTAÇÕES IMPORTANTES*****************************
 Em qualquer um que tenha content type validar ele primeiro




*/

const config_message = require('../modulo/configMessages.js')

const nacionalidadeDAO = require('../../model/DAO/nacionalidade/nacionalidade.js')


const inserirNacionalidade = async function(nacionalidade, contentType){
    let messageJSON = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toLowerCase() == 'application/json'){

            let validar = await validarDados(nacionalidade)

            if(validar){
                
                return validar
                
            }else{

                let result = await nacionalidadeDAO.insertNacionalidade(nacionalidade)

                if(result){

                    nacionalidade.id = result
                    messageJSON.DEFAULT_MESSAGE.status =        messageJSON.SUCCESS_CREATED_ITEM.status
                    messageJSON.DEFAULT_MESSAGE.status_code =   messageJSON.SUCCESS_CREATED_ITEM.status_code
                    messageJSON.DEFAULT_MESSAGE.message =       messageJSON.SUCCESS_CREATED_ITEM.message
                    messageJSON.DEFAULT_MESSAGE.response = nacionalidade


                }else{
                    return messageJSON.ERROR_INTERNAL_SERVER_MODEL // erro na model 500
                }

                return messageJSON.DEFAULT_MESSAGE // retorno para a requisição
            }
        }else{
            return messageJSON.ERROR_CONTENT_TYPE // erro de modelo, caso não seja json ele gera um erro 415
        }
    } catch (error) {
        
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER //erro 500 controller
    }
}

const buscarNacionalidade = async function(id){

    let messageJSON = JSON.parse(JSON.stringify(config_message))

    try {
        
        if(id == undefined || String(id).replaceAll(' ', '') == '' || id == null || isNaN(id) || id <= 0){ // faz validação a validação do id
            
            messageJSON.ERROR_BAD_REQUEST.field = '[ID] Inválido!'

            return messageJSON.ERROR_BAD_REQUEST // retorna um 400 pois o id está errado 

        }else{

            let result = await nacionalidadeDAO.selectNacionalidadeById(id)

            if(result){
                
                if(result.length > 0){ // se o bd encontrou o id 

                    messageJSON.DEFAULT_MESSAGE.status = messageJSON.SUCCESS_RESPONSE.status
                    messageJSON.DEFAULT_MESSAGE.status_code = messageJSON.SUCCESS_RESPONSE.status_code
                    messageJSON.DEFAULT_MESSAGE.response.nacionalidade = result 

                    return messageJSON.DEFAULT_MESSAGE // retorna a mensagem da requisição 
                }else{

                    return messageJSON.ERROR_NOT_FOUND //NÃO ENCONTROU A ID 
                }
                
            }else{
                return messageJSON.ERROR_INTERNAL_SERVER_MODEL // 500 erro na modelagem de dados
            }

        }
    } catch (error) {
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER // retorna erro 500 na controller 
    }
}

const listarNacionalidades = async function () {

    let messageJSON = JSON.parse(JSON.stringify(config_message))

    try {        
        let result = await nacionalidadeDAO.selectAllNacionalidade()

        if(result){
            if( result.length > 0){
                messageJSON.DEFAULT_MESSAGE.status = messageJSON.SUCCESS_RESPONSE.status
                messageJSON.DEFAULT_MESSAGE.status_code = messageJSON.SUCCESS_RESPONSE.status_code
                messageJSON.DEFAULT_MESSAGE.response.count = result.length
                messageJSON.DEFAULT_MESSAGE.response.nacionalidade = result

                return messageJSON.DEFAULT_MESSAGE

            }else{
                return messageJSON.ERROR_NOT_FOUND // o dao não encontrou dados na tabela 
            }
        }else{
            return messageJSON.ERROR_INTERNAL_SERVER_MODEL // erro na model
        }
        
    } catch (error) {
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER // erro na controller 500
    }
}

const atualizarNacionalidade = async function (nacionalidade, id, contentType) {

    let messageJSON = JSON.parse(JSON.stringify(config_message))

    try {
        
        if(String(contentType).toLowerCase() == 'application/json'){

            let buscar = await buscarNacionalidade(id)

            if(buscar.status){

                let validarId = await validarDados(nacionalidade)

                if(!validarId){
                    nacionalidade.id = Number(id)

                    let result = nacionalidadeDAO.updateNacionalidade(nacionalidade)

                    if(result){

                        messageJSON.DEFAULT_MESSAGE.status      = messageJSON.SUCCESS_UPDATED_ITEM.status
                        messageJSON.DEFAULT_MESSAGE.status_code = messageJSON.SUCCESS_UPDATED_ITEM.status_code
                        messageJSON.DEFAULT_MESSAGE.message     = messageJSON.SUCCESS_UPDATED_ITEM.message
                        messageJSON.DEFAULT_MESSAGE.response    = nacionalidade

                        return messageJSON.DEFAULT_MESSAGE

                    }else{
                        return messageJSON.ERROR_INTERNAL_SERVER_MODEL
                    }
                }else{
                    return validarId
                }

            }else{
                return buscar
            }

        }else{
            return messageJSON.ERROR_CONTENT_TYPE //modelo errado
        }

    } catch (error) {
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER
    }


}

const deletarNacionalidade = async function (id) {

    messageJSON = JSON.parse(JSON.stringify(config_message))

    try {
        let buscarId = await buscarNacionalidade(id)

        if(buscarId.status){
            let result  = await nacionalidadeDAO.deleteNacionalidade(id)

            if(result){
                return messageJSON.SUCCESS_DELETED_ITEM

            }else{
                return messageJSON.ERROR_INTERNAL_SERVER_MODEL
            }

        }else{
            return buscarId
        }
        
    } catch (error) {
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER
    }
    
}

const validarDados = async function(nacionalidade){
    let messageJSON = JSON.parse(JSON.stringify(config_message))

    if(nacionalidade.nome == undefined || String(nacionalidade.nome).replaceAll(' ', '') == ''|| nacionalidade.nome == null || nacionalidade.nome.length > 50){
        
        messageJSON.ERROR_BAD_REQUEST.field = '[NOME] Inválido' // cria um novo atributo para que informe o que está errado 

        return messageJSON.ERROR_BAD_REQUEST
    }else{
        return false
    }
}

module.exports = {
    inserirNacionalidade,
    buscarNacionalidade,
    listarNacionalidades,
    atualizarNacionalidade,
    deletarNacionalidade
}