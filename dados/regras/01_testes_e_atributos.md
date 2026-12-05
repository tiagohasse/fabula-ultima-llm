# Testes, Atributos e Regras Fundamentais (Checks, Attributes & Core Rules)

> **Fonte:** *Fabula Ultima Core Rulebook* (Capítulo 2: Game Rules, pp. 30–55).

---

## 1. Regras Fundamentais do Sistema (Important Rules)

- **Aliados (`Allies`):** Qualquer personagem que você considere aliado na cena atual. Se um efeito especifica **"aliados"** (em vez de "criaturas" ou "personagens"), ele **não pode** ser usado em você mesmo.
- **Arredondamento (`Always Round Down`):** Sempre arredonde para baixo ao dividir ou reduzir números pela metade, até o **mínimo de 0**.
- **Ordem das Operações (`Add, Subtract, Multiply, Divide`):** Quando múltiplas operações afetam o mesmo número, aplique nesta ordem estrita:
  1. Adições (`+`)
  2. Subtrações (`-`)
  3. Multiplicações (`×`)
  4. Divisões (`÷`)
- **Específico Sobrepõe Geral (`Specific Beats General`):** Se uma regra específica (ex.: Habilidade de Classe ou item) contradiz uma regra geral, a regra específica prevalece.
- **Resolução de Simultaneidade (`Timing Issues`):** Quando múltiplos efeitos ou escolhas disparam ao mesmo tempo:
  - **Mesmo controlador:** O controlador escolhe a ordem de aplicação.
  - **Jogadores diferentes (`PCs`):** Os jogadores entram em acordo; sem acordo, define-se aleatoriamente.
  - **Jogadores vs. Mestre (`PCs vs. NPCs`):** Efeitos controlados por **Personagens dos Jogadores (`PCs`) sempre resolvem primeiro**.

---

## 2. Cenas e Duração de Efeitos (Scenes)

Uma **Cena (`Scene`)** é um segmento de jogo com início e fim definidos pelo Mestre (`GM`), podendo ser:
- **Cena Padrão (`Standard Scene`):** Interação em tempo real entre personagens presentes. Personagens ausentes da cena não podem agir para afetar a história.
- **Cena de Conflito (`Conflict Scene`):** Combates, perseguições ou embates sociais estruturados em rodadas e turnos.
- **Cena de Interlúdio (`Interlude Scene`):** Resumo de atividades em ritmo lento (viagens, descanso, Projetos). Se exigir interação detalhada, volta-se para Cena Padrão.
- **Cena do Mestre (`Game Master Scene`):** Cena sem `PCs` presentes (cutscene), na qual jogadores são espectadores.

> **Regra de Duração:** Efeitos com duração **"até o fim da cena" (`until the end of the scene`)** encerram imediatamente quando a cena termina.

---

## 3. Atributos e Dados de Atributo (Attributes & Die Sizes)

Todo personagem possui 4 **Atributos (`Attributes`)**, medidos por um **Tamanho de Dado (`Attribute Die Size`)**:

| Atributo | Abreviação | Escopo Mecânico Principal |
| :--- | :--- | :--- |
| **Destreza (`Dexterity`)** | `DEX` | Precisão, coordenação, furtividade, esquiva (`Defense`), fabricação, armas leves, arcos e armas de fogo. |
| **Astúcia (`Insight`)** | `INS` | Observação, investigação, conjuração de magias, defesa mágica (`Magic Defense`). |
| **Vigor (`Might`)** | `MIG` | Força física, resistência, armas pesadas, cálculo de Pontos de Vida (`Hit Points - HP`). |
| **Determinação (`Willpower`)** | `WLP` | Carisma, persuasão, disciplina, conjuração, cálculo de Pontos de Mente (`Mind Points - MP`). |

### Escala de Dados (`Die Sizes`)
- Valores possíveis: **`d6`**, **`d8`**, **`d10`**, **`d12`** (mínimo `d6`, máximo `d12`).
- **Dado Base (`Base Attribute Die Size`):** Valor padrão da ficha.
- **Dado Atual (`Current Attribute Die Size`):** Valor temporariamente alterado por status negativos, habilidades ou equipamentos.

---

## 4. Anatomia dos Testes (Checks)

Um **Teste (`Check`)** sempre rola **exatamente dois dados de Atributo** somados (ex.: `【INS + WLP】` ou `【MIG + MIG】 + 5`).

- **Apenas o Mestre (`GM`) pede Testes** (ou quando uma regra/habilidade exigir explicitamente). Jogadores não pedem Testes por conta própria.
- Efeitos que não especificam um Teste **sucedem automaticamente**.

### Terminologia de Testes
- **Modificador (`Modifier`):** Valor fixo somado ou subtraído da rolagem (bônus `+X` ou penalidade `-X`).
- **Resultado (`Result`):** Soma dos dois dados após aplicar todos os modificadores.
- **Nível de Dificuldade (`Difficulty Level - DL`):** Valor-alvo do Teste. O Teste tem **sucesso se `Resultado >= DL`** (ou falha se `Resultado < DL`).
- **Rolagem Alta (`High Roll - HR`):** O **maior valor individual** entre os dois dados rolados (antes de modificadores externos). Usado para calcular dano de armas/magias e intensidade de efeitos.
  - *Exemplo:* Rolando `d8 + d10` e obtendo `6` e `9`, o `HR = 9`.

### Acerto Crítico (`Critical Success`)
- **Condição:** Ambos os dados mostram o **mesmo número**, e esse número é **6 ou maior** (`6-6`, `7-7`, `8-8`, `9-9`, `10-10`, `11-11` ou `12-12`).
- **Efeito:** O Teste é **sucesso automático** (independentemente do `DL` ou modificadores) e gera **1 Oportunidade (`Opportunity`)** para quem realizou o Teste.

### Falha Crítica (`Fumble`)
- **Condição:** Ambos os dados mostram **`1`** (`1-1`).
- **Efeito:**
  1. O Teste é **falha automática**, independentemente de qualquer modificador.
  2. A **oposição** na cena ganha **1 Oportunidade (`Opportunity`)**.
  3. Se o rolador for um `PC`, ele ganha imediatamente **1 Ponto de Fabula (`Fabula Point`)**.
  4. **Restrição:** Não é possível **Invocar um Traço (`Invoke a Trait`)** para rerrolar dados nem **Ter Sucesso com Custo (`Succeed at a Cost`)** em uma Falha Crítica.

---

## 5. Oportunidades (Opportunities)

Quando um personagem obtém uma **Oportunidade** (via Acerto Crítico ou Falha Crítica do oponente), pode escolher uma opção da tabela abaixo ou propor outra equivalente aprovada pelo `GM`:

| Oportunidade (`Opportunity`) | Efeito Mecânico |
| :--- | :--- |
| **Vantagem (`Advantage`)** | O próximo Teste realizado por você ou por um aliado recebe **+4 de bônus**. |
| **Aflição (`Affliction`)** | Uma criatura sofre **Atordoado (`Dazed`)**, **Abalado (`Shaken`)**, **Lento (`Slow`)** ou **Fraco (`Weak`)**. |
| **Vínculo (`Bonding`)** | Cria um novo Laço (`Bond`) com alguém/algo ou adiciona uma emoção a um Laço existente. |
| **Gafe (`Faux Pas`)** | Escolha uma criatura presente na cena; ela faz uma declaração comprometedora (escolhida pelo controlador dela). |
| **Favor (`Favor`)** | Suas ações garantem apoio ou admiração de alguém. |
| **Informação (`Information`)** | Você descobre uma pista ou detalhe útil (fornecido pelo `GM` ou criado por você com aprovação). |
| **Item Perdido (`Lost Item`)** | Um item é destruído, perdido, roubado ou deixado para trás. |
| **Progresso (`Progress`)** | Preenche ou apaga **até 2 seções** de um Relógio (`Clock`). |
| **Reviravolta! (`Plot Twist!`)** | Alguém ou algo à sua escolha aparece subitamente na cena. |
| **Escanear (`Scan`)** | Você descobre **1 Vulnerabilidade (`Vulnerability`)** ou **1 Traço (`Trait`)** de uma criatura visível. |
| **Desmascarar (`Unmask`)** | Você descobre os objetivos e motivações de uma criatura à sua escolha. |

---

## 6. Níveis de Dificuldade (Difficulty Levels) e Tipos de Testes

### Tabela de Nível de Dificuldade (`DL`)
| `DL` | Dificuldade | Referência |
| :--- | :--- | :--- |
| **7** | Fácil (`Easy`) | Qualquer pessoa com algum treino ou talento natural. |
| **10** | Normal (`Normal`) | Pessoa competente ou muito talentosa. *(Padrão "Go With Ten" em caso de dúvida).* |
| **13** | Difícil (`Hard`) | Especialista ou prodígio. |
| **16** | Muito Difícil (`Very Hard`) | Entre os melhores daquela área. |

### Modificadores Situacionais (`Situational Modifiers`)
- Posição fortemente vantajosa ou desvantajosa (especialmente quando o `DL` é fixo por regra, como em Testes de Precisão ou Opostos): **`+2` de bônus** ou **`-2` de penalidade**.

### Testes de Precisão (`Accuracy Checks`) e Testes Mágicos (`Magic Checks`)
- **Teste de Precisão (`Accuracy Check`):** Fórmula definida pela arma equipada (ex.: `【DEX + INS】 + 1`). `DL` = **`Defesa (Defense)` do alvo**. `HR` determina o dano base.
- **Teste Mágico (`Magic Check`):** Fórmula definida pela Classe/Magia (ex.: `【INS + WLP】`). `DL` = **`Defesa Mágica (Magic Defense)` do alvo** (para magias ofensivas) ou `DL` definido pelas regras (para Rituais).

### Teste Oposto (`Opposed Check`)
- Sem `DL` fixo. Todos os envolvidos rolam o mesmo Teste de Atributo.
- **Vencedor:** Maior `Resultado`.
- **Empate:** Os empatados repetem o Teste até haver vencedor.
- **Críticos e Falhas Críticas:** Falha Crítica (`1-1`) é o **menor resultado possível**; Acerto Crítico (`6-6+`) é o **maior resultado possível** (supera inclusive resultados numéricos maiores de rolagens não-críticas). Empate entre dois Críticos ou duas Falhas Críticas exige repetição; ambos ainda geram Oportunidades normalmente.

### Teste Aberto (`Open Check`)
- Sem `DL` fixo; o `Resultado` mede a qualidade ou grau de informação obtida:

| Resultado | Grau de Desempenho |
| :--- | :--- |
| **7+** | Feito por alguém com pouco treino/talento (informação básica). |
| **10+** | Feito por alguém competente/talentoso. |
| **13+** | Trabalho de especialista ou prodígio. |
| **16+** | Resultado digno de entrar para a história. |

### Teste em Grupo (`Group Check`)
1. O grupo escolhe **1 Líder (`Leader`)**; os demais são **Apoiadores (`Supporting Characters`)**.
2. Cada Apoiador faz um **Teste de Apoio (`Support Check`)** com os mesmos Atributos do Líder e **`DL` fixo = 10**.
   - *Nota:* Críticos e Falhas Críticas em Testes de Apoio contam como sucesso/falha automática, mas **não geram Oportunidades**.
3. Cada Apoiador bem-sucedido concede **`+1` de bônus** ao Teste do Líder.
4. Se algum Apoiador bem-sucedido possuir um **Laço (`Bond`) com o Líder**, soma-se também a **maior Força de Laço (`Bond Strength`)** entre os Apoiadores bem-sucedidos (**apenas a maior única**, não a soma de todas).
5. O Líder realiza o Teste final (que pode gerar Oportunidades normalmente). O resultado afeta todo o grupo participante.

### Testes Frequentes (Tabela de Referência)
| Situação | Teste Sugerido |
| :--- | :--- |
| Mover-se em silêncio, esconder-se, agir sem ser notado | `【DEX + DEX】` |
| Evitar armadilha ou fugir de prédio desabando | `【DEX + INS】` |
| Antecipar movimentos e surpreender alguém | `【DEX + INS】` |
| Fabricar ou consertar algo | `【DEX + INS】` |
| Mover-se com graça para chamar atenção | `【DEX + WLP】` |
| Examinar ou investigar alguém/algo | `【INS + INS】` |
| Recordar informações úteis | `【INS + INS】` |
| Obter informações em conversa | `【INS + WLP】` |
| Persuadir por autoridade ou diplomacia | `【INS + WLP】` |
| Trabalho físico pesado (erguer grade, empurrar estátua) | `【MIG + MIG】` |
| Resistir a dor intensa ou fadiga | `【MIG + WLP】` |
| Intimidar com força física | `【MIG + WLP】` |

---

## 7. Regras de Sucesso, Falha e Regras Opcionais de Testes

- **Irrevogabilidade (`Never Subvert`):** O resultado dos dados nunca pode ser invertido arbitrariamente, exceto pelas mecânicas oficiais (Traços, Laços, Sucesso com Custo).
- **Sem Repetição (`No Do-Overs`):** Um sucesso não exige testes de confirmação; uma falha impede tentar novamente a mesma ação a menos que a situação mude drasticamente.
- **Regra Opcional — Sucesso com Custo (`Success at a Cost`):** Após uma falha (exceto **Falha Crítica**), o `GM` ou jogador pode propor um custo severo para converter a falha em sucesso. O `Resultado` e o `HR` do Teste permanecem os mesmos da rolagem original.
- **Regra Opcional — Invocar para Falhar (`Invoking to Fail`):** Uma vez por cena, antes de rolar um Teste (não aplicável a `Support Checks`), o jogador pode invocar um Traço ou Laço para **falhar automaticamente** com `Resultado = 0` e `HR = 0`, ganhando **1 Ponto de Fabula**. Não é possível usar *Sucesso com Custo* nesse Teste.
- **Regra Opcional — Escolha Compartilhada de Atributo (`Shared Attribute Choice`):** Em Testes de Atributo não fixados por regra (não vale para Precisão/Magia), o jogador escolhe 1 dos Atributos e o `GM` escolhe o outro (podendo repetir o mesmo).

---

## 8. Relógios (Clocks)

Relógios rastreiam progresso complexo, perigos crescentes ou contagem regressiva, normalmente com **4 a 12 seções**.

### Avançando ou Retrocedendo um Relógio via Testes
- **Para Relógios de Progresso (ou para apagar seções de um Relógio):**
  - Sucesso no Teste: **+1 seção** (ou apaga 1).
  - Superou `DL` (ou resultado oposto) por **3 ou mais**: **+1 seção adicional** (total 2).
  - Superou `DL` (ou resultado oposto) por **6 ou mais**: **+2 seções adicionais** (total 3).
  - Acerto Crítico (gastando a Oportunidade *Progresso*): **+2 seções adicionais**.
- **Para Relógios de Ameaça (ao falhar em Testes):**
  - Falha no Teste: **+1 seção**.
  - Falhou por **3 ou mais** abaixo do `DL`: **+1 seção adicional** (total 2).
  - Falhou por **6 ou mais** abaixo do `DL`: **+2 seções adicionais** (total 3).
  - Falha Crítica (Oportunidade *Progresso* da oposição): **+2 seções adicionais**.
- **Eventos Narrativos (`Other Events`):** O `GM` pode preencher/apagar **1 seção** (evento comum) ou **2 seções** (evento maior) sem Teste.
- **Rastreadores de Tempo (`Time Trackers`):** Relógios ligados a tempo narrativo (ex.: "4 dias até o ataque") não são alterados diretamente por Testes.
