# Jornal do Chronicos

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
