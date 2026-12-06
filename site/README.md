# Site do Chronicos

Livro de regras em português, feito com Astro e Starlight. Use Node.js 22.23.4 ou superior. Na raiz do repositório:

```sh
npm --prefix site ci
npm --prefix site run dev
```

Abra `http://localhost:4321/`. As fontes são `Readme.md`, `Regras/` e `Criação de Personagem/`; `LICENSE.md` é exibido na página de licença. Reinicie o servidor após alterar esses arquivos. Não edite `site/src/generated/`: os arquivos são recriados a cada inicialização ou build.

Para testar a busca local, use a prévia da compilação: o índice é gerado no build.

```sh
npm --prefix site run build
npm --prefix site run check:links
npm --prefix site run preview
```

A prévia abre em `http://localhost:4321/`. O site estático fica em `site/dist/` e está preparado para ser servido na raiz de um domínio.
