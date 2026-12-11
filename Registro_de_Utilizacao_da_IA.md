# Registro de Utilização da Inteligência Artificial

## Contexto

O projeto foi desenvolvido com assistência de IA para acelerar tarefas repetitivas, propor estrutura de componentes, revisar requisitos e gerar casos de teste. Todas as sugestões foram revisadas e adaptadas pelo desenvolvedor antes de serem incorporadas.

## Registros relevantes

### 1. Transformação de requisitos em interface

- **Prompt resumido:** “Revise os documentos de requisitos e implemente as funcionalidades restantes do portfólio, inspirado no layout de referência.”
- **Resposta aproveitada:** proposta de arquitetura com dados separados da interface, cards de projeto, filtro, modal de detalhes, tema e formulário.
- **Intervenção humana:** seleção do escopo viável para front-end e revisão dos textos, cores, rotas e dados antes da integração.
- **Decisão técnica:** manter React + TypeScript + Vite, sem introduzir dependências visuais adicionais.

### 2. Qualidade e testes

- **Prompt resumido:** “Crie testes para filtro de projetos e validação de contato.”
- **Resposta aproveitada:** funções puras para filtro e validação e testes unitários com Vitest.
- **Intervenção humana:** definição dos limites de campos conforme os requisitos e inclusão dos cenários no plano de testes.
- **Decisão técnica:** testar regras de negócio desacopladas da interface, tornando-as reutilizáveis e mais fáceis de validar.

### 3. Revisão técnica

- **Atividades realizadas:** execução de lint, build e testes; verificação da separação entre dados, tipos, componentes e regras de negócio.
- **Limites identificados:** envio de e-mail, CAPTCHA, rate limiting e persistência exigem backend e variáveis de ambiente; não foram simulados como se estivessem implementados.

## Princípios aplicados

1. IA não substitui validação humana: todo código foi compilado, analisado e testado.
2. Dados pessoais, URLs e credenciais não foram inventados nem inseridos no código.
3. Requisitos de segurança dependentes de servidor foram documentados como pendências de integração.
4. A autoria e a decisão final sobre o código permanecem com o desenvolvedor.
