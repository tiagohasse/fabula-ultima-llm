import http from "node:http";
import { readFile } from "node:fs/promises";
import { carregarBase, obterEstatisticasBase } from "./src/base.js";
import { obterConfigLLM } from "./src/llm.js";
import { classificar } from "./src/triagem.js";
import {
  responder,
  obterResumoContexto,
  obterTokensSessao,
  limparSessao,
  LIMITE_TOKENS_SESSAO,
} from "./src/resposta.js";

const PORTA = Number(process.env.PORTA) || 3000;
const LIMITE_TEXTO = 900;
const LIMITE_CORPO_BYTES = 16 * 1024;

const configLLM = obterConfigLLM();
if (!configLLM.chave && !configLLM.url.includes("localhost") && !configLLM.url.includes("127.0.0.1")) {
  console.warn("Aviso: OPENROUTER_API_KEY não definida. Copie .env.example para .env e informe sua chave.");
}

const statsBase = await carregarBase();
console.log(
  `[base] ${statsBase.totalArquivos} arquivos .md carregados (${statsBase.totalTrechos} seções indexadas)`
);

const ARQUIVOS_ESTATICOS = {
  "/": { caminho: "./public/index.html", tipo: "text/html; charset=utf-8" },
  "/index.html": { caminho: "./public/index.html", tipo: "text/html; charset=utf-8" },
  "/styles.css": { caminho: "./public/styles.css", tipo: "text/css; charset=utf-8" },
  "/app.js": { caminho: "./public/app.js", tipo: "text/javascript; charset=utf-8" },
};

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${PORTA}`);
  const rota = url.pathname;

  if (req.method === "GET" && Object.hasOwn(ARQUIVOS_ESTATICOS, rota)) {
    try {
      const { caminho, tipo } = ARQUIVOS_ESTATICOS[rota];
      const conteudo = await readFile(new URL(caminho, import.meta.url));
      res.writeHead(200, {
        "Content-Type": tipo,
        "Cache-Control": "no-cache",
      });
      return res.end(conteudo);
    } catch (erro) {
      console.error("[static]", erro.message);
      res.writeHead(500).end("Erro interno ao carregar interface.");
      return;
    }
  }

  if (req.method === "GET" && rota === "/api/status") {
    const base = obterEstatisticasBase();
    const { modelo, url: llmUrl } = obterConfigLLM();
    return enviarJSON(res, 200, {
      totalArquivos: base.totalArquivos,
      totalTrechos: base.totalTrechos,
      dominios: base.dominios,
      limiteTexto: LIMITE_TEXTO,
      limiteTokensSessao: LIMITE_TOKENS_SESSAO,
      modeloConfigurado: modelo,
      provedorLocal: llmUrl.includes("localhost") || llmUrl.includes("127.0.0.1"),
    });
  }

  if (req.method === "POST" && rota === "/api/sessao/limpar") {
    const corpo = await lerJSON(req, res);
    if (!corpo) return;

    const { sessao } = corpo;
    if (!sessao || typeof sessao !== "string") {
      return enviarJSON(res, 400, { erro: "Informe o identificador da sessão." });
    }
    limparSessao(sessao);
    return enviarJSON(res, 200, { ok: true, tokensSessao: obterTokensSessao(sessao) });
  }

  if (req.method === "POST" && rota === "/api/consultar") {
    const corpo = await lerJSON(req, res);
    if (!corpo) return;

    const { sessao, texto } = corpo;
    if (!sessao || typeof sessao !== "string" || !texto || typeof texto !== "string" || !texto.trim()) {
      return enviarJSON(res, 400, { erro: "Envie os campos sessao e texto." });
    }

    const pergunta = texto.trim();
    if (pergunta.length > LIMITE_TEXTO) {
      return enviarJSON(res, 400, {
        erro: `Pergunta acima do limite de ${LIMITE_TEXTO} caracteres.`,
      });
    }

    const tokensAntes = obterTokensSessao(sessao);
    if (tokensAntes.total >= LIMITE_TOKENS_SESSAO) {
      return enviarJSON(res, 429, {
        erro: `Sessão atingiu o teto de ${LIMITE_TOKENS_SESSAO.toLocaleString("pt-BR")} tokens. Clique em "Nova Mesa" para continuar.`,
        tokensSessao: tokensAntes,
      });
    }

    try {
      const contextoRecente = obterResumoContexto(sessao);

      const { triagem, uso: usoTriagem, modelo: modeloTriagem } = await classificar(pergunta, {
        contextoRecente,
      });

      const resultado = await responder(sessao, pergunta, triagem, usoTriagem);

      const usoTurno = {
        entrada: (usoTriagem?.entrada ?? 0) + (resultado.usoResposta?.entrada ?? 0),
        saida: (usoTriagem?.saida ?? 0) + (resultado.usoResposta?.saida ?? 0),
        total: (usoTriagem?.total ?? 0) + (resultado.usoResposta?.total ?? 0),
        estimado: Boolean(usoTriagem?.estimado || resultado.usoResposta?.estimado),
      };

      const dominiosLog =
        Array.isArray(triagem.dominios) && triagem.dominios.length > 0
          ? triagem.dominios.join("+")
          : triagem.dominio;
      console.log(
        `[oraculo] ${dominiosLog}/${triagem.tipo_duvida} (${triagem.urgencia_mesa}) -> ${resultado.statusEvidencia} | fontes=${resultado.fontes.length} | "${triagem.resumo}"`
      );

      return enviarJSON(res, 200, {
        triagem,
        resposta: resultado.resposta,
        statusEvidencia: resultado.statusEvidencia,
        fontes: resultado.fontes,
        modelo: resultado.modelo || modeloTriagem,
        uso: {
          triagem: usoTriagem,
          resposta: resultado.usoResposta,
          turno: usoTurno,
          sessao: resultado.tokensSessao,
        },
      });
    } catch (erro) {
      console.error("[erro:consultar]", erro.message);
      return enviarJSON(res, 502, {
        erro: erro.message || "Não foi possível consultar a LLM agora. Tente novamente.",
      });
    }
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ erro: "Rota não encontrada." }));
});

servidor.listen(PORTA, () => {
  console.log(`Oráculo de Fabula Ultima rodando em http://localhost:${PORTA}`);
});

async function lerJSON(req, res) {
  try {
    const bruto = await lerCorpo(req);
    return JSON.parse(bruto || "{}");
  } catch (erro) {
    const status = erro.codigo === 413 ? 413 : 400;
    enviarJSON(res, status, {
      erro: status === 413 ? "Requisição muito grande." : "JSON inválido no corpo da requisição.",
    });
    return null;
  }
}

function lerCorpo(req) {
  return new Promise((ok, falha) => {
    let tamanho = 0;
    let corpo = "";
    req.on("data", (parte) => {
      tamanho += parte.length;
      if (tamanho > LIMITE_CORPO_BYTES) {
        const erro = new Error("Payload muito grande");
        erro.codigo = 413;
        req.destroy();
        falha(erro);
        return;
      }
      corpo += parte;
    });
    req.on("end", () => ok(corpo));
    req.on("error", falha);
  });
}

function enviarJSON(res, status, objeto) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(objeto));
}
