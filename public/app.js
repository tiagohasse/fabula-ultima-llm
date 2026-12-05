const NOMES_DOMINIO = {
  testes_atributos: "Testes & Atributos",
  fabula_lacos: "Fabula & Laços",
  conflitos_acoes: "Conflitos & Ações",
  dano_afinidades: "Dano & Afinidades",
  status_recuperacao: "Status & Recuperação",
  magias_rituais: "Magias & Rituais",
  equipamentos_projetos: "Equipamentos & Projetos",
  classes_habilidades: "Classes & Habilidades",
  mestre_bestiario: "Mestre & Bestiário",
  indefinido: "Busca Geral (Fallback)",
  fora_do_escopo: "Fora do Escopo",
};

const NOMES_EVIDENCIA = {
  fundamentado: { texto: "Fundamentado na base", classe: "fundamentado" },
  fora_do_escopo: { texto: "Fora do sistema", classe: "alerta" },
  sem_evidencia: { texto: "Sem regra correspondente", classe: "alerta" },
  limite_tokens: { texto: "Limite de tokens atingido", classe: "alerta" },
};

let sessao = crypto.randomUUID();
let limiteTokensSessao = 20000;

const conversa = document.getElementById("conversa");
const form = document.getElementById("form-consulta");
const campo = document.getElementById("texto");
const botaoEnviar = document.getElementById("enviar");
const botaoLimpar = document.getElementById("btn-limpar");
const statusBase = document.getElementById("status-base");
const medidorTokens = document.getElementById("medidor-tokens");
const tokensSessaoEl = document.getElementById("tokens-sessao");
const tokensLimiteEl = document.getElementById("tokens-limite");
const contadorChars = document.getElementById("contador-chars");
const chipsContainer = document.getElementById("chips-exemplos");

carregarStatus();

async function carregarStatus() {
  try {
    const r = await fetch("/api/status");
    if (!r.ok) throw new Error();
    const dados = await r.json();
    limiteTokensSessao = dados.limiteTokensSessao || 20000;
    tokensLimiteEl.textContent = limiteTokensSessao.toLocaleString("pt-BR");
    campo.maxLength = dados.limiteTexto || 900;
    statusBase.textContent = `${dados.totalArquivos} arquivos (${dados.totalTrechos} seções)`;
  } catch {
    statusBase.textContent = "Base indisponível";
  }
}

function atualizarContadorTokens(tokensSessao) {
  const total = tokensSessao?.total ?? 0;
  const limite = tokensSessao?.limite ?? limiteTokensSessao;
  tokensSessaoEl.textContent = total.toLocaleString("pt-BR");
  tokensLimiteEl.textContent = limite.toLocaleString("pt-BR");
  medidorTokens.classList.toggle("alerta", total >= limite * 0.8);
}

function adicionarMensagemSimples(classe, texto) {
  const artigo = document.createElement("article");
  artigo.className = `msg ${classe}`;
  artigo.textContent = texto;
  conversa.appendChild(artigo);
  artigo.scrollIntoView({ behavior: "smooth", block: "end" });
  return artigo;
}

function renderizarTextoSeguro(texto) {
  const container = document.createElement("div");
  container.className = "corpo-veredito";

  const linhas = String(texto ?? "").replace(/\r\n/g, "\n").split("\n");
  let listaAtual = null;

  for (const linhaBruta of linhas) {
    const linha = linhaBruta.trim();
    if (!linha) {
      listaAtual = null;
      continue;
    }

    if (/^-{3,}$/.test(linha)) {
      listaAtual = null;
      const hr = document.createElement("hr");
      container.appendChild(hr);
      continue;
    }

    const titulo = linha.match(/^#{1,6}\s+(.+)/);
    if (titulo) {
      listaAtual = null;
      const h = document.createElement("p");
      h.className = "veredito-subtitulo";
      anexarInlineSeguro(h, titulo[1]);
      container.appendChild(h);
      continue;
    }

    const citacao = linha.match(/^>\s*(.+)/);
    if (citacao) {
      listaAtual = null;
      const bq = document.createElement("blockquote");
      anexarInlineSeguro(bq, citacao[1]);
      container.appendChild(bq);
      continue;
    }

    const itemLista = linha.match(/^(?:[-*•]|\d+\.)\s+(.+)/);
    if (itemLista) {
      if (!listaAtual) {
        listaAtual = document.createElement("ul");
        container.appendChild(listaAtual);
      }
      const li = document.createElement("li");
      anexarInlineSeguro(li, itemLista[1]);
      listaAtual.appendChild(li);
      continue;
    }

    listaAtual = null;
    const p = document.createElement("p");
    anexarInlineSeguro(p, linha);
    container.appendChild(p);
  }

  return container;
}

function anexarInlineSeguro(elementoPai, texto) {
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let ultimoIndice = 0;

  for (const match of texto.matchAll(regex)) {
    if (match.index > ultimoIndice) {
      elementoPai.appendChild(document.createTextNode(texto.slice(ultimoIndice, match.index)));
    }
    const trecho = match[0];
    if (trecho.startsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = trecho.slice(2, -2);
      elementoPai.appendChild(strong);
    } else if (trecho.startsWith("*")) {
      const em = document.createElement("em");
      em.textContent = trecho.slice(1, -1);
      elementoPai.appendChild(em);
    } else if (trecho.startsWith("`")) {
      const code = document.createElement("code");
      code.textContent = trecho.slice(1, -1);
      elementoPai.appendChild(code);
    }
    ultimoIndice = match.index + trecho.length;
  }

  if (ultimoIndice < texto.length) {
    elementoPai.appendChild(document.createTextNode(texto.slice(ultimoIndice)));
  }
}

function criarBlocoFontes(fontes) {
  if (!Array.isArray(fontes) || fontes.length === 0) return null;

  const details = document.createElement("details");
  details.className = "fontes-box";

  const summary = document.createElement("summary");
  summary.textContent = `Fontes consultadas na base (${fontes.length} ${fontes.length === 1 ? "trecho" : "trechos"})`;
  details.appendChild(summary);

  const lista = document.createElement("div");
  lista.className = "fontes-lista";

  for (const f of fontes) {
    const item = document.createElement("div");
    item.className = "fonte-item";

    const cabecalho = document.createElement("div");
    cabecalho.className = "fonte-cabecalho";

    const nome = document.createElement("span");
    nome.textContent = f.caminho;

    const score = document.createElement("span");
    score.className = "fonte-score";
    score.textContent = `relevância ${f.pontuacao}`;

    cabecalho.append(nome, score);

    const pre = document.createElement("pre");
    pre.className = "fonte-trecho";
    pre.textContent = f.trecho;

    item.append(cabecalho, pre);
    lista.appendChild(item);
  }

  details.appendChild(lista);
  return details;
}

function preencherCartaoOraculo(cartao, dados) {
  cartao.textContent = "";

  const { triagem, resposta, statusEvidencia, fontes, uso, modelo } = dados;

  const etiquetas = document.createElement("div");
  etiquetas.className = "etiquetas";

  const dominios =
    Array.isArray(triagem.dominios) && triagem.dominios.length > 0
      ? triagem.dominios
      : [triagem.dominio];

  dominios.forEach((dom, idx) => {
    const badgeDominio = document.createElement("span");
    badgeDominio.className = idx === 0 ? "tag dominio" : "tag dominio-secundario";
    badgeDominio.textContent = NOMES_DOMINIO[dom] || dom;
    etiquetas.appendChild(badgeDominio);
  });

  const badgeTipo = document.createElement("span");
  badgeTipo.className = "tag";
  badgeTipo.textContent = triagem.tipo_duvida.replaceAll("_", " ");
  etiquetas.appendChild(badgeTipo);

  const badgeUrgencia = document.createElement("span");
  badgeUrgencia.className = `tag ${triagem.urgencia_mesa === "rapida" ? "rapida" : ""}`;
  badgeUrgencia.textContent = triagem.urgencia_mesa === "rapida" ? "Mesa rápida" : "Aprofundada";
  etiquetas.appendChild(badgeUrgencia);

  const infoEvidencia = NOMES_EVIDENCIA[statusEvidencia];
  if (infoEvidencia) {
    const badgeEvidencia = document.createElement("span");
    badgeEvidencia.className = `tag ${infoEvidencia.classe}`;
    badgeEvidencia.textContent = infoEvidencia.texto;
    etiquetas.appendChild(badgeEvidencia);
  }

  const meta = document.createElement("div");
  meta.className = "meta-triagem";

  const linhaResumo = document.createElement("div");
  linhaResumo.textContent = `Resumo: ${triagem.resumo}`;
  meta.appendChild(linhaResumo);

  if (Array.isArray(triagem.termos_busca) && triagem.termos_busca.length > 0) {
    const linhaTermos = document.createElement("div");
    linhaTermos.className = "meta-termos";
    linhaTermos.textContent = `Termos buscados: ${triagem.termos_busca.join(", ")}`;
    meta.appendChild(linhaTermos);
  }

  const corpo = renderizarTextoSeguro(resposta);

  cartao.append(etiquetas, meta, corpo);

  const blocoFontes = criarBlocoFontes(fontes);
  if (blocoFontes) {
    cartao.appendChild(blocoFontes);
  }

  const rodape = document.createElement("div");
  rodape.className = "rodape-msg";

  const tTriagem = uso?.triagem?.total ?? 0;
  const tOraculo = uso?.resposta?.total ?? 0;
  const tTurno = uso?.turno?.total ?? tTriagem + tOraculo;
  const sufixoEst = uso?.turno?.estimado ? " (estimado)" : "";

  const infoTokens = document.createElement("span");
  infoTokens.textContent = `Tokens: Triagem ${tTriagem} | Oráculo ${tOraculo} | Turno ${tTurno}${sufixoEst}`;

  const infoModelo = document.createElement("span");
  infoModelo.textContent = `Modelo: ${modelo || "desconhecido"}`;

  rodape.append(infoTokens, infoModelo);
  cartao.appendChild(rodape);

  if (uso?.sessao) {
    atualizarContadorTokens(uso.sessao);
  }
}

async function enviarPergunta(textoBruto) {
  const texto = textoBruto.trim();
  if (!texto) return;

  adicionarMensagemSimples("eu", texto);
  campo.value = "";
  contadorChars.textContent = "0";
  botaoEnviar.disabled = true;

  const cartao = adicionarMensagemSimples("ia", "Consultando os arquivos de Fabula Ultima...");

  try {
    const r = await fetch("/api/consultar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessao, texto }),
    });
    const dados = await r.json();

    if (!r.ok) {
      cartao.classList.add("erro");
      cartao.textContent = dados.erro || "Erro ao consultar o Oráculo.";
      if (dados.tokensSessao) atualizarContadorTokens(dados.tokensSessao);
      return;
    }

    preencherCartaoOraculo(cartao, dados);
  } catch {
    cartao.classList.add("erro");
    cartao.textContent = "Não foi possível falar com o servidor local. Ele está rodando?";
  } finally {
    botaoEnviar.disabled = false;
    campo.focus();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  enviarPergunta(campo.value);
});

campo.addEventListener("input", () => {
  contadorChars.textContent = String(campo.value.length);
});

campo.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});

chipsContainer.addEventListener("click", (e) => {
  const chip = e.target.closest("button[data-pergunta]");
  if (!chip || botaoEnviar.disabled) return;
  campo.value = chip.dataset.pergunta;
  contadorChars.textContent = String(campo.value.length);
  form.requestSubmit();
});

botaoLimpar.addEventListener("click", async () => {
  try {
    await fetch("/api/sessao/limpar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessao }),
    });
  } catch {}
  sessao = crypto.randomUUID();
  atualizarContadorTokens({ total: 0, limite: limiteTokensSessao });

  conversa.textContent = "";
  const aviso = document.createElement("article");
  aviso.className = "msg ia boas-vindas";
  const p = document.createElement("p");
  p.textContent = "Nova mesa iniciada! Memória de conversa e contador de tokens zerados.";
  aviso.appendChild(p);
  conversa.appendChild(aviso);
  campo.focus();
});
