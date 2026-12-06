"""Build the Portuguese Chronicos rulebook from a Git revision."""

import argparse
from html import escape
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt
from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
CREATION = 'Criação de Personagem'
CHAPTERS = [
    ('Apresentação', 'Readme.md'),
    ('Mecânica Básica', 'Regras/Mecânica Básica'),
    ('Personagens', 'Regras/Personagens'),
    (CREATION, CREATION),
    ('Cenas e Conflitos', 'Regras/Cenas e Conflitos'),
    ('Movimento', 'Regras/Movimento'),
    ('Equipamentos', 'Regras/Equipamentos'),
    ('Resistência e Vulnerabilidade', 'Regras/Resistência e Vulnerabilidade'),
    ('Condições', 'Regras/Condições'),
    ('Capacidades', 'Regras/Capacidades'),
    ('Criaturas', 'Regras/Criaturas'),
    ('Bestiário', 'Regras/Criaturas/Bestiário'),
    ('Licença', 'LICENSE.md'),
]
MD = MarkdownIt('commonmark').enable('table')


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT).decode('utf-8')


def slug(text):
    return re.sub(r'[^\w -]', '', text.strip().lower()).replace(' ', '-')


def local_target(source, href):
    url = urlsplit(href)
    if url.scheme or url.netloc:
        return None
    path = posixpath.normpath(posixpath.join(posixpath.dirname(source), unquote(url.path))) if url.path else source
    return path, unquote(url.fragment)


def links(tokens):
    for token in tokens:
        if token.type == 'link_open':
            yield token
        yield from links(token.children or [])


def diagram(tokens, index, *_):
    if tokens[index].info.strip() != 'grade':
        return '<pre>' + escape(tokens[index].content) + '</pre>'
    figures = []
    for block in tokens[index].content.strip().split('\n\n'):
        label, *lines = block.splitlines()
        rows = [line.split() for line in lines]
        if not rows or any(len(row) != len(rows[0]) for row in rows):
            raise ValueError(f'Grade irregular: {label}')
        cells = []
        for y, row in enumerate(rows):
            for x, mark in enumerate(row):
                if mark not in ('·', '■', 'C', 'Ⓒ', '◆'):
                    raise ValueError(f'Símbolo desconhecido: {mark}')
                fill = '#66788A' if mark in '■Ⓒ◆' else '#E9E6DF'
                cx, cy = x * 20 + 10, y * 20 + 10
                cells.append(f'<rect x="{cx-9.5}" y="{cy-9.5}" width="19" height="19" fill="{fill}" stroke="#46505C" stroke-width=".6"/>')
                if mark in 'CⒸ':
                    cells.append(f'<circle cx="{cx}" cy="{cy}" r="5" fill="#12161C" stroke="#E9E6DF" stroke-width="1.4"/>')
                if mark == '◆':
                    cells.append(f'<path d="M{cx} {cy-6}l6 6-6 6-6-6z" fill="#E9E6DF" stroke="#12161C"/>')
        figures.append(f'<figure><figcaption>{escape(label)}</figcaption>'
                       f'<svg role="img" aria-label="{escape(label)}" width="{20*len(rows[0])}" height="{20*len(rows)}" '
                       f'viewBox="0 0 {20*len(rows[0])} {20*len(rows)}">{"".join(cells)}</svg></figure>')
    return '<div class="diagrams">' + ''.join(figures) + '</div>'


def make_book(ref):
    revision = git('rev-parse', ref).strip()
    prefix = 'cofre/' if git('ls-tree', '--name-only', revision, '--', 'cofre').strip() else ''
    tree = git('ls-tree', '-r', '--name-only', '-z', revision, '--',
               'LICENSE.md', prefix + 'Readme.md', prefix + 'Regras', prefix + CREATION)
    sources = {path.removeprefix(prefix): git('show', f'{revision}:{path}')
               for path in tree.split('\0') if path.endswith('.md')}
    paths = list(sources)
    # Web navigation footers become unnecessary in a continuous book.
    tokens = {path: MD.parse(re.sub(r'\n---\s*\n\s*← \[.*?\]\([^\n]+\)\s*$', '', text)) for path, text in sources.items()}
    ids = {path: f'nota-{i}' for i, path in enumerate(paths, 1)}
    headings = {}
    for path, stream in tokens.items():
        anchors = {}
        for index, token in enumerate(stream):
            if token.type == 'heading_open':
                inline = stream[index + 1]
                text = ''.join(part.content for part in inline.children if part.type in ('text', 'code_inline'))
                base = slug(text)
                key, n = base, 1
                while key in anchors:
                    key, n = f'{base}-{n}', n + 1
                anchors[key] = f'{ids[path]}-{key}'
                token.attrSet('id', anchors[key])
                level = min(6, int(token.tag[1]) + (1 if path in ('Readme.md', 'LICENSE.md') else 2))
                token.tag = stream[index + 2].tag = f'h{level}'
        headings[path] = anchors

    for path, stream in tokens.items():
        for token in links(stream):
            href = token.attrGet('href')
            target = local_target(path, href)
            if not target:
                continue
            dest, anchor = target
            if prefix and path == 'Readme.md' and dest == '../LICENSE.md':
                dest = 'LICENSE.md'
            if dest not in ids or (anchor and anchor not in headings[dest]):
                raise ValueError(f'Link sem destino: {path} → {href}')
            token.attrSet('href', '#' + (headings[dest][anchor] if anchor else ids[dest]))

    def ordered_notes(folder, index):
        chapter_folders = [root + '/' for _, root in CHAPTERS if root.startswith(folder + '/')]
        members = {p for p in paths if p.startswith(folder + '/') and not any(p.startswith(sub) for sub in chapter_folders)}
        order = []
        for token in links(MD.parse(sources[index])):
            target = local_target(index, token.attrGet('href'))
            if target and target[0] in members and target[0] not in order and target[0] != index:
                order.append(target[0])
        return [index, *order, *sorted(members - {index, *order})]

    def render(path):
        return MD.renderer.render(tokens[path], MD.options, {})

    chunks = []
    toc = []
    included = []
    chapter_count = len(CHAPTERS) - 2
    for index, (title, root) in enumerate(CHAPTERS):
        intro, license_page = index == 0, index == len(CHAPTERS) - 1
        first = root if root.endswith('.md') else f'{root}/{PurePosixPath(root).name}.md'
        if root == CREATION:
            first = f'{root}/0 - {root}.md'
        notes = [first] if root.endswith('.md') else ordered_notes(root, first)
        included.extend(notes)
        number = f'{index:02}' if not (intro or license_page) else '—'
        section_type = 'ABERTURA' if intro else 'COLOFÃO' if license_page else f'CAPÍTULO {number} / {chapter_count:02}'
        toc.append(f'<li><a href="#{ids[first]}"><span>{number}</span>{escape(title)}</a></li>')
        stream = [f'<section class="chapter"><header class="chapter-head"><div>{section_type}</div>'
                  f'<h1 id="{ids[first]}">{escape(title)}</h1></header>']
        if intro and tokens[first][0].type == 'heading_open':
            del tokens[first][:3]  # The cover carries the name already.
        if license_page and re.search(r'\bAstra\b', sources[first]):
            stream.append('<p class="editorial-note"><strong>Nota editorial:</strong> Astra era o nome anterior do Chronicos. A licença abaixo foi reproduzida como consta na revisão de origem.</p>')
        for path in notes:
            if path == first:
                stream.append(render(path))
                continue
            name = re.sub(r'^\d+ - ', '', PurePosixPath(path).stem)
            css = 'entry card' if title == 'Bestiário' else 'entry'
            stream.append(f'<article class="{css}"><h2 id="{ids[path]}">{escape(name)}</h2>{render(path)}</article>')
        chunks.append(''.join(stream) + '</section>')
    if sorted(included) != sorted(sources):
        raise ValueError('A estrutura do livro não cobre as fontes exatamente uma vez.')
    css = Path(__file__).with_name('rulebook.css').read_text(encoding='utf-8')
    cover = f'''<section class="cover" aria-label="Capa">
      <div class="cover-top"><span>CHRONICOS / NÚCLEO</span><span>PT–BR · 01</span></div>
      <svg class="emblem" role="presentation" viewBox="0 0 300 230">
        <g fill="none" stroke-width=".9" stroke="#46505C">
          <circle cx="150" cy="115" r="108"/><circle cx="150" cy="115" r="93"/>
          <path d="M25 115h250M150 0v230M73 38l154 154M73 192 227 38"/>
        </g><g fill="none" stroke="#A7B0BA" stroke-width="1.5">
          <path d="M150 25 221 78 221 152 150 205 79 152 79 78Z M150 25 181 115 150 205 119 115Z M79 78 181 115 221 152 M221 78 119 115 79 152"/>
          <path stroke="#66788A" d="M79 78 150 58 221 78 M79 152 150 172 221 152 M150 58v114"/>
        </g><circle cx="150" cy="115" r="5" fill="#C8D0D8"/>
      </svg>
      <div class="cover-main"><div class="eyebrow">SISTEMA DE RPG DE MESA</div>
      <div class="wordmark">Chronicos</div><div class="subtitle">Livro de Regras</div></div>
      <div class="cover-bottom"><div>PRIMEIRA EDIÇÃO <span>·</span> REGRAS DO NÚCLEO</div>
      <div class="byline">Vitor José Gervasio de Lima</div></div>
    </section>'''
    contents = f'''<section class="contents"><div class="eyebrow">ÍNDICE DE CAPÍTULOS</div>
      <h1 id="sumario">Sumário</h1><ol>{''.join(toc)}</ol>
      <p class="edition">Primeira edição · Português do Brasil<br>Fonte das regras: <code>{revision[:7]}</code></p>
    </section>'''
    print(f'Fontes incluídas: {len(included)}; fichas: {sum(p.startswith("Regras/Criaturas/Bestiário/") and not p.endswith("/Bestiário.md") for p in included)}')
    return f'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Chronicos — Livro de Regras</title><style>{css}</style><body>{cover}{contents}{"".join(chunks)}</body></html>'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ref', default='HEAD', help='Revisão Git com as regras de origem')
    parser.add_argument('--browser', default='msedge', help='Canal Chromium do Playwright')
    parser.add_argument('--out', type=Path, default=ROOT / 'Chronicos - Livro de Regras.pdf')
    args = parser.parse_args()
    MD.add_render_rule('fence', lambda self, *args: diagram(*args))
    html = make_book(args.ref)
    with sync_playwright() as driver:
        browser = driver.chromium.launch(channel=args.browser)
        page = browser.new_page()
        page.set_content(html)
        page.evaluate('document.fonts.ready')
        page.pdf(path=args.out, prefer_css_page_size=True, print_background=True, outline=True, tagged=True)
        browser.close()
    print(args.out)


if __name__ == '__main__':
    main()
