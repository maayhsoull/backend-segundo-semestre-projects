/*************************************************************************************************************
 * Objetivo: Arquivo responsável pela validação tratamento e manipulação de dados para o CRUD de classificacao
 * data: 15/05/2026
 * Autor: May
 * Versão: 1.0 
 *************************************************************************************************************/

//import do arquivo de padronização de mensagens
const config_message = require('../modulo/configMessages.js')

const classificacaoDAO = require('../../model/DAO/classificacao/classificacao.js')

const inserirClassificacao = async function(classificacao, contentType) {
    
    messageJSON = JSON.parse(JSON.stringify(config_message))

    try {

        if(String(contentType).toLowerCase() == 'application/json'){

            let validar = await validarDados(classificacao)

            if(validar){

                return validar
                
            }else{

                let result = await classificacaoDAO.insertClassificacao(classificacao)

                if(result){
                    classificacao.id = result
                    messageJSON.DEFAULT_MESSAGE.status = messageJSON.SUCCESS_CREATED_ITEM.status
                    messageJSON.DEFAULT_MESSAGE.status_code = messageJSON.SUCCESS_CREATED_ITEM.status_code
                    messageJSON.DEFAULT_MESSAGE.message = messageJSON.SUCCESS_CREATED_ITEM.message
                    messageJSON.DEFAULT_MESSAGE.response = classificacao
                }else{
                    return messageJSON.ERROR_INTERNAL_SERVER_MODEL
                }

                return messageJSON.DEFAULT_MESSAGE
            }        
            
        }else{
            return messageJSON.ERROR_CONTENT_TYPE
        }
        
    } catch (error) {
        return messageJSON.ERROR_INTERNAL_SERVER_CONTROLLER
    }
    
}

const validarDados = async function (classificacao) {

    console.log(classificacao)

    messageJSON = JSON.parse(JSON.stringify(config_message))

    if(classificacao.sigla == undefined || String(classificacao.sigla).replaceAll(' ', '') == '' || classificacao.sigla == null || classificacao.sigla.length > 3){
        messageJSON.ERROR_BAD_REQUEST.field = '[SIGLA] INVÁLIDO!'
        return messageJSON.ERROR_BAD_REQUEST

    }else if(classificacao.classificacao_indicativa == undefined || String(classificacao.classificacao_indicativa).replaceAll(' ', '') == '' || classificacao.classificacao_indicativa == null || classificacao.classificacao_indicativa.length > 80){
        messageJSON.ERROR_BAD_REQUEST.field = '[CLASSIFICACAO_INDICATIVA] INVÁLIDO!'
        return messageJSON.ERROR_BAD_REQUEST

    }else if(classificacao.caracteristica == undefined || String(classificacao.caracteristica).replaceAll(' ', '') == '' || classificacao.caracteristica == null || classificacao.caracteristica.length > 256){
        messageJSON.ERROR_BAD_REQUEST.field = '[CARACTERISTICA] INVÁLIDO!'
        return messageJSON.ERROR_BAD_REQUEST

    }else{
        return false
    }
      
}

module.exports = {
    inserirClassificacao
}