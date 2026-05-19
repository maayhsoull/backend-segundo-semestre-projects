#cria o database do projeto de filmes
create database db_filmes_2026_a;

#ativa o uso do database de filmes
use db_filmes_2026_a;

#cria a tabela de filme
create table tbl_filme(
	id 				int not null primary key auto_increment,
	nome 			varchar(80) not null,
    data_lancamento date not null,
    ducarao 		time not null,
    sinopse			text not null,
    avaliacao		decimal(3,2) default null,
    valor			decimal(5,2) not null default 0,
    capa			varchar(255)
);

show tables;

#ordem dos valores é a mesma ordem dos atributos
#todos os valores deverão ser inseridos entre aspas, exceto atributos do tipo inteiro
#Inserir dados

insert into tbl_filme (	nome, 
						data_lancamento, 
                        ducarao, 
                        sinopse, 
                        avaliacao, 
                        valor, 
                        capa
						)
values ('Super Mario Galaxy: O filme', 
		'2026-04-02', 
        '01:39:00', 
        'Uma nova aventura leva Mario a enfrentar um inédito e ameaçador super vilão. Em Super Mario Galaxy: O Filme, 
		 o bigodudo encanador italiano e seus aliados embarcam numa aventura galáctica repleta de ação e momentos 
         emocionantes depois de salvar o Reino dos Cogumelos.', 
         '3',
         '50.70',
         'https://br.web.img3.acsta.net/c_310_420/img/5b/ea/5bea1aeac3323aeaaf82449a34fafbbf.jpg'
		);
        
        
alter table tbl_filme
	change column ducarao duracao time;
    
select * from tbl_filme;

delete from tbl_filme where id > 0;

#cria a tabela de genero
create table tbl_genero(
	id 				int not null primary key auto_increment,
	nome 			varchar(30) not null
);

#Inserir dados
insert into tbl_genero (nome)
values ('terror');

select * from tbl_genero;

insert into tbl_genero (nome)
values ('suspense');

update tbl_genero set
					nome = 'teste update banco'
                    where id = 13;

create table tbl_atividade(
	id 				int not null primary key auto_increment,
	nome 			varchar(50) not null
);

insert into tbl_atividade (nome)
values ('Produtor');

insert into tbl_atividade (nome)
values ('Ator');

insert into tbl_atividade (nome)
values ('Diretor');

insert into tbl_atividade (nome)
values ('Roterista');

alter table tbl_atividade rename to tbl_atividades;

select * from tbl_atividades;

delete from tbl_atividades where id=8;

#cria a tabela de nacionalidade
create table tbl_nacionalidade(
	id 				int not null primary key auto_increment,
	nome 			varchar(50) not null
);

insert into tbl_nacionalidade (nome)
values 	('Brasileiro'),
		('Estadunidense'),
        ('europeu');
        
        
select * from tbl_nacionalidade;

create table tbl_classificacao(
	id int not null auto_increment primary key,
    sigla varchar(3) not null,
    classificacao_indicativa varchar(80) not null,
    caracteristica varchar(80) not null
);

create table tbl_genero_filme(
	id int not null auto_increment primary key,
    if_filme int not null,
    if_genero int not null,
    
    #relação para o filme 
    constraint FK_FILME_FILMEGENERO
    foreign key (if_filme)
    references tbl_filme(id),
    
	#relação para o genero 
    constraint FK_GENERO_FILMEGENERO
    foreign key (if_genero)
    references tbl_genero(id)    
);

#adicionar a coluna da fk e criar a relação com a tabela de classificacao
alter table tbl_filme
	add column id_classificacao int not null,
    add constraint FK_CLASSIFICACAO_FILME
		foreign key (id_classificacao)
        references tbl_classificacao(id);        
        
select * from tbl_filme;
    
delete from tbl_filme;

alter table tbl_classificacao
modify column caracteristica varchar(256);

insert into tbl_classificacao(	sigla,
								classificacao_indicativa,
                                caracteristica)
						  values('L', 'Livre', 'Conteúdo adequado para todos os públicos. Pode conter temas leves, educativos, positivos e sem cenas fortes de violência, sexo ou drogas.'),
								('10', 'Maior de 10 anos', 'Pode apresentar conflitos leves, linguagem simples, medo moderado ou violência fantasiosa sem muitos detalhes. Indicado para crianças maiores.'),
								('12', 'Maior de 12 anos', 'Pode conter violência moderada, temas mais sérios, linguagem inadequada leve, insinuações sexuais ou menções a drogas, desde que sem incentivo.');
                                
select * from tbl_classificacao;

insert into tbl_filme (	nome, 
						data_lancamento, 
                        duracao, 
                        sinopse, 
                        avaliacao, 
                        valor, 
                        capa,
                        id_classificacao)
values ('Super Mario Galaxy: O filme', 
		'2026-04-02', 
        '01:39:00', 
        'Uma nova aventura leva Mario a enfrentar um inédito e ameaçador super vilão. Em Super Mario Galaxy: O Filme, 
		 o bigodudo encanador italiano e seus aliados embarcam numa aventura galáctica repleta de ação e momentos 
         emocionantes depois de salvar o Reino dos Cogumelos.', 
         '3',
         '50.70',
         'https://br.web.img3.acsta.net/c_310_420/img/5b/ea/5bea1aeac3323aeaaf82449a34fafbbf.jpg',
         1
		);
        
#nome do filme, a sinopse, data de lancamento, capa, classificacao - sigla - nome
select 	tbl_filme.nome as nome_filme, tbl_filme.sinopse, tbl_filme.data_lancamento, tbl_filme.capa,
		tbl_classificacao.sigla, tbl_classificacao.classificacao_indicativa as nome_classificacao
from tbl_filme
	inner join tbl_classificacao 
		on tbl_classificacao.id = tbl_filme.id_classificacao;
