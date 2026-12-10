/**
 * Prévia de um personagem do mundo pelas regras revisadas. Só lê o ator: nada é gravado.
 */

const SISTEMA = "chronicos";

const ATRIBUTOS = Object.freeze([
  ["strength", "Força", "Físico"],
  ["agility", "Agilidade", "Físico"],
  ["vigor", "Vigor", "Físico"],
  ["charisma", "Carisma", "Mental"],
  ["cunning", "Astúcia", "Mental"],
  ["determination", "Determinação", "Mental"]
]);

/** As 22 Perícias da revisão, com o Atributo vinculado e as chaves antigas que se fundem nela. */
const PERICIAS = Object.freeze([
  ["acrobatics", "Acrobacia", "agility"],
  ["throwing", "Arremessar", "strength"],
  ["shooting", "Atirar", "agility"],
  ["athletics", "Atletismo", "strength"],
  ["riding", "Cavalgar", "agility"],
  ["commonKnowledge", "Conhecimento Geral", "cunning"],
  ["repair", "Consertar", "cunning"],
  ["healing", "Curar", "cunning"],
  ["animalEmpathy", "Empatia Animal", "charisma"],
  ["academics", "Erudição", "cunning"],
  ["stealth", "Furtividade", "agility"],
  ["intimidation", "Intimidar", "charisma"],
  ["fighting", "Lutar", "agility"],
  ["deception", "Mentir", "charisma"],
  ["occult", "Ocultismo", "cunning"],
  ["notice", "Perceber", "cunning"],
  ["performance", "Performance", "charisma"],
  ["persuasion", "Persuadir", "charisma"],
  ["research", "Pesquisar", "cunning"],
  ["piloting", "Pilotar", "agility", ["driving"]],
  ["sleightOfHand", "Prestidigitação", "agility"],
  ["survival", "Sobrevivência", "cunning", ["navigation"]]
]);

const ARMAS_DE_DOMINIO = new Set(["fighting", "shooting", "throwing"]);

/** Maestria nova de cada arma do núcleo (distribuição aprovada em 2026-12-07). */
const MAESTRIA_NOVA = Object.freeze({
  dagger: "Letal", shortSword: "Embalo", handaxe: "Entravar", club: "Desequilibrar", shortSpear: "Letal",
  scimitar: "Aparar", longsword: "Aparar", mace: "Perfurar", warhammer: "Perfurar", flail: "Derrubar",
  battleAxe: "Deslocar", greatsword: "Varredura", greataxe: "Raspão", maul: "Raspão", massiveClub: "Empurrar",
  spikedClub: "Raspão", halberd: "Derrubar", quarterstaff: "Varredura", whip: "Deslocar", spear: "Empurrar",
  shortbow: "Embalo", longbow: "Letal", crossbow: "Perfurar", sling: "Desequilibrar", dart: "Entravar"
});

const MAESTRIA_ANTIGA = Object.freeze({ sweep: "Varredura", lethal: "Letal", debilitating: "Debilitante", shaking: "Abalador" });

/** O que acontece com cada condição do Foundry na revisão. */
const CONDICAO_NOVA = Object.freeze({
  shaken: "sai (vira Desprevenido)",
  willpowerFull: "sai (Vontade não tem trilha cheia)",
  debilitated: "fica, mas não vem mais da Vida cheia (vira Ferido)",
  overloaded: "Sobrecarga: sem −2 Físico; não pode Correr nem Esquivar",
  fear: "Medo: −X contra a fonte; 6º acúmulo = Apavorado",
  slowed: "Lento: −1 Movimentação por acúmulo",
  poisoned: "Envenenado: efeito definido pelo veneno",
  prone: "Caído: sem −2 próprio; golpe sem apoio"
});

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);

const coreKey = (item) => item.getFlag?.(SISTEMA, "coreKey") ?? item.flags?.[SISTEMA]?.coreKey ?? null;

export const personagens = () => (game.actors?.contents ?? [])
  .filter((actor) => actor.type === "character" && !actor.system?.npc)
  .sort((a, b) => a.name.localeCompare(b.name));

function nivelDasPericias(actor) {
  const niveis = {};
  for (const item of actor.items.filter((entry) => entry.type === "skill")) {
    const key = coreKey(item);
    if (key) niveis[key] = Math.max(niveis[key] ?? 0, item.system.level ?? 0);
  }
  return niveis;
}

function blocoAtributos(attrs) {
  const linhas = ATRIBUTOS.map(([key, nome, cat]) => `<tr><td>${nome}</td><td class="num">${attrs[key] ?? 0}</td><td>${cat}</td></tr>`).join("");
  const a = (key) => attrs[key] ?? 0;
  return `
    <section class="cr-card">
      <h3>Atributos</h3>
      <table class="cr-mini"><thead><tr><th>Atributo</th><th>Nível</th><th>Categoria</th></tr></thead><tbody>${linhas}</tbody></table>
    </section>
    <section class="cr-card">
      <h3>Resistências <span class="cr-tag ausente">nova</span></h3>
      <table class="cr-mini"><tbody>
        <tr><td>Resistência Física (Força)</td><td class="num">${a("vigor") + a("strength")} dados</td></tr>
        <tr><td>Resistência Física (Agilidade)</td><td class="num">${a("vigor") + a("agility")} dados</td></tr>
        <tr><td>Resistência Mental (Carisma)</td><td class="num">${a("determination") + a("charisma")} dados</td></tr>
        <tr><td>Resistência Mental (Astúcia)</td><td class="num">${a("determination") + a("cunning")} dados</td></tr>
      </tbody></table>
    </section>`;
}

function blocoRecursos(actor) {
  const sys = actor.system;
  const vida = sys.health ?? {};
  const vontade = sys.willpower ?? {};
  const vidaUsada = (vida.superficial ?? 0) + (vida.aggravated ?? 0);
  const ferido = vida.max > 0 && vidaUsada >= vida.max;
  const morrendo = vida.max > 0 && (vida.aggravated ?? 0) >= vida.max;
  const gastos = (vontade.superficial ?? 0) + (vontade.aggravated ?? 0);
  const disponiveis = Math.max(0, (vontade.max ?? 0) - gastos);
  const estados = [ferido && !morrendo ? "Ferido" : null, morrendo ? "Incapacitado e Morrendo" : null, disponiveis === 0 ? "Esgotado" : null].filter(Boolean);
  return `
    <section class="cr-card">
      <h3>Vida e Vontade</h3>
      <table class="cr-mini"><tbody>
        <tr><td>Vida (3 + Vigor)</td><td class="num">${vida.max ?? "?"}</td><td>superficial ${vida.superficial ?? 0}, agravado ${vida.aggravated ?? 0}</td></tr>
        <tr><td>Vontade (3 + Determinação)</td><td class="num">${vontade.max ?? "?"}</td><td>${disponiveis} disponíveis, 0 travados, ${gastos} gastos <span class="cr-hint">(cada espaço marcado na trilha antiga conta como gasto)</span></td></tr>
        <tr><td>Estados</td><td colspan="2">${estados.length ? estados.join(", ") : "nenhum"}</td></tr>
      </tbody></table>
    </section>`;
}

function blocoPericias(niveis) {
  const linhas = PERICIAS.map(([key, nome, attr, fundidas = []]) => {
    const nivel = Math.max(niveis[key] ?? 0, ...fundidas.map((old) => niveis[old] ?? 0));
    const vindas = fundidas.filter((old) => (niveis[old] ?? 0) > 0);
    const nomeAttr = ATRIBUTOS.find(([k]) => k === attr)?.[1] ?? attr;
    let extra = "";
    if (nivel === 0) extra = "<span class=\"cr-pen\">−2 dados</span>";
    else if (nivel >= 4) {
      const qtd = nivel >= 5 ? 2 : 1;
      extra = ARMAS_DE_DOMINIO.has(key) ? `${qtd} Domínio(s) de arma` : `${qtd} especialidade(s)`;
    }
    const nota = vindas.length ? ` <span class="cr-hint">(veio de ${vindas.map((old) => (old === "driving" ? "Dirigir" : "Navegar")).join(", ")})</span>` : "";
    return `<tr class="${nivel === 0 ? "zero" : ""}"><td>${nome}${nota}</td><td>${nomeAttr}</td><td class="num">${nivel}</td><td>${extra}</td></tr>`;
  }).join("");
  return `
    <section class="cr-card cr-wide">
      <h3>Perícias (22)</h3>
      <table class="cr-mini"><thead><tr><th>Perícia</th><th>Atributo</th><th>Nível</th><th>Na revisão</th></tr></thead><tbody>${linhas}</tbody></table>
    </section>`;
}

function blocoArmas(actor) {
  const armas = actor.items.filter((item) => item.type === "weapon" && item.system.origin !== "natural");
  if (!armas.length) return "<section class=\"cr-card cr-wide\"><h3>Armas</h3><p>Nenhuma arma.</p></section>";
  const linhas = armas.map((arma) => {
    const key = coreKey(arma);
    const antiga = MAESTRIA_ANTIGA[arma.system.mastery] ?? "—";
    const nova = key ? (MAESTRIA_NOVA[key] ?? "—") : "a definir (arma fora do núcleo)";
    return `<tr><td>${esc(arma.name)}</td><td>${antiga}</td><td>${nova}</td></tr>`;
  }).join("");
  return `
    <section class="cr-card cr-wide">
      <h3>Armas e Maestrias</h3>
      <table class="cr-mini"><thead><tr><th>Arma</th><th>Maestria no Foundry</th><th>Maestria revisada</th></tr></thead><tbody>${linhas}</tbody></table>
      <p class="cr-hint">Na revisão, a Maestria só vale com o Domínio daquela arma (Lutar, Atirar ou Arremessar em 4 e 5).</p>
    </section>`;
}

function blocoCondicoes(actor) {
  const ativas = actor.items.filter((item) => item.type === "condition");
  if (!ativas.length) return "";
  const linhas = ativas.map((item) => `<tr><td>${esc(item.name)}</td><td>${CONDICAO_NOVA[item.system.status] ?? "sem mudança"}</td></tr>`).join("");
  return `
    <section class="cr-card cr-wide">
      <h3>Condições ativas</h3>
      <table class="cr-mini"><thead><tr><th>Condição</th><th>Na revisão</th></tr></thead><tbody>${linhas}</tbody></table>
    </section>`;
}

export function previaHtml(actor) {
  if (!actor) return "<p class=\"cr-empty\">Nenhum personagem de jogador no mundo.</p>";
  const attrs = actor.system.attributes ?? {};
  return `<div class="cr-grid">${blocoAtributos(attrs)}${blocoRecursos(actor)}${blocoPericias(nivelDasPericias(actor))}${blocoArmas(actor)}${blocoCondicoes(actor)}</div>`;
}
