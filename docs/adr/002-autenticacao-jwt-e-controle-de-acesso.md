# ADR 002: Autenticação com JWT e Controle de Acesso por Perfil

- **Status:** Aceita
- **Data:** 2026-12-08
- **Responsável:** Equipe Backend

## Contexto

O CredLink tem dois perfis bem definidos: `CLIENTE` (que cria conta, simula, solicita e acompanha apenas os próprios pedidos) e `ANALISTA` (que vê todas as solicitações, classifica risco, pede documentos e aprova ou reprova crédito). Além disso, o cadastro aberto na plataforma só pode criar usuários do tipo `CLIENTE`, mas precisamos de uma conta de `ANALISTA` pronta para o restante do grupo testar o fluxo e para a entrega do Hackathon.

## Alternativas Consideradas

1. **Sessões com cookie no servidor:** funciona bem em projetos menores, mas complica quando o frontend e o backend ficam separados em serviços diferentes na Cloud, além de exigir cuidado extra com gerenciamento de sessão.
2. **JWT com Passport + Guards no NestJS:** é o padrão mais usado em APIs REST com frontend separado, integra direto com o NestJS e permite reaproveitar as mesmas regras de permissão em qualquer módulo criado pelo time.

## Decisão

Usar autenticação **JWT** (`@nestjs/jwt` + `passport-jwt`) com senhas criptografadas via **bcrypt** e controle de acesso por perfil usando `JwtAuthGuard`, `RolesGuard` e os decorators `@Roles()` e `@CurrentUser()`.

Para resolver a criação das contas de teste (`ANALISTA` e `CLIENTE`) sem expor rota pública de criação de analista nem deixar senha fixa no Git, criamos um **seed automático** na inicialização da API que só roda quando a variável `SEED_DEFAULT_PASSWORD` está configurada no `.env`.

## Consequências

### Prós

- Qualquer integrante do backend consegue proteger uma rota nova apenas adicionando `@UseGuards(JwtAuthGuard, RolesGuard)` e `@Roles(UserRole.ANALISTA)`, sem precisar reescrever lógica de autenticação.
- Na `JwtStrategy`, validamos se o usuário do token ainda existe no banco, evitando que um token antigo continue funcionando caso o registro seja removido.
- O seed garante que quem subir o projeto com Docker já tenha um `ANALISTA` e um `CLIENTE` prontos para testar, sem risco de subir senha hardcoded no repositório.

### Contras

- Como o JWT é stateless, se precisarmos invalidar um token antes do prazo de expiração (por exemplo, em um logout forçado), seria necessário criar uma blacklist no banco ou no Redis — algo que deixamos fora do escopo do MVP.
- Consultar o usuário no banco dentro da `JwtStrategy` gera uma query simples extra em cada requisição autenticada, mas o impacto é baixo para o volume do projeto.
