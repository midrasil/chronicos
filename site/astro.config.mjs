import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import { prepareBook } from './scripts/book.mjs';

const base = (process.env.CHRONICOS_BASE_PATH ?? '').replace(/\/$/, '');
const { sidebar, rewriteLinks } = prepareBook(base);

export default defineConfig({
  site: process.env.CHRONICOS_SITE_URL,
  base: base || '/',
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [rewriteLinks] }) },
  integrations: [starlight({
    title: 'Chronicos',
    favicon: '/favicon.svg',
    description: 'Livro de regras do Chronicos, um sistema genérico de RPG de mesa.',
    defaultLocale: 'root',
    locales: { root: { label: 'Português', lang: 'pt-BR' } },
    customCss: ['./src/theme.css'],
    head: [{ tag: 'style', content: `:root { --book-hero-art: url('${base}/d10.svg'); }` }],
    expressiveCode: { useThemedScrollbars: false, shiki: { langAlias: { grade: 'text' } } },
    components: { ThemeSelect: './src/DarkTheme.astro' },
    sidebar,
  })],
});
