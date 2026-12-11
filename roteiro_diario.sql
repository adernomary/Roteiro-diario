
create database dbroteirodiario;
use dbroteirodiario;
create table tbregistrosdiarios(
    codReg int not null auto_increment,
    atividade varchar(100) not null,
    status_atv varchar(50),
    primary key(codReg)
);
-- vizualizando as tabelas criadas
show tables;
-- vizualizando as estruturas das tabelas criadas
desc tbregistrosdiarios;
-- inserindo registros na tabela
insert into tbregistrosdiarios(atividade, status_atv)
values('Canoagem', 'alugado');
insert into tbregistrosdiarios(atividade, status_atv)
values('Paraquedismo', 'disponivel');
insert into tbregistrosdiarios(atividade, status_atv)
values('Arco e flecha', 'reservado');
insert into tbregistrosdiarios(atividade, status_atv)
values('Hipismo', 'disponivel');
insert into tbregistrosdiarios(atividade, status_atv)
values('Escalagem', 'alugado');
-- vizualizandoos registros rodados/dados nas tabelas
select * from tbregistrosdiarios;

--busca por nome
select * from tbregistrosdiarios where atividade like '%%';

-- busca por código
select * from tbregistrosdiarios where codReg = 3;

-- alterando registros diarios
-- update tbregistrosdiarios set atividade=?, status_atv=? where codReg=?;