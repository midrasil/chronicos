# Handoff — Chronicos

- Elaborado por: opencode
- Data: 2026-12-06
- Branch: `refactor/site-e-cofre`
- Estado: notas e configurações do Obsidian em `cofre/`; o Astro lê desse diretório. O novo workflow prepara o site para `/chronicos/` e envia somente `site/dist/` ao Pages quando habilitado. A wiki do Foundry é gerada separadamente. [PR #106](https://github.com/midrasil/chronicos/pull/106) aberto para revisão.
- Validação: 100 páginas com links e âncoras válidos na raiz e em `/chronicos/`; navegação, busca e favicon testados no Edge sob `/chronicos/`; wiki do Foundry gerada em PT/EN e HTML do PDF validado nas duas estruturas.
- Pendências: confirmar suporte a Pages para o repositório privado e habilitar GitHub Actions e `PUBLISH_PAGES=true` quando for publicar.
- ⭐ Próximo passo: abrir `cofre/` no Obsidian e testar a leitura da introdução antes de revisar o PR.
