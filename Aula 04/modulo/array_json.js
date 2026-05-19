/********************************************************************************************
 * Objetivo: Manipular dados utilizando array e json
 * Data: 05/03/2026
 * Autor: May
 * Versão: 1.0.3.2026
 *********************************************************************************************/
/*
    [] -> Representa um objeto do tipo ARRAY
    {} -> Representa um objeto do tipo JSON

    Array -> é um objeto na memória que permite trabalhar com vários valores
        em um unico objeto

        let nome = 'José'
        let nome2 = 'Maria'
        let nome3 = 'João'
             Indice    0      1       2
        let nome = ['José, 'Maria', 'João']


    Json -> É um objeto na memória que permite trabalhar com CHAVE e VALOR

        let nome = 'José'
        let telefone = '123456789'
        let email = 'jose@gmail.com'

        let cliente = { "nome" : "José", 
                        "telefone": "123456789", 
                        "email": "jose@gmail.com"
                        }
*/

//formas de criar um array
const listaDeNomes = ['José', 'Maria', 'João', "André", "Alex", 'Carlos', 'Ana', 'Bruna', 'Jake', 'José', 'José da Silva']
const listaDeClientes = []
const listaDeFornecedores = []

const exibirDados = function () {
    //exibe objeto array e seu conteúdo
    console.log(listaDeNomes)

    //Exibe o objeto array em forma de tabela com seus indices
    console.table(listaDeNomes)

    //Exibe o conteúdo de um indice especifico do array
    console.log(listaDeNomes[0])

    //retorna o tipo de dados de um indice do array
    console.log(typeof (listaDeNomes[4]))

    console.log(`o nome do cliente é: ${listaDeNomes[0]}`)
    console.log(`o nome do cliente é: ${listaDeNomes[1]}`)
    console.log(`o nome do cliente é: ${listaDeNomes[2]}`)
    console.log(`o nome do cliente é: ${listaDeNomes[3]}`)
    console.log(`o nome do cliente é: ${listaDeNomes[4]}`)
    console.log('\n')



    //Estrutura de repetição

    //While
    console.log("******WHILE*******")
    let cont = 0
    while (cont <= 4) {
        console.log(`o nome do cliente é: ${listaDeNomes[cont]}`)
        cont += 1
    }
    console.log('\n')


    //FOR
    console.log("******FOR*******")
    for (let contador = 0; contador <= 4; contador++) {
        console.log(`o nome do cliente é: ${listaDeNomes[contador]}`)
    }
    console.log('\n')


    //FOR EACH
    // retorna o conteúdo de cada elemento através de um CALL BACK
    console.log('********** FOR EACH*********')
    listaDeNomes.forEach(function (cliente) {
        console.log(`o nome do cliente é: ${cliente}`)
    })
    console.log('\n')


    //FOR IN
    //retorna o indice do elemento, e será preciso colocar dentro do objeto do array
    //EX: listaDeNomes[item]
    //praticamente igual ao for e while
    console.log('********** FOR IN*********')
    for (item in listaDeNomes) {
        console.log(`o nome do cliente é: ${listaDeNomes[item]}`)
    }
    console.log('\n')


    //FOR OF
    //Percorre o array e retorna somente o conteúdo de cada indice, sendo muito parecido
    // com o For Each
    console.log('********** FOR OF*********')
    for (cliente of listaDeNomes) {
        console.log(`o nome do cliente é: ${cliente}`)
    }
    console.log('\n')

    //contar os elementos dentro de um ARRAY
    console.log(listaDeNomes.length)

}

//Inserir e apagar dados
const manipularDados = function() {
    // Adicionando valores novos no array através de indices
    listaDeClientes[0] = 'José da Silva'
    listaDeClientes[1] = 'Maria da Silva'
    listaDeClientes[2] = 'João da Silva'
    listaDeClientes[4] = 'Alex da Silva'

    console.log(listaDeClientes)

    // O push permite adicionar novos valores no array, sempre no final da lista
    listaDeFornecedores.push('Luiz da Silva')
    listaDeFornecedores.push('Zezinho da Silva')
    listaDeFornecedores.push('Huguinho da Silva')
    listaDeFornecedores.push('Luizinho da Silva', 'André da Silva', 'Carlos da Silva')

    console.table(listaDeFornecedores)

    //Permite adicionar novos elementos no array sempre no INICIO da lista
    listaDeFornecedores.unshift('Ana Carolina')
    console.table(listaDeFornecedores)

    //Permite remover elementos do FINAL da lista 
    listaDeFornecedores.pop()
    console.table(listaDeFornecedores)

    //Permite remover elementos do INICIO da lista 
    listaDeFornecedores.shift()
    console.table(listaDeFornecedores)

    //splice neste contexto Permite remover um elemento baseado no indice da lista
    // o nº1 significa a quantidade de indices que deseja apagar a partir do indice solicitado
                    // .splice(indice, qntde de elementos)
    listaDeFornecedores.splice(2,1)
    console.table(listaDeFornecedores)

    //splice neste contexto permite adicionar um novo elemento em um determinado lugar do array(indice)
                            //Incide, 0-significa que não será removido ninguém, novo conteúdo)  
    listaDeFornecedores.splice(2,0,'Carlos da Silva')
    console.table(listaDeFornecedores)


}

//remover itens da lista com base no conteúdo
const removerItem = function(nome){

    //retorna o indice de um elemento fazendo a busca pelo valor
    //se o indexof não encontrar o conteúdo ele devolve -1
    let indice = listaDeNomes.indexOf(nome)
    listaDeNomes.splice(indice,1)

    if(indice != -1){
        listaDeNomes.splice(indice, 1)
        return true
    }else{
        return false
    }

    //retorna o indeice de um elemento fazendo a busca pelo valor sem metodo
    // for(indice in listaDeNomes){
    //     if(listaDeNomes[indice] == nome){
    //         listaDeNomes.splice(indice, 1)
    //     }
    // }

}

const verificarItem = function(nome){
    //verifica a exitencia de um conteudo dentro de uma lista (true/false)
    return listaDeNomes.includes(nome)
    
}

const quantidadeDeItens = function(nome){
    let cont = 0
    listaDeNomes.forEach(function(item){
        if(String(item).toUpperCase() == String(nome).toUpperCase()){
            cont+=1
        }
    })
    return cont
}

const criandoDadosJSON = function(){
    let aluno = {   "nome": "José",
                    "ra":123456, 
                    "telefone":"11958424952", 
                    "email":"jose@gmail.com"
                }
    //exibindo o objeto JSON completo
    console.log(aluno)

    //exibindo apenas um atributo do JSON
    console.log(aluno.nome)
    console.log(aluno.email)

    //Adiciona um novo atributo 
    aluno.sexo = 'Masculino'
    console.log(aluno)

    //Remove um atributo do JSON
    delete aluno.telefone
    console.log(aluno)

}

const cadastroDeProdutos = function(){
    let cores = [
        {"id": 1, "cor": "Branco"},//indice 0
        {"id": 2, "cor": "Preto"}, //indice 1
        {"id": 3, "cor": "Azul"},  //indice 2 
        {"id": 4, "cor": "Rosa"},  //indice 3
        {"id": 5, "cor": "Cinza"}  //indice 4
    ]

    let marcas = [
        {"id": 1,"marca":"LG",          "telefone":"11958424952",   "email":"lg@lg.com"},
        {"id": 2,"marca":"Dell",        "telefone":"4884841812",    "email":"contato@gmail.com"},
        {"id": 3,"marca":"Lenovo",      "telefone":"445451745",     "email":"contato@gmail.com"},
        {"id": 4,"marca":"Apple",       "telefone":"548421645",     "email":"apple@gmail.com"},
        {"id": 5,"marca":"Rayzer",      "telefone":"5548451298",    "email":"rayzer@gmail.com"},
        {"id": 6,"marca":"Logitech",    "telefone":"21845321318",   "email":"log@gmail.com"},
        {"id": 7,"marca":"Multilaser",  "telefone":"54984513128",   "email":"contato@gmail.com"},


    ]
    
    let produtos = [
        {   "id": 1, 
            "nome": "Monitor", 
            "descricao": "27 polegadas",
            "marca":[
                        marcas[1].marca
                    ],
            "qtde": 20,
            "cor": [
                cores[4],
                cores[1]
            ],
            "valor": 800.50
        },
        {   "id": 2, 
            "nome": "Teclado", 
            "descricao": "Teclado mecanico RGB",
            "marca":[
                        marcas[5].marca
                    ],
            "qtde": 200,
            "cor": cores,
            "valor": 150
        },
        {   "id": 3, 
            "nome": "Mouse", 
            "descricao": "Mouse sem fio",
            "marca": [
                        marcas[0].marca,
                        marcas[1].marca,
                        marcas[5].marca
            ],
            "qtde": 500,
            "cor": [
                        cores[0],
                        cores[1],
                        cores[4]
            ],
            "valor": 80
        }

    ]
    
    // console.log(produtos)
    // console.log(produtos[0].cor)
    // console.log(produtos[0].cor[1].cor)
    // console.table(produtos)

    // produtos[0].cor.forEach(function(nomeCor){
    //     console.log('A cor do produto é: '+ nomeCor.cor)
    // }) 
    

    // produtos[0].cor.forEach(function(nomeCor){
    //     console.log('A cor do produto é: '+ nomeCor.cor)
    // })

    //percorre o objeto de produto para trazer os dados de cada produto
    produtos.forEach(function(itemProduto){
        console.log('produto: ' + itemProduto.nome)

        //percorre o objeto de marca dentro de cada produto pra trazer as marcas
        itemProduto.marca.forEach(function(itemMarca){
            console.log(`       Marca: ${itemMarca}`)
        })

        //percorre o objeto de cor dentro de cada produto para trazer as cores

        itemProduto.cor.forEach(function(itemCor){
            console.log(`       Cor: ${itemCor.cor}`)
        })

        //pesquisando um produto pelo nome
        console.log('\nPesquisando produtos pelo nome')
        let nome = 'Mouse'
        let cor = 'Preto'
        let status = false
        
        produtos.forEach(function(itemProduto){
                if(String(itemProduto.nome).toUpperCase() == String(nome).toUpperCase()){
                    console.log(itemProduto)
                }
        })

        //pesquisando um produto pela cor
        console.log('\nPesquisando produtos pela cor')
        produtos.forEach(function(itemProduto){
            itemProduto.cor.forEach(function(itemCor){
                if(String(itemCor.cor).toUpperCase() == String(cor).toUpperCase() ){
                    console.log(itemProduto)
                    status = true
                }
            })
        })

        if(!status)
            console.log('Item pesquisado não foi encontrado...')
    })

}



//exibirDados()
// manipularDados()
// console.table(listaDeNomes)
// removerItem('Maria')
// removerItem('Bruna')
// console.table(listaDeNomes)

//verificarItem('Maria')

// console.log(quantidadeDeItens('josé'))

// criandoDadosJSON()

cadastroDeProdutos()
