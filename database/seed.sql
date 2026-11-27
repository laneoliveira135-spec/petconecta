-- PetConecta: registros fictícios para demonstração e testes.
SET NAMES utf8mb4;
USE petconecta;
INSERT INTO categoria(nome) VALUES ('Alimentação'),('Higiene'),('Acessórios');
INSERT INTO item(id_categoria,nome,unidade) VALUES
 (1,'Ração para cães 10 kg','saco'),(1,'Ração para gatos 3 kg','saco'),
 (1,'Sachê para gatos','unidade'),(2,'Shampoo pet','frasco'),
 (2,'Tapete higiênico','pacote'),(2,'Areia sanitária 4 kg','pacote'),
 (3,'Cobertor pet','unidade'),(3,'Coleira','unidade'),(3,'Caixa de transporte','unidade');
INSERT INTO doador(nome,email,telefone) VALUES
 ('Marina Costa','marina.costa@exemplo.com','(51) 99999-1111'),
 ('Mercado Amigo dos Animais','contato@mercadoamigo.exemplo.com','(51) 3333-2222'),
 ('Pedro Almeida',NULL,'(51) 98888-3333');
INSERT INTO doacao(id_doador,data_doacao,observacao) VALUES
 (1,'2026-11-05','Campanha de apoio a gatos resgatados'),
 (2,'2026-11-08','Arrecadação de alimentos');
INSERT INTO doacao_item(id_doacao,id_item,quantidade) VALUES
 (1,2,3),(1,6,5),(2,1,4),(2,3,12);
