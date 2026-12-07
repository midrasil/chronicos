# Handoff do Claude

- Data: 2026-12-06
- Branch: `refactor/remover-conviccoes-e-pilares` ([PR #108](https://github.com/midrasil/chronicos/pull/108)); no Foundry, `claude/project-thread-tkmqf6` ([PR #4](https://github.com/midrasil/chronicos-foundryvtt/pull/4)).
- Estado: Convicções e Pilares removidos das regras (pt-BR e en) e do sistema Foundry. PRs abertos, aguardando revisão e merge do Vitor.
- Validações: wiki regerada sem traduções desatualizadas; `npm run validate` do Foundry com 380 testes; `git diff --check` limpo.
- Pendências: smoke test no Foundry (HUD sem a aba Convicções, Progressão sem sobretaxa). Sem Fraturas e Pilares, o dano agravado de Vontade só se recupera pela Ambição; isso entra na reavaliação do sistema. `cofre/Design/Criaturas/Guia/02 - Ficha de NPC.md` ainda cita Convicções. As mudanças locais em `.gitignore`, `LICENSE.md`, `.obsidian` e `.claudian` continuam não commitadas na pasta local.
- Próximo passo recomendado: revisar e fazer merge dos dois PRs, primeiro o das regras. Depois, reavaliar funcionamentos do sistema para deixá-lo mais dinâmico, mais perto de D&D em alguns pontos.
