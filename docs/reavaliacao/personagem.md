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
| B. Perícias | B5 Lista e sobreposições · B6 Escala · B7 Perfis de criação · B8 Regras especiais | B5 em discussão |
| C. Vida | C9 Trilha · C10 Gravidade do dano · C11 Trilha cheia · C12 Recuperação | — |
| D. Vontade | D13 Trilha e usos · D14 Trilha cheia e Romper Limite · D15 Recuperação | — |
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

## Ideias em aberto

- **Vontade como recurso simples** (levantada em 2026-12-07): talvez a
  Vontade vire algo apenas gasto, sem distinção entre dano superficial e
  agravado. A **Vida mantém** superficial e agravado. Discutir no bloco D,
  seguindo a ordem do roteiro.

- **Especialidades de Perícia** (levantada em 2026-12-07, ainda incerta): a
  volta dos conhecimentos específicos como especialização, liberada quando a
  Perícia chega ao nível máximo. Funcionaria como as especialidades do
  Vampiro: a Máscara, com **+1 dado** quando a especialidade se aplica.
  Discutir no bloco B (Perícias) e no G (Progressão).
