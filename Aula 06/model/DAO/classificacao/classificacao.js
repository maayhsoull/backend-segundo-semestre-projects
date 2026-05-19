/**************************************************************************************
objetivo: Arquivo responsável pelo CRUD no banco de dados mySQL na tabela classificacao
data: 15/05/2026
autor: May
Versão: 1.0
**************************************************************************************/

/*
                                OBSERVAÇÕES
começar pelo insert, depois seguir com o select by id, depois select all, update, delete.
Pois assim da para reaproveitar funções na controller.

*/

//import da biblioteca para gerenciar o banco de dados Mysql no node.js
const knex = require('knex')

//import do arquivo de configuração para conexão com o bd mysql 
const knexConfig = require('../../database_config_knex/knexFile.js')

// criar a conexao com o banco de dados mysql
const knexConex = knex(knexConfig.development)

const insertClassificacao = async function(classificacao) {

    try {
        let sql = `insert into tbl_classificacao(
                                    sigla,
                                    classificacao_indicativa,
                                    caracteristica)
                            values( '${classificacao.sigla}', 
                                    '${classificacao.classificacao_indicativa}', 
                                    '${classificacao.caracteristica}');`

        let result = await knexConex.raw(sql)

        if(result){
            return result[0].insertId
        }else{
            return false
        }

    } catch (error) {
        return false
    }
    
}

module.exports = {
    insertClassificacao
}
