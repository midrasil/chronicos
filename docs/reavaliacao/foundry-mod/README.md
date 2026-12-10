# Mod de visualização da revisão

Módulo do Foundry (`chronicos-revisao`), somente leitura, para ver as decisões
da [reavaliação do personagem](../personagem.md) sem os Domínios e o quanto o
sistema Chronicos no Foundry está defasado em relação a elas. Ele não muda
regras, fichas nem dados do mundo.

## O que mostra

- **Defasagem do Foundry**: cada decisão, como o Foundry está hoje e os
  arquivos do sistema que mudam, com os estados *Defasado*, *Ausente*,
  *Remover* e *Em dia*. Os números do topo filtram a lista.
- **Prévia do personagem**: um personagem de jogador do mundo lido pelas
  regras revisadas (Resistências, Vontade em pontos, Ferido e Esgotado, as 22
  Perícias com o −2 do nível 0, especialidades e Domínios de arma, Maestrias
  novas das armas e o destino das condições ativas).
- **Decisões (sem Domínios)**: o texto de `personagem.md`, sem a seção H.

## Instalar no AstraDev

1. Copie a pasta `chronicos-revisao` para
   `C:\ServicesData\AstraDev\Data\modules\chronicos-revisao`.
2. Volte à tela inicial do Foundry (ou reinicie o serviço) para ele achar o
   módulo novo.
3. No mundo, em **Gerenciar Módulos**, ative *Chronicos — Revisão do
   personagem*.
4. Abra pelo botão **Revisão do Chronicos** na aba Configurações da barra
   lateral, por **Configurar Opções → Revisão do personagem**, ou com
   `game.modules.get("chronicos-revisao").api.abrir()`.

## Atualizar

- A lista de defasagem fica em `chronicos-revisao/scripts/defasagem.js`.
- O texto das decisões é gerado de `personagem.md`:

  ```sh
  node docs/reavaliacao/foundry-mod/gerar-decisoes.mjs
  ```
