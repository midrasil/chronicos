# Handoff do Claude

- Data: 2026-12-06
- Branch: `refactor/remover-conhecimento-especifico` ([PR #107](https://github.com/midrasil/chronicos/pull/107)); no Foundry, `claude/project-thread-cpk4jp` ([PR #3](https://github.com/midrasil/chronicos-foundryvtt/pull/3)).
- Estado: Conhecimento Específico removido das regras (pt-BR e en) e do sistema Foundry. PRs abertos, aguardando revisão e merge do Vitor.
- Validações: wiki regerada sem traduções desatualizadas; `npm run validate` do Foundry com 393 testes; `git diff --check` limpo.
- Pendências: smoke test no Foundry (HUD sem o botão de Conhecimento Específico, Atributo vinculado editável em qualquer Perícia). As mudanças locais da branch `chore/ignorar-preferencias-obsidian` (`.gitignore`, `LICENSE.md`, `.obsidian`) continuam não commitadas na pasta local.
- Próximo passo recomendado: revisar e fazer merge dos dois PRs, primeiro o das regras.
