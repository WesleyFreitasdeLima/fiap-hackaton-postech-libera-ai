# CredLink — Plataforma de Solicitação e Análise de Crédito

O **CredLink** é uma plataforma digital desenvolvida para conectar clientes a instituições financeiras, simplificando e centralizando o processo de solicitação, análise e acompanhamento de crédito.

A proposta é oferecer uma experiência mais transparente, acessível e organizada, permitindo que clientes explorem diferentes modalidades de crédito, realizem simulações e solicitem empréstimos ou financiamentos de maneira digital, acompanhando todas as etapas até a decisão final.

### Para os clientes

A plataforma permite criar uma conta, autenticar-se e acessar funcionalidades como:

- **Simulação de crédito:** informar o valor desejado, a modalidade e o prazo, visualizando o valor estimado das parcelas e o custo total antes de realizar uma solicitação.

- **Solicitação de crédito:** preencher as informações necessárias, incluindo finalidade, renda mensal e documentos comprobatórios.

- **Acompanhamento:** consultar o andamento das solicitações, visualizar alterações de status, interagir com analistas e responder a eventuais pendências.

- **Histórico:** consultar o histórico de movimentações e decisões relacionadas às solicitações.

- **Propostas:** avaliar propostas aprovadas, podendo aceitá-las ou recusá-las.

### Para os analistas de crédito

A plataforma também oferece um ambiente administrativo para que analistas possam gerenciar e avaliar as solicitações recebidas.

Entre as funcionalidades estão a visualização e filtragem de solicitações, classificação de risco, atribuição de responsáveis, solicitação de documentos complementares, atualização de status, registro de comentários e definição de propostas ou motivos de reprovação.

Além disso, um dashboard permite acompanhar indicadores relevantes, como volume de crédito solicitado e aprovado, taxa de aprovação, tempo médio de análise e distribuição por modalidade.

### Segurança e transparência

O CredLink considera aspectos importantes de um ambiente financeiro real, incluindo autenticação, controle de acesso por perfil, validação de CPF, proteção de dados pessoais conforme a LGPD e regras de comprometimento de renda.

Todas as alterações de status das solicitações devem gerar registros históricos imutáveis, garantindo rastreabilidade e transparência durante todo o processo.

### Objetivo

Mais do que permitir a solicitação de crédito, o CredLink busca centralizar todo o ciclo de vida de um pedido financeiro em uma única plataforma, aproximando clientes e analistas, reduzindo a falta de transparência e proporcionando um processo mais simples, organizado e rastreável.

---

## Arquitetura e Stack do Backend

- **Runtime e Framework:** Node.js + NestJS 12 (TypeScript)
- **Banco de Dados:** PostgreSQL 16 + TypeORM (com migrations automáticas na inicialização)
- **Autenticação e Segurança:** Passport JWT, bcrypt, Guards por perfil (RBAC) e mascaramento de dados sensíveis (LGPD)
- **Validação:** `class-validator` e `class-transformer`
- **Testes e Qualidade:** Jest (ESM), `oxlint` e Prettier
- **Infraestrutura Local:** Docker e Docker Compose

## Estrutura de Pastas (`api/`)

```text
api/
├── src/
│   ├── common/
│   │   ├── filters/        # Filtro global de exceções HTTP (respostas de erro padronizadas)
│   │   ├── utils/          # Utilitários reutilizáveis (ex.: validação, sanitização e máscara de CPF)
│   │   └── validators/     # Decorators customizados do class-validator (ex.: @IsCpf)
│   ├── config/             # Configurações de infraestrutura (ex.: TypeORM)
│   ├── database/
│   │   ├── migrations/     # Migrations versionadas do banco de dados
│   │   └── seeds/          # Seed automático de usuários padrão para testes
│   ├── modules/
│   │   ├── auth/           # Cadastro, login, estratégia JWT, Guards e Decorators de permissão
│   │   │   ├── decorators/ # @Roles() e @CurrentUser()
│   │   │   ├── dto/        # DTOs de entrada com validação
│   │   │   ├── guards/     # JwtAuthGuard e RolesGuard
│   │   │   ├── interfaces/ # Tipagens de payload JWT, resposta e request autenticada
│   │   │   └── strategies/ # JwtStrategy (valida token e aplica máscara LGPD)
│   │   ├── health/         # Endpoint de verificação de saúde da API e do banco
│   │   └── users/          # Entidade User e enum UserRole (CLIENTE, ANALISTA)
│   ├── app.module.ts       # Módulo raiz da aplicação
│   ├── app.setup.ts        # Configuração global (ValidationPipe, CORS, filtro de exceções)
│   └── main.ts             # Bootstrap da aplicação
├── Dockerfile
└── .env.example
```

## Como Executar o Projeto Localmente

### Pré-requisitos

- Docker e Docker Compose instalados
- Node.js (opcional, apenas para executar comandos/testes fora do container)

### 1. Configurar variáveis de ambiente

Copie o arquivo de exemplo na pasta `api/`:

```bash
cp api/.env.example api/.env
```

Verifique as variáveis principais no `api/.env`:

- `DATABASE_URL`: Url da aplicação do backend
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`: conexão com o PostgreSQL
- `JWT_SECRET` e `JWT_EXPIRES_IN`: chave de assinatura e expiração dos tokens JWT
- `SEED_DEFAULT_PASSWORD`: senha usada para criar automaticamente os usuários de teste na subida da API (se ficar vazia, o seed é ignorado)

### 2. Subir a aplicação com Docker

Na pasta `api/` (ou via scripts do `package.json`):

```bash
docker compose up --build
```

Ao iniciar, a API executa automaticamente:

1. As migrations pendentes do banco de dados (`migrationsRun: true`).
2. O seed idempotente dos usuários de teste (caso `SEED_DEFAULT_PASSWORD` esteja definido).

### 3. Executar testes e lint (local)

Dentro da pasta `api/`:

```bash
npm install
npm test
npm run lint
```

## Endpoints Iniciais Disponíveis

| Método   | Rota                         | Acesso      | Descrição                                             |
| :------- | :--------------------------- | :---------- | :---------------------------------------------------- |
| `GET`    | `/health`                    | Público     | Verifica disponibilidade da API e conexão com o banco |
| `POST`   | `/auth/register`             | Público     | Cadastra um novo usuário com perfil `CLIENTE`         |
| `POST`   | `/auth/login`                | Público     | Autentica usuário e retorna token JWT                 |
| `GET`    | `/auth/me`                   | Autenticado | Retorna os dados do usuário logado com CPF mascarado  |
|          |                              |             |                                                       |
| `GET`    | `/modalidade/list`           | Autenticado | Retorna os dados das Modalidades                      |
| `GET`    | `/modalidade/:id`            | Autenticado | Retorna os dados de uma modalidade                    |
| `POST`   | `/modalidade`                | Autenticado | Cria uma modalidade                                   |
| `PUT`    | `/modalidade/:id`            | Autenticado | Altera os dados de uma modalidade                     |
| `DELETE` | `/modalidade/:id`            | Autenticado | Excluí uma modalidade                                 |
|          |                              |             |                                                       |
| `POST`   | `/solicitacoes/simular`      | Público     | Realiza uma simulção                                  |
| `GET`    | `/solicitacoes/list`         | Autenticado | Retorna os dados das solicitações                     |
| `GET`    | `/solicitacoes/me`           | Autenticado | Retorna os dados das solicitações do usuário logado   |
| `GET`    | `/solicitacoes/:id`          | Autenticado | Retorna os dados de uma solicitação                   |
| `POST`   | `/solicitacoes`              | Autenticado | Cria uma solicitação                                  |
| `PUT`    | `/solicitacoes/:id`          | Autenticado | Altera os dados de uma solicitação                    |
| `DELETE` | `/solicitacoes/:id`          | Autenticado | Excluí uma solicitação                                |
|          |                              |             |                                                       |
| `GET`    | `/comentarios/list/:id`      | Autenticado | Retorna os comentários de uma solicitação             |
| `GET`    | `/comentarios/:id`           | Autenticado | Retorna os dados de um comentário                     |
| `POST`   | `/comentarios`               | Autenticado | Cria uma comentário                                   |
| `PUT`    | `/comentarios/:id`           | Autenticado | Altera os dados de uma comentário                     |
| `DELETE` | `/comentarios/:id`           | Autenticado | Excluí um comentário                                  |
|          |                              |             |                                                       |
| `GET`    | `/documentos/:id/visualizar` | Autenticado | Visualiza um documento                                |
| `POST`   | `/documentos/:id`            | Autenticado | Anexa um documento                                    |
| `DELETE` | `/documentos/:id`            | Autenticado | Excluí um documento                                   |

Na pasta `postman/`, se encontra as rotas acima para utilização/testes.

## Usuários de Teste (Seed Automático)

Como o cadastro público cria apenas contas com perfil `CLIENTE`, a aplicação cria automaticamente duas contas de teste na inicialização (quando `SEED_DEFAULT_PASSWORD` está configurado no `.env`):

| Perfil     | E-mail                  | CPF (fictício válido) | Senha                            |
| :--------- | :---------------------- | :-------------------- | :------------------------------- |
| `ANALISTA` | `analista@liberaai.com` | `00000000191`         | Valor de `SEED_DEFAULT_PASSWORD` |
| `CLIENTE`  | `cliente@liberaai.com`  | `00000000272`         | Valor de `SEED_DEFAULT_PASSWORD` |

## Padrões do Projeto (Guia para o Time)

### Proteção de rotas e controle de acesso por perfil

O `AuthModule` exporta `JwtAuthGuard` e `RolesGuard` para uso nos demais módulos. A ordem dos guards importa: o `JwtAuthGuard` sempre deve vir primeiro para popular o usuário autenticado na requisição.

```typescript
@Get('exemplo-analista')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ANALISTA)
listar(@CurrentUser() usuario: AuthenticatedUser) {
  // Acessível apenas por usuários autenticados com perfil ANALISTA
}
```

### Validação e tratamento de erros

- Todos os endpoints passam por um `ValidationPipe` global (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`).
- DTOs devem usar `class-validator` para garantir validação consistente na entrada das rotas.
- Exceções são padronizadas pelo `HttpExceptionFilter` global.

### Proteção de dados pessoais (LGPD)

- **Senhas:** armazenadas com hash `bcrypt` e ocultadas por padrão nas consultas da entidade `User`.
- **CPF:** validado pelos dígitos verificadores no cadastro (`@IsCpf()`), armazenado limpo no banco para garantir unicidade e retornado sempre mascarado nas respostas da API no formato `***.XXX.XXX-**` via `maskCpf()` (`src/common/utils/cpf.util.ts`).

### Convenção de commits

Os commits do backend seguem o prefixo de escopo + tipo:

- `api/feat:` novas funcionalidades
- `api/fix:` correções de bugs
- `api/chore:` configurações, scripts e manutenção
- `api/build:` Docker e build

## Decisões Arquiteturais (ADRs)

As principais decisões técnicas da base do projeto estão documentadas em `docs/adr/`:

| ADR                                                                | Decisão                                                  | Status |
| :----------------------------------------------------------------- | :------------------------------------------------------- | :----- |
| [ADR 001](./docs/adr/001-stack-backend-e-banco-relacional.md)      | Escolha de NestJS, PostgreSQL e TypeORM para o Backend   | Aceita |
| [ADR 002](./docs/adr/002-autenticacao-jwt-e-controle-de-acesso.md) | Autenticação com JWT e Controle de Acesso por Perfil     | Aceita |
| [ADR 003](./docs/adr/003-protecao-dados-lgpd-e-validacao-cpf.md)   | Validação de CPF e Mascaramento de Dados Pessoais (LGPD) | Aceita |
