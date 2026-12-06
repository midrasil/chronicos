import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import { prepareBook } from './scripts/book.mjs';

const { sidebar, rewriteLinks } = prepareBook();

export default defineConfig({
  trailingSlash: 'always',
  markdown: { processor: unified({ remarkPlugins: [rewriteLinks] }) },
  integrations: [starlight({
    title: 'Chronicos',
    favicon: '/favicon.svg',
    description: 'Livro de regras do Chronicos, um sistema genérico de RPG de mesa.',
    defaultLocale: 'root',
    locales: { root: { label: 'Português', lang: 'pt-BR' } },
    customCss: ['./src/theme.css'],
    expressiveCode: { useThemedScrollbars: false, shiki: { langAlias: { grade: 'text' } } },
    components: { ThemeSelect: './src/DarkTheme.astro' },
    sidebar,
  })],
});
