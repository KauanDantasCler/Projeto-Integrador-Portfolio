# Evidências de Testes

## Execução local - 11/12/2026

| Verificação | Comando ou procedimento | Resultado |
|---|---|---|
| Testes unitários | `npm test` | Aprovado: 1 arquivo, 6 testes aprovados |
| Lint | `npm run lint` | Aprovado: sem erros |
| Build | `npm run build` | Aprovado: build Vite/TypeScript concluído |
| Revisão de código | Inspeção dos componentes, tipos e utilitários | Sem dependências novas; validação de contato isolada e testada |

## Defeitos identificados e correções

| ID | Defeito | Correção | Status |
|---|---|---|---|
| DEF-01 | A versão inicial mostrava apenas placeholders nas seções principais. | Implementados cards, filtro, modal, habilidades, tema e formulário. | Corrigido |
| DEF-02 | A validação de contato estava acoplada ao componente principal. | Extraída para `src/utils/portfolio.ts` e coberta por testes. | Corrigido |
| DEF-03 | Não havia casos de teste documentados. | Criado `TestCasePlan.md` com cenários e critérios. | Corrigido |
