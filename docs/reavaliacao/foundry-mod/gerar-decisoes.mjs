// Gera chronicos-revisao/data/decisoes.html a partir de docs/reavaliacao/personagem.md,
// sem a parte dos Domínios. Uso: node docs/reavaliacao/foundry-mod/gerar-decisoes.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const fonte = readFileSync(join(aqui, "..", "personagem.md"), "utf8").replace(/\r\n/g, "\n");
const destino = join(aqui, "chronicos-revisao", "data", "decisoes.html");

/** Tira os Domínios: a seção H inteira, a linha H do roteiro e o item "Habilidades por domínios" do G21. */
function semDominios(texto) {
  const linhas = texto.split("\n");
  const saida = [];
  let pulandoSecao = false;
  let pulandoItem = false;
  for (const linha of linhas) {
    if (/^### H\./.test(linha)) { pulandoSecao = true; continue; }
    if (pulandoSecao) {
      if (/^## /.test(linha) || /^### /.test(linha) && !/^### H\./.test(linha)) pulandoSecao = false;
      else continue;
    }
    if (/^\| H\. /.test(linha)) continue;
    if (/^- \*\*Habilidades por domínios\*\*/.test(linha)) { pulandoItem = true; continue; }
    if (pulandoItem) {
      if (/^\s+\S/.test(linha)) continue;
      pulandoItem = false;
    }
    saida.push(linha);
  }
  return saida.join("\n");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
}

/** Markdown mínimo: títulos, parágrafos, listas aninhadas, citações e tabelas. */
function html(md) {
  const linhas = md.split("\n");
  const out = [];
  let i = 0;
  const lista = (inicio) => {
    // Junta itens de lista com o recuo; continuação de linha é recuada.
    const itens = [];
    const base = linhas[inicio].match(/^(\s*)/)[1].length;
    let j = inicio;
    while (j < linhas.length) {
      const l = linhas[j];
      const m = l.match(/^(\s*)- (.*)$/);
      if (m && m[1].length === base) { itens.push({ texto: m[2], filhos: [] }); j++; continue; }
      if (l.trim() === "") {
        const prox = linhas.slice(j + 1).find((x) => x.trim() !== "");
        if (prox && (prox.match(/^(\s*)/)[1].length > base || new RegExp(`^\\s{${base}}- `).test(prox))) { j++; continue; }
        break;
      }
      const recuo = l.match(/^(\s*)/)[1].length;
      if (recuo <= base && !m) break;
      if (m && m[1].length > base) {
        const [sub, fim] = lista(j);
        itens.at(-1).filhos.push(sub);
        j = fim;
        continue;
      }
      if (/^\s*> ?/.test(l) && itens.length) {
        itens.at(-1).filhos.push(`<blockquote>${inline(l.replace(/^\s*> ?/, ""))}</blockquote>`);
        j++;
        continue;
      }
      if (itens.length) itens.at(-1).texto += ` ${l.trim()}`;
      j++;
    }
    const corpo = itens.map(({ texto, filhos }) => `<li>${inline(texto)}${filhos.join("")}</li>`).join("");
    return [`<ul>${corpo}</ul>`, j];
  };
  while (i < linhas.length) {
    const l = linhas[i];
    if (l.trim() === "") { i++; continue; }
    const h = l.match(/^(#{1,4}) (.*)$/);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^\s*- /.test(l)) { const [bloco, fim] = lista(i); out.push(bloco); i = fim; continue; }
    if (/^\|/.test(l)) {
      const linhasTabela = [];
      while (i < linhas.length && /^\|/.test(linhas[i])) linhasTabela.push(linhas[i++]);
      const celulas = (x) => x.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const [cab, , ...resto] = linhasTabela;
      out.push(`<table><thead><tr>${celulas(cab).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${resto.map((r) => `<tr>${celulas(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      continue;
    }
    if (/^>/.test(l)) {
      const partes = [];
      while (i < linhas.length && /^>/.test(linhas[i])) partes.push(linhas[i++].replace(/^> ?/, ""));
      out.push(`<blockquote>${inline(partes.join(" "))}</blockquote>`);
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const itens = [];
      while (i < linhas.length && /^\d+\. /.test(linhas[i])) itens.push(linhas[i++].replace(/^\d+\. /, ""));
      out.push(`<ol>${itens.map((t) => `<li>${inline(t)}</li>`).join("")}</ol>`);
      continue;
    }
    const partes = [];
    while (i < linhas.length && linhas[i].trim() !== "" && !/^(#|\s*- |\||>)/.test(linhas[i])) partes.push(linhas[i++].trim());
    out.push(`<p>${inline(partes.join(" "))}</p>`);
  }
  return out.join("\n");
}

const nota = "<p><em>Gerado de docs/reavaliacao/personagem.md (branch docs/reavaliacao-do-personagem), sem a parte dos Domínios.</em></p>";
writeFileSync(destino, `${nota}\n${html(semDominios(fonte))}\n`);
console.log(`Gerado: ${destino}`);
