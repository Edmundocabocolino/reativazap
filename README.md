# ⚡ ReativaZap - Sistema de Automação de Lembretes & Pós-Venda via WhatsApp

> Sistema SaaS inteligente de relacionamento com clientes e automação de lembretes pós-venda focado em pequenos negócios (barbearias, clínicas de estética, pet shops, oficinas, dentistas). O sistema calcula automaticamente o momento ideal de recompra ou retorno e notifica o cliente de forma personalizada.

---

## 🚀 Tecnologias Utilizadas

- **Linguagem:** JavaScript (Node.js v26+ com ES Modules)
- **Framework Web:** Express 5
- **Banco de Dados:** PostgreSQL 18
- **ORM:** Prisma 7
- **Automação em Segundo Plano:** `node-cron`
- **Frontend:** Single Page Application (SPA) responsiva com Tailwind CSS
- **Arquitetura:** Camadas (Routes ➔ Controllers ➔ Services ➔ Database) com injeção de dependências e responsabilidade única

---

## 🏛️ Arquitetura do Sistema

```mermaid
flowchart TD
    subgraph Frontend["Interface Web (SPA)"]
        UI["Dashboard & Formulários (Tailwind CSS)"]
    end

    subgraph Backend["Servidor Node.js + Express"]
        Routes["Rotas (/api/clientes, /api/atendimentos, /api/dashboard)"]
        Controllers["Controllers (Validação HTTP & Respostas)"]
        Services["Services (Regras de Negócio & Cálculos de Data)"]
        Robo["Robô Cron Job (Execução Diária às 09:00)"]
        WhatsService["WhatsApp Service (Templates & Disparo)"]
    end

    subgraph Database["Banco de Dados Relacional"]
        Prisma["Prisma ORM"]
        Postgres[(PostgreSQL 18)]
    end

    UI -->|HTTP Requests| Routes
    Routes --> Controllers
    Controllers --> Services
    Services --> Prisma
    Robo -->|Varredura Diária| Services
    Services --> WhatsService
    WhatsService -->|Simulação / API Oficial| ClienteWhatsApp["WhatsApp do Cliente"]
    Prisma --> Postgres
```

---

## 🎯 Funcionalidades Principais

1. **Gestão de Clientes:**
   - Cadastro, listagem, atualização e exclusão com validação de telefone e formato.
2. **Registro de Atendimentos com Cálculo Preditivo:**
   - O sistema recebe a data do serviço e a frequência média de retorno (ex: 20 dias).
   - O cálculo do próximo lembrete é realizado em tempo constante $O(1)$ sem loops, tratando automaticamente viradas de mês e ano.
3. **Robô de Automação Diária (`node-cron`):**
   - Agendado para rodar diariamente às 09:00 da manhã.
   - Identifica atendimentos com status `PENDENTE` cuja data de lembrete já venceu ou vence hoje.
4. **Disparo de Mensagens Dinâmicas:**
   - Template personalizado com nome do cliente, serviço realizado e tempo de ausência.
5. **Controle de Idempotência & Anti-Duplicidade:**
   - Ao disparar o lembrete, o status no banco é atualizado para `ENVIADO`, impedindo que o cliente receba mensagens repetidas.
6. **Dashboard em Tempo Real:**
   - Métricas de clientes cadastrados, atendimentos realizados, lembretes enviados e pendentes.
   - Fila visual dos próximos clientes a serem notificados.
   - Botão para execução manual imediata do robô pelo painel.

---

## 🗄️ Modelo de Dados (Schema Prisma)

```mermaid
erDiagram
    CLIENTE ||--o{ ATENDIMENTO : possui
    CLIENTE {
        uuid id PK
        string nome
        string telefone
        datetime criado_em
        datetime atualizado_em
    }
    ATENDIMENTO {
        uuid id PK
        uuid cliente_id FK
        string descricao
        datetime data_servico
        int frequencia_dias
        datetime proximo_lembrete
        string status_lembrete
        datetime criado_em
    }
```

---

## 📡 Endpoints da API REST

### Clientes (`/api/clientes`)
- `GET /api/clientes` - Lista todos os clientes ordenados pelos mais recentes.
- `POST /api/clientes` - Cadastra um novo cliente (`{ nome, telefone }`).
- `PUT /api/clientes/:id` - Atualiza dados cadastrais do cliente.
- `DELETE /api/clientes/:id` - Exclui o cliente (com exclusão em cascata dos atendimentos).

### Atendimentos & Lembretes (`/api/atendimentos`)
- `POST /api/atendimentos` - Registra um serviço e calcula a data futura do lembrete.
  ```json
  {
    "clienteId": "uuid-do-cliente",
    "descricao": "Corte Degradê + Barba",
    "dataServico": "2026-11-20",
    "frequenciaDias": 20
  }
  ```
- `GET /api/atendimentos/cliente/:clienteId` - Retorna o histórico de atendimentos do cliente.

### Dashboard (`/api/dashboard`)
- `GET /api/dashboard` - Retorna métricas consolidadas e próximos lembretes da fila.

### Automação (`/api/automacao`)
- `POST /api/automacao/executar` - Dispara manualmente o robô para varredura e envio imediato.

---

## 💻 Como Rodar o Projeto Localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 20+)
- [PostgreSQL](https://www.postgresql.org/) rodando localmente

### 2. Clonar o repositório e instalar dependências
```bash
git clone https://github.com/seu-usuario/reativar.git
cd reativar
npm install
```

### 3. Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto com a URL de conexão do PostgreSQL:
```env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/reativazap?schema=public"
```

### 4. Sincronizar o banco de dados com o Prisma
```bash
npx prisma db push
npx prisma generate
```

### 5. Iniciar a aplicação
```bash
# Modo desenvolvimento (com reinicialização automática via Nodemon)
npm run dev

# Modo produção
npm start
```

### 6. Acessar a Interface Web
Abra o navegador e acesse:
👉 **`http://localhost:3000`**

---

## 👨‍💻 Autor
Desenvolvido com foco em boas práticas de arquitetura backend, código limpo e escalabilidade para pequenos negócios.
