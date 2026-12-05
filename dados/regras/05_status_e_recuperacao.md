# Status Negativos, Recuperação, Crise e Pontos de Inventário (Status Effects, Recovery, Crisis & Inventory Points)

> **Fontes:** *Fabula Ultima Core Rulebook* (Capítulo 2: Game Rules, pp. 84–95, 104–105, 125) e *Natural Fantasy Atlas* (Camp Activities, pp. 130–133).

---

## 1. Status Negativos (Status Effects)

Personagens (`PCs` e `NPCs`) podem sofrer 6 status negativos oficiais:

| Status Negativo (`Status Effect`) | Penalidade Mecânica |
| :--- | :--- |
| **Atordoado (`Dazed`)** | Reduz temporariamente o dado de **Astúcia (`INS`)** em **1 tamanho** (ex.: `d10` → `d8`). |
| **Enfurecido (`Enraged`)** | Reduz temporariamente os dados de **Destreza (`DEX`)** e **Astúcia (`INS`)** em **1 tamanho cada**. |
| **Envenenado (`Poisoned`)** | Reduz temporariamente os dados de **Vigor (`MIG`)** e **Determinação (`WLP`)** em **1 tamanho cada**. |
| **Abalado (`Shaken`)** | Reduz temporariamente o dado de **Determinação (`WLP`)** em **1 tamanho**. |
| **Lento (`Slow`)** | Reduz temporariamente o dado de **Destreza (`DEX`)** em **1 tamanho**. |
| **Fraco (`Weak`)** | Reduz temporariamente o dado de **Vigor (`MIG`)** em **1 tamanho**. |

### Acúmulo, Limites e Imunidades
- **Acúmulo de status diferentes:** Status distintos que afetam o **mesmo Atributo se acumulam**.
  - *Exemplo:* Estar **Atordoado (`Dazed`)** + **Enfurecido (`Enraged`)** reduz `INS` em **2 tamanhos** (ex.: `d10` → `d6`).
- **Piso mínimo de dado:** Nenhum Atributo pode ser reduzido abaixo de **`d6`**.
- **Mesmo status repetido:** Se o personagem já sofre de um status e recebe o **mesmo status novamente**, **nada acontece** (não acumula).
- **Imunidade a Status (`Status Effect Immunity`):**
  - Se um personagem é imune a um status, não pode sofrê-lo.
  - Se **ganhar imunidade** enquanto já sofre daquele status, **recupera-se imediatamente** dele.
- **Condições Narrativas Não-Status:** Efeitos como estar adormecido ou petrificado não reduzem dados de Atributo; afetam o que o personagem pode fazer narrativamente (ex.: petrificado não age).
- **Recuperação de Status:** Via descanso (`Rest`), magias específicas, Habilidades ou consumíveis (ex.: *Tonic*).

---

## 2. Pontos de Vida (`HP`), Pontos de Mente (`MP`) e Crise (`Crisis`)

### Pontos de Vida (`Hit Points - HP`)
- **`HP` Atual (`Current HP`):** Nunca cai abaixo de **`0`** nem ultrapassa o **`HP` Máximo** (excedente de cura é perdido).
- **Crise (`Crisis`):** Valor igual à **metade do `HP` Máximo, arredondada para baixo** (`floor(Max HP / 2)`).
  - Um personagem com `HP Atual <= Crise` está **"em Crise" (`in Crisis`)**, ativando ou mantendo efeitos específicos.

### Pontos de Mente (`Mind Points - MP`)
- **`MP` Atual (`Current MP`):** Nunca cai abaixo de **`0`** nem ultrapassa o **`MP` Máximo**.
- **Gasto de `MP`:** Só é possível pagar um custo se houver `MP` suficiente para o **custo total** (não se pode gastar 10 `MP` tendo apenas 9 `MP`).
- **`0 MP`:** O personagem fica mentalmente exausto, sem penalidade direta além de não poder usar magias ou habilidades que consumam `MP`.

---

## 3. Regras de `0 HP` (Derrota, Sacrifício e Rendição)

### Para `NPCs` Comuns
- Ao chegar a **`0 HP`**, perde toda vontade de lutar; **quem o derrotou decide seu destino** (capturado, obrigado a fugir, inconsciente ou morto). Constructos cessam de funcionar, elementais dissipam-se, mortos-vivos desfazem-se em pó.

### Para Vilões (`Villains`)
Ao chegar a **`0 HP`**, deve escolher entre:
1. **Escapar (`Escape`):** Gasta **1 Ponto de Última (`Ultima Point`)** e desaparece da cena em segurança. Se não tiver `PU` restantes, pode **Escalar (`Escalate`)** imediatamente em cena para recarregar `PU` e continuar ou escapar.
2. **Render-se (`Surrender`):** Tratado como `NPC` comum; seu destino fica nas mãos dos vencedores.

### Para Personagens dos Jogadores (`PCs`)
Ao chegar a **`0 HP`**, o `PC` **deve** escolher entre **Sacrificar-se** ou **Render-se**:

#### Sacrifício (`Sacrifice`)
- **Pré-requisito:** Pelo menos **2 das 3 condições** devem ser verdadeiras:
  1. Um **Vilão (`Villain`)** está presente na cena.
  2. O sacrifício beneficiará um personagem com o qual você possui um **Laço (`Bond`)**.
  3. Você acredita que o sacrifício tornará o mundo um lugar melhor.
- **Efeito:** O `PC` dá sua vida para realizar um feito aparentemente impossível (negociado com o `GM`, sem limite mecânico fixo). O `PC` é **perdido permanentemente** e **não pode ser ressuscitado**.

#### Rendição (`Surrender`)
- O `PC` cai **inconsciente e incapaz de agir pelo restante da cena**, **mesmo que seus `HP` sejam restaurados acima de `0`**.
- **Imunidade à morte:** O `GM` **não pode matar** um `PC` que se rende.
- **Recompensa:** O `PC` ganha imediatamente **2 Pontos de Fabula (`Fabula Points`)**.
- **Recuperação pós-cena:** No início da próxima cena em que aparecer, recobra a consciência e **recupera `HP` igual ao seu valor de Crise (`Crisis`)**.
- **Consequência Narrativa:** O `GM` impõe uma consequência adequada à cena (ou uma única consequência maior para derrota total do grupo), como:
  - *Escuridão (`Darkness`):* Trocar o Tema para *Anger*, *Doubt*, *Guilt* ou *Vengeance*.
  - *Desespero (`Despair`):* O inimigo faz uma jogada decisiva ou o grupo perde aprovação/fé importante.
  - *Perda (`Loss`):* Algo precioso (artefato, ente querido, relíquia) é tomado.
  - *Ressentimento (`Resentment`):* Apagar 1 Laço e substituí-lo por um Laço de *hatred*, *inferiority* ou *mistrust* com alguém escolhido pelo `GM`.
  - *Separado (`Separated`):* Capturado, arrastado ou perdido em local desconhecido.

---

## 4. Descanso e Recuperação (Resting)

Um descanso (`Rest`) requer normalmente **4 a 6 horas de inatividade**.

### Requisitos por Local
- **Na Natureza / Ermos (`Wilderness`):** Exige **1** das opções:
  - Uma **Tenda Mágica (`Magic Tent`)** criada com **4 `IP`** (1 tenda basta para todo o grupo).
  - Hospitalidade de alguém amigável.
  - Local seguro sem risco de ataque (templo consagrado, sala secreta, transporte blindado, círculo mágico).
- **Em Assentamentos (`Settlements`):** Exige quarto em estalagem (**custo padrão: `20 zenit` por personagem**, ou variável conforme local) ou hospitalidade amigável.

### Benefícios do Descanso (`Effects of Resting`)
1. Recupera **todos os `HP`** até o máximo.
2. Recupera **todos os `MP`** até o máximo.
3. Remove **todos os status negativos**.
4. **Cena de Descanso (`Resting Scene`):** Ao final da cena, cada `PC` pode realizar **1** opção de Laço:
   - Criar 1 novo Laço (`Força 1`); **ou**
   - Adicionar 1 nova emoção a um Laço existente (respeitando 1 por par); **ou**
   - Apagar 1 emoção de um Laço existente e substituí-la por outra.
5. **Pacing:** O `GM` pode preencher 1 seção de um Relógio de ameaça ao fim de cada descanso se o grupo abusar da inatividade.

*(Nota: `NPCs` não seguem regras de descanso de `PCs`; ao entrarem em cena, presume-se `HP` e `MP` cheios e sem status, salvo indicação do `GM`.)*

---

## 5. Regra Opcional: Atividades de Acampamento (Camp Activities — Natural Fantasy Atlas)

*(Opcional, *Natural Fantasy Atlas*, pp. 130–133)*
- Cada `PC` escolhe **2 Atividades de Acampamento** na criação de personagem.
- Durante qualquer **Cena de Descanso**, cada `PC` pode executar **1** de suas Atividades (além do ajuste normal de Laços):

| Atividade (`Camp Activity`) | Alvo | Efeito Mecânico |
| :--- | :--- | :--- |
| **Camp Forge** | Você | Escolhe 1: repara um item danificado do grupo; **ou** cria 1 arma, armadura ou escudo básico gratuito (sem pagar zenit); **ou** destrói 1 equipamento do grupo para obter um Material de valor igual ao custo do item. |
| **Cartography** | Você | 1x antes do próximo descanso, após uma rolagem de viagem (`travel roll`), rerrola o dado e fica com o novo resultado. |
| **Combat Lesson** | 1 Aliado | 1x antes do próximo descanso, após um Teste de Precisão ou Teste Mágico de magia ofensiva (`⚡`), soma **+4** ao Resultado. |
| **Daydream** | Você | 1x antes do próximo descanso, ao perder `HP` por qualquer motivo, reduz a perda pela **metade**. |
| **Double Portion** | 1 Aliado | 1x antes do próximo descanso, quando o alvo for recuperar `HP`, **dobra** a quantidade recuperada. |
| **Exploration** | Você ou 1 Aliado | Rola `1d6`: `1` = recupera metade de `HP` e `MP` neste descanso; `2` = recupera `2 IP`; `3–5` = recupera `3 IP`; `6` = recupera `3 IP` + ganha `【Nível × 50】` zenit. |
| **Gathering** | `PC` com classe Gourmet | Rola `1d6`: `1` = conflito fácil ao fim do descanso contra ameaça de nível igual ao do grupo; `2` = 2 ingredientes de gostos aleatórios; `3–5` = 3 ingredientes aleatórios; `6` = 3 ingredientes de gostos à escolha. |
| **Magic Lesson** | 1 Aliado | Escolhe 1 magia que você conhece; 1x antes do próximo descanso, o alvo pode usar a ação Magia para conjurá-la (pagando `MP` e rolando Teste Mágico normalmente). |
| **Martial Practice** | Você | 1x antes do próximo descanso, ao atacar, concede `multi (2)` ou aumenta `multi` em +1. |
| **Massage** | 1 Aliado | 1x antes do próximo descanso, reduz o custo de `MP` de uma habilidade/magia pela **metade** (**não se aplica a Rituais**). |
| **Midnight Oil** | Você | Gera **3 pontos de progresso** para 1 Projeto à sua escolha. |
| **Pep Talk** | 1 Aliado | 1x antes do próximo descanso, quando o alvo for recuperar `MP`, **dobra** a quantidade recuperada. |
| **Planning** | 1 Aliado | 1x antes do próximo descanso, soma **+4** ao Resultado de um Teste em Grupo como líder ou Teste para examinar alguém/algo. |
| **Sleep Soundly** | Você | 1x antes do próximo descanso, realiza **1 ação adicional** no seu turno em conflito (apenas *Equipment*, *Hinder* ou *Inventory*). |
| **Training** | Você | 1x antes do próximo descanso, ao sofrer 1 ou mais status negativos da mesma fonte, escolhe **não sofrer nenhum** deles. |

---

## 6. Pontos de Inventário (Inventory Points - IP)

- **Limite Padrão:** Máximo de **6 `IP`** (aumentado por certas Classes e Habilidades).
- **Uso:** Gasta `IP` para produzir e usar **imediatamente** um consumível (não pode ser criado e guardado; todos os `IP` de um item devem vir do mesmo `PC`).
- **Proibido compartilhar `IP`:** Personagens **não podem** redistribuir `IP` entre si.
- **Recarga:** Em cidades/vilas com comércio, custa **`10 zenit` por `1 IP`** recarregado (nunca excede o máximo).
- **Equipamento Básico (`Gear and Tools`):** Itens mundanos coerentes com a Identidade (tochas, cordas, etc.) estão sempre disponíveis gratuitamente. Itens incomuns fora da Identidade custam **2 a 4 `IP`** (não concedem bônus mecânico; podem ser vendidos por no máximo `5 × custo em IP` em zenit).

### Tabela de Consumíveis Padrão (`Default Inventory Items`)
| Item | Custo (`IP`) | Efeito Mecânico |
| :--- | :---: | :--- |
| **Elixir (`Elixir`)** | **3** | 1 criatura recupera **50 `MP`**. |
| **Remédio (`Remedy`)** | **3** | 1 criatura recupera **50 `HP`**. |
| **Tônico (`Tonic`)** | **2** | 1 criatura recupera-se de **1 status negativo**. |
| **Fragmento Elemental (`Elemental Shard`)** | **2** | 1 criatura sofre **10 de dano** do tipo à escolha (**`Air`**, **`Bolt`**, **`Earth`**, **`Fire`** ou **`Ice`**). |
| **Tenda Mágica (`Magic Tent`)** | **4** | Permite que **todo o grupo** descanse nos ermos. |
