# ADR 003: Validação de CPF e Mascaramento de Dados Pessoais (LGPD)

- **Status:** Aceita
- **Data:** 2026-12-08
- **Responsável:** Equipe Backend

## Contexto

Como o projeto simula uma plataforma de crédito bancário, um dos requisitos principais é validar os dígitos verificadores do CPF no cadastro, impedir CPFs duplicados no sistema e mascarar dados pessoais sensíveis nas respostas para seguir as boas práticas da LGPD (`***.XXX.XXX-**`).

## Alternativas Consideradas

1. **Salvar o CPF já mascarado no banco:** resolveria a exposição, mas quebraria a regra de CPF único (dois CPFs diferentes poderiam gerar a mesma máscara) e impediria validações futuras.
2. **Mascarar o CPF apenas no Frontend:** é mais rápido visualmente, mas não protege de verdade o dado, já que a API continuaria enviando o CPF completo no JSON e qualquer pessoa veria o número na aba Network do navegador.
3. **Salvar o CPF limpo no banco e mascarar na saída da API:** mantém a integridade dos dados no PostgreSQL e garante que o dado sensível já saia protegido do backend.

## Decisão

- Validar os dígitos verificadores do CPF logo na entrada com um decorator próprio (`@IsCpf()`).
- Remover pontos e traços antes de salvar no banco, garantindo unicidade real com constraint `UNIQUE` no PostgreSQL (assim `123.456.789-00` e `12345678900` são tratados como o mesmo CPF).
- Centralizar a função `maskCpf()` em `src/common/utils/cpf.util.ts` e aplicá-la nas respostas do `AuthService` e no retorno da `JwtStrategy` (`request.user`).
- Manter o campo `passwordHash` oculto por padrão nas consultas da entidade `User`.

## Consequências

### Prós

- O CPF completo nunca aparece nas respostas de login, cadastro ou perfil (`/auth/me`), mesmo se alguém inspecionar a requisição HTTP.
- Evita cadastro duplicado independentemente de o usuário enviar o CPF com ou sem pontuação.
- O utilitário de CPF fica isolado em `common/utils`, fácil de testar com testes unitários e pronto para ser reaproveitado nos módulos de solicitações de crédito.

### Contras

- Se alguma tela futura do analista precisar exibir o CPF completo por necessidade operacional, vai ser preciso criar uma consulta específica e bem restrita para esse perfil, já que o comportamento padrão da API é sempre mascarar.
