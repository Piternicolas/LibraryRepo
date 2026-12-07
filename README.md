# Sistema de Gerenciamento de Biblioteca

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white) ![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

## Sobre o projeto

Sistema desenvolvido como trabalho acadêmico para gerenciamento de uma biblioteca, permitindo cadastrar livros e usuários, controlar empréstimos e devoluções, consultar o acervo e gerar relatórios.

O projeto utiliza uma API REST desenvolvida em Python com FastAPI, banco de dados PostgreSQL e uma interface web desenvolvida em Angular com Angular Material. Também disponibiliza uma interface alternativa de console em Python.

## Funcionalidades

- Cadastro e consulta de livros por título, autor e ano de publicação.
- Controle da quantidade total e disponível de exemplares.
- Cadastro de usuários com geração automática de matrícula (ex.: `LIB-00001`).
- Registro de empréstimos com validação de disponibilidade.
- Registro de devoluções com atualização automática do estoque.
- Histórico de empréstimos ativos e devolvidos.
- Dashboard com indicadores gerais da biblioteca.
- Relatórios de livros disponíveis, livros emprestados e usuários cadastrados.
- Filtros, ordenação e paginação nas tabelas da interface web.
- Exportação de relatórios em CSV e impressão da página atual.
- Interface alternativa de interação por console.
- Documentação interativa da API com Swagger e ReDoc.

## Tecnologias utilizadas

| Camada              | Tecnologias                                              |
|---------------------|----------------------------------------------------------|
| Backend             | Python, FastAPI, Uvicorn                                 |
| Persistência        | SQLAlchemy, PostgreSQL, psycopg2                         |
| Validação           | Pydantic                                                 |
| Migrations          | Alembic                                                  |
| Frontend            | Angular, TypeScript, Angular Material, RxJS, HTML e SCSS |
| Documentação da API | OpenAPI, Swagger UI e ReDoc                              |
| Configuração        | Variáveis de ambiente e python-dotenv                    |

## Arquitetura

``` mermaid
flowchart TD
    A[Frontend Angular] --> C[API REST - FastAPI]
    B[Console Python] --> C
    C --> D[Routers]
    D --> E[Services]
    E --> F[Repositories]
    F --> G[SQLAlchemy]
    G --> H[(PostgreSQL)]
    I[Alembic] --> H
```

O backend utiliza uma arquitetura em camadas, separando os endpoints HTTP, as regras de negócio, a persistência e os modelos de dados. Os schemas Pydantic são responsáveis pela validação e serialização dos dados da API. As duas interfaces consomem a mesma API, sem duplicar as regras de negócio.

## Estrutura do projeto

Estrutura simplificada dos principais diretórios:

``` text
PROJ BIBLIOTECA/
├── backend-python/
│   ├── app/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── routers/
│   │   └── main.py
│   ├── interface/
│   │   ├── __init__.py
│   │   ├── api_client.py
│   │   └── menu.py
│   ├── migrations/
│   ├── alembic.ini
│   ├── requirements.txt
│   └── .env                 # Configuração local (não versionar)
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── interfaces/
│   │   ├── services/
│   │   ├── pages/
│   │   │   ├── dashboard/
│   │   │   ├── livros/
│   │   │   ├── usuarios/
│   │   │   ├── emprestimos/
│   │   │   └── relatorios/
│   │   ├── environment.ts
│   │   └── styles.scss
│   ├── angular.json
│   └── package.json
└── README.md
```

## Banco de dados

``` mermaid
erDiagram
    LIVROS ||--o{ EMPRESTIMOS : possui
    USUARIOS ||--o{ EMPRESTIMOS : realiza
    LIVROS {
        int id PK
        varchar titulo
        varchar autor
        int ano_publicacao
        int qtd_total
        int qtd_disponivel
    }
    USUARIOS {
        int id PK
        varchar nome
        varchar id_numero UK
        varchar contato
    }
    EMPRESTIMOS {
        int id PK
        int livro_id FK
        int usuario_id FK
        datetime data_emprestimo
        datetime data_devolucao
    }
```

### Regras de negócio

- Um empréstimo somente pode ser realizado quando o livro e o usuário existem e há exemplares disponíveis.
- Cada empréstimo reduz em uma unidade a quantidade disponível do livro.
- Cada devolução registra sua data e aumenta em uma unidade a quantidade disponível.
- Um empréstimo já devolvido não pode ser devolvido novamente.
- A quantidade disponível deve estar entre zero e a quantidade total.
- A matrícula do usuário é única e gerada automaticamente pelo banco.
- Um empréstimo ativo possui `data_devolucao` nula.
- As operações de empréstimo e devolução utilizam transações e bloqueios de registros para proteger a consistência do estoque.

## Como executar

### Pré-requisitos

- Python 3.10 ou superior, compatível com as dependências do projeto.
- PostgreSQL em execução.
- Node.js e npm em versões compatíveis com o Angular do projeto.
- Git (opcional).

### 1. Configurar o backend

A partir da raiz do projeto:

``` powershell
cd backend-python
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

No Linux ou macOS, a ativação do ambiente virtual é feita com `source .venv/bin/activate`.

### 2. Configurar o PostgreSQL

Crie um banco vazio no PostgreSQL, por exemplo:

``` sql
CREATE DATABASE biblioteca;
```

Crie ou configure o arquivo `backend-python/.env`:

``` dotenv
DB_HOST=localhost
DB_PORT=5432
DB_NAME=biblioteca
DB_USER=postgres
DB_PASSWORD=sua_senha
```

Os valores acima são exemplos. Utilize as credenciais e o nome do banco do seu ambiente. Não publique senhas no repositório.

### 3. Executar as migrations

``` bash
alembic upgrade head
```

O Alembic criará a estrutura das tabelas de acordo com as migrations do projeto.

### 4. Iniciar a API

``` bash
python -m uvicorn app.main:app --reload
```

| Recurso | Endereço                      |
|---------|-------------------------------|
| API     | <http://127.0.0.1:8000>       |
| Swagger | <http://127.0.0.1:8000/docs>  |
| ReDoc   | <http://127.0.0.1:8000/redoc> |

### 5. Iniciar o frontend

Em outro terminal, a partir da raiz do projeto:

``` bash
cd frontend
npm install
npm start
```

Alternativamente, execute `npx ng serve`.

Confira a URL da API em `frontend/src/environment.ts`:

``` typescript
export const environment = {
  production: false,
  apiUrl: 'http://127.0.0.1:8000'
};
```

Acesse http://localhost:4200. Mantenha a API em execução. Caso altere a origem do frontend, ajuste a configuração CORS do FastAPI.

### 6. Executar a interface de console

Com a API em execução, abra outro terminal na pasta `backend-python`, ative o ambiente virtual e execute:

``` bash
python -m interface.menu
```

O menu permite interagir com o sistema diretamente pelo terminal, utilizando os mesmos endpoints da interface web.

## Endpoints da API

| Método | Endpoint                          | Descrição                       |
|--------|-----------------------------------|---------------------------------|
| GET    | `/`                               | Verificar a API                 |
| POST   | `/livros`                         | Cadastrar livro                 |
| GET    | `/livros`                         | Listar e consultar livros       |
| GET    | `/livros/{id}`                    | Consultar livro por ID          |
| POST   | `/usuarios`                       | Cadastrar usuário               |
| GET    | `/usuarios`                       | Listar usuários                 |
| GET    | `/usuarios/{id}`                  | Consultar usuário por ID        |
| GET    | `/usuarios/matricula/{id_numero}` | Consultar usuário por matrícula |
| POST   | `/emprestimos`                    | Realizar empréstimo             |
| GET    | `/emprestimos`                    | Listar empréstimos              |
| GET    | `/emprestimos/{id}`               | Consultar empréstimo            |
| PATCH  | `/emprestimos/{id}/devolucao`     | Registrar devolução             |
| GET    | `/relatorios/livros-disponiveis`  | Relatório de livros disponíveis |
| GET    | `/relatorios/livros-emprestados`  | Relatório de empréstimos ativos |
| GET    | `/relatorios/usuarios`            | Relatório de usuários           |

A consulta de livros aceita os parâmetros opcionais `titulo`, `autor` e `ano_publicacao`. A consulta de empréstimos aceita `usuario_id`, `livro_id` e `ativo`.

### Exemplos de requisições

**POST /livros**

``` json
{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "ano_publicacao": 2008,
  "qtd_total": 10
}
```

**POST /usuarios**

``` json
{
  "nome": "Gabriel Henrique da Silva",
  "contato": "gabriel.silva@example.com"
}
```

**POST /emprestimos**

``` json
{
  "livro_id": 1,
  "usuario_id": 1
}
```

Os IDs devem corresponder a registros existentes. Para devolver o empréstimo, envie `PATCH /emprestimos/{id}/devolucao`, sem corpo obrigatório.

## Interface web

| Página                   | Rota           |
|--------------------------|----------------|
| Dashboard                | `/dashboard`   |
| Livros                   | `/livros`      |
| Usuários                 | `/usuarios`    |
| Empréstimos e devoluções | `/emprestimos` |
| Relatórios               | `/relatorios`  |

## Validação funcional

O sistema foi submetido a testes manuais pelo responsável pelo projeto. Os principais cenários de validação incluem cadastro e consulta de livros e usuários, realização de empréstimos, atualização de estoque, devoluções e consulta dos relatórios.

Para repetir a validação, utilize a interface web, o console ou o Swagger. Este documento não declara cobertura de testes automatizados.

## Reinicialização dos dados (opcional)

**Atenção:** o comando abaixo apaga todos os registros das tabelas de negócio e reinicia seus IDs. Execute apenas em um banco de desenvolvimento ou demonstração, após confirmar o banco selecionado e realizar backup se necessário.

``` sql
BEGIN;
TRUNCATE TABLE emprestimos, livros, usuarios RESTART IDENTITY;
COMMIT;
```

A estrutura das tabelas e o histórico de migrations são preservados.

## Boas práticas de versionamento

Não inclua credenciais, ambientes virtuais, dependências instaladas ou arquivos de compilação no repositório. Recomenda-se ignorar `.env`, `.venv/`, `__pycache__/`, `node_modules/`, `dist/` e `.angular/cache/` no `.gitignore`.

## Objetivo acadêmico

O projeto demonstra a aplicação prática de programação orientada a objetos, modularização, validação de dados, tratamento de erros, bancos de dados relacionais, APIs REST e integração entre frontend e backend.

Desenvolvido para fins acadêmicos e de aprendizado em desenvolvimento Full Stack.
