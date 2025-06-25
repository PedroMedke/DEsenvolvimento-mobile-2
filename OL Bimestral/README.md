#                    Sistema de Gerenciamento Escolar Infantil - Backend


##  Objetivo
API para gerenciamento de alunos, professores e turmas de uma escola infantil. A aplicação está dockerizada e utiliza PostgreSQL como banco de dados.



##  Estrutura do Projeto

- `app/`: Código-fonte do backend (Node.js + Express + Sequelize)
- `app/models`: Models Sequelize (`Aluno`, `Professor`, `Turma`)
- `app/controllers`: Controladores de lógica de negócio
- `app/routes`: Rotas Express
- `app/config/db.js`: Configuração de conexão com PostgreSQL
- `Dockerfile`, `Dockerfile.db`: Dockerização de API e banco
- `docker-compose.yml`: Orquestração dos containers
- `nginx.conf`: Proxy reverso (porta 80 → API)
- `estrutura.sql`: Script para criação das tabelas
- `Docs/`: Diagramas MER e DFD



##  Como subir o banco

1. Certifique-se de ter [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados.

2. No terminal, execute:  docker-compose up --build



## Tecnologias

 Node.js 18
É o ambiente de execução JavaScript no servidor.
API (app.js, controllers, rotas, etc.).

 Express.js
É um framework minimalista para criar servidores e APIs HTTP em Node.js.
Define rotas como GET /api/turmas, POST /api/alunos, etc.
Lida com requisições, respostas e organização da API.

 Sequelize ORM
Permite trabalhar com banco de dados usando objetos JavaScript em vez de SQL puro.
Define os models (Aluno, Turma, Professor) e operações com o PostgreSQL (create, findAll, update).

 PostgreSQL 16
É o banco de dados relacional usado para armazenar os dados do sistema.

 Docker 
Cria os containers com tudo que o app precisa para rodar (código, dependências, sistema) e Coordena vários containers ao mesmo tempo (API, banco, nginx, etc).

Garante que o backend sejam criados, configurados e iniciados juntos com um só comando (docker-compose up).

 Nginx
Um servidor web que também atua como proxy reverso.
Redireciona as requisições HTTP para o serviço correto dentro do Docker. "porta 3000"



##  Endpoints da API   (extra)

GET /api/alunos – Listar todos os alunos

POST /api/alunos – Criar novo aluno

PUT /api/alunos/:id – Atualizar aluno

DELETE /api/alunos/:id – Deletar aluno

GET /api/professores – Listar professores

POST /api/professores – Criar novo professor

PUT /api/professores/:id – Atualizar professor

DELETE /api/professores/:id – Deletar professor

GET /api/turmas – Listar turmas

POST /api/turmas – Criar nova turma

PUT /api/turmas/:id – Atualizar turma

DELETE /api/turmas/:id – Deletar turma