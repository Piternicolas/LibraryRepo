# Sistema de Gerenciamento de Biblioteca

Projeto acadêmico composto por uma API REST em Python/FastAPI, uma interface de console e uma aplicação Angular. O backend permite cadastrar livros e usuários, realizar empréstimos e devoluções e consultar relatórios.

## Tecnologias

- Backend: Python, FastAPI, SQLAlchemy, Pydantic, Alembic e Uvicorn
- Banco de dados: PostgreSQL
- Frontend: Angular 21, TypeScript, Angular Material e RxJS
- Interface adicional: console Python com `requests`

## Estrutura

```text
backend-python/
  app/
    core/       # Configuração do banco e sessão SQLAlchemy
    models/     # Entidades e relações
    schemas/    # Contratos de entrada e saída da API
    repositories/
    services/
    routers/
    main.py
  interface/    # Cliente HTTP e menu em console
  migrations/
frontend/
  src/app/      # Configuração, rotas e shell da aplicação Angular
```

## Funcionalidades da API

- Cadastro e consulta de livros.
- Cadastro e consulta de usuários por ID ou matrícula.
- Cadastro de empréstimos.
- Registro de devoluções.
- Filtros de livros e empréstimos.
- Relatórios de livros disponíveis, empréstimos ativos e usuários.

Ao cadastrar um livro, `qtd_disponivel` recebe inicialmente o valor de `qtd_total`. Em um empréstimo ativo, essa quantidade é reduzida; na devolução, é restaurada.

## Executar o backend

Pré-requisitos: Python, PostgreSQL e um ambiente virtual.

```powershell
cd backend-python
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Crie `backend-python/.env` com todas as variáveis exigidas pelo projeto:

```dotenv
DB_HOST=localhost
DB_PORT=5432
DB_NAME=biblioteca
DB_USER=postgres
DB_PASSWORD=sua_senha
```

Crie o banco `biblioteca` no PostgreSQL e aplique as migrations:

```powershell
alembic upgrade head
python -m uvicorn app.main:app --reload
```

A API ficará disponível em `http://127.0.0.1:8000`, com Swagger em `http://127.0.0.1:8000/docs` e ReDoc em `http://127.0.0.1:8000/redoc`.

## Executar o frontend

Em outro terminal:

```powershell
cd frontend
npm install
npm start
```

A aplicação Angular será iniciada em `http://localhost:4200`. O endereço da API está configurado em `frontend/src/environment.ts` como `http://127.0.0.1:8000`.

> Observação: a aplicação Angular ainda contém apenas o shell e as declarações de rotas. Os diretórios das páginas referenciados pelas rotas não estão presentes neste repositório. Além disso, o menu usa `/relatorios`, enquanto a rota configurada usa `/registros`.

## Executar o console

Com a API em execução:

```powershell
cd backend-python
python -m interface.menu
```

## Principais endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Status da API |
| POST/GET | `/livros` | Cadastro e listagem de livros |
| GET | `/livros/{id}` | Busca de livro por ID |
| POST/GET | `/usuarios` | Cadastro e listagem de usuários |
| GET | `/usuarios/{id}` | Busca de usuário por ID |
| GET | `/usuarios/matricula/{id_numero}` | Busca por matrícula |
| POST/GET | `/emprestimos` | Cadastro e listagem de empréstimos |
| GET | `/emprestimos/{id}` | Busca de empréstimo por ID |
| PATCH | `/emprestimos/{id}/devolucao` | Registro da devolução |
| GET | `/relatorios/livros-disponiveis` | Livros com exemplares disponíveis |
| GET | `/relatorios/livros-emprestados` | Empréstimos ainda ativos |
| GET | `/relatorios/usuarios` | Usuários cadastrados |
