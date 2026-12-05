# Criação de Personagem, Progressão, 15 Classes Básicas e Habilidades Heroicas (Character Creation, Levels, Core Classes & Heroic Skills)

> **Fonte:** *Fabula Ultima Core Rulebook* (Capítulo 3: Press Start, pp. 154–241).

---

## 1. Criação de Personagem (Character Creation — Nível 5)

1. **Identidade (`Identity`), Tema (`Theme`) e Origem (`Origin`):** Criar os 3 Traços do personagem.
2. **Classes Iniciais:** Escolher **2 ou 3 Classes** e distribuir **5 níveis iniciais** entre elas. Anotar Benefícios Gratuitos (`Free Benefits`, cumulativos se repetidos) e Habilidades de Classe (`Skills`).
3. **Atributos Base (`Base Attribute Die Sizes`):** Escolher um perfil e distribuir entre `DEX`, `INS`, `MIG`, `WLP`:
   - **Equilibrado (`Jack of All Trades`):** `d8, d8, d8, d8`
   - **Padrão (`Average`):** `d10, d8, d8, d6`
   - **Especializado (`Specialized`):** `d10, d10, d6, d6`
4. **Estatísticas Derivadas:**
   - **`HP` Máximo:** `Nível Total + (5 × dado base de MIG) + bônus de Classe/Habilidades` *(começa cheio)*.
   - **Crise (`Crisis`):** `floor(HP Máximo / 2)`.
   - **`MP` Máximo:** `Nível Total + (5 × dado base de WLP) + bônus de Classe/Habilidades` *(começa cheio)*.
   - **`IP` Máximo:** `6 + bônus de Classe/Habilidades` *(começa cheio)*.
   - **Defesa (`Defense`):** `dado atual de DEX` (ou valor fixo de armadura marcial) + bônus de armadura/escudo/habilidades.
   - **Defesa Mágica (`Magic Defense`):** `dado atual de INS` + bônus de armadura/escudo/habilidades.
   - **Modificador de Iniciativa:** `0` + penalidade de armadura + bônus de habilidades/acessórios.
5. **Equipamento Inicial:** **`500 zenit`** para armas, armaduras e escudos básicos (respeitando restrições marciais `⚔️`). Restante soma-se a **`2d6 × 10` zenit** de economias iniciais.
6. **Pontos de Fabula Iniciais:** **`3 Pontos de Fabula`**.

*(Personagens de nível superior a 5 seguem o mesmo processo aplicando subidas de nível, com orçamento sugerido de `500 + (50 × nível)` zenit).*

---

## 2. Experiência, Níveis e Multiclasse (Experience, Levels & Multiclassing)

### Ganho de Experiência (`XP`) ao Fim da Sessão (~4h)
Cada `PC` recebe:
- **`5 XP` automáticos** *(pode ser removido se usar regras opcionais de avanço rápido)*.
- **+ `1 XP` por Ponto de Última (`Ultima Point`)** gasto por Vilões na sessão.
- **+ `(Total de Pontos de Fabula gastos pelo grupo) ÷ (Número de `PCs` na sessão)`** *(arredondado para baixo)*.

### Subindo de Nível (`Leveling Up`)
- Com **`10 XP` ou mais**, gasta exatamente `10 XP` para subir **1 nível** (excedente fica acumulado). **Limite: máximo 1 nível por sessão** por este método.
- **Benefícios por Nível (máximo Nível 50):**
  1. Pode alterar **Identidade** e/ou **Tema**.
  2. **`+1 HP Máximo`** e **`+1 MP Máximo`**.
  3. **Nos Níveis `20` e `40`:** Aumenta o **dado base** de 1 Atributo à escolha em **1 passo** (máx. **`d12`**), recalculando `HP`, `MP`, `Crise`, `Defesa` e `Defesa Mágica`.
  4. Investe **1 nível** em uma Classe existente ou adquire Nível 1 em uma nova Classe.
- **Regras de Multiclasse e Maestria (`Mastery`):**
  - Nível máximo por Classe: **10**. Ao atingir Nível 10 em uma Classe, ela é **Dominada (`Mastered`)** e concede **1 Habilidade Heroica (`Heroic Skill`)** (além da Habilidade de Classe do 10º nível).
  - **Limite de Classes não-dominadas:** No máximo **3 Classes simultâneas abaixo do nível 10**. Para abrir uma 4ª Classe, é obrigatório dominar uma das 3 primeiras.

### Regras Opcionais de Avanço (`Optional Advancement Rules`)
- **Blitz:** Ao fim de cada batalha vencida (todos inimigos a `0 HP` ou fugiram), ganha **`5 - número de rodadas`** de `XP` extra (mínimo `0`, máximo `5`).
- **Booster:** Cada `PC` sobe **1 nível automático** ao fim de cada sessão (além do `XP` normal).
- **Embodiment:** Votação ao fim da sessão para quem melhor interpretou Identidade/Tema (**`+2 XP`**; empates ganham). Não pode vencer 2x seguidas nem votar em si.
- **MVP:** Votação para o jogador mais valioso (**`+2 XP`**). Se usado com *Embodiment*, vota-se *Embodiment* primeiro e os dois prêmios devem ir para jogadores diferentes.

---

## 3. As 15 Classes Básicas (Core Classes)

*(Abreviação: `【SL】` = Nível da Habilidade, máximo indicado entre parênteses como `(★5)`).*

### 1. Arcanist
- **Benefício Gratuito:** `+5 MP` Máximo.
- **Habilidades:**
  - **Arcane Circle `(★4)`:** Ao dispensar voluntariamente um *Arcanum* no seu turno (não invocado neste mesmo turno) com arma *arcane* equipada, conjura **1 magia gratuitamente** com custo total `<= 【SL × 5】MP` (pagando o `MP`).
  - **Arcane Regeneration `(★2)`:** Ao invocar um *Arcanum*, recupera **`【SL × 5】HP`**.
  - **Bind and Summon:** Vincula *Arcana* encontrados na história (começa com 1 se pegar na criação). Usa **1 ação e `40 MP`** para invocar.
  - **Emergency Arcanum `(★6)`:** Em **Crise**, custo de invocação reduz em **`【SL × 5】MP`**.
  - **Ritual Arcanism:** Rituais de *Arcanism* (`【WLP + WLP】`) dentro dos domínios de seus *Arcana*.
- **Regras de *Arcana*:** Máximo 1 fundido por vez. Encerra ao fim da cena, ao morrer/cair inconsciente, sair da cena ou dispensar voluntariamente (no turno, antes/depois da ação). **Efeito de Dispensa (`Dismiss`):** só dispara na dispensa voluntária; se causar dano, ganha `+10` dano no Nv `20+` e `+20` no Nv `40+`.
  - **Forge** (*fire, heat, metal*): *Merge:* Resistência `fire`; seu dano `fire` ignora Resistências. *Dismiss:* **Forge** (cria arma/armadura/escudo básico; arma causa `fire`) ou **Inferno** (`30` dano `fire` a qualquer nº de criaturas, ignora Resistências).
  - **Frost** (*cold, ice, silence*): *Merge:* Resistência `ice`, imune a `enraged`; seu dano `ice` ignora Resistências. *Dismiss:* **Ice Age** (`30` dano `ice` a qualquer nº de criaturas, ignora Resistências).
  - **Gate** (*space, travel, void*): *Merge:* Resistência `dark`, `+1` Def. Mágica. *Dismiss:* **Oblivion** (`30` dano `dark`, ignora Resistências) ou **Warp** (teleporta você + até 5 criaturas voluntárias a local já visitado em até 1 dia de viagem).
  - **Grimoire** (*knowledge, revelations, understanding*): *Merge:* Lê/fala/entende todos os idiomas; `INS` trata-se como 1 dado maior (máx. `d12`). *Dismiss:* **Oracle** (1 pergunta verdadeira ao `GM`, 1x por dia até o amanhecer, nunca a mesma pergunta).
  - **Oak** (*earth, plants, poison*): *Merge:* Resistência `earth` e `poison`, imune a `poisoned`; `+5 HP` extra ao recuperar `HP`. *Dismiss:* **Blossom** (qualquer nº de criaturas cura `poisoned` e recupera `40 / 50 (Nv20+) / 60 (Nv40+) HP`).
  - **Sky** (*fog, rain, storms*): *Merge:* Resistência `air` e `bolt`; usa 1 ação para prever clima do dia seguinte em 2 dias de viagem. *Dismiss:* **Thunderstorm** (`30` dano `bolt`, ignora Resistências).
  - **Sword** (*conquest, heroism, leadership*): *Merge:* Ataques causam `+5` dano extra e seu dano não tem tipo (ignora todas as Afinidades). Pode dar `multi (any)` a 1 ataque, mas dispensa o *Arcanum* automaticamente após o ataque (não conta como dispensa voluntária).
  - **Tower** (*judgment, protection, sacrifice*): *Merge:* Escolhe 1 tipo (`air, bolt, dark, earth, fire, ice`); todos os aliados na cena ganham Resistência a ele (você não). *Dismiss:* **Judgment** (`30` dano `light`, ignora Resistências).
  - **Wheel** (*destiny, speed, time*): *Merge:* Imune a `slow`, `+1` Defesa. *Dismiss:* **Time Freeze** (qualquer nº de criaturas sofre `slow`; quem já estiver `slow` perde **1 ação** no próximo turno, mín. 0).

### 2. Chimerist
- **Benefícios Gratuitos:** `+5 MP` Máximo; Rituais de *Ritualism*.
- **Habilidades:**
  - **Consume `(★5)`:** Após causar dano com magia (com arma *arcane*, *dagger* ou *flail* equipada), recupera **`【SL × 2】MP`**.
  - **Feral Speech:** Comunica-se com *beast*, *monster* e *plant*.
  - **Pathogenesis:** Ao causar dano com magia de Quimerista, criaturas da mesma Espécie da qual você aprendeu a magia sofrem **`poisoned`**.
  - **Ritual Chimerism:** Rituais de *Chimerism* (`【INS + WLP】` ou `【MIG + WLP】`, fixo na aquisição).
  - **Spell Mimic `(★10)`:** Ao ver *beast*, *monster* ou *plant* conjurar magia, pode aprendê-la (anota a Espécie de origem). Teste Mágico usa `【INS + WLP】` ou `【MIG + WLP】` (fixo na aquisição). Limite: **`【SL + 2】` magias** memorizadas (pode substituir).

### 3. Darkblade
- **Benefícios Gratuitos:** `+5 HP` Máximo; equipa **armas marciais corpo a corpo** e **armaduras marciais**.
- **Habilidades:**
  - **Agony `(★5)`:** Ao causar dano a 1+ criaturas com quem tenha **Laço**, recupera **`【SL × 2】HP`** e **`【SL × 2】MP`**.
  - **Dark Blood:** Em **Crise**, tem Resistência a **`dark`** e **`poison`**.
  - **Heart of Darkness:** 1x por cena ao entrar em **Crise**, cria um **Laço de `hatred`** com 1 criatura visível com quem ainda não tenha Laço.
  - **Painful Lesson `(★3)`:** Após outra criatura fazê-lo perder `HP`, realiza ação **`Study`** gratuita nela com **`+【SL】`** no Teste.
  - **Shadow Strike `(★5)`:** Ação: rola dado atual de `MIG` e perde `HP` igual ao resultado; se não cair a `0 HP`, faz ataque gratuito com arma equipada causando **`+【SL + dado de MIG】` de dano extra**, e todo dano do ataque torna-se **`dark`** (inalterável).

### 4. Elementalist
- **Benefícios Gratuitos:** `+5 MP` Máximo; Rituais de *Ritualism*.
- **Habilidades:**
  - **Cataclysm `(★3)`:** Ao conjurar magia instantânea com arma *arcane* equipada, pode gastar até **`【SL × 10】MP` extras**; se causar dano, causa **`+5` dano extra por cada `10 MP` extras**.
  - **Elemental Magic `(★10)`:** Aprende 1 magia de Elementalista por nível (ver `06_magias_e_rituais.md`; Teste Mágico `【INS + WLP】`).
  - **Magical Artillery `(★3)`:** Com arma *arcane* equipada, **`+【SL × 2】`** em Testes Mágicos ofensivos.
  - **Ritual Elementalism:** Rituais de *Elementalism* (`【INS + WLP】`).
  - **Spellblade `(★4)`:** Ao conjurar magia ofensiva (`⚡`) de alvo único com custo total `<= 【SL × 10】MP` tendo equipada arma *bow, brawling, dagger, flail, spear* ou *sword*, usa a **fórmula de Precisão da arma** no Teste Mágico.

### 5. Entropist
- **Benefícios Gratuitos:** `+5 MP` Máximo; Rituais de *Ritualism*.
- **Habilidades:**
  - **Absorb MP `(★5)`:** Após sofrer dano, recupera imediatamente **`【SL × 2】MP`**.
  - **Entropic Magic `(★10)`:** Aprende 1 magia de Entropista por nível (ver `06_magias_e_rituais.md`; Teste Mágico `【INS + WLP】`).
  - **Lucky Seven:** Número da sorte inicia cada sessão em **`7`**. 1x por cena após um Teste, pode substituir o valor de 1 dos dados pelo seu número da sorte; o valor substituído torna-se o novo número da sorte.
  - **Ritual Entropism:** Rituais de *Entropism* (`【INS + WLP】`).
  - **Stolen Time `(★4)`:** Ação em conflito, gasta até **`【SL × 5】MP`**. Para cada `5 MP` (1x cada opção por uso): inflige `slow` em 1 criatura; **ou** cura `slow` de 1 criatura; **ou** 1 criatura faz ação `Equipment` gratuita; **ou** 1 aliado que ainda não agiu na rodada age imediatamente após seu turno.

### 6. Fury
- **Benefícios Gratuitos:** `+5 HP` Máximo; equipa **armas marciais corpo a corpo** e **armaduras marciais**.
- **Habilidades:**
  - **Adrenaline `(★5)`:** Em **Crise**, causa **`+【SL × 2】` de dano extra** (em ataques, magias, Arcana, itens, etc.).
  - **Frenzy:** Testes de Precisão com *brawling, dagger, flail* e *thrown* geram **Acerto Crítico** em qualquer par de dados iguais (exceto `1-1`).
  - **Indomitable Spirit `(★4)`:** Ao gastar 1+ Pontos de Fabula, escolhe: recupera **`【SL × 5】HP`**; **ou** recupera **`【SL × 5】MP`**; **ou** cura **1 status negativo**.
  - **Provoke `(★5)`:** Ação + **`5 MP`**: Teste Oposto `【MIG + WLP】 + 【SL】` contra criatura visível. Sucesso inflige **`enraged`** e força o alvo a focar em você (ataques e magias ofensivas devem incluí-lo se possível) até você cair inconsciente/sair da cena, curar `enraged` ou outro provocá-lo.
  - **Withstand `(★5)`:** Ao usar ação **`Guard`** sem cobrir ninguém, recupera **`【SL × maior Força de Laço sua】` `HP`** e trata `MIG` ou `WLP` como **1 dado maior** (máx. `d12`) até o fim do seu próximo turno.

### 7. Guardian
- **Benefícios Gratuitos:** `+5 HP` Máximo; equipa **armaduras marciais** e **escudos marciais**.
- **Habilidades:**
  - **Bodyguard:** Ao usar `Guard` cobrindo uma criatura, ela também ganha **Resistência a todos os tipos de dano** até o início do seu próximo turno.
  - **Defensive Mastery `(★5)`:** Com escudo ou armadura marcial equipada, reduz **todo dano sofrido em `【SL】`** *(aplicado **antes** das Afinidades)*.
  - **Dual Shieldbearer:** Pode equipar escudo na mão principal. Com 2 escudos, soma benefícios de ambos e os usa como arma *brawling* 2 mãos: **`Twin Shields`** (`【MIG + MIG】`, `【HR + 5 + SL de Defensive Mastery】` físico).
  - **Fortress `(★5)`:** `+【SL × 3】HP` Máximo permanente.
  - **Protect:** Quando outra criatura for ameaçada por ataque, magia ou perigo, você assume o lugar dela (antes ou depois dos Testes; se já o afetava, afeta-o 2x separadamente; máximo 1 criatura protegida por perigo; 1x até o início do seu próximo turno).

### 8. Loremaster
- **Benefício Gratuito:** `+5 MP` Máximo.
- **Habilidades:**
  - **Flash of Insight `(★3)`:** Ao rolar **`13+`** em Teste para investigar criatura, item ou local (inclui `Study`), faz até **`【SL】` perguntas verdadeiras** ao `GM` (imediatas ou guardadas; 1x por alvo).
  - **Focused `(★5)`:** `+【SL × 3】MP` Máximo permanente; **`+【SL】`** em Testes Abertos de `【INS + INS】`.
  - **Knowledge is Power:** Pode substituir 1 dos dados de qualquer Teste de Precisão por **`INS`** (ex.: `【INS + MIG】`).
  - **Quick Assessment `(★6)`:** No início do conflito, gasta até **`【SL × 5】MP`**; cada `5 MP` revela **1 Traço** ou **1 Afinidade elemental** de uma criatura visível.
  - **Trained Memory:** Recorda perfeitamente qualquer cena visitada na última semana (pode usar *Flash of Insight* nas memórias).

### 9. Orator
- **Benefício Gratuito:** `+5 MP` Máximo.
- **Habilidades:**
  - **Condemn `(★4)`:** Ação + **`5 MP`**: Teste Oposto `【INS + WLP】 + 【SL】` contra criatura que entenda você. Sucesso: alvo perde **`【SL × 10】MP`** e sofre **`dazed`** ou **`shaken`**.
  - **Encourage `(★6)`:** Ação em conflito + **`5 MP`**: outra criatura que entenda você recupera **`【SL × 5】HP`** e trata 1 Atributo à escolha como **1 dado maior** (máx. `d12`) até o início do seu próximo turno.
  - **My Trust in You `(★2)`:** Após outro `PC` que o ouça fazer um Teste, gasta `1 PF` para invocar 1 Traço/Laço *dele*; se você tiver Laço com ele, ele recupera **`【SL × 10】MP`**.
  - **Persuasive `(★2)`:** Em Teste bem-sucedido de charme/diplomacia/enganação/intimidação para alterar um Relógio, gasta até **`【SL × 20】MP`**; cada `20 MP` preenche/apaga **+1 seção**.
  - **Unexpected Ally:** Ação + **`1 PF`**: criatura não-hostil que o entenda torna-se prestativa a pedidos razoáveis.

### 10. Rogue
- **Benefício Gratuito:** `+2 IP` Máximo.
- **Habilidades:**
  - **Cheap Shot `(★5)`:** Ataque de alvo único contra alvo com 1+ status negativos causa **`+【SL + nº de status no alvo】` de dano extra**.
  - **Dodge `(★3)`:** Sem escudo e sem armadura marcial equipados, **`+【SL】` na Defesa**.
  - **High Speed `(★3)`:** Início do conflito + **`10 MP`**: antes da 1ª rodada, faz **1 ataque gratuito**, **ou `Hinder`**, **ou `Objective`** com **`+【SL】`** em todos os Testes dessa ação.
  - **See You Later:** Ação + **`1 PF`**: desaparece da cena atual e reaparece em qualquer cena com outro `PC`.
  - **Soul Steal `(★5)`:** Ação: Teste `【DEX + WLP】 + 【SL】` vs. `Def. Mágica` de alvo visível. Sucesso em Soldado recupera **`【SL】IP`**; em Elite/Campeão rouba *Soul Treasure* (item de até **`【Nível × 30 z】`**, ou **`× 50 z`** se Vilão). 1x por criatura.

### 11. Sharpshooter
- **Benefícios Gratuitos:** `+5 HP` Máximo; equipa **armas marciais à distância** e **escudos marciais**.
- **Habilidades:**
  - **Barrage:** Em ataque à distância, gasta **`10 MP`** para ganhar **`multi (2)`** ou aumentar `multi` em `+1` (máx. **`multi (3)`**).
  - **Crossfire:** Após criatura visível fazer ataque à distância (e se você tiver arma à distância equipada; não funciona em Crítico), gasta **`MP` igual ao Resultado do Teste de Precisão** dela para fazer o ataque **falhar automaticamente** contra todos os alvos.
  - **Hawkeye `(★5)`:** Ao usar `Guard` sem cobrir ninguém, escolhe: seu próximo ataque à distância na cena causa **`+【SL × 2】` de dano extra**; **ou** faz 1 ataque gratuito imediato com *bow* ou *firearm* equipado tratando **`HR = 0`**.
  - **Ranged Weapon Mastery `(★4)`:** **`+【SL】`** em Testes de Precisão com armas à distância.
  - **Warning Shot `(★4)`:** Ao acertar ataque à distância que causaria dano, pode **causar `0` dano** para aplicar a todos os alvos atingidos: **`shaken`**, **ou `slow`**, **ou perda de `【SL × 10】MP`**.

### 12. Spiritist
- **Benefícios Gratuitos:** `+5 MP` Máximo; Rituais de *Ritualism*.
- **Habilidades:**
  - **Healing Power `(★2)`:** Ao conjurar magia que tenha 1+ aliados como alvo (com arma *arcane* equipada), cada aliado recupera **`【SL × nº de Laços seus】` `HP`** (adicional).
  - **Ritual Spiritism:** Rituais de *Spiritism* (`【INS + WLP】`).
  - **Spiritual Magic `(★10)`:** Aprende 1 magia de Espiritualista por nível (ver `06_magias_e_rituais.md`; Teste Mágico `【INS + WLP】`).
  - **Support Magic:** Ao conjurar magia que tenha 1+ aliados como alvo (com arma *arcane* equipada), 1 aliado com quem tenha Laço ganha bônus igual à **Força do Laço** no próximo Teste na cena.
  - **Vismagus:** Ao conjurar magia sem `MP` suficiente, pode gastar **`2 × custo total` em `HP`** (não pode reduzir-se a `0 HP`; se a magia curar `HP`, você não recupera `HP`).

### 13. Tinkerer
- **Benefícios Gratuitos:** `+2 IP` Máximo; pode iniciar **Projetos**.
- **Habilidades:**
  - **Emergency Item:** 1x por conflito em **Crise**, ganha **1 ação adicional** de **`Inventory`**.
  - **Gadgets `(★5)`:** Escolhe entre *Alchemy*, *Infusions* e *Magitech* (desbloqueando *Basic → Advanced → Superior*):
    - **Alchemy:** Ação `Inventory` gasta `IP` (`Basic: 3 IP` = 2d20; `Advanced: 4 IP` = 3d20; `Superior: 5 IP` = 4d20); escolhe 1 dado para **Alvo** (`1–6`: você/1 aliado; `7–11`: 1 inimigo; `12–16`: você e todos aliados; `17–20`: todos inimigos) e 1 dado para **Efeito** (`Any`: `20` dano `poison` ou cura `30 HP`; `1`: `DEX/MIG` +1 dado até fim do próximo turno; `2`: `INS/WLP` +1 dado; `3–8`: `20 / 30 (Nv20+) / 40 (Nv40+)` dano `air / bolt / dark / earth / fire / ice`; `9–11`: Resistência `air+fire / bolt+ice / dark+earth` na cena; `12`: `enraged`; `13`: `poisoned`; `14`: `dazed, shaken, slow, weak`; `15`: cura todos status; `16–17`: `50 HP e 50 MP`; `18`: `100 HP`; `19`: `100 MP`; `20`: `100 HP e 100 MP`).
    - **Infusions:** Ao acertar ataque com arma, gasta **`2 IP`** (máx. 1 por ataque): *Basic* (`Cryo` ice, `Pyro` fire, `Volt` bolt) = `+5` dano e muda tipo; *Advanced* (`Cyclone` air, `Exorcism` light, `Seismic` earth, `Shadow` dark) = `+5` dano e muda tipo; *Superior* (`Vampire`: alvo único, recupera `HP` ou `MP` = metade da perda de `HP` do alvo; `Venom`: `+5` dano `poison` e inflige `poisoned`).
    - **Magitech:** *Basic (`Magitech Override`)*: ação + `10 MP`, Teste Oposto `【INS + INS】` para controlar Constructo Soldado na cena (encerra se sofrer dano seu/aliado); *Advanced (`Magicannon`)*: ação `Inventory` + `3 IP`, cria arma de fogo 2 mãos (`【DEX + INS】+1`, `【HR + 10】` `air/bolt/earth/fire/ice/physical`); *Superior (`Magispheres`)*: 3 protótipos de magias (*Elementalist/Entropist/Spiritist*) +2 no Nv `20` e +2 no Nv `40`; ação `Inventory` + `2 IP` conjura 1 protótipo pagando `MP` e rolando Teste normalmente.
  - **Potion Rain `(★2)`:** Poção de cura de `HP`/`MP` de alvo único afeta até **`+【SL】` criaturas adicionais** pela **metade** da cura.
  - **Secret Formula `(★5)`:** Poções/magisferas de cura restauram **`+【SL × 5】` `HP`/`MP` extra**; fragmentos/poções/magisferas de dano causam **`+【SL】` dano extra**.
  - **Visionary `(★5)`:** Ao trabalhar em Projeto, cobre até **`【SL × 100】z`** automaticamente e gera **`+【SL】` progresso/dia** (cumulativo entre `PCs`).

### 14. Wayfarer
- **Benefício Gratuito:** `+2 IP` Máximo.
- **Habilidades:**
  - **Faithful Companion `(★5)`:** Cria companheiro Nv 5 (*beast, construct, elemental* ou *plant*), sem Iniciativa, até 2 ataques básicos, `+【SL】` em Precisão/Magia, `HP Máx = 【(SL × dado base MIG do companheiro) + metade do seu nível】`. Age **1x por turno usando sua ação** (foge a `0 HP` e volta na próxima cena com `HP = Crise`).
  - **Resourceful `(★4)`:** Recupera **`【SL】IP`** após cada rolagem de viagem (`travel roll`).
  - **Tavern Talk `(★3)`:** Ao descansar em estalagem/taverna, faz até **`【SL】` perguntas verdadeiras** ao `GM` sobre os arredores/habitantes.
  - **Treasure Hunter `(★2)`:** Faz descobertas em viagem com rolagem **`【SL + 1】` ou menor** (em vez de apenas `1`).
  - **Well-Traveled:** Reduz o dado de rolagem de viagem em **1 tamanho** (mín. `d6`; não acumula entre `PCs`).

### 15. Weaponmaster
- **Benefícios Gratuitos:** `+5 HP` Máximo; equipa **armas marciais corpo a corpo** e **escudos marciais**.
- **Habilidades:**
  - **Bladestorm:** Em ataque corpo a corpo, gasta **`10 MP`** para ganhar **`multi (2)`** ou aumentar `multi` em `+1` (máx. **`multi (3)`**).
  - **Bone Crusher `(★4)`:** Ao acertar ataque corpo a corpo que causaria dano, pode **causar `0` dano** para aplicar aos alvos atingidos: **`dazed`**, **ou `weak`**, **ou perda de `【SL × 10】MP`**.
  - **Breach `(★3)`:** Ação + **`5 MP`**: ataque corpo a corpo gratuito contra 1 alvo; se acertar, causa `0` dano e escolhe: destrói **escudo** equipado; **ou** destrói **armadura** equipada; **ou** até o início do seu próximo turno, qualquer fonte de dano causa **`+【SL × 2】` dano extra** nele.
  - **Counterattack:** Após inimigo acertar ou errar ataque corpo a corpo em você com Resultado **par** no Teste de Precisão, faz ataque corpo a corpo gratuito contra ele tratando **`HR = 0`**.
  - **Melee Weapon Mastery `(★4)`:** **`+【SL】`** em Testes de Precisão com armas corpo a corpo.

---

## 4. Habilidades Heroicas Básicas (Core Heroic Skills)

Adquiridas ao **Dominar uma Classe (Nível 10)** (1 por Classe dominada; só podem ser pegas **1 vez**, salvo indicação contrária).

### Sem Pré-requisito de Classe
- **Ambidextrous:** Combate com Duas Armas funciona com armas de categorias diferentes (inclusive *melee* + *ranged*).
- **Extra HP:** `+10 HP` Máximo (`+20` no Nv `40+`).
- **Extra IP:** `+4 IP` Máximo.
- **Extra MP:** `+10 MP` Máximo (`+20` no Nv `40+`).
- **Extra Spells:** Aprende **2 magias** de uma mesma lista (*Elementalist*, *Entropist* ou *Spiritist*).

### Com Pré-requisito de Classe Dominada
| Habilidade Heroica | Requisito | Efeito Mecânico |
| :--- | :--- | :--- |
| **Adversity** | *Darkblade* | `+1` em todos os Testes e `+2` de dano extra **por cada status negativo** que estiver sofrendo. |
| **Arcane Echoes** | *Arcanist* | Se domínio de um *Arcanum* vinculado se aplicar a um Teste de Relógio bem-sucedido, preenche/apaga **+1 seção adicional**. |
| **Chimeric Mastery** | *Chimerist* *(até 2×)* | Escolhe 2 Espécies entre *construct, demon, elemental, undead* para *Spell Mimic*; **`+2`** no limite de magias memorizadas por aquisição. |
| **Comet** | *Entropist* | Aprende **Comet** (`50 MP`, Especial, Instantânea): `60` dano sem tipo em 1 criatura **ou** `40` dano sem tipo em qualquer nº de criaturas (`+5` no Nv `20+`, `+10` no Nv `40+`). Ignora Afinidades. |
| **Deep Pockets** | *Tinkerer* | Ao gastar `IP`, gasta **`1 IP` a menos** (mínimo `1`). |
| **Disarming Rhetoric** | *Orator* | Ação em conflito: em Soldado que o entenda e esteja `shaken` ou em `Crise`, gasta **`【20 + metade do nível do alvo】MP`** para fazê-lo deixar o conflito pacificamente. |
| **Heartbreaker** | *Darkblade* | 1x por turno (no seu turno), ao acertar ataque de alvo único em criatura com quem tenha Laço, gasta metade do `HP` atual (arred. baixo) para causar **`+【10 × Força do Laço】` dano extra**. |
| **Heroic Companion** | *Wayfarer* + *Faithful Companion* | Companheiro ganha `+10 HP` Máx., `+1` tamanho de dado em 1 Atributo (máx. `d12`) e `+1` Habilidade (`+1` adicional no Nv `40+`). |
| **Hope** | *Spiritist* | Aprende **Hope** (`40 MP`, Especial, Instantânea): `PC` rendido ainda presente na cena recobra consciência com `HP = Crise` (1x por cena por `PC`; não desfaz consequência da rendição). |
| **Mathemagic** | *Loremaster* | Ao conjurar magia de alvo **"One creature"**, dobra o custo de `MP` para mirar em **todas as criaturas na cena** cujo dado atual de um Atributo escolhido coincida com o tamanho escolhido (`d6–d12`). |
| **Monkey Grip** | *Fury* | Equipa armas de 2 mãos das categorias *flail, heavy, spear, sword* em **1 único espaço de mão**. |
| **Perfect Aim** | *Sharpshooter* + *Warning Shot* | Escolhe **2 opções** em vez de 1 ao usar *Warning Shot*. |
| **Pillage** | *Rogue* + *Soul Steal* | *Soul Steal* pode mirar **qualquer número de criaturas** simultaneamente (1 único Teste). |
| **Powerful Shot** | *Sharpshooter* | Ataques à distância causam **`+5` dano extra** (`+10` no Nv `40+`). |
| **Powerful Spell** | *Chimerist, Elementalist, Entropist* ou *Spiritist* | Magias que causam dano causam **`+5` dano extra** (`+10` no Nv `40+`). |
| **Powerful Strike** | *Fury* ou *Weaponmaster* | Ataques corpo a corpo causam **`+5` dano extra** (`+10` no Nv `40+`). |
| **Predictable!** | *Loremaster* | Ação + `20 MP`: em criatura visível da qual conheça 2+ Traços, escolhe *Attack, Guard, Objective, Spell* ou *Skill*; até o início do seu próximo turno, ela deve gastar `20 MP` extra para usar essa ação. |
| **Rampart** | *Guardian* | Na **1ª rodada** de cada conflito, tem Resistência a todos os tipos de dano e não pode sofrer novos status negativos. |
| **Repetition** | *Orator* | 1x por turno em conflito, após usar *Condemn* ou *Encourage*, repete a mesma Habilidade imediatamente (pagando `MP` novamente). |
| **Revelation** | *Arcanist* | Vincula 1 *Arcanum* inédito exclusivo; 1x por cena fundido, ação + `2 PF` dispara efeito de *Dismiss* sem dispensá-lo (não ativa *Arcane Circle*). |
| **Status Immunity** | *Wayfarer* | Imunidade permanente a **1 status negativo** à escolha. |
| **Tempest Strike** | *Weaponmaster* | Ataque corpo a corpo com `multi` focado em **1 único alvo** causa `+5` dano extra (`multi (2)`) ou `+10` (`multi (3+)`). |
| **Unbreakable** | *Guardian* | 1x por cena, ao ser reduzido a `0 HP`, fica exatamente com **`1 HP`**. |
| **Upgrade** | *Tinkerer* | 1x por descanso, adiciona ou troca Qualidade (`<= +1000 z`) de arma, armadura ou escudo pagando `2 × modificador de custo`. |
| **Vanish** | *Rogue* | Ao acertar 1+ criaturas com ataque, gasta `1 PF`: alvos atingidos não podem realizar ações que exijam vê-lo até o início do seu próximo turno. |
| **Volcano** | *Elementalist* | Aprende **Volcano** (`40 MP`, Especial, Instantânea): `50` dano `fire` em 1 criatura **ou** `30` dano `fire` em qualquer nº de criaturas (`+5` Nv `20+`, `+10` Nv `40+`). Ignora Resistências e Imunidades. |
