A **ficha de NPC** é a ficha de personagem simplificada. Ela vale para NPCs humanos, como um guarda ou um rival, e para criaturas.

## Campos

| Campo | Na ficha de NPC |
| --- | --- |
| **Nome e Conceito** | o Conceito em uma linha |
| **[Tipo de Criatura](Tipos%20de%20Criatura.md) e [Tamanho](../Personagens/Tamanho.md)** | como nos personagens |
| **[Atributos](../Personagens/Atributos.md)** | de 1 a 5; criaturas que não são humanas podem passar de 5 |
| **[Perícias](../Personagens/Per%C3%ADcias.md)** | só as que não são 0 |
| **Vida** | 3 + Vigor (ver [Vida](#vida)) |
| **Vontade** | 3 + Determinação (ver [Vontade](#vontade)) |
| **[Iniciativa](../Cenas%20e%20Conflitos/A%20Cena.md#iniciativa)** | Astúcia + Determinação |
| **[Movimentação](../Movimento/Movimenta%C3%A7%C3%A3o.md)** | 6, salvo quando a ficha indicar outro valor |
| **Absorção** | Absorção base e armadura (ver [Absorção](#absor%C3%A7%C3%A3o)) |
| **[Resistências, Vulnerabilidades e Imunidades](../Resist%C3%AAncia%20e%20Vulnerabilidade/Resist%C3%AAncia%20e%20Vulnerabilidade.md)** | como nos personagens |
| **Ataques** | armas e [Ataques naturais](#ataques-naturais) |
| **Equipamento** | escolhido pelo Narrador |
| **[Carga máxima](../Equipamentos/Equipamentos.md#carga-m%C3%A1xima)** | 5 + Força, como nos personagens |
| **Capacidades** | Capacidades soltas, com os valores entre parênteses |

A ficha não inclui Ambição, Desejo, Convicções, Pilares ou XP. O Narrador escolhe as [Capacidades de NPC](../Capacidades/Capacidades%20de%20NPC.md) conforme o orçamento do patamar.

O NPC tem Carga máxima como os personagens, **5 + Força**. O Narrador escolhe um equipamento coerente com ele, e carregar além da Carga máxima o deixa em [Sobrecarga](../Equipamentos/Equipamentos.md#sobrecarga).

## Vida

A trilha de [Vida](../Personagens/Vida.md) segue a regra dos personagens: **3 + Vigor** espaços. Uma criatura que aguenta mais dano recebe mais Vida de duas formas:

- **Vigor acima de 5**, para criaturas que não são humanas. Isso também a torna mais resistente a efeitos no corpo, como venenos.
- **[Corpo Robusto (N)](../Capacidades/Capacidades%20de%20NPC.md#corpo-robusto-n)**, que soma N espaços sem mudar mais nada.

O Tamanho não muda a Vida.

## Vontade

Todo NPC tem uma trilha de [Vontade](../Personagens/Vontade.md) de **3 + Determinação** espaços, como os personagens, com todas as regras da Vontade, inclusive as Capacidades que custam Vontade.

O NPC recupera o dano superficial de Vontade no [Descanso Prolongado](../Personagens/Descanso%20Prolongado.md). O dano agravado é recuperado quando o Narrador decidir, porque o NPC não tem Ambição nem Convicções.

Quando toda a trilha está preenchida por dano agravado, a consequência é definida pelo Narrador, como na regra de [Vontade Preenchida](../Personagens/Vontade.md#vontade-preenchida). Para NPCs, a mais comum é fugir ou se render.

## Absorção

A **Absorção base** é 0 por padrão. Pele grossa, escamas ou carapaça dão Absorção base, com o valor indicado na ficha. A [armadura](../Equipamentos/Armaduras.md#absor%C3%A7%C3%A3o) soma como nos personagens.

A ficha indica o total e de onde ele vem, como "Absorção 3 (base 0, Placa Peitoral 3)". Como é Absorção base, a proteção natural não penaliza Esquivar e não é ignorada pelo [Ir para a Garganta](../Capacidades/Capacidades%20de%20NPC.md#ir-para-a-garganta-margem-3).

## Ataques naturais

Um **Ataque natural** é um Ataque feito com o corpo da criatura, como garras, mordidas, chifres ou ferrões. A ficha define seu Dano, Tipo de Dano e Alcance, como os de uma [arma](../Equipamentos/Armas.md), e ele usa **Agilidade + Lutar**, salvo quando a ficha indicar outra Reserva.

- **Origem:** é de Origem [Natural](../Equipamentos/Armas.md#origem-obrigat%C3%B3ria-uma-por-arma): não ocupa as mãos e não pode ser Desarmado.
- **Material:** é **Orgânico**, salvo quando a ficha indicar outro, como os punhos de Metal comum de um Constructo de ferro.
- **Gravidade:** causa dano **agravado**, como a regra geral. Ao contrário do [Desarmado](../Equipamentos/Armas.md#desarmado), ele não é superficial.
- **Propriedades:** a ficha as indica como as de uma arma. Um Ataque natural Pesado, por exemplo, usa Força + Lutar.
- **Agarrar:** a ficha pode indicar uma parte do corpo, como a boca ou a cauda, que conta como mão livre para [Agarrar](../Condi%C3%A7%C3%B5es/Agarrado.md). Sem essa indicação, uma criatura sem mãos não pode Agarrar.

Além das Capacidades, a ficha pode definir **ataques próprios** da criatura, como um golpe de cauda que cria uma [Zona](../Cenas%20e%20Conflitos/Zonas.md). A ficha diz o que o ataque faz, com as mesmas informações que uma Capacidade daria: Ação, formato, Dano e Tipo de Dano.

## Progressão

NPCs não ganham XP. Um NPC que volta mais forte recebe uma ficha nova ou ajustada pelo Narrador, dentro do orçamento de [Criação de NPCs](Cria%C3%A7%C3%A3o%20de%20NPCs.md).

## Modelo

| Campo | Valor |
| --- | --- |
| **Nome** | Conceito em uma linha |
| **Tipo e Tamanho** | |
| **Atributos** | For · Agi · Vig · Car · Ast · Det |
| **Perícias** | só as que não são 0 |
| **Vida · Vontade · Iniciativa · Movimentação · Absorção** | |
| **Resistências, Vulnerabilidades e Imunidades** | |
| **Ataques** | nome, Dano, Tipo de Dano, Alcance e Propriedades |
| **Capacidades** | com os valores entre parênteses |
| **Equipamento** | |

## Exemplos

### Lobo

| Campo | Valor |
| --- | --- |
| **Lobo** | caçador de matilha |
| **Tipo e Tamanho** | Besta · Pequeno |
| **Atributos** | For 2 · Agi 3 · Vig 2 · Car 1 · Ast 2 · Det 2 |
| **Perícias** | Acrobacia 3, Lutar 2, Perceber 4 |
| **Vida · Vontade · Iniciativa · Movimentação · Absorção** | 5 · 5 · 4 · 8 · 0 |
| **Ataques** | Mordida, Dano 1, Perfurante, Alcance 1; agarra com a boca |
| **Capacidades** | [Ir para a Garganta](../Capacidades/Capacidades%20de%20NPC.md#ir-para-a-garganta-margem-3) (Margem 3) |

### Orc Líder Tribal

| Campo | Valor |
| --- | --- |
| **Orc Líder Tribal** | chefe guerreiro que lidera pelo medo |
| **Tipo e Tamanho** | Humanoide · Médio |
| **Atributos** | For 4 · Agi 3 · Vig 4 · Car 2 · Ast 2 · Det 2 |
| **Perícias** | Acrobacia 3, Arremessar 3, Furtividade 2, Intimidar 4, Lutar 5, Perceber 2 |
| **Vida · Vontade · Iniciativa · Movimentação · Absorção** | 7 · 5 · 4 · 6 · 3 (base 0, Placa Peitoral 3) |
| **Vulnerabilidades** | Elétrica 1 (Placa Peitoral) |
| **Ataques** | Machado de Batalha, Dano 2 (3 com duas mãos), Corte, Alcance 1, Flexível, Pesado |
| **Capacidades** | [Fúria](../Capacidades/Capacidades%20de%20NPC.md#f%C3%BAria), [Visão no Escuro](../Capacidades/Capacidades%20de%20NPC.md#vis%C3%A3o-no-escuro-12-quadrados) (12 quadrados) |
| **Equipamento** | Machado de Batalha, Placa Peitoral |

---

← [Voltar para Criaturas](Criaturas.md)
