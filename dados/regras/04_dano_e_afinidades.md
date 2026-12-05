# Dano, Tipos de Dano e Afinidades (Damage, Types & Affinities)

> **Fonte:** *Fabula Ultima Core Rulebook* (Capítulo 2: Game Rules, pp. 68–69, 92–93).

---

## 1. Cálculo de Dano Base (Base Damage Calculation)

- **Ataques com Arma:** `【HR + modificador fixo da arma】` (onde `HR` é o maior dos dois dados rolados no Teste de Precisão).
- **Combate com Duas Armas (`Two-Weapon Fighting`):** Em ambos os ataques, **`HR` é sempre tratado como `0`**, aplicando apenas o modificador fixo e bônus aplicáveis.
- **Magias Ofensivas:** Conforme fórmula da magia (geralmente `【HR + valor fixo】`, usando o `HR` do Teste Mágico).
- **Aplicação de Dano:** O alvo perde Pontos de Vida (`HP`) iguais ao dano final calculado após modificadores e Afinidades. O `HP` nunca cai abaixo de `0`.

---

## 2. Os 9 Tipos de Dano (Damage Types)

Todo dano em *Fabula Ultima* pertence a um dos 9 tipos oficiais:

| Tipo de Dano (`Damage Type`) | Origem Típica |
| :--- | :--- |
| **Físico (`Physical`)** | Armas comuns, impactos e golpes físicos. |
| **Ar (`Air`)** | Ventos sobrenaturais e criaturas dos céus. |
| **Raio (`Bolt`)** | Relâmpagos e eletricidade. |
| **Trevas (`Dark`)** | Mortos-vivos e magia destrutiva/profana. |
| **Terra (`Earth`)** | Tremores sobrenaturais e espíritos da terra. |
| **Fogo (`Fire`)** | Chamas, magma e calor intenso. |
| **Gelo (`Ice`)** | Temperaturas baixíssimas e magia glacial. |
| **Luz (`Light`)** | Energia espiritual pura e sagrada. |
| **Veneno (`Poison`)** | Toxinas, infecções e poluição. |

---

## 3. Afinidades de Dano e Precedência (Damage Affinities & Interactions)

Criaturas e personagens podem possuir **Afinidades (`Affinities`)** específicas para cada tipo de dano:

| Afinidade (`Affinity`) | Abreviação Padrão | Efeito Mecânico sobre o Dano Recebido |
| :--- | :--- | :--- |
| **Vulnerável (`Vulnerable`)** | `VU` | Perde o **dobro (`2×`)** da quantidade normal de `HP`. |
| **Resistente (`Resistant`)** | `RS` | Perde **metade (`÷2`, arredondado para baixo)** da quantidade normal de `HP`. |
| **Imune (`Immune`)** | `IM` | Perde **`0 HP`** (nenhum dano). |
| **Absorve (`Absorbs`)** | `AB` | Perde `0 HP` e **recupera `HP` igual ao dano** que sofreria. |

### Regras de Interação Entre Múltiplas Afinidades
Quando múltiplos efeitos, equipamentos, espécies ou habilidades concedem Afinidades diferentes ao mesmo tipo de dano simultaneamente, aplica-se a seguinte hierarquia estrita:

1. **Absorção (`Absorption`) sobrepõe TODAS as outras Afinidades** (vence `IM`, `RS` e `VU`).
2. **Imunidade (`Immunity`) sobrepõe Resistência (`Resistance`) e Vulnerabilidade (`Vulnerability`)** (só perde para `AB`).
3. **Vulnerabilidade (`Vulnerability`) + Resistência (`Resistance`) se anulam mutuamente:** Se um personagem for simultaneamente Vulnerável e Resistente ao mesmo tipo de dano, é tratado como **sem Afinidade (`normal`)** para aquele tipo.

> **Nota sobre Ordem das Operações:** Se houver modificadores numéricos diretos no dano (adições/subtrações, como dano extra ou redução fixa), aplica-se sempre a ordem padrão: **Adições → Subtrações → Multiplicações (`×2` da Vulnerabilidade) → Divisões (`÷2` da Resistência, arredondado para baixo)**. *(Observação: habilidades específicas que alterem o momento de redução são regidas por Específico Sobrepõe Geral).*

---

## 4. Dano Extra e Alteração de Tipo de Dano (Extra Damage & Changing Damage Types)

### Dano Extra (`Extra Damage`)
- Efeitos que concedem **"dano extra" (`extra damage`)** **só se aplicam** a ataques ou magias que **já causam dano**.
- **Nunca** se aplicam a ataques, magias ou habilidades que não causam dano.

### Alteração de Tipo de Dano (`Changing Damage Types`)
- Quando múltiplos efeitos alteram o tipo de dano de uma arma ou magia, **o efeito mais recente sobrescreve (`overwrites`)** quaisquer alterações anteriores.
- Quando o efeito mais recente termina (ex.: um efeito pontual de 1 ataque), o tipo de dano **retorna ao tipo anterior** (não necessariamente ao padrão original se ainda houver outro efeito de cena ativo).
  - *Exemplo oficial:* Uma espada causa dano `Physical`. A magia *Soul Weapon* a faz causar `Light` até o fim da cena. Se você aplicar uma infusão *Cyclone* em um ataque, aquele ataque específico causa `Air`, e os ataques seguintes voltam a causar `Light` enquanto *Soul Weapon* durar.

---

## 5. Dano Improvisado (Improvising Damage)

Para perigos ambientais, armadilhas, quedas ou danos colaterais de Rituais (sem ficha de ataque/magia), usa-se a tabela de referência pelo **Nível dos Personagens** (ou nível do grupo):

| Nível (`Level`) | Dano Menor (`Minor Damage`) | Dano Pesado (`Heavy Damage`) | Dano Massivo (`Massive Damage`) |
| :--- | :---: | :---: | :---: |
| **5+** | **10** | **30** | **40** |
| **20+** | **20** | **40** | **60** |
| **40+** | **30** | **50** | **80** |

- **Regra de Letalidade Ambiental:** Fontes de dano como armadilhas e perigos ambientais **nunca podem matar um `PC`** diretamente (a menos que o jogador escolha **Sacrificar-se** ao chegar a `0 HP`). Se cair a `0 HP`, o `PC` se **Rende (`Surrender`)** e sofre as consequências narrativas aplicáveis.
