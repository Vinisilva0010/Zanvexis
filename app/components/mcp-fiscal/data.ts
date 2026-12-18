export type Seal = "guarded" | "elevated" | "high" | "pending";
export type McpRecord = {
  id: string; name: string; maker: string; seal: Seal; depth: number;
  custody: { en: string; pt: string }; signing: { en: string; pt: string };
  guardrail: { en: string; pt: string }; verdict: { en: string; pt: string };
  source: string;
};
export const CHECKED_AT = "2026-12-18";
export const MCP_RECORDS: McpRecord[] = [
  { id:"phantom", name:"Phantom MCP", maker:"Phantom", seal:"guarded", depth:18,
    custody:{en:"Dedicated agent wallet, separate from the personal wallet",pt:"Carteira dedicada do agente, separada da carteira pessoal"},
    signing:{en:"KMS policy signing after device-code sign-in",pt:"Assinatura KMS com política após login por código"},
    guardrail:{en:"Scoped wallet; no documented spend limit found",pt:"Carteira separada; sem limite de gasto documentado encontrado"},
    verdict:{en:"Safest custody shape in this sample. Fund only what the agent may lose.",pt:"Modelo de custódia mais seguro da amostra. Deposite só o que o agente pode perder."},
    source:"https://docs.phantom.com/phantom-mcp-server" },
  { id:"helius", name:"Helius MCP", maker:"Helius", seal:"elevated", depth:46,
    custody:{en:"API key plus write tools for transfers and staking",pt:"Chave de API e ferramentas de escrita para transferências e staking"},
    signing:{en:"Write actions can move funds; read-only mode removes them",pt:"Ações de escrita movem fundos; modo somente leitura remove essas ações"},
    guardrail:{en:"Read-only flag exists; no documented spend limit found",pt:"Existe modo somente leitura; sem limite de gasto documentado encontrado"},
    verdict:{en:"Use read-only unless the agent truly must transact.",pt:"Use somente leitura, salvo se o agente realmente precisar transacionar."},
    source:"https://www.helius.dev/docs/agents/claude-code-plugin" },
  { id:"sendai", name:"SendAI solana-mcp", maker:"SendAI", seal:"high", depth:82,
    custody:{en:"Raw Solana private key in environment configuration",pt:"Chave privada Solana bruta na configuração de ambiente"},
    signing:{en:"Local keypair can sign agent operations",pt:"Par de chaves local assina operações do agente"},
    guardrail:{en:"No documented spend limit or value approval found",pt:"Sem limite de gasto ou aprovação por valor documentados"},
    verdict:{en:"High custody. Never use a main wallet key.",pt:"Custódia alta. Nunca use a chave da carteira principal."},
    source:"https://github.com/sendaifun/solana-mcp" },
  { id:"agent-kit", name:"Solana Agent Kit MCP adapter", maker:"SendAI", seal:"high", depth:86,
    custody:{en:"Wallet implementation chosen by builder; documented setup uses private key",pt:"Carteira escolhida por quem monta; setup documentado usa chave privada"},
    signing:{en:"Broad action surface through Agent Kit plugins",pt:"Superfície ampla de ações pelos plugins do Agent Kit"},
    guardrail:{en:"No documented spend limit or value approval found",pt:"Sem limite de gasto ou aprovação por valor documentados"},
    verdict:{en:"Powerful and dangerous without an external policy layer.",pt:"Poderoso e perigoso sem uma camada externa de política."},
    source:"https://docs.sendai.fun/llms-full.txt" },
  { id:"pipedude", name:"pipedude/jupiter-mcp", maker:"pipedude", seal:"high", depth:90,
    custody:{en:"Raw PRIVATE_KEY in local configuration",pt:"PRIVATE_KEY bruta na configuração local"},
    signing:{en:"Executes Jupiter swaps from the configured wallet",pt:"Executa swaps Jupiter a partir da carteira configurada"},
    guardrail:{en:"No documented spend limit or value approval found",pt:"Sem limite de gasto ou aprovação por valor documentados"},
    verdict:{en:"High custody community server. Isolated wallet only.",pt:"Servidor comunitário de custódia alta. Só carteira isolada."},
    source:"https://github.com/pipedude/jupiter-mcp" },
  { id:"jupiter-server", name:"jupiter-mcp-server", maker:"quanghuynguyen1902", seal:"elevated", depth:58,
    custody:{en:"Jupiter API access; transaction-building surface",pt:"Acesso à API Jupiter; superfície de construção de transações"},
    signing:{en:"Can build and send swap transactions in documented tools",pt:"Pode construir e enviar swaps nas ferramentas documentadas"},
    guardrail:{en:"No documented spend limit or value approval found",pt:"Sem limite de gasto ou aprovação por valor documentados"},
    verdict:{en:"Inspect the installed version and wallet path before funding.",pt:"Inspecione versão instalada e caminho da carteira antes de depositar."},
    source:"https://github.com/quanghuynguyen1902/jupiter-mcp-server" },
  { id:"drift", name:"DRIFT-MCP", maker:"neekmode", seal:"pending", depth:68,
    custody:{en:"Not yet inspected by Zanvexis",pt:"Ainda não inspecionado pela Zanvexis"},
    signing:{en:"Trading operations listed; signing path not verified",pt:"Operações de trading listadas; caminho de assinatura não verificado"},
    guardrail:{en:"Unknown until inspection",pt:"Desconhecido até a inspeção"},
    verdict:{en:"No seal. Do not treat unknown as safe.",pt:"Sem selo. Não trate desconhecido como seguro."},
    source:"https://github.com/neekmode/DRIFT-MCP" },
];
