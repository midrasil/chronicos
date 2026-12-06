# Gerar o livro de regras do Chronicos

O gerador lê a introdução, a criação de personagem e as regras em português de `cofre/`, junto da licença na raiz, na revisão Git escolhida. Também aceita revisões anteriores à migração. Ele verifica os links internos antes de exportar o PDF e indica a revisão de origem no sumário.

Com Python 3.10+ e Microsoft Edge instalados, execute na raiz do repositório:

```sh
python -m pip install markdown-it-py playwright
python tools/build-rulebook.py --ref origin/main
```

O resultado é `Chronicos - Livro de Regras.pdf` na raiz. Use `--out` para indicar outro caminho ou `--browser chrome` para usar o Google Chrome instalado no lugar do Edge.

## Gerar a wiki do Foundry

A atualização da wiki é feita no repositório [`chronicos-foundryvtt`](https://github.com/midrasil/chronicos-foundryvtt), separadamente da publicação do site. Com os dois repositórios clonados lado a lado, rode na raiz de `chronicos-foundryvtt`:

```sh
node tools/build-rules-wiki.mjs ../chronicos/cofre
node tools/build-rules-wiki.mjs ../chronicos/cofre --check
```

Revise os arquivos `module/wiki/rules-wiki.*.json` gerados e abra o PR nesse repositório.
