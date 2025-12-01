# BR Fintech - Dashboard de Controle de Vendas

Dashboard moderna e responsiva para controle de vendas da BR Fintech, desenvolvida com Next.js 14, TypeScript, Tailwind CSS e PostgreSQL.

## 🚀 Características

- ✅ **Autenticação Completa**: Login, registro, recuperação de senha com JWT
- ✅ **Dashboard Interativa**: Gráficos, indicadores e métricas em tempo real
- ✅ **Gestão de Transações**: Visualização, filtros e paginação
- ✅ **Perfil do Usuário**: Edição de dados e alteração de senha
- ✅ **Painel Administrativo**: Gestão de usuários e permissões
- ✅ **Integração com APIs**: Estrutura preparada para Cielo, PagSeguro e outras
- ✅ **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Modo Escuro**: Suporte a tema claro/escuro
- ✅ **Segurança**: Proteção de rotas, validação de dados e logs de atividade

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [PostgreSQL](https://www.postgresql.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

## 🛠️ Instalação

### 1. Clone o repositório

```bash
git clone <seu-repositorio>
cd dashboard
```

### 2. Instale as dependências

```bash
npm install
# ou
yarn install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e configure:

```env
# Database
DATABASE_URL="postgresql://usuario:senha@localhost:5432/br_fintech_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="gere-uma-chave-secreta-aleatoria-aqui"

# JWT
JWT_SECRET="gere-outra-chave-secreta-aleatoria-aqui"

# API Keys (opcional - para integrações futuras)
CIELO_MERCHANT_ID=""
CIELO_API_KEY=""
CIELO_ENVIRONMENT="sandbox"
PAGSEGURO_EMAIL=""
PAGSEGURO_TOKEN=""
PAGSEGURO_ENVIRONMENT="sandbox"
STRIPE_API_KEY=""
```

**Importante**: Gere chaves secretas seguras para `NEXTAUTH_SECRET` e `JWT_SECRET`. Você pode usar:

```bash
openssl rand -base64 32
```

### 4. Configure o banco de dados

#### Criar o banco de dados PostgreSQL

```bash
# Conecte-se ao PostgreSQL
psql -U postgres

# Crie o banco de dados
CREATE DATABASE br_fintech_db;

# Saia do psql
\q
```

#### Executar as migrações do Prisma

```bash
# Gerar o cliente Prisma
npm run db:generate

# Aplicar o schema ao banco de dados
npm run db:push
```

#### Popular o banco com dados de exemplo (opcional)

```bash
# Executar seed para criar usuários e transações de exemplo
npm run db:seed
```

Isso criará:
- Usuário admin: `admin@brfintech.com` / `admin123`
- Usuário comum: `user@brfintech.com` / `user123`
- 50 transações de exemplo

### 5. Criar um usuário administrador manualmente (opcional)

Você pode criar um usuário administrador diretamente no banco de dados ou através da interface de registro (o primeiro usuário pode ser promovido manualmente).

Para criar via SQL:

```sql
-- Primeiro, gere um hash da senha (use bcrypt)
-- Exemplo: senha "admin123" -> hash gerado
INSERT INTO "User" (id, name, email, password, role, "isActive", "createdAt", "updatedAt")
VALUES (
  'clx00000000000000000000000',
  'Administrador',
  'admin@brfintech.com',
  '$2a$10$...', -- Substitua pelo hash da senha
  'ADMIN',
  true,
  NOW(),
  NOW()
);
```

Ou use o Prisma Studio para criar:

```bash
npm run db:studio
```

## 🚀 Executando o Projeto

### Modo de Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

### Modo de Produção

```bash
# Build do projeto
npm run build

# Iniciar servidor de produção
npm start
```

## 📁 Estrutura do Projeto

```
dashboard/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   ├── auth/         # Rotas de autenticação
│   │   ├── user/         # Rotas de usuário
│   │   └── transactions/ # Rotas de transações
│   ├── dashboard/        # Páginas da dashboard
│   ├── login/            # Página de login
│   ├── register/         # Página de registro
│   └── layout.tsx        # Layout principal
├── components/            # Componentes React
│   ├── auth/             # Componentes de autenticação
│   ├── dashboard/        # Componentes da dashboard
│   ├── layout/           # Componentes de layout
│   └── transactions/     # Componentes de transações
├── lib/                  # Utilitários e helpers
│   ├── api/              # Integrações com APIs externas
│   ├── auth.ts           # Funções de autenticação
│   ├── prisma.ts         # Cliente Prisma
│   └── utils.ts          # Funções utilitárias
├── prisma/               # Schema do Prisma
│   └── schema.prisma     # Schema do banco de dados
├── types/                # Tipos TypeScript
└── public/                # Arquivos estáticos
```

## 🔌 Integração com APIs Externas

### Cielo

Para integrar com a API da Cielo:

1. Obtenha suas credenciais (MerchantId e MerchantKey) no [portal da Cielo](https://developercielo.github.io/manual/cielo-ecommerce)
2. Configure no `.env`:
   ```env
   CIELO_MERCHANT_ID="seu-merchant-id"
   CIELO_API_KEY="sua-api-key"
   CIELO_ENVIRONMENT="sandbox" # ou "production"
   ```
3. Implemente os métodos em `lib/api/cielo.ts` conforme a documentação da Cielo
4. Use o endpoint `/api/transactions/sync` para sincronizar transações

### PagSeguro

Para integrar com o PagSeguro:

1. Obtenha suas credenciais (Email e Token) no [portal do PagSeguro](https://dev.pagseguro.uol.com.br/)
2. Configure no `.env`:
   ```env
   PAGSEGURO_EMAIL="seu-email"
   PAGSEGURO_TOKEN="seu-token"
   PAGSEGURO_ENVIRONMENT="sandbox" # ou "production"
   ```
3. Implemente os métodos em `lib/api/pagseguro.ts`

### Outras Integrações

A estrutura está preparada para adicionar outras integrações como:
- Stripe
- Stone
- Mercado Pago
- Etc.

Basta criar novos arquivos em `lib/api/` seguindo o mesmo padrão.

## 🔐 Segurança

- **Autenticação JWT**: Tokens seguros com expiração
- **Proteção de Rotas**: Middleware para verificar autenticação
- **Validação de Dados**: Zod para validação de formulários
- **Hash de Senhas**: bcrypt para armazenamento seguro
- **Logs de Atividade**: Registro de ações importantes
- **HTTPS**: Use em produção

## 📊 Funcionalidades da Dashboard

### Indicadores Principais
- Total de vendas (dia, semana, mês)
- Ticket médio
- Quantidade de transações
- Vendas por forma de pagamento

### Gráficos
- Vendas diárias (últimos 7 dias)
- Distribuição por forma de pagamento

### Transações
- Tabela completa com paginação
- Filtros por:
  - Status
  - Forma de pagamento
  - Data (inicial e final)
  - Valor (mínimo e máximo)

### Gestão de Usuários (Admin)
- Visualizar todos os usuários
- Ativar/desativar contas
- Visualizar última atividade

## 🎨 Personalização

### Cores

Edite `tailwind.config.ts` para personalizar as cores:

```typescript
colors: {
  primary: { ... },
  accent: { ... },
}
```

### Logo

Edite `components/Logo.tsx` para adicionar sua logo personalizada.

## 🧪 Testes

Para adicionar testes, você pode usar:
- Jest
- React Testing Library
- Playwright (para testes E2E)

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start

# Linter
npm run lint

# Prisma
npm run db:generate  # Gerar cliente Prisma
npm run db:push      # Aplicar schema ao banco
npm run db:studio    # Abrir Prisma Studio
npm run db:seed      # Popular banco com dados de exemplo
```

## 🐛 Solução de Problemas

### Erro de conexão com banco de dados

Verifique se:
- O PostgreSQL está rodando
- As credenciais no `.env` estão corretas
- O banco de dados foi criado

### Erro de autenticação

Verifique se:
- As variáveis `JWT_SECRET` e `NEXTAUTH_SECRET` estão configuradas
- Os cookies estão habilitados no navegador

### Erro ao gerar Prisma Client

```bash
# Limpe o cache e gere novamente
rm -rf node_modules/.prisma
npm run db:generate
```

## 📄 Licença

Este projeto é proprietário da BR Fintech.

## 👥 Suporte

Para suporte, entre em contato com a equipe de desenvolvimento.

## 🔄 Próximas Melhorias

- [ ] Modo claro/escuro com toggle
- [ ] Exportação de relatórios (PDF, Excel)
- [ ] Notificações em tempo real
- [ ] Dashboard personalizável
- [ ] API REST completa
- [ ] Testes automatizados
- [ ] CI/CD
- [ ] Dockerização

---

Desenvolvido com ❤️ para BR Fintech

