import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { visit } from 'unist-util-visit';

const repository = new URL('../../', import.meta.url);
const source = new URL('cofre/', repository);
const license = '../LICENSE.md';
const generated = new URL('../src/generated/', import.meta.url);
const creation = 'Criação de Personagem';
const areas = [
  'Mecânica Básica', 'Personagens', 'Cenas e Conflitos', 'Movimento',
  'Equipamentos', 'Resistência e Vulnerabilidade', 'Condições', 'Capacidades', 'Criaturas',
];
const slug = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const titleFor = (path) => posix.basename(path, '.md').replace(/^\d+ - /, '');
const routeFor = (path) => {
  if (path === 'Readme.md') return 'sobre';
  if (path === license) return 'licenca';
  const parts = path.slice(0, -3).split('/');
  parts[parts.length - 1] = titleFor(path);
  if (parts.at(-1) === parts.at(-2)) parts.pop();
  return parts.map(slug).join('/');
};
const url = (base, path) => new URL(path.split('/').map(encodeURIComponent).join('/'), base);
const read = (path) => readFileSync(path === license ? new URL('LICENSE.md', repository) : url(source, path), 'utf8').replace(/^\uFEFF/, '');
const list = (dir) => readdirSync(url(source, dir), { withFileTypes: true })
  .filter((entry) => !entry.name.startsWith('.'))
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { numeric: true }))
  .flatMap((entry) => {
    const path = `${dir}/${entry.name}`;
    return entry.isDirectory() ? list(path) : entry.name.endsWith('.md') ? [path] : [];
  });

export function prepareBook(base = '') {
  const rules = list('Regras');
  const steps = list(creation);
  const paths = ['Readme.md', license, ...rules, ...steps];
  const routes = new Map(paths.map((path) => [path, routeFor(path)]));
  if (new Set(routes.values()).size !== routes.size) throw new Error('Rotas duplicadas no livro.');
  const sources = new Map();
  rmSync(generated, { recursive: true, force: true });

  function write(route, contents, original) {
    const file = url(generated, `${route}.md`);
    const filename = fileURLToPath(file);
    mkdirSync(dirname(filename), { recursive: true });
    writeFileSync(file, contents);
    sources.set(filename, original);
  }

  for (const [path, route] of routes) {
    const title = path === 'Readme.md' ? 'Sobre o sistema' : path === license ? 'Licença' : titleFor(path);
    // The page layout already renders a level-one title.
    const body = read(path).replace(/^# [^\r\n]+\r?\n(?:\r?\n)?/, '');
    write(route, `---\ntitle: ${JSON.stringify(title)}\n---\n\n${body}`, path);
  }

  const leaf = (path, label = titleFor(path)) => ({ label, slug: routes.get(path) });
  function entries(paths, parent) {
    const children = new Map();
    for (const path of paths) {
      const relative = path.slice(parent.length + 1);
      if (!relative.includes('/')) children.set(path, leaf(path));
      else {
        const name = relative.split('/')[0];
        const folder = `${parent}/${name}`;
        if (!children.has(folder)) children.set(folder, {
          label: name, collapsed: true,
          items: entries(paths.filter((item) => item.startsWith(`${folder}/`)), folder),
        });
      }
    }
    return [...children.values()];
  }

  const trail = [
    [`Regras/${areas[0]}/${areas[0]}.md`, 'Entenda como montar uma reserva de d10 e resolver um teste.'],
    [`Regras/${areas[1]}/${areas[1]}.md`, 'Conheça os atributos, recursos e motivações dos personagens.'],
    [steps[0], 'Monte seu primeiro personagem, da identidade ao equipamento.'],
    [`Regras/${areas[2]}/${areas[2]}.md`, 'Veja como funcionam cenas, turnos e confrontos.'],
  ];
  write('index', `---
title: Chronicos
template: splash
hero:
  title: Chronicos
  tagline: Um sistema de RPG de mesa sem classes nem níveis, para os mundos que sua mesa quiser jogar.
  actions:
    - text: Começar a ler
      link: ${base}/${routes.get(trail[0][0])}/
      icon: right-arrow
    - text: Sobre o sistema
      link: ${base}/sobre/
      variant: minimal
---

<div class="book-kicker">LIVRO DE REGRAS · NÚCLEO</div>

## Comece por aqui

Siga esta ordem para aprender o sistema ou abra o capítulo que você precisa consultar.

<ol class="reading-trail">
${trail.map(([path, description], i) => `<li><a href="${base}/${routes.get(path)}/"><span class="step" aria-hidden="true">0${i + 1}</span><strong>${titleFor(path)}</strong><span>${description}</span></a></li>`).join('\n')}
</ol>
`, 'Readme.md');

  return {
    sidebar: [
      { label: 'Sobre o sistema', slug: 'sobre' },
      ...areas.map((area) => {
        const dir = `Regras/${area}`;
        const index = `${dir}/${area}.md`;
        return { label: area, collapsed: true, items: [leaf(index, 'Visão geral'),
          ...entries(rules.filter((path) => path.startsWith(`${dir}/`) && path !== index), dir)] };
      }),
      { label: creation, collapsed: true, items: steps.map((path, i) => leaf(path, i ? titleFor(path) : 'Visão geral')) },
      { label: 'Licença', slug: 'licenca' },
    ],
    rewriteLinks() {
      return (tree, file) => {
        const current = sources.get(file.path);
        if (!current) return;
        visit(tree, ['link', 'definition'], (node) => {
          if (/^(?:[a-z][a-z+.-]*:|\/)/i.test(node.url)) return;
          const [, pathname, fragment = ''] = node.url.match(/^([^#]*)(#.*)?$/);
          if (!/\.md$/i.test(pathname)) return;
          const target = posix.normalize(posix.join(posix.dirname(current), decodeURIComponent(pathname)));
          if (!routes.has(target)) throw new Error(`${current}: destino não encontrado: ${node.url}`);
          node.url = `${base}/${routes.get(target)}/${fragment}`;
        });
      };
    },
  };
}
