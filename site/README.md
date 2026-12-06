# Site do Chronicos

Livro de regras em português, feito com Astro e Starlight. Use Node.js 22.23.4 ou superior. Na raiz do repositório:

```sh
npm --prefix site ci
npm --prefix site run dev
```

Abra `http://localhost:4321/`. As fontes são `cofre/Readme.md`, `cofre/Regras/` e `cofre/Criação de Personagem/`; o `LICENSE.md` da raiz é exibido na página de licença. Reinicie o servidor após alterar esses arquivos. Não edite `site/src/generated/`: os arquivos são recriados a cada inicialização ou build.

Para testar a busca local, use a prévia da compilação: o índice é gerado no build.

```sh
npm --prefix site run build
npm --prefix site run check:links
npm --prefix site run preview
```

A prévia abre em `http://localhost:4321/`. O site estático fica em `site/dist/`.

## Publicar no GitHub Pages

1. Confirme que o plano do GitHub permite Pages para este repositório privado. O site publicado pode ser público, mesmo com o cofre privado.
2. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions** como fonte.
3. Em **Settings → Secrets and variables → Actions → Variables**, crie `PUBLISH_PAGES` com valor `true`.
4. Na branch `main`, rode o workflow **Site do Chronicos** na aba **Actions** ou aguarde o próximo push nessa branch.

O workflow valida os links e publica somente `site/dist/`. Para reproduzir localmente o caminho do Pages, execute em PowerShell antes de rodar o build, a verificação de links e a prévia:

```powershell
$env:CHRONICOS_SITE_URL = 'https://midrasil.github.io'
$env:CHRONICOS_BASE_PATH = '/chronicos'
```

Nesse modo, abra `http://localhost:4321/chronicos/`.
