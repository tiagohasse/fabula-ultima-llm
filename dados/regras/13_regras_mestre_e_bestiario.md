# Regras do Mestre, Bestiário, Criação de NPCs e Viagens (GM Rules, Bestiary, NPC Design & Travel)

> **Fonte:** *Fabula Ultima Core Rulebook* (Capítulo 2: pp. 106–111; Capítulo 4: pp. 292–311; Capítulo 5: pp. 319–323).

---

## 1. Balanceamento de Batalhas e Postos de Criaturas (Designing Battles & Ranks)

- **Nível do Grupo (`Party Level`):** Igual ao **maior nível de personagem** entre os `PCs` presentes na batalha.
- **Comparação de Nível:** `Inimigo < Party Level` (fraco); `±5 níveis` (fácil); `+6 a +10 níveis` (desafiador); `+11+ níveis` (provavelmente forte demais).
- **Capacidade de Recursos do Grupo:** Em média, um grupo enfrenta antes de precisar descansar: `3` batalhas fáceis, **ou** `2` normais (ou `1` normal + `1` fácil), **ou** `1` difícil.
- **Duração Ideal:** **3 a 4 rodadas** (ataque médio inimigo causa `~1/3` do `HP` de um `PC`; ataque médio de `PC` causa `~1/3` do `HP` de um Soldado).

### Postos de Criatura (`Creature Ranks`)
- **Soldado (`Soldier`):** Equivalente a `1 PC` do mesmo nível (todos os perfis do Bestiário são Soldados).
  - *Batalha Fácil:* `nº de PCs - 1` Soldados.
  - *Batalha Normal:* `nº de PCs` Soldados.
  - *Batalha Difícil:* `nº de PCs + 1` Soldados.
  - *(Aliados `NPCs` com turno próprio contam como `+1 PC` cada).*
- **Elite (`Elite` — equivale a `2 Soldados`):**
  - `HP Máximo`: **`2×`**.
  - `Habilidades`: **`+1` Habilidade** adicional (de NPC ou Classe).
  - `Turnos`: **`2` turnos por rodada** (alternando com `PCs`).
  - `Iniciativa`: **`+2`**.
- **Campeão (`Champion` — substitui `N` Soldados):**
  - `HP Máximo`: **`N ×`**.
  - `MP Máximo`: **`2×`**.
  - `Habilidades`: **`+N` Habilidades** adicionais (de NPC ou Classe).
  - `Turnos`: **`N` turnos por rodada** (alternando com `PCs`).
  - `Iniciativa`: **`+N`**.

### Chefes (`Boss Battles`), Múltiplas Partes e Fases
- **Vilão:** Todo chefe relevante deve ser ao menos Vilão Menor (`5 PU`).
- **Múltiplas Partes (`Multiple Parts`):** Corpo principal (Elite ou Campeão) + membros/partes separados como Soldados (ex.: garras defensivas com *Protect* e garras mágicas).
- **Múltiplas Fases (`Multiple Phases`):** Ao cair a `0 HP`, transforma-se em uma nova ficha com `HP` e `MP` cheios; só é derrotado (escolhendo Escapar ou Render-se) após todas as fases chegarem a `0 HP`.
- **Enxames (`Swarms`):** Múltiplas criaturas idênticas representadas mecanicamente por **1 única ficha**.

---

## 2. Criação de NPCs Passo a Passo (Designing NPCs)

1. **Traços (`Traits`):** Definir **4 Traços** (Vilões podem gastar `1 PU` para invocá-los e rerrolar).
2. **Nível:** Escolher entre **`5` e `60`**.
3. **Espécie (`Species`):** Escolher entre as 8 Espécies (define Habilidades Iniciais e regras passivas).
4. **Atributos:** Distribuir um perfil: *Jack of All Trades* (`d8, d8, d8, d8`), *Standard* (`d10, d8, d8, d6`), *Specialized* (`d10, d10, d6, d6`), *Super Specialized* (`d12, d8, d6, d6`). Nos níveis **`20`, `40` e `60`**, aumenta 1 Atributo em `+1` dado (máx. `d12`).
5. **Ataques Básicos (`Basic Attacks`):** Qualquer quantidade; formato base `【Atributo + Atributo】` → `【HR + 5】` de dano de tipo à escolha (corpo a corpo `⚔️` ou à distância `🏹`).
6. **Habilidades (`Skills`):**
   - Base da Espécie + **`1` Habilidade a cada `10` níveis** + **`1` Habilidade extra por cada Vulnerabilidade** adicionada (**Vulnerabilidade a dano `physical` concede `2` Habilidades**).
7. **Estatísticas Derivadas:**
   - **Iniciativa:** `floor((DEX base + INS base) / 2)` (aplicando penalidade de armadura).
   - **`HP` Máximo:** `(2 × Nível) + (5 × MIG base)`. *(Crise = metade)*.
   - **`MP` Máximo:** `Nível + (5 × WLP base)`.
   - **Defesa / Def. Mágica:** `DEX atual` / `INS atual` (+ bônus de armadura/escudo/habilidades).
8. **Escala por Nível:**
   - **Precisão e Testes Mágicos:** **`+ floor(Nível / 10)`** (mín. `0`).
   - **Dano Extra em ataques e magias:** **`+5`** no Nv `20+`, **`+10`** no Nv `40+`, **`+15`** no Nv `60`.

---

## 3. As 8 Espécies de NPCs (NPC Species)

| Espécie | Habilidades Iniciais | Regras Automáticas de Espécie |
| :--- | :---: | :--- |
| **Beast** *(Fera)* | **4** | Não pode adquirir *Use Equipment*. |
| **Construct** *(Constructo)* | **2** | **Imune** a `poison` e status `poisoned`; **Resistente** a `earth`. |
| **Demon** *(Demônio)* | **3** | **Resistente** a **2 tipos de dano** à escolha. |
| **Elemental** *(Elemental)* | **2** | **Imune** a `poison`, a **1 segundo tipo de dano** à escolha e a status `poisoned`. |
| **Humanoid** *(Humanoide)* | **3** | Ganha ***Use Equipment* gratuitamente**. |
| **Monster** *(Monstro)* | **4** | Sem regras especiais. |
| **Plant** *(Planta)* | **3** | **Imune** a `dazed`, `enraged` e `shaken`; **Vulnerável** a 1 tipo (`air, bolt, fire` ou `ice`). |
| **Undead** *(Morto-vivo)* | **2** | **Imune** a `dark`, `poison` e status `poisoned`; **Vulnerável** a `light`. Efeitos que restauram `HP` podem, a critério do controlador do efeito, fazê-lo **perder metade desse `HP`**. |

---

## 4. Habilidades e Magias de NPCs (NPC Skills & Spells)

### Habilidades Comuns de NPC
- **Crisis Effect:** Benefício especial enquanto em Crise (ex.: troca Afinidades, ignora Resistências, ataques ganham `multi (2)`).
- **Damage Absorption:** Converte 1 tipo ao qual já é `RS` ou `IM` em **Absorção (`AB`)**.
- **Damage Immunity:** **Imunidade (`IM`)** a 1 tipo ao qual não seja Vulnerável.
- **Damage Resistance:** **Resistência (`RS`)** a **2 tipos** (se escolher tipo em que era Vulnerável por Espécie, apenas remove a Vulnerabilidade).
- **Final Act *(Limitada)*:** Ao cair a `0 HP`, executa imediatamente ação/ataque especial (se dano, usar dano menor).
- **Flying *(Limitada)*:** Voa (imune a *melee* de quem está no chão). Cai se sofrer dano ao qual é **Vulnerável**, por Oportunidade ou enquanto em **Crise** (retoma voo no fim da rodada se não estiver em Crise).
- **Improved Damage:** `+5` de dano extra em 1 ataque ou magia (escolher fonte diferente a cada aquisição).
- **Improved Defenses *(máx. 2×)*:** `+2 Def / +1 Def. Mág.` **ou** `+1 Def / +2 Def. Mág.`.
- **Improved Hit Points:** `+10 HP` Máximo.
- **Improved Initiative *(Limitada)*:** `+4` Iniciativa.
- **Reaction:** Reage a gatilho específico (ex.: contra-atacar ao ser errado, dano menor ao sofrer magia).
- **Special Attack:** Adiciona efeito a 1 ataque (ex.: `multi (2)`, mirar em `Def. Mágica`, infligir status, capturar com Relógio de 4–6 seções, curar metade da perda de `HP`).
- **Specialized *(máx. 3×, tipos distintos)*:** `+3` em Precisão, **ou** `+3` em Testes Mágicos, **ou** `+3` em Testes Opostos em contexto específico.
- **Spellcaster:** Aprende **1 magia + `10 MP` Máx.** **ou** aprende **2 magias** (de Classe ou lista de NPC; Testes Mágicos ofensivos usam `【MIG+WLP】` ou `【INS+WLP】`).
- **Status Effect Immunity:** Imune a **2 status negativos** à escolha.
- **Unique Action:** Ação `Skill` especial (ex.: `+10` dano no próximo golpe, trocar postura/Afinidades, chamar reforços).
- **Use Equipment *(Limitada)*:** Ganha 4 espaços de equipamento (Soldados usam itens básicos; Elites/Campeões usam itens raros).

### Lista de Magias de NPC (`NPC Spells`)
- **Area Status** (`20 MP`, Especial, Inst.): Qualquer nº de criaturas visíveis sofre 1 status (`dazed, shaken, slow, weak`).
- **Breath `⚡`** (`5 MP`, 1 criatura, Inst.): `【HR + 10】` dano (tipo escolhido).
- **Curse `⚡` / Curse XL `⚡`** (`5 / 10 MP`, 1 criatura, Inst.): Sofre `1` / `2` status (`dazed, shaken, slow, weak`).
- **Cursed Breath `⚡`** (`10 MP`, 1 criatura, Inst.): `【HR + 15】` dano (tipo escolhido) + `1` status (`dazed, shaken, slow, weak`).
- **Devastation** (`30 MP`, Especial, Inst. — *apenas Elites/Campeões Nv 30+, no último turno da rodada, 1x/turno*): Qualquer nº de criaturas visíveis sofre `30` dano (tipo escolhido).
- **Lick Wounds** (`5 MP`, Pessoal, Inst.): Recupera `20 / 30(Nv20+) / 40(Nv40+) / 50(Nv60+) HP`.
- **Life Theft `⚡` / Mind Theft `⚡`** (`10 MP`, 1 criatura, Inst.): `【HR + 15】` dano (tipo escolhido); recupera `HP` / `MP` igual à metade da perda de `HP` causada.
- **Poison `⚡` / Rage `⚡`** (`10 × T MP`, até 3 criaturas, Inst.): Inflige `poisoned` / `enraged`.
- **Quicken** (`20 MP`, 1 criatura, Inst.): Alvo faz 1 ataque gratuito imediato.
- **Shell** (`10 MP`, Pessoal, Cena): Resistência a dano `physical`.
- **War Cry** (`10 × T MP`, até 3 criaturas, Cena): `+1` em Testes de Precisão.
- **Weaken `⚡`** (`10 MP`, 1 criatura, Cena): Sofre `+5` dano extra de 1 tipo escolhido.

---

## 5. Estudando um NPC no Bestiário (Studying an NPC)

Em conflito, usa-se a ação **`Study`** com um **Teste Aberto `【INS + INS】`** (`GM` pode aplicar `+2` ou `-2` por raridade). Um mesmo personagem só pode tentar `Study` para estatísticas **1 vez por perfil** (pode tentar de novo se o `NPC` mudar de forma/fase):

| Resultado | Informações Reveladas |
| :---: | :--- |
| **10+** | Posto (`Rank`), Espécie (`Species`), `HP` Máximo e `MP` Máximo. |
| **13+** | Tudo acima + **Traços**, **Atributos**, **Defesa**, **Defesa Mágica** e **Afinidades**. |
| **16+** | Tudo acima + **Ataques Básicos** e **Magias**. |

---

## 6. Viagens e Masmorras (Journeys, Travel Rolls & Dungeons)

### Rolagens de Viagem (`Travel Rolls`)
- Dias de viagem são sempre **arredondados para cima** (ex.: `2,5` dias → `3` dias).
- Por dia de viagem, usa-se o **maior Nível de Ameaça** atravessado e rola-se o dado correspondente:
  - **6 ou mais:** O grupo encontra um **Perigo (`Danger`)** (superado por Testes ou Conflito; dano pela tabela de Dano Improvisado).
  - **1:** O grupo faz uma **Descoberta (`Discovery`)** única e positiva.

| Região Típica | Nível de Ameaça | Dado de Viagem |
| :--- | :--- | :---: |
| Vilas, cidades, áreas vigiadas | Mínimo (`Minimal`) | **`d6`** |
| Pradarias, estradas patrulhadas, campos | Baixo (`Low`) | **`d8`** |
| Florestas, colinas, rios | Médio (`Medium`) | **`d10`** |
| Florestas vastas, montanhas, mar aberto, pântanos | Alto (`High`) | **`d12`** |
| Desertos, ermos congelados, selvas, vulcões | Muito Alto (`Very High`) | **`d20`** |

### Relógios de Perigo em Masmorras (`Danger Clocks`)
- **8 seções:** Ameaça lenta/não imediata (*templo desabando*).
- **6 seções:** Ameaça óbvia (*monstros errantes, névoa tóxica*).
- **4 seções:** Ameaça urgente (*cercado, alerta máximo*).
