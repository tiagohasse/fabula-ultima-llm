
const URL_PADRAO = "https://openrouter.ai/api/v1/chat/completions";
const MODELO_PADRAO = "openrouter/free";
const TIMEOUT_PADRAO_MS = 45_000;

export function obterConfigLLM() {
  return {
    url: process.env.LLM_URL || URL_PADRAO,
    modelo: process.env.LLM_MODELO || MODELO_PADRAO,
    chave: process.env.OPENROUTER_API_KEY || "",
    timeoutMs: Number(process.env.LLM_TIMEOUT_MS) || TIMEOUT_PADRAO_MS,
  };
}

export async function chamarLLM(
  mensagens,
  { temperatura = 0.2, maxTokens = 700, etapa = "llm", reasoningEffort = null, _tentativa = 1 } = {}
) {
  const { url, modelo, chave, timeoutMs } = obterConfigLLM();
  const ehOpenRouter = url.includes("openrouter.ai");

  const headers = {
    "Content-Type": "application/json",
  };
  if (chave) {
    headers.Authorization = `Bearer ${chave}`;
  }
  if (ehOpenRouter) {
    headers["HTTP-Referer"] = "http://localhost:3000";
    headers["X-Title"] = "Oraculo Fabula Ultima";
  }

  const payload = {
    model: modelo,
    messages: mensagens,
    temperature: temperatura,
    max_tokens: maxTokens,
  };
  if (ehOpenRouter && reasoningEffort) {
    payload.reasoning =
      reasoningEffort === "none"
        ? { enabled: false }
        : { effort: reasoningEffort, exclude: true };
  }

  let respostaHTTP;
  try {
    respostaHTTP = await fetch(url, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(timeoutMs),
      body: JSON.stringify(payload),
    });
  } catch (erro) {
    if (erro?.name === "TimeoutError") {
      throw new Error(`Tempo esgotado (${Math.round(timeoutMs / 1000)}s) aguardando a LLM.`);
    }
    throw new Error(`Falha de conexão com a LLM (${url}): ${erro.message}`);
  }

  if (!respostaHTTP.ok) {
    const corpoBruto = await respostaHTTP.text();
    const detalhe = corpoBruto.slice(0, 300);
    if (respostaHTTP.status === 400 && payload.reasoning) {
      console.warn(
        `[aviso:${etapa}] Modelo/provedor rejeitou parâmetro reasoning (${detalhe.slice(0, 120)}). Tentando novamente sem reasoning...`
      );
      return chamarLLM(mensagens, {
        temperatura,
        maxTokens,
        etapa,
        reasoningEffort: null,
        _tentativa,
      });
    }
    if (respostaHTTP.status === 401) {
      throw new Error("Chave da API inválida ou ausente (HTTP 401). Verifique o arquivo .env.");
    }
    if (respostaHTTP.status === 429) {
      const { mensagem, detalheBruto } = descreverErro429(corpoBruto, respostaHTTP.headers);
      console.warn(`[aviso:${etapa}] HTTP 429: ${detalheBruto}`);
      throw new Error(mensagem);
    }
    throw new Error(`LLM respondeu HTTP ${respostaHTTP.status}: ${detalhe}`);
  }

  const dados = await respostaHTTP.json();
  const escolha = dados.choices?.[0];
  const texto = escolha?.message?.content?.trim() ?? "";
  const motivoFim = escolha?.finish_reason ?? "";
  const modeloUsado = dados.model ?? modelo;

  if (!texto && motivoFim === "length" && _tentativa === 1 && maxTokens < 1600) {
    const novoLimite = Math.min(2000, maxTokens * 2);
    console.warn(
      `[aviso:${etapa}] ${modeloUsado} cortou a resposta (finish_reason=length, content vazio). Tentando novamente com max_tokens=${novoLimite}...`
    );
    return chamarLLM(mensagens, {
      temperatura,
      maxTokens: novoLimite,
      etapa,
      reasoningEffort,
      _tentativa: 2,
    });
  }

  const usoBruto = dados.usage;
  let uso;
  if (usoBruto && (typeof usoBruto.prompt_tokens === "number" || typeof usoBruto.completion_tokens === "number")) {
    const entrada = Number(usoBruto.prompt_tokens ?? 0);
    const saida = Number(usoBruto.completion_tokens ?? 0);
    const total = Number(usoBruto.total_tokens ?? entrada + saida);
    uso = { entrada, saida, total, estimado: false };
  } else {
    const charsEntrada = mensagens.reduce((soma, m) => soma + String(m.content ?? "").length, 0);
    const entrada = Math.max(1, Math.ceil(charsEntrada / 4));
    const saida = Math.max(1, Math.ceil(texto.length / 4));
    uso = { entrada, saida, total: entrada + saida, estimado: true };
  }

  const sufixo = uso.estimado ? " (estimado)" : "";
  console.log(
    `[tokens:${etapa}] entrada ${uso.entrada} | saída ${uso.saida} | total ${uso.total}${sufixo} | modelo ${modeloUsado}`
  );

  return { texto, uso, modelo: modeloUsado };
}

function descreverErro429(corpoBruto, headers = null) {
  let mensagemProvedor = "";
  let resetBruto = headers?.get?.("x-ratelimit-reset") ?? null;
  const retryAfter = headers?.get?.("retry-after") ?? null;

  try {
    const json = JSON.parse(corpoBruto);
    const partes = [json?.error?.message, json?.error?.metadata?.raw, json?.message]
      .filter((v) => typeof v === "string" && v.trim())
      .map((v) => v.trim());
    mensagemProvedor = [...new Set(partes)].join(" | ");

    const metaHeaders = json?.error?.metadata?.headers;
    if (!resetBruto && metaHeaders && typeof metaHeaders === "object") {
      resetBruto = metaHeaders["X-RateLimit-Reset"] ?? metaHeaders["x-ratelimit-reset"] ?? null;
    }
  } catch {
    mensagemProvedor = String(corpoBruto ?? "").replace(/\s+/g, " ").trim();
  }

  const detalheBruto = (mensagemProvedor || "sem detalhes do provedor").slice(0, 300);
  const textoNorm = detalheBruto.toLowerCase();

  if (/per-day|per day|daily|por dia|day limit/.test(textoNorm)) {
    const horarioReset = formatarReset(resetBruto);
    const trechoReset = horarioReset ? ` Próximo reset previsto: ${horarioReset}.` : "";
    return {
      tipo: "limite_diario",
      mensagem: `Limite diário de requisições do modelo gratuito atingido (HTTP 429).${trechoReset} Use Ollama local ou troque de chave/provedor no .env.`,
      detalheBruto,
    };
  }

  if (/per-min|per minute|\brpm\b|\btpm\b|por minuto|minute limit/.test(textoNorm)) {
    const espera = Number(retryAfter);
    const trechoEspera =
      Number.isFinite(espera) && espera > 0 && espera <= 120
        ? ` Aguarde cerca de ${Math.ceil(espera)}s e tente novamente.`
        : " Aguarde alguns segundos e tente novamente.";
    return {
      tipo: "limite_minuto",
      mensagem: `Limite de requisições por minuto atingido (HTTP 429).${trechoEspera}`,
      detalheBruto,
    };
  }

  if (/upstream|temporarily rate-limited|provider|overloaded|capacity/.test(textoNorm)) {
    return {
      tipo: "upstream",
      mensagem:
        "O provedor do modelo gratuito está temporariamente congestionado (HTTP 429). Tente novamente em instantes.",
      detalheBruto,
    };
  }

  const resumo = mensagemProvedor ? `: ${mensagemProvedor.slice(0, 160)}` : ". Tente novamente em instantes.";
  return {
    tipo: "generico",
    mensagem: `Limite de requisições atingido (HTTP 429)${resumo}`,
    detalheBruto,
  };
}

function formatarReset(valor) {
  const num = Number(valor);
  if (!Number.isFinite(num) || num <= 0) return "";
  const ms = num > 1e12 ? num : num * 1000;
  const data = new Date(ms);
  if (Number.isNaN(data.getTime()) || ms < Date.now() - 60_000) return "";
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
