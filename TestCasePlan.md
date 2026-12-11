# Plano e Casos de Teste

## Objetivo

Validar as funcionalidades prioritárias do portfólio profissional, os requisitos de qualidade e a integração entre a interface e a camada de dados.

## Ambiente

- Node.js e npm
- React 19, TypeScript, Vite e Vitest
- Navegadores-alvo: Chrome, Edge, Firefox e Safari nas duas versões mais recentes

## Critérios de aprovação

- Todos os testes automatizados devem passar.
- `npm run lint` e `npm run build` devem finalizar sem erros.
- Fluxos manuais críticos devem funcionar em viewport móvel e desktop.

| ID | Cenário | Passos | Resultado esperado | Tipo |
|---|---|---|---|---|
| CT-01 | Listagem de projetos | Abrir a seção Projetos | Todos os projetos válidos são exibidos | Manual/integração |
| CT-02 | Filtro por tecnologia | Selecionar uma tecnologia e limpar o filtro | Apenas projetos compatíveis aparecem; limpar restaura a lista | Automatizado |
| CT-03 | Detalhe do projeto | Selecionar “Ver detalhes” | Modal mostra descrição, desafio, participação e tecnologias | Manual |
| CT-04 | Habilidades | Selecionar uma habilidade | O filtro de projetos é aplicado sem recarregar a página | Manual |
| CT-05 | Menu responsivo | Abrir em até 700 px e acionar Menu | Navegação abre, fecha e direciona à seção correta | Manual |
| CT-06 | Tema | Acionar alternância de tema | Tema é atualizado mantendo contraste e legibilidade | Manual |
| CT-07 | Formulário válido | Preencher todos os campos com dados válidos | Mensagem de orientação é exibida sem envio indevido | Automatizado/manual |
| CT-08 | Formulário inválido | Informar nome curto, e-mail inválido ou mensagem curta | Erro claro é anunciado e o formulário não é limpo | Automatizado |
| CT-09 | Acessibilidade básica | Navegar por Tab, Enter e Escape | Foco visível e controles operáveis por teclado | Manual |
| CT-10 | Build de produção | Executar `npm run build` | Build TypeScript/Vite concluído sem erro | Automatizado |

## Riscos e limitações

O formulário valida os dados no navegador, mas a entrega efetiva de e-mail, CAPTCHA, limite de envios e saneamento no servidor dependem de serviço backend a ser configurado antes da publicação. Os links e o currículo devem receber URLs reais antes da entrega pública.
