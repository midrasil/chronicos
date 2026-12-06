# Jornal do Chronicos

## 2026-12-06 — Livro de regras online em português (opencode)

- Executor: opencode
- Primeira versão em português para validar os fluxos de leitura e consulta. Astro e Starlight geram o site a partir das regras existentes, com a paleta oficial e um favicon de d10.
- Arquivos principais: `site/astro.config.mjs`, `site/scripts/book.mjs`, `site/src/theme.css` e `site/public/favicon.svg`.
- Validação: build de 100 páginas, links e âncoras verificados e busca por “Vontade” testada no Edge em 1440 px e 390 px.
- PR: [#105](https://github.com/midrasil/chronicos/pull/105).

## 2026-12-06 — Renomear o sistema para Chronicos (opencode)

- Executor: opencode
- O autor escolheu Chronicos como novo nome oficial. A primeira etapa atualiza o README, as regras, a criação de personagem e os rótulos de navegação em PT/EN.
- Licença, registros históricos, publicação e Foundry VTT ficaram fora da renomeação.
- Arquivos principais: `Readme.md`, `Regras/`, `Criação de Personagem/` e `en/`.
- Validação: 22 hashes atualizados, `git diff --check` e busca sem referências ao nome antigo no escopo. A validação da wiki local encontrou 97 páginas por idioma e apenas o aviso conhecido sobre `LICENSE.md`.
- PR: [#104](https://github.com/midrasil/chronicos/pull/104).

## 2026-12-06 — Retirar Competências dos jogadores (opencode)

- Executor: opencode
- A criação e a progressão deixam de conceder Competências e Capacidades. Atributos, Perícias e domínio de armas permanecem.
- O catálogo de NPCs retém suas Capacidades originais e recebe Corpo Robusto, Fúria e Sangue por Sangue para conservar os efeitos e custos das fichas existentes.
- Áreas principais: `Criação de Personagem/`, `Regras/Personagens/`, `Regras/Capacidades/`, `Regras/Criaturas/`, `en/` e `Design/Arquivo/Sistema de Competências/`.
- Validação: wiki local com 97 páginas em cada idioma; `git diff --check`; comparação das fichas do Ogro, Verme Gigante e Orc Líder Tribal.
- PR: [#103](https://github.com/midrasil/chronicos/pull/103).
