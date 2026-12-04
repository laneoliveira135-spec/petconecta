# PetConecta 🐾

**Projeto Integrador Extensionista II — Análise e Desenvolvimento de Sistemas | Atividades 1 e 2 e integração do login**

Sistema web de gerenciamento de doadores e doações para a ONG fictícia **PetConecta**, dedicada ao resgate e ao cuidado de cães e gatos em Porto Alegre/RS.

## Objetivo

Organizar o cadastro de doadores, o registro de doações e a consulta do histórico de contribuições, utilizando uma interface web integrada a uma API REST e a um banco de dados relacional.

Na Atividade 1, foi preparada a estrutura inicial do frontend e da API. Na Atividade 2, foram acrescentados o banco de dados, as operações de cadastro e o registro de doações com seus itens.

## Tecnologias utilizadas

- HTML, CSS e JavaScript: interface e comportamento da aplicação.
- Vite+: execução e compilação do frontend.
- Node.js e Express: servidor e rotas da API REST.
- MySQL/MariaDB: armazenamento dos dados.
- `mysql2`: conexão da API com o banco de dados.
- `dotenv`: carregamento das variáveis de ambiente.
- Git e GitHub: versionamento e publicação do código-fonte.

## Funcionalidades implementadas

- Página inicial com verificação da API e do banco de dados.
- Listagem, cadastro, consulta individual, edição e exclusão de doadores.
- Bloqueio de exclusão de doadores que possuem doações vinculadas.
- Consulta do catálogo de itens, separados por categoria.
- Registro de doações com doador, data, observação, itens e quantidades.
- Consulta do histórico de doações com identificação do doador e detalhamento dos itens.
- Validações de dados no navegador e na API, com mensagens de erro.
- Consultas SQL parametrizadas e transações no registro de doações.
- Layout adaptável a diferentes tamanhos de tela.

## Estrutura do projeto

```text
petconecta/
├── database/
│   ├── schema.sql          # estrutura do banco e das tabelas
│   └── seed.sql            # dados fictícios para testes
├── server/
│   ├── index.js            # inicialização da API e rota de saúde
│   ├── db.js               # conexão com MySQL
│   ├── validacao.js        # regras de validação
│   └── routes/
│       ├── doadores.js     # operações com doadores
│       ├── itens.js        # catálogo de itens
│       └── doacoes.js      # registro e consulta de doações
├── src/
│   ├── main.js             # telas e navegação
│   ├── api.js              # comunicação com a API
│   └── style.css           # estilos da interface
├── api.http                # requisições para testes manuais
├── index.html
├── vite.config.ts
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Modelo de dados

O banco **`petconecta`** contém cinco tabelas:

| Tabela | Finalidade |
| --- | --- |
| `doador` | Armazena os dados de identificação e contato dos doadores. |
| `categoria` | Classifica os materiais que podem ser doados. |
| `item` | Define os itens do catálogo e suas unidades. |
| `doacao` | Registra a data, o doador e a observação de cada doação. |
| `doacao_item` | Relaciona cada doação aos itens recebidos e às respectivas quantidades. |

Um doador pode ter várias doações. Cada doação pode conter vários itens, e um item pode constar em diferentes doações.

## Requisitos para execução

- Windows com Node.js e Vite+ (`vp`) disponíveis.
- MySQL ou MariaDB em execução, por exemplo pelo XAMPP.
- Git para clonar e atualizar o repositório.
- VS Code ou outro editor de código (opcional).

## Instalação e execução no Windows

### 1. Obter o projeto

No PowerShell:

```powershell
git clone https://github.com/laneoliveira135-spec/petconecta.git
cd petconecta
vp install
```

Se o projeto já estiver no computador, abra o PowerShell na pasta que contém `package.json` e execute apenas `vp install`, se necessário.

### 2. Preparar o banco de dados

1. Inicie o MySQL pelo painel do XAMPP (para utilizar o phpMyAdmin, inicie também o Apache).
2. Acesse `http://localhost/phpmyadmin/`.
3. **Banco novo:** importe `database/schema.sql` para criar as seis tabelas. Importe `database/seed.sql` uma única vez se quiser carregar os registros fictícios.
4. **Banco existente:** exporte um backup pelo phpMyAdmin e importe apenas `database/migracao_usuario.sql`. O script cria a tabela de login se ela estiver ausente, preservando doadores, doações e contas existentes.
5. Caso a tabela `usuario` já exista, confira se ela tem `id_usuario`, `nome`, `email` e `senha_hash`.

### 3. Configurar a conexão

Na raiz do projeto, copie o arquivo de exemplo:

```powershell
Copy-Item .env.example .env
```

Edite o arquivo `.env` no VS Code. Exemplo para uma instalação local padrão do XAMPP com usuário `root` sem senha:

```ini
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=petconecta
JWT_SECRET=
```

Se foi criado um usuário específico para a aplicação, use o nome e a senha desse usuário em vez de `root`. O arquivo `.env.example` serve apenas de modelo, e os valores de acesso precisam corresponder à instalação local.

Gere um segredo local e cole o resultado no campo `JWT_SECRET` do `.env`.

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

O `.env` contém credenciais locais. Mantenha o arquivo fora do GitHub.

### 4. Criar uma conta, se necessário

Se você já tem uma conta no banco, use o e-mail e a senha que já estavam cadastrados. Para criar uma conta nova, execute na pasta do projeto:

```powershell
node scripts/criar-usuario.js "Nome completo" "email@exemplo.com"
```

O comando gera uma senha e a exibe uma vez no terminal.

### 5. Iniciar a API

Em um terminal PowerShell, na pasta do projeto:

```powershell
vp run api
```

A API é disponibilizada em `http://localhost:3000`. Mantenha o terminal aberto.

### 6. Iniciar o frontend

Abra outro terminal PowerShell na mesma pasta e execute:

```powershell
vp dev
```

Acesse `http://localhost:5173` no navegador.

## Rotas principais da API

| Método | Endereço | Descrição |
| --- | --- | --- |
| GET | `/api/health` | Verifica a API e a conexão com o banco. |
| POST | `/api/auth/login` | Valida e-mail e senha e emite um token. |
| GET | `/api/doadores` | Lista os doadores. |
| GET | `/api/doadores/:id` | Consulta um doador. |
| POST | `/api/doadores` | Cadastra um doador. |
| PUT | `/api/doadores/:id` | Atualiza os dados de um doador. |
| DELETE | `/api/doadores/:id` | Exclui um doador sem doações associadas. |
| GET | `/api/itens` | Lista os itens disponíveis no catálogo. |
| GET | `/api/doacoes` | Lista as doações com seus respectivos itens. |
| POST | `/api/doacoes` | Registra uma doação com itens. |

As respostas utilizam códigos HTTP de sucesso e erro, como `200`, `201`, `204`, `400`, `404` e `409`. As mensagens de erro seguem o formato `{ "erro": "mensagem" }`.

### Verificar a conexão

Abra `http://localhost:3000/api/health` e confira os campos `status` e `banco`. Quando ambos indicam `ok`, a API está ativa e consegue consultar o banco.

### Testar as operações

O arquivo `api.http` contém exemplos de requisições. Preencha as credenciais localmente e execute o login antes das rotas protegidas. Ele pode ser executado no VS Code com a extensão REST Client, mantendo a API ligada.

Entre os cenários de validação estão o cadastro sem nome, doador inexistente, e-mail duplicado e tentativa de excluir um doador que já possui doações.

## Verificação do projeto

Para conferir a formatação e outras verificações do projeto:

```powershell
vp check
```

Para gerar a versão compilada do frontend:

```powershell
vp build
```

A pasta `dist` é gerada pelo processo de compilação e não precisa ser versionada.

## Segurança e integridade dos dados

- O acesso ao banco usa variáveis de ambiente.
- Os valores recebidos nas consultas são enviados como parâmetros, evitando a montagem insegura de comandos SQL com entradas do usuário.
- O registro de doações utiliza transação, de modo que a doação e seus itens sejam gravados em conjunto.
- As chaves estrangeiras mantêm os vínculos entre doadores, doações, categorias e itens.
- A API valida entradas e devolve mensagens de erro padronizadas.
- O arquivo `.gitignore` exclui `.env`, `node_modules` e `dist` do versionamento.

## Evoluções futuras

O escopo atual concentra-se nos doadores e nas doações. Entre as possibilidades de evolução estão campanhas de arrecadação, cadastro de animais resgatados, e relatórios administrativos.

## Repositório

https://github.com/laneoliveira135-spec/petconecta

---

**Projeto Integrador Extensionista II — Análise e Desenvolvimento de Sistemas**

**PetConecta — Tecnologia a serviço da proteção animal.**
