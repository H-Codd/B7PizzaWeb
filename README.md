# B7PizzaWeb

O **B7PizzaWeb** é um projeto didático que simula um sistema de pizzaria online, com foco em **autenticação de usuários**, **cadastro de pedidos** e **gerenciamento de sessão**.  
Ele foi desenvolvido utilizando **Next.js (App Router)**, **Prisma ORM**, **PostgreSQL**, **bcryptjs** e **UUID tokens** armazenados em cookies.

---

## Tecnologias utilizadas
- [Next.js](https://nextjs.org/) (App Router)
- [Prisma](https://www.prisma.io/) ORM
- [PostgreSQL](https://www.postgresql.org/) como banco de dados
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) para hashing de senhas
- [uuid](https://www.npmjs.com/package/uuid) para geração de tokens
- [cookies-next](https://www.npmjs.com/package/cookies-next) para gerenciamento de cookies
- [Axios](https://axios-http.com/) para requisições HTTP

---

## Estrutura do projeto
- `src/services/auth.ts` → Funções de autenticação:
  - **[hasEmail](ca://s?q=Função_hasEmail_backend)**: verifica se o e-mail já existe.
  - **[validateAuth](ca://s?q=Função_validateAuth_backend)**: valida e-mail e senha.
  - **[createUser](ca://s?q=Função_createUser_backend)**: cria usuário com senha criptografada.
  - **[createUserToken](ca://s?q=Função_createUserToken_backend)**: gera UUID e salva no banco.

- `src/app/api/auth/signin/route.ts` → Rota de login:
  - Recebe `email` e `password`.
  - Valida credenciais.
  - Gera token UUID.
  - Retorna JSON com `{ success, user, token }` e seta cookie `token`.

- `src/app/api/auth/signup/route.ts` → Rota de cadastro:
  - Cria novo usuário.
  - Gera token UUID.
  - Retorna JSON com `{ success, user, token }` e seta cookie `token`.

---
![Tela do PizzaWeb](./public/pizzaweb/Tela%20Principal.png)
---
## Schema Prisma
```prisma
model User {
  id       Int     @id @default(autoincrement())
  name     String
  email    String  @unique
  password String
  token    String?
  order    Order[]
}

model Order {
  id        Int      @id @default(autoincrement())
  userId    Int
  pizza     String
  quantity  Int
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id])
}
```
---
# Fluxo de autenticação
Usuário envia email e password para /auth/signin.

Backend valida credenciais com validateAuth.

Se válidas, gera token com createUserToken.

Token é salvo no banco e enviado como cookie.

Frontend lê cookie com getCookie('token') e mantém sessão ativa.

---
# Fluxo de pedidos

Cada pedido está vinculado ao userId.

O backend garante que apenas usuários logados possam finalizar pedidos.

![Tela do PizzaWeb](./public/pizzaweb/Tela%20Carrinho.png)
