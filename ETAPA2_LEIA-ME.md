# PetConecta — Etapa 2 · Banco de dados, API REST e interface

## Escopo
Continuação da Atividade 1, mantendo o projeto PetConecta e o tema de proteção animal. Nesta etapa são implementados: tabelas `doador`, `categoria`, `item`, `doacao`, `doacao_item`; dados de demonstração; rotas REST; validação; consultas parametrizadas; transações; telas responsivas para doadores e doações.

## Preparação local no Windows
1. Abra a pasta do projeto no VS Code.
2. Inicie o MySQL pelo XAMPP. O Apache só é necessário para usar o phpMyAdmin.
3. **Somente em um banco descartável de desenvolvimento**, execute o conteúdo de `database/schema.sql` e depois `database/seed.sql` pelo phpMyAdmin. O primeiro script APAGA o banco `petconecta` se já existir.
4. Crie no MySQL um usuário de aplicação com permissões de SELECT, INSERT, UPDATE e DELETE **apenas** no banco `petconecta`. Você também pode usar uma conta local existente no ambiente de estudo.
5. Copie `.env.example` para `.env` e informe usuário e senha do seu banco. Não publique `.env`.
6. No PowerShell, dentro da pasta, execute separadamente: `vp install`, depois `vp run api` (terminal 1) e `vp dev` (terminal 2).
7. Acesse `http://localhost:5173` e verifique na página inicial se o banco está `ok`.
8. Abra `api.http` no VS Code com a extensão REST Client. Execute os testes individualmente, observando os códigos 200, 201, 204, 400, 404 e 409.
9. Teste cadastro, edição e exclusão de doador, registro de doação e histórico. Confira no phpMyAdmin que os registros foram gravados.

## Rotas
- `GET /api/health` — estado da API e do banco
- `GET /api/doadores` e `GET /api/doadores/:id` — consultas
- `POST /api/doadores` — inclusão
- `PUT /api/doadores/:id` — alteração
- `DELETE /api/doadores/:id` — exclusão, salvo se houver doações
- `GET /api/itens` — catálogo de itens
- `GET /api/doacoes` — histórico com itens
- `POST /api/doacoes` — registro em transação

## Observações
O backend utiliza placeholders `?` nas consultas com entrada do usuário; transação atômica para doação e itens; e mensagens padronizadas `{ "erro": "..." }`. O frontend utiliza `textContent` para os dados retornados pela API. O projeto não inclui autenticação nesta etapa.

**Validação:** os arquivos foram preparados; a execução integrada com MySQL/XAMPP precisa ocorrer no computador do projeto antes da entrega acadêmica. Os testes descritos aqui são roteiros, não resultados já comprovados.
