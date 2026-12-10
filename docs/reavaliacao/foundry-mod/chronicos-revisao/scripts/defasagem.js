/**
 * Comparação entre as decisões da reavaliação do personagem (docs/reavaliacao/personagem.md,
 * sem os Domínios) e o que o sistema Chronicos no Foundry implementa hoje.
 *
 * Estados:
 * - ok: o Foundry já segue a decisão;
 * - defasado: o Foundry implementa a regra antiga;
 * - ausente: a regra nova não existe no Foundry;
 * - remover: o Foundry tem algo que a revisão tirou do jogo.
 *
 * `onde` aponta os arquivos do sistema que mudam. Levantamento de 2026-12-10, no clone local
 * do sistema (branch claude/project-thread-tkmqf6, id "chronicos").
 */

export const ESTADOS = Object.freeze({
  defasado: { rotulo: "Defasado", dica: "O Foundry ainda usa a regra antiga." },
  ausente: { rotulo: "Ausente", dica: "A regra nova ainda não existe no Foundry." },
  remover: { rotulo: "Remover", dica: "O Foundry tem algo que a revisão tirou do jogo." },
  ok: { rotulo: "Em dia", dica: "O Foundry já segue a decisão." }
});

export const AREAS = Object.freeze([
  "Atributos",
  "Perícias",
  "Vida",
  "Vontade",
  "Motivações",
  "Maestrias e armas",
  "Condições",
  "Combate",
  "Progressão"
]);

const i = (area, tema, estado, decisao, foundry, onde = "") => Object.freeze({ area, tema, estado, decisao, foundry, onde });

export const ITENS = Object.freeze([
  // Atributos
  i("Atributos", "Seis Atributos", "ok",
    "Ficam os 6 Atributos (Força, Agilidade, Vigor, Carisma, Astúcia, Determinação), de 1 a 5.",
    "Os mesmos 6 Atributos, de 1 a 5.", "module/config.js"),
  i("Atributos", "Categorias Físico e Mental", "defasado",
    "A categoria Espiritual passa a se chamar Mental.",
    "A categoria ainda se chama Espiritual (chave spiritual e textos).", "module/config.js, module/rules/skills.js, lang/*.json"),
  i("Atributos", "Resistência Física e Mental", "ausente",
    "Reservas padrão: Resistência Física = Vigor + Força ou Agilidade; Resistência Mental = Determinação + Carisma ou Astúcia. O efeito diz qual usar, ex.: \"Resistência Física (Agilidade)\".",
    "Não há Resistências. O tipo de rolagem \"resist\" existe só para resistir a Manobras, com Atributo + Perícia.", "module/rules/dice-pool.js, module/rules/maneuvers.js, HUD (Reserva)"),
  i("Atributos", "Dado e Sucessos", "ok",
    "Reserva de d10, Sucesso em 6+, Sucesso extra por par de 10.",
    "Igual: 6+ é Sucesso e cada par de 10 conta 3.", "module/rules/dice-pool.js"),

  // Perícias
  i("Perícias", "Lista com 22 Perícias", "defasado",
    "Dirigir e Pilotar viram Pilotar; Navegar sai e vai para Sobrevivência. Ficam 22 Perícias.",
    "24 Perícias: ainda tem Dirigir (driving) e Navegar (navigation).", "module/content/core-skills.json"),
  i("Perícias", "Perícia em 0", "ausente",
    "Rolar uma Perícia em 0 (sem treino) dá −2 dados (mínimo de 1 dado).",
    "Sem a Perícia, a Reserva usa só o Atributo, sem penalidade.", "module/rules/dice-pool.js, HUD (Reserva)"),
  i("Perícias", "Especialidades", "ausente",
    "Uma especialidade ao chegar a 4 e outra ao chegar a 5 na Perícia (exceto Lutar, Atirar e Arremessar). Quando se aplica, permite a rerrolagem da Vontade sem gastar ponto, uma vez por Cena por especialidade.",
    "Não existem especialidades no item de Perícia nem na HUD.", "module/data/item/skill.js, HUD"),
  i("Perícias", "Domínio de arma", "defasado",
    "Lutar, Atirar e Arremessar dão o Domínio de uma arma no nível 4 e de outra no 5. A Maestria só vale com o Domínio daquela arma.",
    "A Maestria vale para qualquer um que empunhe a arma; não há Domínio de arma.", "module/rules/masteries.js, module/data/actor/character.js"),

  // Vida
  i("Vida", "Trilha de 3 + Vigor", "ok",
    "Mantém 3 + Vigor espaços, sem crescer por XP.",
    "healthMax = 3 + Vigor.", "module/rules/derived.js"),
  i("Vida", "Agravado por padrão e Absorção", "ok",
    "Dano agravado por padrão; a Absorção converte agravado em superficial.",
    "Igual.", "module/rules/damage.js"),
  i("Vida", "Trilha cheia = Ferido", "defasado",
    "Trilha cheia não dá penalidade: o personagem fica Ferido, um estado sem efeito próprio, usado como gatilho.",
    "Trilha cheia aplica Debilitado (−2 dados Físicos) sozinha.", "module/core/conditions.js, module/core/health-feedback.js"),
  i("Vida", "Morrendo e teste de morte", "ausente",
    "Trilha toda agravada: Incapacitado e Morrendo. Teste de morte 1d10 puro no início do Turno, sucesso em 5+; 3 sucessos estabilizam, 3 falhas matam; 10 natural estabiliza, 1 natural conta 2 falhas; 1 Vontade compra 1 sucesso; dano enquanto morre conta 1 falha.",
    "Só há o aviso de \"incapacitado\" na trilha; não há Morrendo nem teste de morte.", "módulo novo em module/core e module/rules"),
  i("Vida", "Descanso Prolongado", "ausente",
    "Recupera todo o dano superficial de Vida (provisório), todos os pontos de Vontade e 1 nível de Exaustão.",
    "Recuperação manual, 1 ponto por clique; não há ação de Descanso.", "module/rules/damage.js, HUD"),
  i("Vida", "Adrenalina", "ausente",
    "Condição com valor (ex.: Adrenalina 3) à frente da trilha de Vida: o dano reduz o valor primeiro; não acumula (fica o maior); termina em 0 ou no fim da Cena; não conta para Ferido nem para a trilha cheia.",
    "Não existe.", "module/content/core-conditions.json, module/rules/damage.js"),

  // Vontade
  i("Vontade", "Pontos de Vontade (3 + Determinação)", "ok",
    "Todo personagem tem 3 + Determinação pontos.",
    "willpowerMax = 3 + Determinação.", "module/rules/derived.js"),
  i("Vontade", "Recurso simples, sem gravidade", "defasado",
    "A Vontade vira pontos com três estados: disponível, travado (emprestado) e gasto. Sem superficial nem agravado; nada causa dano à Vontade.",
    "A Vontade é uma trilha com superficial e agravado, como a Vida.", "module/data/actor/character.js, HUD (trilhas)"),
  i("Vontade", "Rerrolar custa 1 ponto", "defasado",
    "1 ponto rerrola até 3 dados.",
    "Rerrolar causa 1 dano superficial de Vontade.", "module/rules/dice-pool.js (rerollCost)"),
  i("Vontade", "Romper Limite", "remover",
    "Romper Limite deixa de existir.",
    "Com a trilha cheia, rerrolar vira Romper Limite (superficial vira agravado).", "module/rules/dice-pool.js (rerollMode), lang"),
  i("Vontade", "Vontade Preenchida", "remover",
    "Sai a penalidade de Vontade cheia (−2 Mental).",
    "Condição Vontade Preenchida, aplicada sozinha: −2 dados Espirituais.", "module/content/core-conditions.json, module/core/conditions.js"),
  i("Vontade", "Empréstimo de Vontade", "ausente",
    "Efeitos que duram travam o ponto; ele volta quando o efeito termina (no máximo no fim da Cena).",
    "Não existe.", "module/data/actor/character.js, HUD"),
  i("Vontade", "Esgotado", "ausente",
    "Sem nenhum ponto disponível, o personagem fica Esgotado (estado gatilho). Esgotado pode gastar Vontade ganhando 1 nível de Exaustão (não pode emprestar assim).",
    "Não existe (há só o texto \"Vontade esgotada\").", "module/core/conditions.js"),
  i("Vontade", "Exaustão", "ausente",
    "Condição em níveis: −1 dado em todas as Reservas e −1 quadrado de Movimentação por nível; morre no nível 6; o Descanso Prolongado tira 1 nível. Não vale no teste de morte.",
    "Não existe.", "module/content/core-conditions.json, module/rules/derived.js"),

  // Motivações
  i("Motivações", "Ambição e Desejo", "ok",
    "Viram guias sem efeito mecânico (Ambição = objetivo do arco; Desejo = próximo passo).",
    "São só campos de texto na ficha, sem efeito mecânico.", "module/data/actor/character.js"),

  // Maestrias e armas
  i("Maestrias e armas", "Lista de 11 Maestrias", "defasado",
    "Varredura, Raspão, Empurrar, Deslocar, Perfurar, Letal, Entravar, Desequilibrar, Embalo, Derrubar e Aparar.",
    "4 Maestrias: Varredura, Letal, Debilitante e Abalador.", "module/config.js (WEAPON_MASTERIES), module/rules/masteries.js"),
  i("Maestrias e armas", "Golpe Crítico", "ausente",
    "Vencer um Ataque com pelo menos um par de 10; é o gatilho de Varredura e Perfurar, e vale também para quem revida ao Aceitar o Confronto.",
    "Não existe como gatilho.", "module/rules/masteries.js, module/chat"),
  i("Maestrias e armas", "Letal", "defasado",
    "Cada 10 do atacante, ao vencer, soma +1 de dano, sem precisar de par.",
    "Cada par de 10 soma o Dano da arma mais uma vez.", "module/rules/masteries.js (lethalBonus)"),
  i("Maestrias e armas", "Varredura", "defasado",
    "No Golpe Crítico, uma criatura adjacente ao alvo, ao alcance, sofre o Dano da arma sem rolagem.",
    "Varredura ativa em qualquer vitória.", "module/rules/masteries.js, module/chat"),
  i("Maestrias e armas", "Debilitante → Entravar", "defasado",
    "Entravar: ao vencer, o alvo recebe acúmulo de Lento até o fim do próximo Turno dele, sem abrir mão do dano.",
    "Golpe Debilitante aplica Lento (−2 Movimentação) até o Turno de quem aplicou.", "module/rules/masteries.js, module/core/masteries.js"),
  i("Maestrias e armas", "Abalador → Desequilibrar", "defasado",
    "Desequilibrar: ao vencer, o alvo fica Desprevenido até o fim do próximo Turno dele.",
    "Golpe Abalador aplica Abalado (−2 dados no próximo Ataque).", "module/rules/masteries.js, module/core/masteries.js"),
  i("Maestrias e armas", "Distribuição nas armas", "defasado",
    "Tabela aprovada em 2026-12-07 (ex.: Espada Curta Embalo, Espada Longa Aparar, Maça Perfurar, Montante Varredura, Machado Grande Raspão).",
    "Distribuição antiga (ex.: Espada Curta Varredura, Espada Longa Letal, Maça Abalador); Machadinha, Arco Curto e Chicote sem Maestria nova.", "module/content/equipment.js (WEAPON_SPECIALS)"),
  i("Maestrias e armas", "Propriedades Munição, Recarga e Investida", "ausente",
    "Mantêm-se Munição e Investida; Recarga impede Aceitar o Confronto com a arma até a próxima Rodada.",
    "O Foundry não tem essas três propriedades.", "module/config.js (WEAPON_PROPERTIES), module/data/item/weapon.js"),
  i("Maestrias e armas", "Guarda removida", "ok",
    "A propriedade Guarda sai do jogo.",
    "O Foundry não tem Guarda.", ""),

  // Condições
  i("Condições", "Abalado", "remover",
    "Abalado sai; a guarda aberta vira Desprevenido.",
    "Condição Abalado (shaken).", "module/content/core-conditions.json"),
  i("Condições", "Desprevenido", "ausente",
    "−2 dados em qualquer resposta a um Confronto (Aceitar, Esquivar, Defender). Vem do flanqueio e de Desequilibrar.",
    "Não existe.", "module/content/core-conditions.json, module/chat (respostas)"),
  i("Condições", "Debilitado", "defasado",
    "Fica como −2 dados em rolagens Físicas, aplicada por venenos, doenças e efeitos; não vem mais da Vida cheia.",
    "Aplicada e retirada sozinha pela trilha de Vida.", "module/core/conditions.js"),
  i("Condições", "Caído", "defasado",
    "Sem o −2 nas próprias Reservas; no lugar, golpe sem apoio: os ataques corpo a corpo do caído não somam a Margem ao dano.",
    "Caído tem −2 dados nas próprias Reservas.", "module/content/core-conditions.json, module/chat (dano)"),
  i("Condições", "Agarrado", "ok", "Mantém-se como está.", "Igual.", ""),
  i("Condições", "Paralisado e Atordoado", "ok", "Mantêm-se.", "Iguais.", ""),
  i("Condições", "Mirando", "ok", "+2 dados por acúmulo no próximo Ataque à distância, máximo igual à Astúcia.", "Igual.", ""),
  i("Condições", "Sobrecarga", "defasado",
    "Movimentação base pela metade, não pode Correr nem Esquivar; sai o −2 dados Físicos.",
    "Movimentação pela metade e −2 dados Físicos; Esquivar continua liberado.", "module/content/core-conditions.json, module/rules/responses.js"),
  i("Condições", "Envenenado", "defasado",
    "Vira rótulo de quem está sob um veneno; cada veneno define o próprio efeito.",
    "Efeito fixo: −2 dados Físicos por Turnos iguais à Potência.", "module/content/core-conditions.json, característica Venenosa"),
  i("Condições", "Medo e Apavorado", "defasado",
    "Medo: −X dados nas rolagens contra a fonte (X = acúmulos, máx. 5) e não pode se aproximar dela; o 6º acúmulo aplica Apavorado (gasta o Turno fugindo).",
    "Medo: −1 dado por acúmulo em todas as Reservas; sem Apavorado.", "module/content/core-conditions.json"),
  i("Condições", "Lento", "defasado",
    "Acumulável: −1 de Movimentação por acúmulo, máx. 5; o 6º aplica Atordoado.",
    "−2 de Movimentação fixo, sem acúmulo.", "module/content/core-conditions.json"),
  i("Condições", "Escada de acúmulos", "ausente",
    "Padrão das acumuláveis: máx. 5 acúmulos, perde 1 por Turno; o 6º aplica a condição seguinte e zera os acúmulos.",
    "Não existe regra geral de escada.", "module/core/conditions.js"),
  i("Condições", "Teste para encerrar condições", "ausente",
    "No fim do Turno, rolar a Resistência indicada contra Dificuldade 2 para encerrar a condição.",
    "Não existe.", "module/core/timed-conditions.js"),
  i("Condições", "Novas condições", "ausente",
    "Nauseado, Apavorado, Cego, Ofuscado, Confuso (antes Instável), Sangrando e Hemorragia, Enfraquecido (Atributo), Anestesiado, Lúcido, Incapacitado e Fúria (condição do núcleo: Adrenalina 2, +1 dano corpo a corpo, usa Força no lugar de Agilidade; decidida em 2026-12-09, ainda fora do documento).",
    "Nenhuma delas existe no Foundry.", "module/content/core-conditions.json"),

  // Combate
  i("Combate", "Iniciativa", "ok", "Astúcia + Determinação, ordem fixa, empates atuais.", "Igual.", "module/rules/initiative.js"),
  i("Combate", "Movimentação, Carga e Absorção", "ok",
    "Movimentação base 6; Carga 5 + Força; Absorção base + armadura.", "Igual.", "module/rules/derived.js"),
  i("Combate", "Vantagem Numérica → Flanqueado", "defasado",
    "Vantagem Numérica sai. Flanqueado: dois inimigos em lados opostos deixam o alvo Desprevenido contra os ataques corpo a corpo deles.",
    "Flanqueamento automático dá +1 dado por aliado a mais adjacente ao alvo (Vantagem Numérica).", "module/rules/flank.js"),
  i("Combate", "Aparar", "ausente",
    "Com a Maestria Aparar, o personagem pode Defender sem escudo, usando a Reserva de ataque da arma.",
    "Defender exige escudo.", "module/rules/responses.js"),
  i("Combate", "Incapacitado como alvo sem resposta", "ausente",
    "Paralisado e Incapacitado contam como alvo sem resposta (1 Sucesso).",
    "Só Paralisado.", "module/rules/responses.js"),

  // Progressão
  i("Progressão", "Custos de XP", "ok",
    "Atributo = novo nível × 5; Perícia = novo nível × 3; sem custo para Domínio de arma.",
    "Igual.", "module/rules/experience.js")
]);
