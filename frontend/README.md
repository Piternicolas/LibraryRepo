# Frontend Angular

Interface Angular do Sistema de Biblioteca.

## Executar

Na pasta `frontend`:

```powershell
npm install
npm start
```

Após iniciar, acesse `http://localhost:4200`. O backend deve estar disponível em `http://127.0.0.1:8000`, conforme `src/environment.ts`.

## Estado atual

O repositório contém o shell da aplicação e a configuração das rotas. As páginas referenciadas pelas rotas ainda não estão implementadas neste diretório.

As rotas atuais são:

- `/dashboard`
- `/livros`
- `/usuarios`
- `/emprestimos`
- `/registros`

Há uma inconsistência no menu lateral: o item “Relatórios” usa `/relatorios`, mas nenhuma rota Angular com esse caminho está registrada. A rota atual correspondente ao relatório é `/registros`, embora o componente também não esteja presente.

## Comandos

```powershell
npm start      # Servidor de desenvolvimento
npm run build  # Compilação
npm test       # Testes
```
