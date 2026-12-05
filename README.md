# Oráculo de Fabula Ultima

Aplicação web em Node.js puro para consultar regras do RPG Fabula Ultima durante a mesa. As respostas são geradas apenas a partir dos arquivos Markdown locais em `dados/regras/`, com triagem em JSON, histórico por sessão e limite de tokens.

## Como funciona

Cada pergunta passa por quatro passos:

1. Triagem (`src/triagem.js`): envia a pergunta para a LLM com temperatura `0` para classificar entre 1 e 3 domínios relevantes (`dominios`), o tipo de dúvida (`tipo_duvida`), o nível de detalhe (`urgencia_mesa`) e os termos de busca em português e inglês (`termos_busca`).
2. Busca local (`src/base.js`): na inicialização, os arquivos `.md` de `dados/regras/` são divididos por cabeçalhos (`#` até `####`) e indexados com pontuação baseada em frequência de termos (TF-IDF), peso maior nos títulos e correspondência de frases exatas. Só os trechos mais relevantes entram no prompt final.
3. Resposta fundamentada (`src/resposta.js`): perguntas fora do escopo (como outros sistemas de RPG ou tentativas de mudar o comportamento do prompt) e consultas sem nenhum trecho relevante na base são respondidas localmente sem chamar a etapa final. Quando há trechos suficientes, o modelo responde com temperatura `0.1` e lista as fontes consultadas.
4. Sessão e tokens (`src/llm.js`, `src/resposta.js`, `server.js`): mantém apenas as últimas 5 trocas por sessão, soma o gasto de tokens da triagem e da resposta e bloqueia novas chamadas ao atingir `LIMITE_TOKENS_SESSAO`.

## Como rodar

Requer Node.js 20.6 ou superior (sem dependências externas, não precisa rodar `npm install`).

```bash
copy .env.example .env
```

No Linux ou Mac, use `cp .env.example .env`. Depois abra o `.env`, coloque sua `OPENROUTER_API_KEY` e inicie o servidor:

```bash
npm start
```

A interface fica disponível em `http://localhost:3000`.

### Rodando com Ollama local

Se preferir rodar offline sem chave de API, configure no `.env`:

```env
LLM_MODELO=llama3.2
LLM_URL=http://localhost:11434/v1/chat/completions
```

## Estrutura do projeto

```text
server.js             Servidor HTTP nativo e rotas da API (/api/status, /api/consultar, /api/sessao/limpar)
src/llm.js            Chamadas HTTP para a LLM (OpenRouter ou Ollama), timeout, tratamento de erros e uso de tokens
src/base.js           Leitura, divisão por seções e busca local nos arquivos Markdown
src/triagem.js        Classificação inicial da pergunta em JSON e validação do retorno
src/resposta.js       Busca dos trechos, controle de sessão/tokens e geração da resposta
dados/regras/*.md     Base local de regras de Fabula Ultima (13 arquivos)
public/index.html     Página principal da interface
public/styles.css     Estilos da interface
public/app.js         Comunicação com a API, contador de tokens e exibição das mensagens e fontes
```
