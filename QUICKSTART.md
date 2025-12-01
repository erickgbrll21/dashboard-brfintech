# 🚀 Guia Rápido de Início

## Instalação Rápida

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env
```

Edite o `.env` e configure:
- `DATABASE_URL` - URL de conexão do PostgreSQL
- `JWT_SECRET` - Gere uma chave aleatória
- `NEXTAUTH_SECRET` - Gere outra chave aleatória

### 3. Configurar banco de dados
```bash
# Criar banco de dados PostgreSQL
createdb br_fintech_db

# Aplicar schema
npm run db:generate
npm run db:push

# Popular com dados de exemplo (opcional)
npm run db:seed
```

### 4. Iniciar servidor
```bash
npm run dev
```

Acesse: http://localhost:3000

## Credenciais Padrão (após seed)

- **Admin**: admin@brfintech.com / admin123
- **Usuário**: user@brfintech.com / user123

## Estrutura Principal

- `/login` - Página de login
- `/register` - Página de registro
- `/dashboard` - Dashboard principal
- `/dashboard/transactions` - Lista de transações
- `/dashboard/profile` - Perfil do usuário
- `/dashboard/users` - Gestão de usuários (apenas admin)
- `/dashboard/settings` - Configurações

## Próximos Passos

1. Configure as integrações com APIs de pagamento (Cielo, PagSeguro, etc.)
2. Personalize o logo e cores conforme a identidade visual
3. Configure o envio de e-mails para recuperação de senha
4. Adicione testes automatizados
5. Configure CI/CD para deploy

## Suporte

Consulte o README.md completo para mais detalhes.

