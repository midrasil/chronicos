import { AREAS, ESTADOS, ITENS } from "./defasagem.js";
import { personagens, previaHtml } from "./previa.js";

/**
 * Chronicos — Revisão do personagem. Módulo somente leitura: abre uma janela com
 * a defasagem do sistema, a prévia de um personagem pelas regras revisadas e o texto das decisões.
 */

const MODULO = "chronicos-revisao";
const { ApplicationV2 } = foundry.applications.api;

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);

let decisoesCache = null;
async function decisoes() {
  if (decisoesCache === null) {
    try {
      const resposta = await fetch(`modules/${MODULO}/data/decisoes.html`);
      decisoesCache = resposta.ok ? await resposta.text() : "<p>Não foi possível carregar as decisões.</p>";
    } catch (error) {
      console.error(`${MODULO} | Falha ao carregar as decisões`, error);
      decisoesCache = "<p>Não foi possível carregar as decisões.</p>";
    }
  }
  return decisoesCache;
}

function resumo() {
  const total = ITENS.length;
  return Object.entries(ESTADOS).map(([key, { rotulo, dica }]) => {
    const qtd = ITENS.filter((item) => item.estado === key).length;
    return `<button type="button" class="cr-stat ${key}" data-filtro="${key}" title="${esc(dica)}"><strong>${qtd}</strong><span>${rotulo}</span></button>`;
  }).join("") + `<button type="button" class="cr-stat todos" data-filtro=""><strong>${total}</strong><span>Todos</span></button>`;
}

function defasagemHtml(filtro) {
  const grupos = AREAS.map((area) => {
    const itens = ITENS.filter((item) => item.area === area && (!filtro || item.estado === filtro));
    if (!itens.length) return "";
    const pendentes = ITENS.filter((item) => item.area === area && item.estado !== "ok").length;
    const linhas = itens.map((item) => `
      <tr class="${item.estado}">
        <td><span class="cr-tag ${item.estado}">${ESTADOS[item.estado].rotulo}</span></td>
        <td><strong>${esc(item.tema)}</strong></td>
        <td>${esc(item.decisao)}</td>
        <td>${esc(item.foundry)}${item.onde ? `<div class="cr-onde">${esc(item.onde)}</div>` : ""}</td>
      </tr>`).join("");
    return `
      <h3 class="cr-area">${area} <small>${pendentes} pendente(s)</small></h3>
      <table class="cr-table">
        <thead><tr><th>Estado</th><th>Tema</th><th>Revisão</th><th>Foundry hoje</th></tr></thead>
        <tbody>${linhas}</tbody>
      </table>`;
  }).join("");
  return `<div class="cr-summary">${resumo()}</div>${grupos || "<p class=\"cr-empty\">Nada neste filtro.</p>"}`;
}

class RevisaoApp extends ApplicationV2 {
  static DEFAULT_OPTIONS = {
    id: "chronicos-revisao",
    classes: ["chronicos-revisao"],
    window: { title: "Chronicos — Revisão do personagem", icon: "fa-solid fa-scale-balanced", resizable: true },
    position: { width: 980, height: 720 }
  };

  aba = "defasagem";
  filtro = "";
  atorId = null;

  async _prepareContext() {
    const lista = personagens();
    if (!lista.some(({ id }) => id === this.atorId)) this.atorId = lista[0]?.id ?? null;
    return { lista, decisoes: this.aba === "decisoes" ? await decisoes() : "" };
  }

  async _renderHTML({ lista, decisoes: textoDecisoes }) {
    const abas = [["defasagem", "Defasagem do Foundry"], ["previa", "Prévia do personagem"], ["decisoes", "Decisões (sem Domínios)"]]
      .map(([id, rotulo]) => `<button type="button" class="cr-tab ${this.aba === id ? "active" : ""}" data-aba="${id}">${rotulo}</button>`).join("");
    let corpo = "";
    if (this.aba === "defasagem") corpo = defasagemHtml(this.filtro);
    else if (this.aba === "previa") {
      const opcoes = lista.map((actor) => `<option value="${actor.id}" ${actor.id === this.atorId ? "selected" : ""}>${esc(actor.name)}</option>`).join("");
      const seletor = lista.length ? `<label class="cr-select">Personagem <select name="ator">${opcoes}</select></label>` : "";
      corpo = `${seletor}<p class="cr-hint">Leitura do personagem pelas regras revisadas. Nada é gravado na ficha.</p>${previaHtml(game.actors.get(this.atorId))}`;
    } else corpo = `<article class="cr-doc">${textoDecisoes}</article>`;
    return `<nav class="cr-tabs">${abas}</nav><div class="cr-body">${corpo}</div>`;
  }

  _replaceHTML(result, content) {
    content.innerHTML = result;
  }

  _onRender() {
    const root = this.element;
    root.querySelectorAll("[data-aba]").forEach((button) => button.addEventListener("click", () => {
      this.aba = button.dataset.aba;
      this.render();
    }));
    root.querySelectorAll("[data-filtro]").forEach((button) => button.addEventListener("click", () => {
      this.filtro = button.dataset.filtro;
      this.render();
    }));
    root.querySelector("select[name=ator]")?.addEventListener("change", (event) => {
      this.atorId = event.currentTarget.value;
      this.render();
    });
  }
}

let app = null;
const abrir = () => {
  app ??= new RevisaoApp();
  return app.render({ force: true });
};

/** Atalho em Configurações do jogo: abre a janela pelo botão do menu. */
class AbrirRevisao extends ApplicationV2 {
  render() {
    abrir();
    return this;
  }
}

Hooks.once("init", () => {
  game.settings.registerMenu(MODULO, "abrir", {
    name: "Revisão do personagem",
    label: "Abrir a revisão",
    hint: "Decisões da reavaliação (sem Domínios) e o que o sistema ainda não segue.",
    icon: "fa-solid fa-scale-balanced",
    type: AbrirRevisao,
    restricted: false
  });
});

Hooks.once("ready", () => {
  const module = game.modules.get(MODULO);
  if (module) module.api = { abrir };
});

/** Botão na aba de Configurações da barra lateral. */
Hooks.on("renderSettings", (_app, html) => {
  const root = html instanceof HTMLElement ? html : html?.[0];
  if (!root || root.querySelector(".cr-open")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "cr-open";
  button.innerHTML = "<i class=\"fa-solid fa-scale-balanced\"></i> Revisão do Chronicos";
  button.addEventListener("click", abrir);
  const alvo = root.querySelector("section.documentation, #settings-documentation, .documentation") ?? root.querySelector("section") ?? root;
  alvo.append(button);
});
