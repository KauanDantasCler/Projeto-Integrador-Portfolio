# Sistema de Portfólio Profissional Dinâmico e Interativo (Base)

Estrutura inicial do projeto desenvolvido para a disciplina de **Projeto Integrador** (Análise e Desenvolvimento de Sistemas).

## Stack

- React + TypeScript (`strict: true`)
- Vite
- ESLint
- CSS modular com design tokens (`mobile-first`)

## Estrutura de diretórios

```text
src/
├── components/     # Componentes reutilizáveis (Header, Section, Footer)
├── data/           # Dados estruturados separados da interface (portfolio.ts)
├── styles/         # Tokens de design e estilos globais
├── types/          # Tipagens TypeScript do domínio (portfolio.ts)
├── App.tsx         # Estrutura principal e seções base
└── main.tsx        # Ponto de entrada da aplicação
```

## O que esta base contempla

- Layout responsivo (`mobile-first`) com variáveis CSS em `src/styles/tokens.css`.
- Separação entre dados (`src/data/portfolio.ts`), tipagem (`src/types/portfolio.ts`) e apresentação (`src/components/`).
- Navegação fixa com as 5 seções principais (`Projetos`, `Habilidades`, `Sobre`, `Currículo`, `Contato`) e menu recolhível para telas até `768px`.
- Estrutura semântica em `pt-BR` com foco visível, link de salto e alvos de toque mínimos de `44px`.
- Esqueleto limpo para evolução incremental das funcionalidades (cards/filtros de projetos, visualizador de habilidades, currículo em PDF e formulário de contato).

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Para validar tipos, lint e gerar build de produção:
   ```bash
   npm run lint
   npm run build
   ```

## Como atualizar conteúdo

Edite o arquivo `src/data/portfolio.ts` para substituir os dados de exemplo pelas informações reais de perfil, projetos, habilidades e formação.
