# ADR 001: Escolha de NestJS, PostgreSQL e TypeORM para o Backend

- **Status:** Aceita
- **Data:** 2026-12-08
- **Responsável:** Equipe Backend

## Contexto

Para o desenvolvimento da API do CredLink no prazo do Hackathon, precisávamos de uma base fácil de dividir entre os 3 integrantes do backend, sem que cada um organizasse o código de um jeito diferente. Além disso, o domínio de crédito exige validações consistentes, controle de usuários com CPF único e um histórico de mudanças de status que não possa ser alterado.

## Alternativas Consideradas

1. **Express puro (Node.js) + SQL manual:** dá bastante liberdade, mas obriga o grupo a montar toda a estrutura na mão (pastas, validações, injeção de dependência e organização das rotas). Já usamos Express puro nas fases anteriores do curso e acabamos gastando um tempo extra só para deixar a base organizada e padronizada entre o time.
2. **MongoDB (NoSQL):** funciona bem para dados mais flexíveis, mas para esse projeto — onde temos relações claras entre usuários, solicitações de crédito, propostas e histórico de status — um banco relacional encaixa melhor e evita ter que controlar consistência manualmente no código.
3. **NestJS + PostgreSQL + TypeORM:** já traz uma estrutura de módulos definida com TypeScript, facilita dividir as tarefas por domínio e trabalha bem com migrations versionadas. Também foi uma das stacks vistas ao longo do curso e parte do grupo já tinha mais familiaridade com ela, o que ajuda a ganhar velocidade.

## Decisão

Adotar **NestJS (TypeScript)** com **PostgreSQL** e **TypeORM**, rodando o ambiente em Docker e com execução automática de migrations ao subir a API (`migrationsRun: true`).

## Consequências

### Prós

- Fica fácil dividir o trabalho no backend por módulos (`auth`, `users`, `health` e os módulos de solicitações de crédito), reduzindo conflitos no Git.
- A validação de dados e o tratamento de erros ficam centralizados logo na base (`ValidationPipe` e `HttpExceptionFilter`), evitando repetição nos controllers.
- O PostgreSQL ajuda diretamente nas regras do projeto, como garantir CPF único no banco, manter integridade entre tabelas e armazenar valores monetários sem problemas de arredondamento.
- Como o Docker já sobe o banco e a API roda as migrations automaticamente, qualquer desenvolvedor do projeto consegue rodar o backend localmente sem passos manuais.

### Contras

- O começo exige um pouco mais de cuidado com decorators e configuração de ambiente — por exemplo, tivemos que ajustar a configuração do Jest para rodar com ESM no NestJS 12.
- Tem mais arquivos e estrutura (módulos, DTOs, services, controllers) do que uma API simples em Express, o que parece um pouco verboso no início para rotas pequenas.
