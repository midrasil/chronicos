# Reavaliação do personagem

Registro das decisões da reavaliação das características do personagem. Nada
daqui está implementado: as regras do `cofre/` e o sistema Foundry só mudam
depois que todos os blocos forem discutidos.

## Direção

- O Chronicos deve ficar mais **dinâmico**. A referência ao D&D é sobre o ritmo
  do jogo, não sobre copiar suas regras.
- Visão do sistema: "E se Savage Worlds, Storyteller e D&D tivessem um filho?"
- Esta reavaliação monta a base. Depois virão classes ou Capacidades de
  personagem, no estilo Savage Worlds. As decisões de agora devem servir de
  vocabulário para elas, sem desenhá-las ainda.
- **Combate raro e significativo**: diferente do D&D, os combates acontecem
  em momentos específicos e importantes, por isso são rápidos e letais e
  deixam marcas. O dinamismo buscado é de ritmo de mesa, não de frequência de
  combate.
- **NPCs** passarão por uma reavaliação própria. Até lá, considere que eles
  **não têm o sistema de Capacidades**: nenhuma decisão daqui depende dele.

## Processo

1. Discutir um passo por vez; avançar só quando o Vitor encerrar o passo.
2. Registrar cada decisão neste arquivo.
3. Implementar só depois de discutir todos os blocos, com um PR por
   repositório.

## Roteiro

| Bloco | Passos | Estado |
| --- | --- | --- |
| A. Atributos | A1 Lista e peso · A2 Escala e dado · A3 Distribuição na criação · A4 Categorias e penalidades | fechado em 2026-12-07 |
| B. Perícias | B5 Lista e sobreposições · B6 Escala · B7 Perfis de criação · B8 Regras especiais | fechado em 2026-12-07 |
| C. Vida | C9 Trilha · C10 Gravidade do dano · C11 Trilha cheia · C12 Recuperação | fechado em 2026-12-07 |
| D. Vontade | D13 Trilha e usos · D14 Trilha cheia e Romper Limite · D15 Recuperação | fechado em 2026-12-07 |
| Maestrias | Revisão da lista de Maestrias, do Domínio de arma e dos custos · reavaliar as Propriedades de arma (ex.: Guarda) | fechado em 2026-12-08 |
| Condições | Estudo das condições do D&D 5e e do PF2e · proposta para as 19 condições do Chronicos, com efeitos diversos | fechado em 2026-12-08 |
| E. Motivações | E16 Ambição e Desejo | fechado em 2026-12-07 |
| F. Derivados e combate | F17 Iniciativa · F18 Movimentação e Tamanho · F19 Carga, Sobrecarga e Absorção · F20 Respostas ao ataque | fechado em 2026-12-08 |
| G. Progressão | G21 XP sem níveis e espaço para classes ou Capacidades | fechado em 2026-12-08 |
| H. Domínios e habilidades | Domínios desenhados carta por carta | substituído pelo bloco I em 2026-12-29 |
| I. Trunfos, Antecedentes e Desvantagens | Três listas no estilo do Savage Worlds, misturadas às Vantagens e Defeitos do Vampiro V5 | fechado em 2026-12-29; números a testar |
| Fechamento | Impacto no Foundry e micro etapas de implementação | — |

## Decisões

### A1. Lista e peso dos Atributos — fechado em 2026-12-07

- Ficam os **6 Atributos**, com os vínculos de Perícia e as descrições atuais.
  O desequilíbrio de funções entre eles é aceito.
- **Vigor** e **Determinação** são atributos-chave sem Perícias: regem a Vida e
  a Vontade, como a Constituição no D&D. O sistema de Vontade fica.
- **Lutar** e **Esquivar** usam Agilidade, porque o combate padrão é ágil.
  **Defender** usa Força, porque exige aguentar o impacto. É intencional.
- **Carisma** fica restrito ao social.
- A categoria **Espiritual** passa a se chamar **Mental**: as categorias são
  **Físico** e **Mental**.
- Entram duas **Reservas de resistência** padrão, descritas na página de
  Atributos e válidas para qualquer efeito:
  - **Resistência Física** = Vigor + Força ou Agilidade;
  - **Resistência Mental** = Determinação + Carisma ou Astúcia.

  O efeito que pede o teste define o segundo Atributo.
- Todo efeito com teste de resistência diz qual Resistência usa, com a notação
  **"Resistência Física (Agilidade)"** ou **"Resistência Mental (Carisma)"**.

### A2. Escala e dado — fechado em 2026-12-07

- Mantém Atributos de **1 a 5** (2 é a média de um adulto) e Perícias de
  **0 a 5**.
- Mantém a Reserva de **d10**, com Sucesso em **6 ou mais** e Sucesso extra
  por **par de 10**.
- Efeitos de Sucessos excedentes em combate (críticos, efeitos extras) ficam
  anotados para o bloco F.

### A3. Distribuição na criação — fechado em 2026-12-07

- Mantém o **conjunto único**: um Atributo em 4, dois em 3, dois em 2 e um
  em 1 (15 pontos).
- Mantém o **teto 4** na criação; o 5 só vem com XP.

### A4. Categorias e penalidades — fechado em 2026-12-07

- O Vitor não gosta das penalidades como redução fixa de dados (−1, −2) e
  quer pensar em outro modelo antes de decidir. Alternativas levantadas em
  2026-12-07: aumentar a Dificuldade, sucesso em 7+ na categoria afetada,
  Desvantagem binária (não acumula), dados de complicação e condições que
  restringem opções em vez de tirar dados.
- Esclarecimento do Vitor: o problema não é o −X em si, e sim o **exagero**:
  quase toda condição negativa e quase todo bônus viram ± dados. As
  penalidades **devem continuar acumulando**, e o personagem fraco num aspecto
  sofrer mais nele é esperado. Direção: diversificar os tipos de efeito e
  reservar ± dados para poucas famílias.
- Princípio (2026-12-07): **cada condição tem um efeito próprio**, e duas
  condições não fazem a mesma coisa. Hoje Abalado, Envenenado e Medo juntos
  dão pelo menos −5 dados, todos pelo mesmo caminho. Exemplos do Vitor (não
  literais): Abalado = −2 dados em testes Físicos; Envenenado = 1 dano
  superficial de Vontade sempre que fizer X; Medo = não pode encerrar o Turno
  mais perto da fonte do medo.
- Refinamento: condições diferentes **podem** dar ± dados, desde que o motivo
  justifique e haja **diversidade de alvo e de efeito**: −X em Físico, −X em
  Mental, −X num Atributo específico (ex.: Vigor), não poder se mover, não
  poder usar Vontade para rerrolar etc. Vale para condições **negativas e
  positivas**. Inspiração a estudar: condições do D&D 5e e do Pathfinder 2e
  (e, no futuro, habilidades).
- As **Resistências sofrem as penalidades da própria categoria**, como qualquer
  outra rolagem.
- A revisão condição por condição vai para o passo **Condições**, depois do
  bloco D.

### B5. Lista e sobreposições — fechado em 2026-12-07

- **Dirigir** e **Pilotar** viram uma só Perícia, **Pilotar**, para qualquer
  veículo, sem escolha de veículos ou tipos por ponto. **Cavalgar** fica.
- **Conhecimento Geral**, **Erudição**, **Ocultismo** e **Pesquisar** ficam.
- **Mentir** e **Persuadir** ficam.
- **Navegar** sai; orientar-se e traçar rotas passa para **Sobrevivência**.
- O núcleo passa de 24 para **22 Perícias**.

### B6. Escala das Perícias — fechado em 2026-12-07

- Perícia em **0** (sem treino): **−2 dados** na rolagem, em qualquer
  Perícia (Reserva mínima de 1 dado continua).
- **Especialidades** (substituem o antigo Conhecimento Específico):
  - O personagem ganha **uma especialidade ao chegar a 4** na Perícia e
    **outra ao chegar a 5**. Não se compram especialidades com XP.
  - Uma especialidade é um recorte específico da Perícia, escrito pelo jogador
    e aprovado pelo Narrador (ex.: Erudição (história antiga), Persuadir
    (negociação)).
  - Só **uma** especialidade vale por rolagem.
  - **Efeito:** quando a especialidade se aplica, o personagem pode usar a
    **rerrolagem da Vontade (até 3 dados) sem gastar Vontade**, **uma vez por
    cena** para cada especialidade. A especialidade não tem nível.
  - **Lutar, Atirar e Arremessar** não têm especialidades: dão o **Domínio
    de uma arma** (ver Maestria abaixo).
- **Maestria** (decidido em 2026-12-07, depois de discutir alternativas):
  fica o modelo atual. A **arma tem a sua Maestria**, que junto com as
  Propriedades é o que diferencia as armas, já que elas não têm dados de dano.
  Lutar, Atirar e Arremessar continuam Perícias. O personagem ganha o
  **Domínio de uma arma específica** ao chegar ao nível **4** e de **outra**
  ao chegar ao **5** de cada uma dessas Perícias. Não há Domínio comprado com
  XP. A lista de Maestrias ainda será revista no
  passo Maestrias.
- Descartadas: Maestria do personagem aplicada a qualquer arma; proficiência
  por arma ou por família no lugar de Lutar, Atirar e Arremessar.

### B7. Perfis de criação — fechado em 2026-12-07

- Mantêm-se os **três perfis atuais**, que valem exatamente **90 XP** cada
  pelo custo de Perícia (novo nível × 3):
  - Generalista: um 3, seis 2, seis 1;
  - Equilibrado: dois 3, quatro 2, seis 1;
  - Especialista: um 4, dois 3, dois 2, dois 1.
- Os perfis são equilibrados pelo **custo em XP**, não pela soma de pontos.
- Só o Especialista começa com um 4 e, portanto, com uma especialidade ou um
  Domínio de arma.

### B8. Regras especiais — fechado em 2026-12-07

- **Ler Pessoas** não é regra especial: notar mentiras e intenções
  escondidas é simplesmente uso de **Perceber**. A seção própria vira parte
  da descrição da Perícia.
- Intimidar e Persuadir contra personagens **não** usam Resistência Mental
  (proposta recusada).
- **Idiomas**: mantém um idioma adicional por Nível em Erudição.
- **Perícias por cenário**: mantém; ajustar o exemplo, que cita Dirigir e
  Pilotar, para a Perícia única Pilotar.

### C9. Trilha de Vida — fechado em 2026-12-07

- Mantém **3 + Vigor** espaços, sem crescimento por XP. Vida extra virá no
  futuro pelas habilidades (classes ou Capacidades de personagem).

### C10. Gravidade do dano — fechado em 2026-12-07

- Mantém a regra atual: dano **agravado por padrão**, superficial só quando a
  fonte indicar; a **Absorção** converte agravado em superficial; Tipo de Dano
  separado da gravidade. Motivo: combates são raros e significativos e devem
  deixar marcas.

### C11. Trilha de Vida cheia — fechado em 2026-12-07

- **Trilha cheia não dá penalidade.** Sai o Debilitado por Vida cheia. O
  personagem fica **Ferido**, um estado sem efeito próprio (como o *Bloodied*
  do D&D) que outras regras usam como gatilho: Maestrias, habilidades
  futuras, reação de NPCs. O Narrador pode anunciar "está Ferido" sem revelar
  números.
- Mantém: com a trilha cheia, cada dano a mais converte 1 superficial em
  agravado; com a trilha toda agravada, o personagem fica **Incapacitado**.
- **Beira da morte** (nova): o personagem Incapacitado fica **Morrendo**.
  - **Teste de morte** no início de cada Turno dele: **1d10 puro** (sem
    atributo), sucesso em **5 ou mais**. **3 sucessos** estabilizam e
    **3 falhas** matam. **10 natural** estabiliza na hora; **1 natural** conta
    2 falhas.
  - **Vontade:** sofrer 1 dano de Vontade dá **1 sucesso**, uma vez por teste;
    com a trilha de Vontade cheia, paga com Romper Limite.
  - **Dano enquanto morre:** cada dano sofrido conta 1 falha.
  - **Aliados não estabilizam** no núcleo. Isso virá depois, por habilidades ou
    Consumíveis.
  - **Estável:** continua Incapacitado até receber Tratamento, mas não morre.
  - Sem Vontade, a chance de morrer é de cerca de 34%.

### C12. Recuperação da Vida — fechado em 2026-12-07

- **Descanso Prolongado** recupera **todo o dano superficial de Vida** (antes:
  quantidade igual ao Vigor). **Provisório:** o Vitor vai testar em jogo e
  ajustar se não funcionar.
- **Tratamento** continua como único caminho para o dano agravado (Astúcia +
  Curar, um por dia, com material de cura).
- **Instalações Adequadas**: o texto deve deixar claro que é um **local
  especializado**, como o curandeiro da vila, um médico ou um hospital, e não
  só um hospital.
- Cura em combate e tratamento sem alguém com Curar ficam para habilidades e
  Consumíveis futuros.

### D13–D15. Vontade como recurso — fechado em 2026-12-07; reaberto e fechado de novo em 2026-12-08 (gasto e empréstimo)

Decisões do Vitor (2026-12-07), que valem para todo o bloco D e para o E:

- A **Vontade vira um recurso simples** de pontos, que todo personagem tem:
  **3 + Determinação** pontos. Usar Vontade gasta pontos.
- Acabam as **duas gravidades** de Vontade e a **conversão** de superficial em
  agravado.
- **Romper Limite deixa de existir.**
- **Descanso Prolongado devolve todos os pontos.**
- **Desejo e Ambição não recuperam Vontade** nem dão qualquer compensação
  mecânica.

- **Não existem efeitos que causem dano à Vontade.** Como no D&D, efeitos
  causam dano direto (Vida) ou condições.
- Some a penalidade de Vontade cheia (−2 Mental).
- **Uso padrão:** 1 ponto para rerrolar até 3 dados. Também: especialidade
  (rerrolagem grátis, uma vez por cena) e teste de morte (1 ponto = 1
  sucesso).
- **Com 0 pontos**, o personagem não pode usar Vontade.
- **Ignorar Penalidades Físicas sai** como uso de Vontade.
- **Esgotado:** com 0 pontos de Vontade, o personagem fica Esgotado, estado
  sem efeito próprio (como o Ferido), usado como gatilho por habilidades de
  personagens e NPCs.
- **Exaustão** (nova condição, adaptada da Exaustão do D&D 2024):
  - acumulável em níveis; o personagem **morre no nível 6**;
  - **−1 dado em todas as Reservas por nível** (mínimo de 1 dado);
  - **−1 quadrado de Movimentação por nível**;
  - o **Descanso Prolongado remove 1 nível**;
  - o personagem **Esgotado** pode usar Vontade **ganhando 1 nível de
    Exaustão** no lugar do ponto (substitui o Romper Limite);
  - outras fontes também dão Exaustão (marcha forçada, noite sem dormir,
    fome, efeitos de criaturas);
  - **não vale no teste de morte**, que é um teste especial e não conta para o
    resto das regras.
- **D14** (trilha cheia e Romper Limite) e **D15** (recuperação) ficam
  resolvidos por estas decisões: não há trilha cheia nem Romper Limite, e a
  Vontade só se recupera no Descanso Prolongado.

#### Reabertura do bloco D (2026-12-08): gasto e empréstimo

- A Vontade tem duas formas de uso:
  - **Gastar**: efeitos **instantâneos** (ex.: rerrolagem). O ponto só volta
    no Descanso Prolongado.
  - **Emprestar**: efeitos **que duram** (ex.: Adrenalina, posturas, auras). O
    ponto fica **travado** enquanto o efeito existe e **volta** quando ele
    termina; todo empréstimo termina no máximo no fim da Cena.
- Cada ponto da trilha tem três estados: **disponível**, **travado** e
  **gasto**.
- **Esgotado** vale quando não há **nenhum ponto disponível** (travados
  contam como indisponíveis).
- **Exaustão** serve só para **gastar**: o personagem Esgotado não pode
  emprestar usando Exaustão.
- **Sem recuperação de Vontade durante a sessão**: o empréstimo resolve a
  preocupação de inflar a Vontade (descartada a ideia do par de 10). Como os
  combates são raros, a Vontade funciona quase como recurso por combate. O
  Vitor vai **testar em jogo** sem recuperação; habilidades de recuperação por
  Domínio ou um Descanso Curto ficam como alternativas se os testes pedirem.

### E16. Ambição e Desejo — fechado em 2026-12-07

- Ambição e Desejo viram **guias** do personagem para o jogador e o Narrador,
  **sem efeito mecânico**.
- **Ambição:** o objetivo final do personagem na campanha, ou ao menos no arco
  da campanha.
- **Desejo:** o próximo passo, o que ele quer fazer em seguida. Exemplo do
  Vitor: Ambição "encontrar o homem que matou meu irmão"; Desejo "encontrar o
  ferreiro que forjou a faca que o matou, para rastrear o assassino".

### Maestrias — fechado em 2026-12-08

Pesquisa de apoio: `docs/reavaliacao/pesquisa-maestrias.md`. Processo:
primeiro definir nome e efeito de cada Maestria, candidato por candidato, sem
armas; depois uma passada única de distribuição nas armas, com justificativa
marcial para cada uma, revisada pelo Vitor.

- **Golpe Crítico**: vencer um Ataque com **pelo menos um par de
  10**. É o gatilho padrão das Maestrias de crítico.
- **Distribuição nas armas segue a lógica marcial real.** Ex.: Varredura é
  de armas pensadas para enfrentar vários oponentes (montante, espadas
  grandes como a Zweihänder), não de machados, que são mais ferramentas.
- **Tamanho da lista:** cerca de 10 a 12 Maestrias para as ~25 armas do
  catálogo; várias armas podem compartilhar a mesma Maestria.
- **Nenhuma Maestria exige abrir mão de dano** (Margem ou Dano da arma) para
  aplicar seu efeito.
- **Critério de dano das Maestrias:** efeito **frequente** (ex.: ao perder um
  Ataque) causa **dano superficial**; efeito **raro** (Golpe Crítico) causa o
  **dano padrão**.
- **Varredura** (em inglês, *Cleave*; reformulada): no Golpe Crítico, o alvo sofre o dano normal e
  uma criatura **adjacente** a ele, ao alcance da arma, sofre o **Dano da
  arma**, sem rolagem, com a gravidade padrão (agravado, salvo indicação da
  fonte).
- **Raspão** (*Graze*; mantida, ajustada): quando o personagem é o
  **atacante** e **perde** o Confronto, o alvo sofre o **Dano da arma
  inteiro** como **dano superficial**. Não vale quando o personagem é o
  defensor. Não vale se o atacante não obteve nenhum Sucesso. O empate segue
  a regra geral. Distribuição em outras armas fica para depois.
- **Empurrar** (*Push*; nova, separada do Deslocar): ao vencer um Ataque,
  empurra o alvo **2 quadrados em linha reta**, para longe do atacante,
  respeitando os limites de Tamanho.
- **Deslocar** (mantida): ao vencer um Ataque, move o alvo **1 quadrado em
  qualquer direção**, inclusive para perto, respeitando os limites de
  Tamanho.
- **Perfurar** (reformulada, inspirada no grupo Picareta do Pathfinder): no
  **Golpe Crítico**, o ataque ignora uma quantidade da **Absorção total**
  (Absorção base + armadura) do alvo igual ao **Dano da arma**. As
  **Resistências não** são ignoradas. Sai a redução de 1 ponto em toda
  vitória.
- **Letal** (reformulada): ao vencer um Ataque, **cada 10** na rolagem do
  atacante soma **+1 de dano**, sem precisar de par. Sai o "Dano da arma por
  par de 10".
- **Entravar** (antes Debilitante (Lento); reformulada): ao vencer
  um Ataque, **sem abrir mão do dano**, o alvo recebe uma condição que
  **reduz a Movimentação** (nome a definir no passo Condições, ex.: Manco,
  Debilitado ou o atual Lento) **até o fim do próximo Turno do alvo**.
- **Desequilibrar** (antes Debilitante (Abalado), depois Abalar; reformulada): ao vencer um
  Ataque, sem custo, o alvo fica **Desprevenido** até o fim do próximo Turno
  dele (antes aplicava Abalado, removido no F20).
- **Embalo** (*Vex*; reformulada): ao vencer um Ataque **iniciado pelo
  personagem**, o próximo Ataque que ele iniciar contra o **mesmo alvo**, até
  o fim do seu próximo Turno, recebe **+2 dados**, valor fixo e sem acúmulo.
  Responder a um ataque não ativa nem consome o Embalo. Descartados: o
  acúmulo (difícil de balancear) e a Pressão (impedir Esquiva), que à
  distância deixava o alvo sem resposta.
- **Novas Maestrias escolhidas** (lista final com 11): **Derrubar** e
  **Aparar**. O **Executar** entrou e foi removido. Descartados os demais
  candidatos novos (inclusive Sangrar).
- **Derrubar** (nova; Maestria que aprimora Manobra): com a arma dominada, a
  **Manobra Derrubar** usa a **Reserva de ataque da arma** no lugar de Força +
  Atletismo, o **empate derruba**, e ao derrubar o alvo sofre o **Dano da
  arma como dano superficial**.
- **Aparar** (nova): com a arma dominada (corpo a corpo), o personagem pode
  **Defender sem escudo**, usando a **Reserva de ataque da arma** (a mesma do
  Derrubar), **sem Proteção** nem outro bônus. A Maestria só habilita a
  defesa.
- **Executar**: definida (contra alvo Ferido, somava o Dano da arma mais uma
  vez) e depois **removida** por ser forte demais. A lista fica com **11
  Maestrias**.

#### Distribuição nas armas — aprovada em 2026-12-07

| Arma | Maestria | Justificativa marcial |
| --- | --- | --- |
| Adaga | Letal | estocada curta em ponto vital, nas frestas |
| Espada Curta | Embalo | estocadas curtas e seguidas, pressão constante (gládio) |
| Machadinha | Entravar | golpe baixo nas pernas, o gancho que trava o avanço |
| Porrete | Desequilibrar | pancada que atordoa |
| Lança Curta | Letal | estocada precisa em ponto vital |
| Cimitarra | Aparar | sabre de corte com guarda e defesa ativa |
| Espada Longa | Aparar | o aparar é o centro dos tratados de espada longa (Liechtenauer, Fiore) |
| Maça | Perfurar | arma feita para vencer armadura |
| Martelo de Guerra | Perfurar | bico e martelo contra placas |
| Mangual | Derrubar | a corrente enrola e derruba (Pathfinder: Mangual) |
| Machado de Batalha | Deslocar | o gancho do machado puxa escudo e oponente |
| Montante | Varredura | o montante ibérico foi pensado contra vários oponentes |
| Machado Grande | Raspão | o peso do golpe machuca mesmo quando é bloqueado |
| Malho | Raspão | a massa que machuca mesmo quando é bloqueada |
| Clava Massiva | Empurrar | o impacto que arremessa (Pathfinder: Clava) |
| Porrete com Espinhos | Raspão | os espinhos ferem mesmo de raspão |
| Alabarda | Derrubar | o gancho da haste derruba cavaleiros e infantes |
| Bordão | Varredura | Silver e Swetnam: o bastão longo contra vários |
| Chicote | Deslocar | o chicote laça e puxa |
| Lança | Empurrar | a lança longa mantém o inimigo à distância |
| Arco Curto | Embalo | disparos rápidos e seguidos |
| Arco Longo | Letal | o tiro preciso de longe |
| Besta | Perfurar | o virote atravessa armadura |
| Funda | Desequilibrar | a pedra que atordoa (Pathfinder: Funda) |
| Dardo | Entravar | arremessos que atrasam o avanço |

Cada Maestria aparece em 2 armas, exceto Perfurar, Letal e Raspão (3).

#### Propriedades de arma — fechado em 2026-12-08

- Mantêm-se: Pesado, Flexível, Duas mãos, Acoplada, Arremesso, Versátil,
  Munição, Manobra (X), Investida e **Não letal** (o −2 dados para causar
  agravado é justificado).
- **Leve** continua sem efeito próprio, como preparação para a luta com duas
  armas, que virá com feats ou classes. Até lá, vale a base atual: o
  personagem empunha uma arma em cada mão e escolhe qual usar a cada Ataque.
- **Guarda é removida** (sai da Espada Curta, da Cimitarra e do Montante).
- **Recarga**: o texto deve dizer explicitamente que, depois de disparar, a
  arma **não pode ser usada para Aceitar o Confronto** até a próxima Rodada.
  É a compensação da Besta ser a arma à distância de maior dano.

### Condições — fechado em 2026-12-08

Pesquisa de apoio: `docs/reavaliacao/pesquisa-condicoes.md`. Ordem: primeiro
as condições que se repetem, depois as afetadas por decisões anteriores, por
fim as lacunas (sentidos, controle, atributo específico).

- **Padrão das condições acumuláveis:** em Cena Tática, perdem **1 acúmulo
  por Turno**, salvo indicação contrário da própria condição. Fora de Cenas
  Táticas, acúmulos raramente importam. (Noção de design; não precisa virar
  texto de regra.)

- **Abalado é removido** (decisão de 2026-12-08, no F20). A "guarda aberta"
  passa a ser a condição **Desprevenido**: **−2 dados em qualquer resposta a
  um Confronto** (Aceitar, Esquivar ou Defender). É aplicada pelo flanqueio e
  pela Maestria Desequilibrar (até o fim do próximo Turno do alvo).
- **Debilitado** fica como a condição de **−2 dados em rolagens Físicas**
  (fontes a definir, já que a Vida cheia não a aplica mais).
- **Nauseado** (nova): a cada Turno, o personagem usa a
  **Ação ou a Movimentação, não as duas**.
- **Envenenado** deixa de ter efeito fixo: vira o rótulo de quem está sob um
  **veneno**, e **cada veneno define o próprio efeito** (ex.: "Veneno 3"
  causa dano por Turno como o Sangrando, outro aplica Nauseado ou Debilitado).
- **Prejudicado e Rebote das Drogas: adiados.** O Prejudicado só existe como
  rebote das Drogas do corpo. O Rebote das Drogas (corpo e mente) será
  repensado no futuro; a ideia de trocá-lo por Exaustão (metade do Grau) foi
  levantada, mas não decidida.
- **Medo** (reformulada, acumulável): **−X dados nas rolagens contra a fonte**
  do medo, com X = acúmulos de Medo, e **não pode se aproximar** dela. Perde 1
  acúmulo por Turno.
- **Apavorado** (nova): o personagem **gasta o Turno fugindo** da fonte, como
  o Fugindo do Pathfinder. O Medo tem **máximo de 5 acúmulos**; um novo
  acúmulo além do 5º aplica **Apavorado**, que dura **até o fim do próximo Turno** do personagem. A Ação e a
  Movimentação só podem ser usadas para se afastar da fonte.
- **Testes para encerrar condições** (regra geral): no fim de cada Turno, o
  personagem pode rolar a **Resistência que a fonte indicar**, contra
  **Dificuldade 2**; se passar, a condição termina. Sem indicação, vale
  Resistência Física para condições do corpo e Resistência Mental para as da
  mente. A condição pode dizer que não permite teste (ex.: Incapacitado).
  Para o Medo: **Resistência Mental (Carisma)**.
- **Caído** (reformulada): rasteja; levantar custa metade da Movimentação;
  ataques corpo a corpo contra ele **+2 dados**, à distância **−2 dados**. Sai
  o −2 em todas as próprias Reservas. No lugar, **golpe sem apoio**: os ataques
  corpo a corpo do personagem caído **não somam a Margem** ao dano, só o Dano
  da arma.
- **Agarrado**: mantém-se como está (Movimentação 0, arrasto, −2 dados para
  atacar quem não o agarra, escapar com a Ação).
- **Escada de condições acumuláveis** (padrão): **máximo de 5 acúmulos**; um
  novo acúmulo além do 5º aplica a condição seguinte da escada e os acúmulos
  **voltam a 0**. Toda fonte acumula e só diz **quantos acúmulos** aplica.
- **Lento** (reformulada, acumulável): **−1 de Movimentação por acúmulo**,
  máximo 5; o 6º acúmulo aplica **Atordoado**. É a condição aplicada pela
  Maestria Entravar.
- **Lúcido**: o próximo uso de Vontade **não gasta ponto de Vontade** (só
  ajuste de texto).
- **Obstinado é removido** (rever a Droga Fúria Negra, que o aplica).
- **Anestesiado**: ignora as penalidades do **Debilitado** e da **Exaustão**.
- **Mirando**: mantém-se (+2 dados por acúmulo no próximo Ataque à distância,
  máximo igual à Astúcia). É a única Manobra própria do combate à distância e
  exige gastar Ações parado; o limite próprio é exceção à escada de 5.
- Mantêm-se: **Debilitado** (fontes: venenos, doenças, efeitos) e
  **Atordoado**.
- **Paralisado** e **Incapacitado** mantêm-se e contam como **alvo sem
  resposta** quando atacados (o Incapacitado ligado ao Morrendo).
- **Instável vira Confuso**: no início do Turno, rola 1 dado; sem Sucesso,
  usa a Ação para atacar a criatura mais próxima, aliada ou inimiga.
- **Sangrando** entra na escada: até 5 acúmulos, dano superficial igual aos
  acúmulos no fim do Turno. Um acúmulo além do 5º aplica **Hemorragia**, que
  dura até o fim do próximo Turno do personagem: nesse momento ele perde a
  Hemorragia e sofre os **5 acúmulos como dano agravado**, e os acúmulos de
  Sangrando **zeram** (decisão de jogabilidade: quem sofre a Hemorragia
  provavelmente cai).
- **Ofuscado** (acumulável): **−1 dado por acúmulo** nas rolagens que dependem
  de ver (atacar, responder a um Ataque, Perceber pela visão), até 5. O 6º
  acúmulo aplica **Cego**.
- **Cego** (nova): até o fim do próximo Turno (ou o que a fonte indicar), só
  pode atacar criaturas **adjacentes**, com **−5 dados**; falha em Perceber pela
  visão; ataques contra ele recebem **+2 dados**.
- **Como escrever as escadas:** a evolução fica na descrição da condição
  **base** (Sangrando, Medo, Lento, Ofuscado), que explica o que acontece no 6º
  acúmulo e o que ocorre com os acúmulos depois. A condição do topo
  (Hemorragia, Apavorado, Atordoado, Cego) descreve só o próprio efeito e pode
  ser aplicada diretamente por uma fonte.
- **Enfraquecido (Atributo)** (nova, acumulável): **−1 dado por acúmulo** nas
  rolagens que usem o Atributo indicado (ex.: Enfraquecido (Força)), até 5.
  Não tem condição seguinte no 6º acúmulo.
- Ficam **fora do núcleo**: Enfeitiçado, Surdo e Fascinado (cenários e
  Capacidades podem criá-las).

### F17. Iniciativa — fechado em 2026-12-08

- Mantém-se como está: Reserva de **Astúcia + Determinação** no início da
  Cena, ordem fixa do maior para o menor número de Sucessos e as regras
  atuais de empate.

### F18. Movimentação e Tamanho — fechado em 2026-12-08

- **Sem ataque de oportunidade no núcleo.** Proteger aliados e punir quem
  sai do alcance fica para habilidades futuras (ex.: uma linha de defensor),
  como o texto de Movimentação já prevê.
- Mantêm-se: Movimentação base 6, Movimentação Especial, Correr e as regras
  de Tamanho.
- Ajuste de texto: **Terreno Difícil dobra o custo** do deslocamento
  (normal 1 → 2; Movimentação Especial 2 → 4), em vez de "os custos se
  somam".

### F19. Carga, Sobrecarga e Absorção — fechado em 2026-12-08

- Mantêm-se a **Carga** (5 + Força, Mochila +2) e a **Absorção** (base +
  armadura).
- **Sobrecarga vira uma condição** própria: **Movimentação base pela metade**,
  **não pode Correr nem Esquivar**. Sai o −2 dados Físicos. Acima do dobro da
  Carga máxima, o personagem não se move carregando tudo.

### F20. Respostas ao ataque — fechado em 2026-12-08

- Mantém-se a estrutura: **Aceitar o Confronto**, **Defender** e **Esquivar**,
  com a tabela atual de resultados e o **alvo sem resposta** (1 Sucesso).
- Incorporar as decisões anteriores: Aparar (Defender sem escudo com a Maestria),
  Sobrecarga (não pode Esquivar), Caído (golpe sem apoio), Paralisado e
  Incapacitado como alvo sem resposta.
- O **Golpe Crítico vale também para quem revida** ao Aceitar o Confronto.
- **Vantagem Numérica sai.** No lugar, **Flanqueado**: o alvo está flanqueado
  quando dois inimigos que o ameaçam corpo a corpo estão em **lados opostos**
  dele; enquanto isso, fica **Desprevenido** contra os ataques corpo a corpo
  deles.

### G21. Progressão — fechado em 2026-12-08

- Mantém-se a sugestão de **XP por sessão** (2, ou 1 a 3).
- Mantêm-se os custos: **Atributo = novo nível × 5 XP**; **Perícia = novo
  nível × 3 XP**.
- Sai a linha **Domínio de arma: 3 XP** (o Domínio vem nos níveis 4 e 5).
- O ritmo de XP será revisto quando as **habilidades** entrarem.
- Direção para as habilidades: o Vitor quer se basear no sistema de
  **classes, domínios e cartas do Daggerheart** (pesquisa em
  `docs/reavaliacao/pesquisa-daggerheart.md`). Patamares de XP ficaram como
  ideia possível.
- **Habilidades por domínios** (substituídas pelo bloco I em 2026-12-29; discussão de 2026-12-08): sem limite de mão e
  sem custo de troca. Domínios no estilo das Disciplinas do V5, com nível de
  **1 a 5** e uma habilidade escolhida por nível. Talvez **sem classes**: o
  personagem começa com **1 ou 2 domínios** e paga um custo extra em XP para
  **entrar** num domínio novo; depois, cada nível custa **novo nível × 5 XP**
  (como as Disciplinas do V5), igual aos domínios que já tinha.
  - **Nome:** fica **Domínio** (palavra comum; **Vertente** como reserva).
  - **Criação:** conjunto fixo, como no Vampiro: **um Domínio no nível 2 e
    outro no nível 1** (três habilidades). Substitui os perfis Focado e
    Versátil.
  - **Entrar num Domínio novo** depois da criação: **15 XP** pelo nível 1;
    depois, custo normal.
  - **Sem amálgamas** (habilidades que exigem dois Domínios), pelo menos por
    enquanto.
  - **Especialidades e Maestrias continuam separadas** dos Domínios.
  - **O jogo precisa funcionar sem os Domínios.** Eles são uma camada a mais:
    uma sessão deve rodar bem só com Atributos, Perícias, Maestrias e
    especialidades.
  - **Conteúdo:** os Domínios do núcleo serão desenhados um a um, habilidade
    por habilidade, usando como base os domínios do Daggerheart e os poderes
    das Disciplinas do Vampiro V5, mesclados.

### H. Domínios e habilidades — substituído em 2026-12-29

> Os Domínios saíram do sistema. As cartas do Marcial e da Fúria viraram
> Trunfos no bloco I. O texto abaixo fica como registro.

- **Base:** principalmente o **Daggerheart**, além de Pathfinder 2e remaster,
  D&D 5e/2024 e, como inspiração, o Vampiro (reforçado em 2026-12-09).
- **Mantidas as cartas com nível** (2026-12-09): a ideia de lista livre sem
  nível e a "técnica de mestre" foram discutidas e descartadas.
- **Cartas por nível** (revisto em 2026-12-09, no estilo do domínio Blade do
  Daggerheart): **4 no nível 1, 3 no 2, 3 no 3, 2 no 4 e 2 no 5**, total de
  **14 cartas por Domínio**. A cada nível, o personagem escolhe uma carta do
  seu nível **ou de nível menor** (confirmado: ao subir do nível 2 para o 3,
  pode pegar uma carta de nível 3, 2 ou 1). As 10 cartas já feitas do
  Marcial serão redistribuídas nesse formato, com ajustes de força.

#### Domínio Marcial

- **Nome:** Marcial (sorteado entre Marcial e Guerra).
- **Escopo:** **técnica marcial**, como o guerreiro do D&D. Força bruta e
  fúria ficam para um futuro Domínio no estilo bárbaro.
- Pesquisa de apoio: `docs/reavaliacao/pesquisa-dominio-marcial.md`.
- **Habilidade × Maestria**: a **Maestria** é o efeito **constante e mais
  leve**, preso a uma arma; a **Habilidade** é o efeito **pontual e mais
  forte**, com qualquer arma, limitado por Cena, Vontade ou usos. Por isso
  podem conviver efeitos parecidos.
- **Princípio de custos das habilidades** (em discussão): cada habilidade usa
  um tipo de custo, para não inflar a Vontade: **passiva**, **custo em ação**
  (Ação ou Movimentação, como no Pathfinder), **usos por Descanso
  Prolongado**, **gasto de Vontade** ou **empréstimo de Vontade**. Pode
  combinar: **uma vez por Cena grátis, depois 1 Vontade por uso** (ex.:
  Investida Súbita).
- **Adrenalina** (regra geral nova): espaços extras à frente da trilha de
  Vida; todo dano a preenche primeiro; não acumula (fica o maior valor); some
  no fim da Cena; não conta para Ferido nem para a trilha cheia. Na interface,
  a trilha ganha outra cor (decisão de front-end, para depois).
- **Nível 1 — Aguentar Firme** (fechada em 2026-12-08). Texto:
  > **Aguentar Firme** — *Marcial 1 · empréstimo de 1 Vontade · uma vez por
  > Cena · não gasta a Ação*. Durante o seu Turno, você pode emprestar 1 ponto
  > de Vontade para ganhar **Adrenalina** igual ao seu Vigor. O ponto fica
  > travado enquanto a Adrenalina durar e volta a ficar disponível quando ela
  > terminar. Durante o seu Turno, você pode encerrar a Adrenalina a qualquer
  > momento para recuperar o ponto de Vontade.
- **Nível 1 — Investida Súbita** (fechada em 2026-12-08):
  > **Investida Súbita** — *Marcial 1 · uma vez por Cena; depois, 1 Vontade
  > por uso*. Quando você usa a Ação para Correr e termina o deslocamento
  > adjacente a um inimigo, você pode fazer um Ataque corpo a corpo contra
  > ele, com arma ou desarmado. Depois do primeiro uso na Cena, você pode
  > gastar 1 ponto de Vontade para usá-la de novo.

- **Nível 1 — Golpe Derrubador** (fechada em 2026-12-08):
  > **Golpe Derrubador** — *Marcial 1 · Golpe · sem limite de usos*. Com a Ação, você faz um Ataque corpo a corpo. Se
  > vencer, o alvo faz um teste de Resistência Física (Agilidade), com
  > Dificuldade igual aos Sucessos do seu Ataque. Se falhar, fica Caído.
  > Respeita os requisitos da Manobra Derrubar, como o limite de Tamanho.
- **Nível 1 — Golpe Desarmante** (fechada em 2026-12-08):
  > **Golpe Desarmante** — *Marcial 1 · Golpe · sem limite de usos*. Com a Ação, você faz um Ataque corpo a corpo. Se
  > vencer, o alvo faz um teste de Resistência Física (Força), com
  > Dificuldade igual aos Sucessos do seu Ataque. Se falhar, larga um item
  > que empunha. Respeita os requisitos da Manobra Desarmar.
- **Nível 3 — Golpe Agarrador** (subiu do nível 1 com reforço, 2026-12-09):
  > **Golpe Agarrador** — *Marcial 3 · Golpe · sem limite de usos*. Com a
  > Ação, tendo uma mão livre, você faz um Ataque corpo a corpo. Se vencer,
  > o alvo faz um teste de Resistência Física (Força), com Dificuldade igual
  > aos Sucessos do seu Ataque. Se falhar, fica Agarrado por você e, enquanto
  > estiver Agarrado, também fica **Desprevenido**. Respeita os requisitos da
  > Manobra Agarrar.
- **Golpes** (regra das habilidades de ataque, como no Pathfinder): são
  Ataques especiais **declarados com a Ação**, e não efeitos que surgem depois
  de vencer. Cada Ataque é **um único Golpe**, então nunca se combinam dois
  Golpes no mesmo Ataque. Golpes só valem em Ataques que o personagem inicia.
  **Golpes não têm limite de usos nem custo de Vontade**: o custo é a Ação, a
  necessidade de vencer o Ataque e o teste de resistência do alvo.
- **Padrão de resistência contra habilidades ligadas a um Ataque**: a
  Dificuldade é igual aos **Sucessos do Ataque** vencido (quanto melhor o
  golpe, mais difícil resistir).
- **Critério de nível do Marcial** (2026-12-08): **1** técnicas básicas com
  um efeito simples (Golpes de Manobra, investida, fôlego); **2** técnicas de
  grupo e tática (afetam aliados ou o campo); **3** técnicas reativas (mudam
  as respostas ao Ataque); **4** vários alvos ou efeitos combinados; **5**
  técnicas de assinatura, poucas e decisivas. Opções do mesmo nível têm força
  parecida.
- **Distribuição no formato 4-3-3-2-2** (2026-12-09): **nível 1** Aguentar
  Firme, Investida Súbita, Golpe Derrubador e Golpe Desarmante; **nível 2**
  Golpe Distrativo, Provocação e Ordem de Avanço; **nível 3** Golpe
  Agarrador, Comando de Batalha e Encorajar (com reforço); **nível 4** Redemoinho e Ataque
  Duplo; **nível 5** Inquebrável e Surto de Ação. O Golpe Empurrão fica de fora por ora.
- **Manobras do Mestre de Batalha pelos níveis** (plano, revisto pelo
  critério): nível 2 com Golpe Distrativo e Ataque Provocador; nível 3 com
  Contra-ataque, Passos Evasivos e Finta; nível 4 com Varredor e Troca de
  Posição; Avaliação Tática a encaixar.
- **Adrenalina vira condição com valor** (ex.: "Adrenalina 3"): o dano reduz
  primeiro o valor; termina em 0 ou no fim da Cena; não acumula (fica o maior
  valor); não conta para a trilha cheia nem para Ferido.
- **Estilo de texto das habilidades**: cabeçalho curto em linha e só a
  mecânica, como no D&D; sem tabela e sem ambientação.
- **Nível 3 — Comando de Batalha** (subiu do nível 2 com reforço, 2026-12-09):
  > **Comando de Batalha** — *Marcial 3 · custa a Ação*. Escolha um aliado que
  > possa ver ou ouvir você. Ele faz imediatamente um Ataque, fora do Turno
  > dele, somando **+2 dados** à Reserva. Você pode gastar Vontade para somar
  > +1 dado por ponto, até um máximo igual ao seu nível no Domínio Marcial.
- **Nível 2 — Golpe Distrativo** (fechada em 2026-12-09):
  > **Golpe Distrativo** — *Marcial 2 · Golpe · sem limite de usos*. Com a
  > Ação, você faz um Ataque. Se vencer, o alvo fica Desprevenido contra o
  > próximo Ataque que sofrer, até o início do seu próximo Turno. Sem teste
  > de resistência.
- **Nível 2 — Provocação** (fechada em 2026-12-09):
  > **Provocação** — *Marcial 2 · custa a Ação*. Escolha até um número de
  > criaturas igual ao seu nível no Domínio Marcial que possam ver ou ouvir
  > você, a até 6 quadrados. Você fica **Provocador** e elas ficam
  > **Provocadas** por você até o fim do próximo Turno delas.
- **Provocado / Provocador** (nova condição em par): a criatura Provocada
  sofre **−2 dados nos Ataques contra quem não tem a condição Provocador
  ligada a ela**. Sem teste de resistência (como o Goading Attack do D&D). No
  Foundry, a condição fica no usuário e nos alvos, ligando os dois.
- **Nível 3 — Encorajar** (subiu do nível 2 com reforço, 2026-12-09):
  > **Encorajar** — *Marcial 3 · empréstimo de 1 Vontade · custa a Ação*.
  > Escolha um aliado que possa ver ou ouvir você. Ele ganha Adrenalina igual
  > ao seu nível no Domínio Marcial e **perde todos os acúmulos de Medo** (o
  > Apavorado termina). O seu ponto de Vontade fica travado enquanto a
  > Adrenalina dele durar e volta a ficar disponível quando ela terminar.
- **Nível 2 — Ordem de Avanço** (fechada em 2026-12-09):
  > **Ordem de Avanço** — *Marcial 2 · gasta a Movimentação*. Escolha um
  > aliado que possa ver ou ouvir você. Ele pode se mover imediatamente até a
  > metade da Movimentação base dele, fora do Turno dele.
- **Nível 4 — Redemoinho** (fechada em 2026-12-09):
  > **Redemoinho** — *Marcial 4 · uma vez por Cena; depois, 1 Vontade por
  > uso*. Com a Ação, você faz um Ataque corpo a corpo contra cada inimigo
  > adjacente, com uma única rolagem. Escolha um deles como alvo principal:
  > ele responde normalmente. Os demais só podem responder com Defender ou
  > Esquivar.
- **Nível 4 — Ataque Duplo** (fechada em 2026-12-09):
  > **Ataque Duplo** — *Marcial 4 · uma vez por Cena; depois, 1 Vontade por
  > uso*. Com a Ação, você faz dois Ataques contra o mesmo alvo. Ele só pode
  > Aceitar o Confronto em um deles; no outro, só pode Defender ou Esquivar.
  > Os dois são Ataques comuns: nenhum deles pode ser um Golpe.
- **Nível 5 — Inquebrável** (fechada em 2026-12-09):
  > **Inquebrável** — *Marcial 5 · uma vez por Descanso Prolongado*. Quando
  > você ficaria Incapacitado, em vez disso fica com 1 espaço de Vida livre e
  > ganha Adrenalina igual ao seu Vigor.
- **Nível 5 — Surto de Ação** (fechada em 2026-12-09):
  > **Surto de Ação** — *Marcial 5 · uma vez por Descanso Prolongado*.
  > Durante o seu Turno, você pode usar duas Ações em vez de uma.
- **Domínio Marcial completo** (2026-12-09): 14 cartas no formato
  4-3-3-2-2. Guardada para outro Domínio: **Vontade de Ferro** (uma vez por
  Descanso Prolongado, recupera todos os pontos de Vontade gastos).

### I. Trunfos, Antecedentes e Desvantagens — fechado em 2026-12-29

A lista completa está em [trunfos.md](trunfos.md). O restante do sistema,
inclusive o combate em grade, continua como decidido nos outros blocos.

- **Três listas separadas**, no estilo do Savage Worlds, misturadas às
  Vantagens e Defeitos do Vampiro V5. Substituem os Domínios.
- **Criação:** todo personagem começa com **3 Antecedentes, 2 Trunfos e 2
  Desvantagens**.
- **Trunfos** (56, em cinco categorias): não têm nível. Podem ter requisito e
  alguns têm uma versão **aprimorada**. São a única das três listas comprada
  com XP. Devem dar algo novo para fazer; somar dados é exceção (princípio do
  A4).
- **Antecedentes** (8, lista única): não têm versão aprimorada nem custo em
  XP. Alguns Trunfos melhoram um Antecedente, como a Biblioteca para o
  Refúgio, e podem exigir dinheiro na campanha.
- **Alcance** (Local, Regional, Nacional): mede a importância de Aliado,
  Contatos, Fama, Nobre e Posição. Muda só pela história, nunca por XP. Na
  criação, pode subir com o Trunfo **Grande Alcance**.
- **Desvantagens** (30, lista única): obrigatórias, sem divisão em maior e
  menor. Não recuperam Vontade nem dão nada em troca.
- **Desvantagens de comportamento:** o **Narrador** escolhe quando uma delas
  pesa na cena. O jogador então age de acordo com ela ou gasta 1 Vontade para
  resistir.
- **A testar:** custo de 6 XP por Trunfo e os valores em dinheiro.

## Ideias em aberto

- **Rebote das Drogas** (adiado em 2026-12-08): o rebote das Drogas da mente
  causa dano de Vontade, o que não existe mais desde o D13, e o das Drogas do
  corpo usa o Prejudicado. Repensar os dois juntos; uma ideia é usar Exaustão.

- **Luta com duas armas** (levantada em 2026-12-07): por ora fica a base
  atual (uma arma em cada mão, escolhendo qual usar a cada Ataque). Uma linha
  de feats, uma classe ou um arquétipo focado em duas armas virá depois e vai
  usar a propriedade **Leve**. Ver também a sinergia com o Embalo.

