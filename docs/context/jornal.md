# Jornal do Chronicos

## 2026-12-06 — Remover Convicções e Pilares (Claude)

- Executor: Claude
- O Vitor retirou Convicções, Pilares e Fraturas; o sistema vai para um lado mais dinâmico, puxando para D&D em alguns quesitos. Com isso, a Vontade perde as Fraturas como fonte de dano agravado, a recuperação por Pilar, Fratura e restauração e o benefício gratuito; a Progressão perde a sobretaxa de XP. As notas em `cofre/Design/` seguem como histórico.
- Arquivos: página `cofre/Regras/Personagens/Convicções e Pilares.md` removida; Identidade, Criação de Personagem, Personagens, Progressão, Vontade, Ficha de NPC e Readme ajustados, com as traduções em `cofre/en/`.
- Foundry: aba da HUD, campo `system.convictions`, sobretaxa na Progressão e chaves de idioma removidos em [midrasil/chronicos-foundryvtt#4](https://github.com/midrasil/chronicos-foundryvtt/pull/4).
- Validação: wiki regerada (96 páginas por idioma, traduções em dia), `npm run validate` do Foundry com 380 testes passando e `git diff --check` limpo.
- PR: [#108](https://github.com/midrasil/chronicos/pull/108).

## 2026-12-06 — Remover Conhecimento Específico (Claude)

- Executor: Claude
- O Vitor retirou a regra de Perícias de assunto livre. As 24 Perícias do núcleo ficam como estão; as notas em `cofre/Design/` seguem como histórico.
- Arquivos: `cofre/Regras/Personagens/Perícias.md`, `cofre/Criação de Personagem/2 - Atributos e Perícias.md` e as traduções em `cofre/en/`. O `en/Readme.md` ganhou a seção de licença que faltava.
- Foundry: botão da HUD, campo `system.knowledge` e chaves de idioma removidos em [midrasil/chronicos-foundryvtt#3](https://github.com/midrasil/chronicos-foundryvtt/pull/3).
- Validação: wiki regerada (97 páginas por idioma, traduções em dia), `npm run validate` do Foundry com 393 testes passando e `git diff --check` limpo.
- PR: [#107](https://github.com/midrasil/chronicos/pull/107).

## 2026-12-06 — Separar o site e o cofre do Obsidian (opencode)

- Executor: opencode
- `cofre/` concentra notas, rascunhos, tradução e configuração do Obsidian. `site/` usa essas notas como fonte sem duplicar as regras.
- O workflow `.github/workflows/pages.yml` substitui a publicação antiga da wiki. O Pages recebe somente o artefato compilado e a geração da wiki do Foundry segue separada, conforme `tools/README.md`.
- Validação: 100 páginas com links válidos na raiz e em `/chronicos/`; navegação e busca no Edge; geração da wiki PT/EN e do HTML do livro.
- PR: [#106](https://github.com/midrasil/chronicos/pull/106).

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
