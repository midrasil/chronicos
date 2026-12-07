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
| C. Vida | C9 Trilha · C10 Gravidade do dano · C11 Trilha cheia · C12 Recuperação | C9 em discussão |
| D. Vontade | D13 Trilha e usos · D14 Trilha cheia e Romper Limite · D15 Recuperação | — |
| Maestrias | Revisão da lista de Maestrias, do Domínio de arma e dos custos | — |
| Condições | Estudo das condições do D&D 5e e do PF2e · proposta para as 19 condições do Chronicos, com efeitos diversos | — |
| E. Motivações | E16 Ambição e Desejo | — |
| F. Derivados e combate | F17 Iniciativa · F18 Movimentação e Tamanho · F19 Carga, Sobrecarga e Absorção · F20 Respostas ao ataque | — |
| G. Progressão | G21 XP sem níveis e espaço para classes ou Capacidades | — |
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

### C9. Trilha de Vida — em discussão

- Mantém **3 + Vigor** espaços, sem crescimento por XP. Vida extra virá no
  futuro pelas habilidades (classes ou Capacidades de personagem).

## Ideias em aberto

- **Vontade como recurso simples** (levantada em 2026-12-07): talvez a
  Vontade vire algo apenas gasto, sem distinção entre dano superficial e
  agravado. A **Vida mantém** superficial e agravado. Discutir no bloco D,
  seguindo a ordem do roteiro.
