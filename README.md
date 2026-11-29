# ReativaZap

Sistema de gerenciamento de clientes e automação de lembretes pós-venda via WhatsApp, desenvolvido para prestadores de serviços e pequenos comércios.

O sistema calcula a data estimada de retorno com base no histórico de serviços e dispara notificações automáticas para incentivar a recompra.

---

## Stack Tecnológica

- **Backend:** Node.js (ES Modules) com Express 5
- **ORM:** Prisma 7
- **Banco de Dados:** PostgreSQL 18
- **Agendamento:** node-cron
- **Frontend:** Single Page Application (HTML5, Tailwind CSS e Vanilla JS)

---

## Estrutura do Projeto

```text
reativar/
├── prisma/
│   └── schema.prisma         # Definição dos modelos e relações do banco
├── public/
│   └── index.html            # Interface de controle e métricas
├── src/
│   ├── config/               # Configuração da conexão com Prisma
│   ├── controllers/          # Tratamento de requisições e respostas HTTP
│   ├── jobs/                 # Tarefas agendadas em segundo plano (cron)
│   ├── routes/               # Definição das rotas da API
│   ├── services/             # Regras de negócio e integração com banco
│   ├── utils/                # Funções utilitárias (cálculo de datas)
│   └── app.js                # Inicialização e middlewares do Express
├── server.js                 # Ponto de entrada da aplicação
└── package.json
```

---

## Instalação e Execução

### 1. Clonar o repositório e instalar dependências

```bash
git clone https://github.com/seu-usuario/reativazap.git
cd reativazap
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
DATABASE_URL="postgresql://usuario:senha@localhost:5432/reativazap?schema=public"
```

### 3. Sincronizar o banco de dados

```bash
npx prisma db push
npx prisma generate
```

### 4. Executar

```bash
# Desenvolvimento (com auto-reload)
npm run dev

# Produção
npm start
```

Acesse a interface em `http://localhost:3000`.

---

## Rotas da API

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/clientes` | Lista todos os clientes cadastrados |
| `POST` | `/api/clientes` | Cria um novo cliente |
| `PUT` | `/api/clientes/:id` | Atualiza dados de um cliente |
| `DELETE` | `/api/clientes/:id` | Remove um cliente e seus históricos |
| `POST` | `/api/atendimentos` | Registra atendimento e calcula data de retorno |
| `GET` | `/api/atendimentos/cliente/:id` | Histórico de atendimentos do cliente |
| `GET` | `/api/dashboard` | Retorna métricas consolidadas e fila de lembretes |
| `POST` | `/api/automacao/executar` | Executa manualmente a rotina de envio |
