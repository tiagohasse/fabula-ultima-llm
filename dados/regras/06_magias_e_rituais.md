# Magias, Conjuração e Rituais (Magic, Spells & Rituals)

> **Fonte:** *Fabula Ultima Core Rulebook* (Capítulo 2: pp. 112–121; Capítulo 3: pp. 187–193, 207–209).

---

## 1. Disciplinas Mágicas (Magic Disciplines)

*Fabula Ultima* possui **6 Disciplinas Mágicas** no Livro Básico:
- **Arcanismo (`Arcanism`):** Não possui magias; usa invocação de *Arcana* (ver Classe `Arcanist` em `08_classes_e_habilidades.md`). Permite Rituais de Arcanismo via Habilidade *Arcane Rituals* (`【WLP + WLP】`).
- **Quimerismo (`Chimerism`):** Possui magias (aprendidas de criaturas via *Spell Mimic*) e Rituais (`【INS + WLP】` ou `【MIG + WLP】`).
- **Elementalismo (`Elementalism`):** Possui magias e Rituais (`【INS + WLP】`).
- **Entropismo (`Entropism`):** Possui magias e Rituais (`【INS + WLP】`).
- **Ritualismo (`Ritualism`):** **Não possui magias**, apenas Rituais (`【INS + WLP】`) para manipular/detectar energia mágica em locais, itens, mecanismos e relíquias. Disponível gratuitamente para Quimeristas, Elementalistas, Entropistas e Espiritualistas.
- **Espiritualismo (`Spiritism`):** Possui magias e Rituais (`【INS + WLP】`).

---

## 2. Regras de Conjuração de Magias (Casting a Spell)

### Pré-requisitos Obrigatórios
1. **Movimento livre:** Deve poder mover o corpo e os braços (pode segurar itens nas mãos).
2. **Fala:** Deve poder falar e pronunciar a invocação.
3. **`MP` Suficiente:** Deve possuir `MP` suficiente para pagar o **custo total de `MP`** (incluindo custos adicionais de alvos múltiplos ou habilidades).
4. **Linha de Visão:** Deve poder **ver os alvos**, exceto quando o Alvo for **Pessoal (`Self`)** ou **Especial (`Special`)**.

### Proibido Conjurar Furtivamente (`No Furtive Casting`)
- Magias exigem gestos precisos e palavras audíveis e produzem efeitos visíveis: **é impossível conjurar uma magia furtivamente**; todos próximos sabem quem está conjurando.

### Passo a Passo da Conjuração
1. Declarar a magia aprendida e seu efeito.
2. Escolher os alvos (se aplicável).
3. Realizar gestos e pronunciar a fórmula.
4. Gastar o **custo total de `MP`**.
   - *Custo `X × T`:* Multiplica `X` pelo número de alvos (`T`) escolhidos.
5. **Se for Magia Ofensiva (`⚡`):** Realizar um **Teste Mágico (`Magic Check`)** (`【INS + WLP】` para Elementalismo, Entropismo e Espiritualismo; `【INS + WLP】` ou `【MIG + WLP】` para Quimerismo).
   - `DL` = **`Defesa Mágica (Magic Defense)`** de cada alvo.
   - Em magias multi-alvo, compara-se o único Resultado do Teste Mágico contra a `Defesa Mágica` de cada alvo separadamente.
   - **Acerto Crítico:** Acerta automaticamente **todos** os alvos e dispara o efeito de **Oportunidade (`Opportunity`)** da magia (se houver).
   - **Magias Não-Ofensivas:** Têm **sucesso automático** e **não exigem Teste**.
6. Aplicar os efeitos (se usar `HR`, usa-se o maior dado rolado no Teste Mágico para todos os alvos atingidos).

### Duração e Acúmulo (`Duration & Stacking`)
- **Instantânea (`Instantaneous`):** Aplica o efeito imediatamente e dissipa-se.
- **Cena (`Scene`):** Permanece ativa até o fim da cena. O conjurador pode encerrá-la a qualquer momento; também **encerra automaticamente** se o conjurador morrer, cair inconsciente ou sair da cena.
- **Não-Acúmulo (`Cumulative Spell Effects`):**
  - Se a **mesma magia** for conjurada novamente no mesmo alvo, **não acumula**: a conjuração mais recente **substitui** a anterior.
  - Se **duas magias de nomes diferentes** tiverem efeitos idênticos, **também não acumulam**.

---

## 3. Lista de Magias Básicas (Core Spell Lists)

*(Magias marcadas com `⚡` são **Ofensivas** e exigem Teste Mágico contra a `Defesa Mágica` do alvo).*

### Magias de Elementalista (`Elementalist Spells`)
| Magia | Custo (`MP`) | Alvo | Duração | Efeito Mecânico |
| :--- | :---: | :--- | :--- | :--- |
| **Elemental Shroud** | `5 × T` | Até 3 criaturas | Cena | Escolhe `air`, `bolt`, `earth`, `fire` ou `ice`. Alvos ganham **Resistência** ao tipo escolhido. |
| **Elemental Weapon** | `10` | 1 arma (de criatura voluntária) | Cena | Escolhe `air`, `bolt`, `earth`, `fire` ou `ice`. Todo dano da arma muda para esse tipo. Se você estiver equipando a arma, pode fazer **1 ataque gratuito** com ela na mesma ação. |
| **Flare `⚡`** | `20` | 1 criatura | Instantânea | Causa **`【HR + 25】` de dano `fire`**. **Ignora Resistências.** |
| **Fulgur `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `bolt`**. *Oportunidade:* cada alvo atingido sofre **Atordoado (`dazed`)**. |
| **Glacies `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `ice`**. *Oportunidade:* cada alvo atingido sofre **Lento (`slow`)**. |
| **Iceberg `⚡`** | `20` | 1 criatura | Instantânea | Causa **`【HR + 25】` de dano `ice`**. **Ignora Resistências.** |
| **Ignis `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `fire`**. *Oportunidade:* cada alvo atingido sofre **Abalado (`shaken`)**. |
| **Soaring Strike** | `10` | Pessoal (`Self`) | Instantânea | Ataque gratuito com arma corpo a corpo (`melee`) equipada que pode atingir alvos que só poderiam ser atingidos à distância. Se usar arma `brawling` ou `spear`, causa **+5 de dano extra**. Se atingir alvo voador, força-o a **pousar imediatamente**. |
| **Terra `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `earth`**. **Não pode atingir** criaturas voando, flutuando, caindo ou no ar. *Oportunidade:* cada alvo atingido realiza **1 ação a menos** no próximo turno (mínimo 0). |
| **Thunderbolt `⚡`** | `20` | 1 criatura | Instantânea | Causa **`【HR + 25】` de dano `bolt`**. **Ignora Resistências.** |
| **Ventus `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `air`**. *Oportunidade:* cada alvo voador atingido é forçado a **pousar imediatamente**. |
| **Vortex** | `10` | Pessoal (`Self`) | Cena | Ganha **`+2` de bônus na Defesa** contra ataques à distância (`ranged`). |

### Magias de Entropista (`Entropist Spells`)
| Magia | Custo (`MP`) | Alvo | Duração | Efeito Mecânico |
| :--- | :---: | :--- | :--- | :--- |
| **Acceleration** | `20` | 1 criatura | Cena | Alvo ganha **1 ação adicional** em cada turno seu. Encerra após o alvo realizar **2 ações adicionais** concedidas por esta magia. |
| **Anomaly `⚡`** | `20` | 1 criatura | Cena | Se o alvo sofrer dano de um tipo que ele **Absorve (`AB`)** ou ao qual é **Imune (`IM`)**, em vez disso é tratado como **Vulnerável (`VU`)** àquele tipo. Encerra após ocorrer 1 vez. |
| **Dark Weapon** | `10` | 1 arma equipada (de criatura voluntária) | Cena | Todo dano da arma torna-se **`dark`**. Se você estiver equipando a arma, pode fazer **1 ataque gratuito** com ela na mesma ação. |
| **Dispel** | `10` | 1 criatura | Instantânea | Remove **todas** as magias com duração de **Cena** que estejam afetando o alvo. |
| **Divination** | `10` | Pessoal (`Self`) | Cena | Após uma criatura visível fazer um Teste (exceto Falha Crítica ou Acerto Crítico), você pode forçá-la a **rerrolar ambos os dados**. Encerra após forçar **2 rerrolagens**. |
| **Drain Spirit `⚡`** | `5` | 1 criatura | Instantânea | Alvo perde **`【HR + 15】` `MP`**. Você recupera **`MP` igual à metade** da perda sofrida pelo alvo (0 se a perda foi reduzida a 0). |
| **Drain Vigor `⚡`** | `10` | 1 criatura | Instantânea | Alvo sofre **`【HR + 15】` de dano `dark`**. Você recupera **`HP` igual à metade** da perda de `HP` sofrida pelo alvo (0 se reduzida a 0). |
| **Gamble** | `até 20` | Especial | Instantânea | Rola seu dado atual de `WLP` **1 vez para cada `10 MP` gastos**; mantém 1 dado à escolha: `1` = você perde metade dos seus `HP` atuais e metade dos `MP` atuais; `2–3` = todas as criaturas na cena (incluindo você) sofrem **Envenenado (`poisoned`)**; `4–6` = todas as criaturas na cena (incluindo você) sofrem **Lento (`slow`)**; `7–8` = até 3 criaturas visíveis recuperam **`50 HP`** e removem **todos os status negativos**; `9+` = qualquer número de criaturas visíveis sofre **`30` de dano** de tipo aleatório (`1d6`: `1` air, `2` bolt, `3` dark, `4` earth, `5` fire, `6` poison). |
| **Mirror** | `10` | 1 criatura | Cena | Quando uma magia ofensiva (`⚡`) for conjurada no alvo, o conjurador daquela magia torna-se o alvo no lugar dele (demais alvos da magia seguem normais). Encerra após ocorrer 1 vez. |
| **Omega `⚡`** | `20` | 1 criatura | Instantânea | Alvo perde **`【20 + metade do nível do alvo】` `HP`**. |
| **Stop `⚡`** | `10` | 1 criatura | Instantânea | O alvo realiza **1 ação a menos** no próximo turno (mínimo 0 ações). |
| **Umbra `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `dark`**. *Oportunidade:* cada alvo atingido sofre **Fraco (`weak`)**. |

### Magias de Espiritualista (`Spiritist Spells`)
| Magia | Custo (`MP`) | Alvo | Duração | Efeito Mecânico |
| :--- | :---: | :--- | :--- | :--- |
| **Aura** | `5 × T` | Até 3 criaturas | Cena | Alvos tratam sua **`Defesa Mágica` como `12`** (ou usam a normal se for maior que 12). |
| **Awaken** | `20` | 1 criatura | Cena | Escolhe 1 Atributo (`DEX`, `INS`, `MIG` ou `WLP`). O alvo trata o Atributo escolhido como **1 tamanho de dado maior** (máximo **`d12`**). |
| **Barrier** | `5 × T` | Até 3 criaturas | Cena | Alvos tratam sua **`Defesa` como `12`** (ou usam a normal se for maior que 12). |
| **Cleanse** | `5 × T` | Até 3 criaturas | Instantânea | Cada alvo recupera-se de **todos os status negativos**. |
| **Enrage `⚡`** | `10` | 1 criatura | Instantânea | Alvo sofre **Enfurecido (`enraged`)** e **não pode** realizar as ações **`Guard`** nem **`Spell`** no próximo turno. |
| **Hallucination `⚡`** | `5 × T` | Até 3 criaturas | Instantânea | Escolhe **Atordoado (`dazed`)** ou **Abalado (`shaken`)** e inflige o status escolhido em cada alvo atingido. |
| **Heal** | `10 × T` | Até 3 criaturas | Instantânea | Cada alvo recupera **`40 HP`** (**`50 HP`** se você for nível 20+; **`60 HP`** se nível 40+). |
| **Lux `⚡`** | `10 × T` | Até 3 criaturas | Instantânea | Causa **`【HR + 15】` de dano `light`**. *Oportunidade:* cada alvo atingido sofre **Atordoado (`dazed`)**. |
| **Mercy** | `20` | 1 criatura | Cena | Se o alvo for reduzido a `0 HP`, em vez disso permanece de pé com exatamente **`1 HP`**, e esta magia encerra. |
| **Reinforce** | `5 × T` | Até 3 criaturas | Cena | Escolhe 1 dos 6 status negativos. Alvos tornam-se **imunes** ao status escolhido até o fim da magia. |
| **Soul Weapon** | `10` | 1 arma equipada (de criatura voluntária) | Cena | Todo dano da arma torna-se **`light`**. Se você estiver equipando a arma, pode fazer **1 ataque gratuito** com ela na mesma ação. |
| **Torpor `⚡`** | `5 × T` | Até 3 criaturas | Instantânea | Escolhe **Lento (`slow`)** ou **Fraco (`weak`)** e inflige o status escolhido em cada alvo atingido. |

*(Nota: Magias de **Quimerista (`Chimerism`)**, dons psíquicos de **Esper**, necromancia de **Necromancer** e demais habilidades especiais estão documentados em seus respectivos arquivos de Classes: `08` a `12`.)*

---

## 4. Regras Completas de Rituais (Rituals)

### Proibições Absolutas de Rituais
Um Ritual **NUNCA** pode:
1. Causar **dano direto** *(pode causar dano colateral narrativo, ex.: abrir um abismo sob inimigos — usa-se a tabela de Dano Improvisado em `04_dano_e_afinidades.md`)*.
2. Infligir ou remover **status negativos**.
3. Fazer personagens perderem ou ganharem **`HP`**, **`MP`**, **`IP`**, **Pontos de Fabula** ou **Pontos de Última**.
4. Replicar benefícios mecânicos de uma magia ou Habilidade existente *(efeitos narrativos como voo ou teleporte são permitidos)*.
5. Criar criaturas ou equipamentos, ou conceder habilidades permanentes.

### Disciplinas e Testes Mágicos de Ritual
| Disciplina | Teste Mágico | Escopo Típico |
| :--- | :--- | :--- |
| **Arcanism** | `【WLP + WLP】` | Efeitos ligados aos *Arcana* vinculados. |
| **Chimerism** | `【INS + WLP】` ou `【MIG + WLP】` | Aprimorar sentidos, ver pelos olhos de animais, acalmar monstros. |
| **Elementalism** | `【INS + WLP】` | Andar sobre água, moldar rocha, apagar fogo, invocar tempestades/ciclones. |
| **Entropism** | `【INS + WLP】` | Decaimento de matéria, distorcer fluxo do tempo, teleportar criaturas/itens. |
| **Ritualism** | `【INS + WLP】` | Extrair magia de objetos, ativar circuitos de alma, detectar presença mágica. |
| **Spiritism** | `【INS + WLP】` | Sentir presença/emoções, adormecer alguém, encorajar corações. |

### Tabelas de Potência, Área, `DL` e Custo de `MP`
**Custo Total de `MP` = `(MP base da Potência) × (Multiplicador da Área)`**

| Potência (`Potency`) | `MP` Base | `DL` | Relógio em Conflito | Exemplos |
| :--- | :---: | :---: | :---: | :--- |
| **Menor (`Minor`)** | **20** | **7** | **4 seções** | Clarão de luz, bloquear passagem, quebrar vidro. |
| **Média (`Medium`)** | **30** | **10** | **6 seções** | Ilusão, tratar doença, localizar alguém/algo, sentir emoções, energia de curto prazo. |
| **Maior (`Major`)** | **40** | **13** | **6 seções** | Ler pensamentos, influenciar emoções, dissipar maldição, alterar clima temporariamente, energia de longo prazo. |
| **Extrema (`Extreme`)** | **50** | **16** | **8 seções** | Enfraquecer entidade divina, evitar catástrofe, mudança de 1 semana em criatura/local. |

| Área (`Area`) | Multiplicador | Exemplos |
| :--- | :---: | :--- |
| **Individual (`Individual`)** | **×1** | Criatura tamanho humano, porta, árvore, arma. |
| **Pequena (`Small`)** | **×2** | Poucas criaturas humanas, criatura grande, clareira pequena, sala, vagão, cabana. |
| **Grande (`Large`)** | **×3** | Multidão, floresta pequena, aeronave/galeão, salão de castelo, casa, criatura gigante. |
| **Imensa (`Huge`)** | **×4** | Fortaleza, lago, topo de montanha, vila, quarteirão. |

### Execução, Grupo, Redução de Custo e Falha
1. **Procedimento Padrão:** Definir efeito/área/disciplina (`GM` aprova) → calcular `MP` e `DL` → gastar `MP` e rolar o **Teste Mágico**.
2. **Falha no Ritual:** O `GM` descreve como a magia foge do controle e seus efeitos são **torcidos de forma catastrófica**.
3. **Ritual como Teste em Grupo (`Group Check`):** Outros `PCs` podem ajudar (mesmo sem saber fazer Rituais); o conjurador é o Líder.
4. **Redução de Custo (`Ingredient`):** Um ingrediente raro ou poderoso definido pelo `GM` (ou sacrificado em urgência) **reduz o custo de `MP` pela metade (`÷2`)**, no máximo **1 vez por Ritual**.

### Rituais Durante Conflitos (`Rituals during Conflicts`)
1. Use a ação **Objetivo (`Objective`)** para iniciar o Ritual (define-se disciplina, área, potência, `MP` e `DL`).
2. Cria-se imediatamente um **Relógio de Ritual (`Ritual Clock`)** com **4 / 6 / 6 / 8 seções** (conforme tabela de Potência acima).
3. O conjurador já pode fazer o primeiro Teste de Objetivo nessa mesma ação; qualquer personagem pode interagir com esse Relógio usando **Objetivo**.
4. Assim que o Relógio for preenchido, o iniciador usa **1 ação** para pagar o **`MP`** e realizar o **Teste Mágico** final contra o **`DL`** da Potência.
