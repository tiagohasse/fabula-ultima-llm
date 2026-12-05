import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR_PROJETO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const DOMINIOS = [
  "testes_atributos",
  "fabula_lacos",
  "conflitos_acoes",
  "dano_afinidades",
  "status_recuperacao",
  "magias_rituais",
  "equipamentos_projetos",
  "classes_habilidades",
  "mestre_bestiario",
  "fora_do_escopo",
];

const STOPWORDS = new Set([
  "a", "as", "o", "os", "um", "uma", "uns", "umas", "de", "do", "da", "dos", "das",
  "em", "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "sob", "sobre",
  "entre", "ate", "apos", "antes", "durante", "contra", "e", "ou", "mas", "nem", "se",
  "que", "qual", "quais", "quem", "onde", "quando", "como", "quanto", "quantos", "porque",
  "eu", "tu", "ele", "ela", "nos", "eles", "elas", "meu", "minha", "seu", "sua", "isso",
  "isto", "aquilo", "esse", "essa", "este", "esta", "aqui", "ali", "la", "ser", "estar",
  "ter", "haver", "fazer", "pode", "posso", "podem", "poderia", "consigo", "funciona",
  "funcionam", "acontece", "regra", "regras", "jogo", "sistema", "fabula", "ultima",
  "algum", "alguma", "alguns", "todo", "toda", "todos", "todas", "mais", "menos", "muito",
  "muita", "pouco", "ja", "ainda", "tambem", "so", "apenas", "nao", "sim", "ao", "aos",
  "the", "and", "for", "with", "from", "that", "this", "what", "when", "where", "how",
  "can", "does", "do", "is", "are", "be", "to", "of", "in", "on", "at", "by", "or", "an",
]);

const SIGLAS_VALIDAS = new Set([
  "hp", "mp", "hr", "dl", "vu", "rs", "im", "ab", "ip", "xp", "pc", "gm", "pu", "pv", "pm", "pi",
]);

let indice = {
  pasta: "",
  arquivos: [],
  trechos: [],
  idf: new Map(),
};

export function inferirDominio(nomeArquivo) {
  const nome = nomeArquivo.toLowerCase();
  if (nome.startsWith("01_") || nome.includes("teste") || nome.includes("atributo")) return "testes_atributos";
  if (nome.startsWith("02_") || nome.includes("fabula") || nome.includes("laco")) return "fabula_lacos";
  if (nome.startsWith("03_") || nome.includes("conflito") || nome.includes("acao") || nome.includes("acoes")) return "conflitos_acoes";
  if (nome.startsWith("04_") || nome.includes("dano") || nome.includes("afinidad")) return "dano_afinidades";
  if (nome.startsWith("05_") || nome.includes("status") || nome.includes("recupera")) return "status_recuperacao";
  if (nome.startsWith("06_") || nome.includes("magia") || nome.includes("ritual") || nome.includes("rituais")) return "magias_rituais";
  if (nome.startsWith("07_") || nome.includes("equipamento") || nome.includes("projeto")) return "equipamentos_projetos";
  if (
    nome.startsWith("08_") ||
    nome.startsWith("09_") ||
    nome.startsWith("10_") ||
    nome.startsWith("11_") ||
    nome.startsWith("12_") ||
    nome.includes("classe") ||
    nome.includes("atlas")
  ) {
    return "classes_habilidades";
  }
  if (nome.startsWith("13_") || nome.includes("mestre") || nome.includes("bestiario")) return "mestre_bestiario";
  return "testes_atributos";
}

export function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[`*_~>#|()[\]{}【】]/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenizar(texto) {
  const limpo = normalizarTexto(texto);
  if (!limpo) return [];

  const tokens = [];
  for (const bruto of limpo.split(" ")) {
    const palavra = bruto.replace(/^-+|-+$/g, "");
    if (!palavra) continue;
    if (STOPWORDS.has(palavra)) continue;
    if (palavra.length < 3 && !SIGLAS_VALIDAS.has(palavra) && !/^\d+$/.test(palavra)) continue;

    tokens.push(palavra);

    if (palavra.length > 4 && palavra.endsWith("s") && !palavra.endsWith("ss")) {
      tokens.push(palavra.slice(0, -1));
    }
  }
  return tokens;
}

export function fatiarMarkdown(nomeArquivo, conteudo) {
  const dominio = inferirDominio(nomeArquivo);
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");

  let tituloH1 = nomeArquivo.replace(/\.md$/i, "");
  let tituloH2 = "";
  let tituloH3 = "";
  let referenciaLivro = "";
  let buffer = [];
  const blocosBrutos = [];

  const fecharBloco = () => {
    const texto = buffer.join("\n").trim();
    buffer = [];
    if (!texto || texto === "---") return;

    const partesSecao = [tituloH2, tituloH3].filter(Boolean);
    const secao = partesSecao.length > 0 ? partesSecao.join(" > ") : tituloH1;
    blocosBrutos.push({
      arquivo: nomeArquivo,
      dominio,
      tituloArquivo: tituloH1,
      secao,
      referenciaLivro,
      texto,
    });
  };

  for (const linha of linhas) {
    const mH1 = linha.match(/^#\s+(.+)/);
    if (mH1) {
      fecharBloco();
      tituloH1 = mH1[1].trim();
      tituloH2 = "";
      tituloH3 = "";
      continue;
    }

    if (!referenciaLivro && !tituloH2 && /^>\s*\*\*Fonte/i.test(linha)) {
      referenciaLivro = linha.replace(/^>\s*/, "").trim();
      continue;
    }

    const mH2 = linha.match(/^##\s+(.+)/);
    if (mH2) {
      fecharBloco();
      tituloH2 = mH2[1].trim();
      tituloH3 = "";
      continue;
    }

    const mH3 = linha.match(/^###\s+(.+)/);
    if (mH3) {
      fecharBloco();
      tituloH3 = mH3[1].trim();
      continue;
    }

    buffer.push(linha);
  }
  fecharBloco();

  const MAX_TRECHO = 2400;
  const trechos = [];

  for (const bloco of blocosBrutos) {
    if (bloco.texto.length <= MAX_TRECHO) {
      trechos.push(bloco);
      continue;
    }

    const subPartes = dividirBlocoLongo(bloco.texto, MAX_TRECHO);
    subPartes.forEach((parte, idx) => {
      const tituloSub = parte.subtitulo ? `${bloco.secao} > ${parte.subtitulo}` : `${bloco.secao} (parte ${idx + 1})`;
      trechos.push({
        ...bloco,
        secao: tituloSub,
        texto: parte.texto,
      });
    });
  }

  return trechos.map((t, i) => {
    const textoTituloNorm = normalizarTexto(`${t.arquivo} ${t.tituloArquivo} ${t.secao}`);
    const textoCorpoNorm = normalizarTexto(t.texto);
    const freqTitulo = contarFrequencia(tokenizar(textoTituloNorm));
    const freqCorpo = contarFrequencia(tokenizar(textoCorpoNorm));
    const vocabulario = new Set([...freqTitulo.keys(), ...freqCorpo.keys()]);

    return {
      id: `${t.arquivo}#${i + 1}`,
      arquivo: t.arquivo,
      dominio: t.dominio,
      tituloArquivo: t.tituloArquivo,
      secao: t.secao,
      caminho: `${t.arquivo} > ${t.secao}`,
      referenciaLivro: t.referenciaLivro,
      texto: t.texto,
      _tituloNorm: textoTituloNorm,
      _corpoNorm: textoCorpoNorm,
      _freqTitulo: freqTitulo,
      _freqCorpo: freqCorpo,
      _vocabulario: vocabulario,
    };
  });
}

function dividirBlocoLongo(texto, limite) {
  const linhas = texto.split("\n");
  const grupos = [];
  let atualTitulo = "";
  let atualLinhas = [];

  const descarregar = () => {
    const corpo = atualLinhas.join("\n").trim();
    atualLinhas = [];
    if (!corpo) return;
    if (corpo.length <= limite) {
      grupos.push({ subtitulo: atualTitulo, texto: corpo });
    } else {
      let acumulado = "";
      let parte = 1;
      for (const paragrafo of corpo.split("\n\n")) {
        if (acumulado && acumulado.length + paragrafo.length + 2 > limite) {
          grupos.push({
            subtitulo: atualTitulo ? `${atualTitulo} (${parte++})` : "",
            texto: acumulado.trim(),
          });
          acumulado = paragrafo;
        } else {
          acumulado = acumulado ? `${acumulado}\n\n${paragrafo}` : paragrafo;
        }
      }
      if (acumulado.trim()) {
        grupos.push({
          subtitulo: atualTitulo && parte > 1 ? `${atualTitulo} (${parte})` : atualTitulo,
          texto: acumulado.trim(),
        });
      }
    }
  };

  for (const linha of linhas) {
    const mH4 = linha.match(/^####\s+(.+)/);
    if (mH4) {
      descarregar();
      atualTitulo = mH4[1].trim();
      continue;
    }
    atualLinhas.push(linha);
  }
  descarregar();

  return grupos;
}

function contarFrequencia(tokens) {
  const mapa = new Map();
  for (const tok of tokens) {
    mapa.set(tok, (mapa.get(tok) ?? 0) + 1);
  }
  return mapa;
}

export async function carregarBase(pastaCustomizada) {
  const pastaRelativa = pastaCustomizada || process.env.REGRAS_DIR || "dados/regras";
  const pastaAbsoluta = path.isAbsolute(pastaRelativa)
    ? pastaRelativa
    : path.resolve(DIR_PROJETO, pastaRelativa);

  const entradas = await readdir(pastaAbsoluta, { withFileTypes: true });
  const arquivosMd = entradas
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md"))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "pt-BR"));

  if (arquivosMd.length === 0) {
    throw new Error(`Nenhum arquivo .md encontrado em ${pastaAbsoluta}.`);
  }

  const todosTrechos = [];
  for (const nome of arquivosMd) {
    const caminhoCompleto = path.join(pastaAbsoluta, nome);
    const conteudo = await readFile(caminhoCompleto, "utf8");
    todosTrechos.push(...fatiarMarkdown(nome, conteudo));
  }

  const df = new Map();
  for (const trecho of todosTrechos) {
    for (const termo of trecho._vocabulario) {
      df.set(termo, (df.get(termo) ?? 0) + 1);
    }
  }

  const totalDocs = todosTrechos.length;
  const idf = new Map();
  for (const [termo, freqDoc] of df.entries()) {
    idf.set(termo, Math.log((totalDocs + 1) / (freqDoc + 1)) + 1);
  }

  indice = {
    pasta: pastaAbsoluta,
    arquivos: arquivosMd,
    trechos: todosTrechos,
    idf,
  };

  return obterEstatisticasBase();
}

export function obterEstatisticasBase() {
  return {
    pasta: indice.pasta,
    totalArquivos: indice.arquivos.length,
    arquivos: indice.arquivos,
    totalTrechos: indice.trechos.length,
    dominios: DOMINIOS.filter((d) => d !== "fora_do_escopo"),
  };
}

export function buscarRegras(
  textoPergunta,
  {
    termosBusca = [],
    dominio = null,
    dominios = [],
    maxTrechos = 5,
    maxChars = 5600,
    limiarMinimo = 4.5,
  } = {}
) {
  if (indice.trechos.length === 0) {
    return [];
  }

  const listaDominios =
    Array.isArray(dominios) && dominios.length > 0
      ? dominios
      : dominio
        ? [dominio]
        : [];
  const dominiosValidos = [...new Set(listaDominios)].filter(
    (d) => d && d !== "fora_do_escopo" && d !== "indefinido"
  );
  const dominioPrincipal = dominiosValidos[0] ?? null;
  const dominiosSecundarios = new Set(dominiosValidos.slice(1));

  const frasesExatas = termosBusca
    .map((t) => normalizarTexto(t))
    .filter((t) => t.length >= 3);

  const pesosTermos = new Map();
  for (const tok of tokenizar(textoPergunta)) {
    pesosTermos.set(tok, Math.max(pesosTermos.get(tok) ?? 0, 1.0));
  }
  for (const termo of termosBusca) {
    for (const tok of tokenizar(termo)) {
      pesosTermos.set(tok, Math.max(pesosTermos.get(tok) ?? 0, 1.45));
    }
  }

  if (pesosTermos.size === 0 && frasesExatas.length === 0) {
    return [];
  }

  const avaliados = [];

  for (const trecho of indice.trechos) {
    let pontuacao = 0;
    let termosCasados = 0;

    for (const [termo, pesoConsulta] of pesosTermos.entries()) {
      const freqT = trecho._freqTitulo.get(termo) ?? 0;
      const freqC = trecho._freqCorpo.get(termo) ?? 0;
      if (freqT === 0 && freqC === 0) continue;

      termosCasados++;
      const pesoIdf = indice.idf.get(termo) ?? 1.0;

      const scoreTitulo = freqT > 0 ? (freqT / (freqT + 0.8)) * 2.8 : 0;
      const scoreCorpo = freqC > 0 ? (freqC / (freqC + 1.4)) * 1.15 : 0;
      pontuacao += (scoreTitulo + scoreCorpo) * pesoIdf * pesoConsulta;
    }

    let casouFraseExata = false;
    for (const frase of frasesExatas) {
      if (trecho._tituloNorm.includes(frase)) {
        pontuacao += 4.2;
        termosCasados++;
        casouFraseExata = true;
      } else if (trecho._corpoNorm.includes(frase)) {
        pontuacao += 2.0;
        termosCasados++;
        casouFraseExata = true;
      }
    }

    if (termosCasados === 0 || pontuacao <= 0) continue;

    if (pesosTermos.size >= 3 && termosCasados === 1 && !casouFraseExata) {
      pontuacao *= 0.55;
    }

    if (dominioPrincipal && trecho.dominio === dominioPrincipal) {
      pontuacao *= 1.25;
    } else if (dominiosSecundarios.has(trecho.dominio)) {
      pontuacao *= 1.18;
    }

    if (pontuacao >= limiarMinimo) {
      avaliados.push({ trecho, pontuacao: Number(pontuacao.toFixed(2)), termosCasados });
    }
  }

  avaliados.sort((a, b) => b.pontuacao - a.pontuacao);

  if (avaliados.length === 0) {
    return [];
  }

  const selecionados = [];
  const idsSelecionados = new Set();
  let charsUsados = 0;

  const tentarAdicionar = (item) => {
    if (selecionados.length >= maxTrechos) return false;
    if (idsSelecionados.has(item.trecho.id)) return false;

    const tamanhoTrecho = item.trecho.texto.length;
    if (selecionados.length > 0 && charsUsados + tamanhoTrecho > maxChars) {
      return false;
    }

    const textoLimitado =
      tamanhoTrecho > maxChars ? `${item.trecho.texto.slice(0, maxChars)}...` : item.trecho.texto;

    selecionados.push({
      id: item.trecho.id,
      arquivo: item.trecho.arquivo,
      dominio: item.trecho.dominio,
      secao: item.trecho.secao,
      caminho: item.trecho.caminho,
      referenciaLivro: item.trecho.referenciaLivro,
      pontuacao: item.pontuacao,
      texto: textoLimitado,
    });
    idsSelecionados.add(item.trecho.id);
    charsUsados += textoLimitado.length;
    return true;
  };

  if (dominiosValidos.length > 1) {
    const pisoRepresentacao = Math.max(limiarMinimo, avaliados[0].pontuacao * 0.45);
    for (const dom of dominiosValidos) {
      const melhorDoDominio = avaliados.find(
        (item) => item.trecho.dominio === dom && item.pontuacao >= pisoRepresentacao
      );
      if (melhorDoDominio) {
        tentarAdicionar(melhorDoDominio);
      }
    }
  }

  for (const item of avaliados) {
    if (selecionados.length >= maxTrechos) break;
    tentarAdicionar(item);
  }

  selecionados.sort((a, b) => b.pontuacao - a.pontuacao);

  return selecionados;
}
