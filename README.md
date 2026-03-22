# Sara Moda Infantil - E-commerce de Moda Infantil

Uma plataforma completa de e-commerce para venda de roupas infantis, desenvolvida com React, TypeScript, TailwindCSS, Express e MySQL.

## 🚀 Funcionalidades

### Frontend
- **Página Inicial**: Banner promocional e produtos em destaque
- **Catálogo de Produtos**: Listagem com filtros por categoria e busca
- **Carrinho de Compras**: Sidebar com gerenciamento de itens
- **Checkout**: Formulário completo para finalizar compra
- **Painel Administrativo**: Gerenciamento de produtos (CRUD)
- **Autenticação**: Sistema de login com OAuth integrado

### Backend
- **APIs tRPC**: Rotas para produtos, categorias, carrinho e pedidos
- **Banco de Dados**: MySQL com Drizzle ORM
- **Autenticação**: OAuth com Manus
- **Gerenciamento de Estado**: React Query para sincronização de dados

## 📋 Stack Tecnológico

### Frontend
- React 19
- TypeScript
- TailwindCSS 4
- Vite
- Wouter (roteamento)
- tRPC (comunicação com backend)
- React Query
- Radix UI / Shadcn/ui

### Backend
- Express
- tRPC
- Node.js
- TypeScript

### Banco de Dados
- MySQL
- Drizzle ORM

## 🏗️ Estrutura do Projeto

```
sara-moda-infantil/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Header.tsx
│       │   ├── Footer.tsx
│       │   ├── ProductCard.tsx
│       │   └── CartSidebar.tsx
│       ├── pages/
│       │   ├── Home.tsx
│       │   ├── Products.tsx
│       │   ├── Checkout.tsx
│       │   └── AdminDashboard.tsx
│       ├── lib/
│       │   └── trpc.ts
│       └── App.tsx
├── server/
│   ├── routers.ts
│   ├── db.ts
│   └── _core/
│       ├── index.ts
│       ├── trpc.ts
│       └── ...
├── drizzle/
│   └── schema.ts
└── package.json
```

## 🗄️ Schema do Banco de Dados

### Tabelas Principais
- **users**: Usuários do sistema
- **categories**: Categorias de produtos
- **products**: Produtos disponíveis
- **cartItems**: Itens no carrinho
- **orders**: Pedidos realizados
- **orderItems**: Itens de cada pedido

## 🚀 Como Iniciar

### Pré-requisitos
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL 8.0+

### Instalação

1. Clone o repositório
```bash
cd sara-moda-infantil
```

2. Instale as dependências
```bash
pnpm install
```

3. Configure o banco de dados
```bash
pnpm db:push
```

4. Inicie o servidor de desenvolvimento
```bash
pnpm dev
```

5. Acesse a aplicação em `http://localhost:5173`

## 📝 Variáveis de Ambiente

Configure as seguintes variáveis no arquivo `.env`:

```
DATABASE_URL=mysql://user:password@localhost:3306/sara_moda
JWT_SECRET=seu_secret_aqui
OAUTH_SERVER_URL=https://api.manus.im
```

## 🧪 Testes

Execute os testes unitários:

```bash
pnpm test
```

## 🔨 Build para Produção

```bash
pnpm build
pnpm start
```

## 📱 Páginas Disponíveis

- `/` - Página inicial
- `/products` - Catálogo de produtos
- `/checkout` - Página de checkout
- `/admin` - Painel administrativo (requer autenticação de admin)

## 🎨 Customização

### Cores e Tema
As cores principais podem ser customizadas no arquivo `client/src/index.css` usando as variáveis CSS do TailwindCSS.

### Componentes UI
O projeto utiliza componentes do Shadcn/ui que podem ser encontrados em `client/src/components/ui/`.

## 🔐 Segurança

- Autenticação via OAuth
- Validação de formulários no cliente e servidor
- Proteção de rotas administrativas
- Senhas armazenadas com hash (quando aplicável)

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através de:
- Email: contato@saramoda.com.br
- Telefone: (XX) XXXX-XXXX

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 🙏 Agradecimentos

Desenvolvido com ❤️ para Sara Moda Infantil.
