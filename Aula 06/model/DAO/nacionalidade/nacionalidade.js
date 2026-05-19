/**************************************************************************************
objetivo: Arquivo responsável pelo CRUD no banco de dados mySQL na tabela nacionalidade
data: 13/05/2026
autor: May
Versão: 1.0
***************************************************************************************/

/*
                                OBSERVAÇÕES
começar pelo insert, depois seguir com o select by id, depois select all, update, delete.
Pois assim da para reaproveitar funções na controller.

select utiliza array.isarray(obj) e retorna obj[0]

*/

//import da biblioteca para gerenciar o banco de dados Mysql no node.js
const knex = require('knex')

//import do arquivo de configuração para conexão com o bd mysql 
const knexConfig = require('../../database_config_knex/knexFile.js')

// criar a conexao com o banco de dados mysql
const knexConex = knex(knexConfig.development)

const insertNacionalidade = async function(nacionalidade) {

    try {
        let sql = ` insert into tbl_nacionalidade (nome)
                    values 	('${nacionalidade.nome}');`

        let result = await knexConex.raw(sql)

        if(result)
            return result[0].insertId // returona o id gerado no banco
        else
            return false

    } catch (error) {
        return false 
    }
    
}

const selectNacionalidadeById = async function(id){
    try {
        let sql = `select * from tbl_nacionalidade where id=${id};`

        let result = await knexConex.raw(sql)

        

        if(Array.isArray(result)){ // valida se o retorno é um array, se o script estiver errado nao retorna um array

            return result[0]
        }else{
            return false
        }

    } catch (error) {
        console.log(error)
        return false 
    }
}

const selectAllNacionalidade = async function() {

    try {
        
        let sql = `select * from tbl_nacionalidade order by id desc`

        let result = await knexConex.raw(sql)

        if(Array.isArray(result)){

            return result[0]
        }else{
            return false
        }
    } catch (error) {
        return false
    }
    
} 

const updateNacionalidade = async function (nacionalidade) {

    try {
        
        let sql = `update tbl_nacionalidade set
                    nome = '${nacionalidade.nome}'
                    where id = ${nacionalidade.id}`

        let result = await knexConex.raw(sql)

        if(result)
            return true
        else
            return false

    } catch (error) {
        return false
    }
        
}

const deleteNacionalidade = async function (id) {

    try {
        
        let sql = `delete from tbl_nacionalidade where ${id}`
        
        let result = await knexConex.raw(sql)

        if(result)
            return true
        else
            return false

    } catch (error) {
        return false            
    }
    
}
module.exports = {
    insertNacionalidade,
    selectNacionalidadeById,
    selectAllNacionalidade,
    updateNacionalidade,
    deleteNacionalidade

}