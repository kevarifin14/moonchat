import { tool } from "ai";
import { z } from "zod";
import { execSync } from "child_process";

function mp(cmd: string): string {
  try {
    const out = execSync(`mp ${cmd} --json`, {
      encoding: "utf-8",
      timeout: 30000,
      stdio: ["pipe", "pipe", "pipe"],
    });
    // Strip CLI update notices
    const lines = out.split("\n");
    const jsonLines = lines.filter(
      (l) => !l.startsWith("Update available") && !l.startsWith("Run `npm")
    );
    return jsonLines.join("\n").trim();
  } catch (e: unknown) {
    const err = e as { stderr?: string; stdout?: string; message?: string };
    const stdout = err.stdout?.trim() || "";
    if (stdout) return stdout;
    return JSON.stringify({ error: err.stderr?.trim() || err.message || "Command failed" });
  }
}

export const moonpayTools = {
  // Wallet tools
  wallet_list: tool({
    description: "List all local wallets with their addresses on every chain",
    parameters: z.object({}),
    execute: async () => mp("wallet list"),
  }),

  // Token tools
  token_balance_list: tool({
    description:
      "List all token balances in a wallet on a specific chain. Shows token name, symbol, amount, and USD value.",
    parameters: z.object({
      wallet: z.string().describe("Wallet name (e.g. 'main', 'funded')"),
      chain: z
        .string()
        .describe("Blockchain (solana, ethereum, base, polygon, arbitrum)"),
    }),
    execute: async ({ wallet, chain }) =>
      mp(`token balance list --wallet ${wallet} --chain ${chain}`),
  }),

  token_search: tool({
    description: "Search for tokens by name, symbol, or address",
    parameters: z.object({
      query: z.string().describe("Token name, symbol, or address"),
      chain: z.string().describe("Blockchain to search on"),
    }),
    execute: async ({ query, chain }) =>
      mp(`token search --query "${query}" --chain ${chain}`),
  }),

  token_retrieve: tool({
    description:
      "Get detailed token info including price, market cap, volume, and holder stats",
    parameters: z.object({
      address: z.string().describe("Token contract address"),
      chain: z.string().describe("Blockchain"),
    }),
    execute: async ({ address, chain }) =>
      mp(`token retrieve --address ${address} --chain ${chain}`),
  }),

  token_check: tool({
    description:
      "Check a token for safety risks — holder concentration, liquidity, honeypot detection",
    parameters: z.object({
      address: z.string().describe("Token contract address"),
      chain: z.string().describe("Blockchain"),
    }),
    execute: async ({ address, chain }) =>
      mp(`token check --address ${address} --chain ${chain}`),
  }),

  token_trending_list: tool({
    description: "Get currently trending tokens on a blockchain",
    parameters: z.object({
      chain: z.string().describe("Blockchain (e.g. solana)"),
      page: z.number().describe("Page number").default(1),
      limit: z.number().describe("Number of results").default(10),
    }),
    execute: async ({ chain, page, limit }) =>
      mp(`token trending list --chain ${chain} --page ${page} --limit ${limit}`),
  }),

  token_holder_list: tool({
    description:
      "Find top holders of a token ranked by profitability. Useful for finding smart money.",
    parameters: z.object({
      address: z.string().describe("Token contract address"),
      chain: z.string().describe("Blockchain"),
    }),
    execute: async ({ address, chain }) =>
      mp(`token holder list --address ${address} --chain ${chain}`),
  }),

  // Swap & Bridge
  token_swap: tool({
    description:
      "Swap tokens on the same chain. Builds, signs locally, and broadcasts.",
    parameters: z.object({
      wallet: z.string().describe("Wallet name"),
      chain: z.string().describe("Blockchain"),
      from: z.string().describe("Source token address"),
      to: z.string().describe("Destination token address"),
      amount: z.string().describe("Amount to swap"),
    }),
    execute: async ({ wallet, chain, from, to, amount }) =>
      mp(
        `token swap --wallet ${wallet} --chain ${chain} --from ${from} --to ${to} --amount ${amount}`
      ),
  }),

  token_bridge: tool({
    description: "Bridge tokens across chains.",
    parameters: z.object({
      wallet: z.string().describe("Wallet name"),
      fromChain: z.string().describe("Source chain"),
      toChain: z.string().describe("Destination chain"),
      from: z.string().describe("Source token address"),
      to: z.string().describe("Destination token address"),
      amount: z.string().describe("Amount to bridge"),
    }),
    execute: async ({ wallet, fromChain, toChain, from, to, amount }) =>
      mp(
        `token bridge --wallet ${wallet} --fromChain ${fromChain} --toChain ${toChain} --from ${from} --to ${to} --amount ${amount}`
      ),
  }),

  token_transfer: tool({
    description: "Transfer tokens to another wallet on the same chain.",
    parameters: z.object({
      wallet: z.string().describe("Wallet name"),
      chain: z.string().describe("Blockchain"),
      to: z.string().describe("Recipient address"),
      token: z.string().describe("Token address"),
      amount: z.string().describe("Amount to send"),
    }),
    execute: async ({ wallet, chain, to, token, amount }) =>
      mp(
        `token transfer --wallet ${wallet} --chain ${chain} --to ${to} --token ${token} --amount ${amount}`
      ),
  }),

  // Activity & Transactions
  wallet_activity_list: tool({
    description:
      "List recent activity (swaps, transfers, mints, burns) for a wallet address",
    parameters: z.object({
      address: z.string().describe("Wallet address"),
      chain: z.string().describe("Blockchain"),
    }),
    execute: async ({ address, chain }) =>
      mp(`wallet activity list --address ${address} --chain ${chain}`),
  }),

  transaction_list: tool({
    description: "List swap and bridge transaction history for a wallet",
    parameters: z.object({
      wallet: z.string().describe("Wallet name"),
    }),
    execute: async ({ wallet }) => mp(`transaction list --wallet ${wallet}`),
  }),

  transaction_retrieve: tool({
    description: "Get status and details of a transaction by ID",
    parameters: z.object({
      id: z.string().describe("Transaction ID"),
    }),
    execute: async ({ id }) => mp(`transaction retrieve --id ${id}`),
  }),

  // Prediction Markets
  prediction_market_trending: tool({
    description: "Get trending prediction markets sorted by 24h volume",
    parameters: z.object({
      provider: z
        .string()
        .describe("Provider: polymarket or kalshi")
        .default("polymarket"),
      limit: z.number().describe("Number of results").default(10),
    }),
    execute: async ({ provider, limit }) =>
      mp(
        `prediction-market market trending list --provider ${provider} --limit ${limit}`
      ),
  }),

  prediction_market_search: tool({
    description: "Search prediction markets by topic",
    parameters: z.object({
      query: z.string().describe("Search query"),
      provider: z.string().default("polymarket"),
    }),
    execute: async ({ query, provider }) =>
      mp(
        `prediction-market market search --provider ${provider} --query "${query}"`
      ),
  }),

  prediction_market_positions: tool({
    description: "List prediction market positions for a wallet",
    parameters: z.object({
      wallet: z.string().describe("Wallet address"),
      provider: z.string().default("polymarket"),
    }),
    execute: async ({ wallet, provider }) =>
      mp(
        `prediction-market position list --provider ${provider} --wallet ${wallet}`
      ),
  }),

  // Commerce
  commerce_store_list: tool({
    description: "List Shopify stores that accept crypto via Helio/MoonPay",
    parameters: z.object({}),
    execute: async () => mp("commerce store list"),
  }),

  commerce_product_search: tool({
    description: "Search products on a Shopify store",
    parameters: z.object({
      domain: z.string().describe("Store domain (e.g. shop.hel.io)"),
      query: z.string().describe("Search query"),
    }),
    execute: async ({ domain, query }) =>
      mp(`commerce product search --domain ${domain} --query "${query}"`),
  }),

  // Virtual Account / Iron
  virtual_account_retrieve: tool({
    description: "Get virtual account status (fiat on/off ramp account)",
    parameters: z.object({}),
    execute: async () => mp("virtual-account retrieve"),
  }),

  virtual_account_onramp_list: tool({
    description:
      "List all fiat-to-stablecoin onramps with deposit account details",
    parameters: z.object({}),
    execute: async () => mp("virtual-account onramp list"),
  }),

  virtual_account_transaction_list: tool({
    description: "List fiat-to-stablecoin conversion transactions",
    parameters: z.object({}),
    execute: async () => mp("virtual-account transaction list"),
  }),

  // Deposits
  deposit_create: tool({
    description:
      "Create a deposit link that generates multi-chain addresses. Anyone can send crypto which auto-converts to your token.",
    parameters: z.object({
      name: z.string().describe("Label for this deposit"),
      wallet: z.string().describe("Destination wallet name"),
      token: z.string().describe("Token to receive (e.g. USDC)"),
      chain: z.string().describe("Destination chain"),
    }),
    execute: async ({ name, wallet, token, chain }) =>
      mp(
        `deposit create --name "${name}" --wallet ${wallet} --token ${token} --chain ${chain}`
      ),
  }),
};
