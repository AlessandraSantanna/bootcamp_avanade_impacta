# Task Manager — Bootcamp Web Front

Aplicação de gerenciamento de tarefas com **Angular** + **ASP.NET Core Web API** + **SQL Server**.

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|---|---|
| .NET SDK | 8.0 |
| Node.js | 18+ |
| Angular CLI | 17+ |
| SQL Server | 2019+ (ou LocalDB / Docker) |

---

## Configuração do Banco de Dados

Edite a connection string em `backend/TaskManager.API/appsettings.json`:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=TaskManagerDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

> Se usar autenticação por usuário/senha:
> `Server=localhost;Database=TaskManagerDB;User Id=seu_usuario;Password=sua_senha;TrustServerCertificate=True;`

---

## Rodando o Back-end

```bash
cd backend/TaskManager.API
dotnet restore
dotnet run
```

A API estará disponível em: `http://localhost:5000`  
Swagger UI: `http://localhost:5000/swagger`

> O banco de dados e a tabela são criados automaticamente na primeira execução via migration.

---

## Rodando o Front-end

```bash
cd frontend/task-manager
npm install
ng serve
```

A aplicação estará disponível em: `http://localhost:4200`

---

## Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| GET | /api/tarefas | Lista todas as tarefas |
| GET | /api/tarefas?status=Pendente | Filtra por status |
| GET | /api/tarefas/{id} | Busca tarefa por ID |
| POST | /api/tarefas | Cria nova tarefa |
| PUT | /api/tarefas/{id} | Atualiza tarefa |
| DELETE | /api/tarefas/{id} | Exclui tarefa |

---

## Estrutura do Projeto

```
TaskManager/
├── backend/
│   └── TaskManager.API/
│       ├── Controllers/    # TarefasController
│       ├── Data/           # AppDbContext (EF Core)
│       ├── DTOs/           # Create, Update, Response DTOs
│       ├── Migrations/     # EF Core migrations
│       ├── Models/         # Entidade Tarefa
│       └── Program.cs
└── frontend/
    └── task-manager/
        └── src/app/
            ├── components/
            │   ├── tarefa-lista/
            │   └── tarefa-form/
            ├── models/
            └── services/
```
