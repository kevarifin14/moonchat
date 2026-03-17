module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/workspace/hackathon/moonchat/src/lib/moonpay-tools.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "moonpayTools",
    ()=>moonpayTools
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/workspace/hackathon/moonchat/node_modules/@ai-sdk/provider-utils/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/workspace/hackathon/moonchat/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$child_process__$5b$external$5d$__$28$child_process$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/child_process [external] (child_process, cjs)");
;
;
;
function mp(cmd) {
    try {
        const out = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$child_process__$5b$external$5d$__$28$child_process$2c$__cjs$29$__["execSync"])(`mp ${cmd} --json`, {
            encoding: "utf-8",
            timeout: 30000,
            stdio: [
                "pipe",
                "pipe",
                "pipe"
            ]
        });
        // Strip CLI update notices
        const lines = out.split("\n");
        const jsonLines = lines.filter((l)=>!l.startsWith("Update available") && !l.startsWith("Run `npm"));
        return jsonLines.join("\n").trim();
    } catch (e) {
        const err = e;
        const stdout = err.stdout?.trim() || "";
        if (stdout) return stdout;
        return JSON.stringify({
            error: err.stderr?.trim() || err.message || "Command failed"
        });
    }
}
const moonpayTools = {
    // Wallet tools
    wallet_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List all local wallets with their addresses on every chain",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({}),
        execute: async ()=>mp("wallet list")
    }),
    // Token tools
    token_balance_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List all token balances in a wallet on a specific chain. Shows token name, symbol, amount, and USD value.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet name (e.g. 'main', 'funded')"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain (solana, ethereum, base, polygon, arbitrum)")
        }),
        execute: async ({ wallet, chain })=>mp(`token balance list --wallet ${wallet} --chain ${chain}`)
    }),
    token_search: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Search for tokens by name, symbol, or address",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            query: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token name, symbol, or address"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain to search on")
        }),
        execute: async ({ query, chain })=>mp(`token search --query "${query}" --chain ${chain}`)
    }),
    token_retrieve: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Get detailed token info including price, market cap, volume, and holder stats",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            address: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token contract address"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain")
        }),
        execute: async ({ address, chain })=>mp(`token retrieve --address ${address} --chain ${chain}`)
    }),
    token_check: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Check a token for safety risks — holder concentration, liquidity, honeypot detection",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            address: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token contract address"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain")
        }),
        execute: async ({ address, chain })=>mp(`token check --address ${address} --chain ${chain}`)
    }),
    token_trending_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Get currently trending tokens on a blockchain",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain (e.g. solana)"),
            page: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().describe("Page number").default(1),
            limit: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().describe("Number of results").default(10)
        }),
        execute: async ({ chain, page, limit })=>mp(`token trending list --chain ${chain} --page ${page} --limit ${limit}`)
    }),
    token_holder_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Find top holders of a token ranked by profitability. Useful for finding smart money.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            address: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token contract address"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain")
        }),
        execute: async ({ address, chain })=>mp(`token holder list --address ${address} --chain ${chain}`)
    }),
    // Swap & Bridge
    token_swap: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Swap tokens on the same chain. Builds, signs locally, and broadcasts.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet name"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain"),
            from: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Source token address"),
            to: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Destination token address"),
            amount: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Amount to swap")
        }),
        execute: async ({ wallet, chain, from, to, amount })=>mp(`token swap --wallet ${wallet} --chain ${chain} --from ${from} --to ${to} --amount ${amount}`)
    }),
    token_bridge: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Bridge tokens across chains.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet name"),
            fromChain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Source chain"),
            toChain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Destination chain"),
            from: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Source token address"),
            to: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Destination token address"),
            amount: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Amount to bridge")
        }),
        execute: async ({ wallet, fromChain, toChain, from, to, amount })=>mp(`token bridge --wallet ${wallet} --fromChain ${fromChain} --toChain ${toChain} --from ${from} --to ${to} --amount ${amount}`)
    }),
    token_transfer: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Transfer tokens to another wallet on the same chain.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet name"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain"),
            to: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Recipient address"),
            token: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token address"),
            amount: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Amount to send")
        }),
        execute: async ({ wallet, chain, to, token, amount })=>mp(`token transfer --wallet ${wallet} --chain ${chain} --to ${to} --token ${token} --amount ${amount}`)
    }),
    // Activity & Transactions
    wallet_activity_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List recent activity (swaps, transfers, mints, burns) for a wallet address",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            address: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet address"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Blockchain")
        }),
        execute: async ({ address, chain })=>mp(`wallet activity list --address ${address} --chain ${chain}`)
    }),
    transaction_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List swap and bridge transaction history for a wallet",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet name")
        }),
        execute: async ({ wallet })=>mp(`transaction list --wallet ${wallet}`)
    }),
    transaction_retrieve: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Get status and details of a transaction by ID",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Transaction ID")
        }),
        execute: async ({ id })=>mp(`transaction retrieve --id ${id}`)
    }),
    // Prediction Markets
    prediction_market_trending: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Get trending prediction markets sorted by 24h volume",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            provider: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Provider: polymarket or kalshi").default("polymarket"),
            limit: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().describe("Number of results").default(10)
        }),
        execute: async ({ provider, limit })=>mp(`prediction-market market trending list --provider ${provider} --limit ${limit}`)
    }),
    prediction_market_search: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Search prediction markets by topic",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            query: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Search query"),
            provider: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default("polymarket")
        }),
        execute: async ({ query, provider })=>mp(`prediction-market market search --provider ${provider} --query "${query}"`)
    }),
    prediction_market_positions: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List prediction market positions for a wallet",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Wallet address"),
            provider: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default("polymarket")
        }),
        execute: async ({ wallet, provider })=>mp(`prediction-market position list --provider ${provider} --wallet ${wallet}`)
    }),
    // Commerce
    commerce_store_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List Shopify stores that accept crypto via Helio/MoonPay",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({}),
        execute: async ()=>mp("commerce store list")
    }),
    commerce_product_search: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Search products on a Shopify store",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            domain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Store domain (e.g. shop.hel.io)"),
            query: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Search query")
        }),
        execute: async ({ domain, query })=>mp(`commerce product search --domain ${domain} --query "${query}"`)
    }),
    // Virtual Account / Iron
    virtual_account_retrieve: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Get virtual account status (fiat on/off ramp account)",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({}),
        execute: async ()=>mp("virtual-account retrieve")
    }),
    virtual_account_onramp_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List all fiat-to-stablecoin onramps with deposit account details",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({}),
        execute: async ()=>mp("virtual-account onramp list")
    }),
    virtual_account_transaction_list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "List fiat-to-stablecoin conversion transactions",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({}),
        execute: async ()=>mp("virtual-account transaction list")
    }),
    // Deposits
    deposit_create: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$provider$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["tool"])({
        description: "Create a deposit link that generates multi-chain addresses. Anyone can send crypto which auto-converts to your token.",
        parameters: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
            name: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Label for this deposit"),
            wallet: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Destination wallet name"),
            token: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Token to receive (e.g. USDC)"),
            chain: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("Destination chain")
        }),
        execute: async ({ name, wallet, token, chain })=>mp(`deposit create --name "${name}" --wallet ${wallet} --token ${token} --chain ${chain}`)
    })
};
}),
"[project]/workspace/hackathon/moonchat/src/app/api/chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "maxDuration",
    ()=>maxDuration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$openai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/workspace/hackathon/moonchat/node_modules/@ai-sdk/openai/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/workspace/hackathon/moonchat/node_modules/ai/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$src$2f$lib$2f$moonpay$2d$tools$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/workspace/hackathon/moonchat/src/lib/moonpay-tools.ts [app-route] (ecmascript)");
;
;
;
const maxDuration = 60;
async function POST(req) {
    const { messages } = await req.json();
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["streamText"])({
        model: (0, __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$node_modules$2f40$ai$2d$sdk$2f$openai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["openai"])("gpt-4o"),
        system: `You are MoonChat, a conversational crypto assistant powered by MoonPay CLI.

You help users manage their crypto wallets, check balances, swap tokens, bridge across chains, explore prediction markets, shop with crypto, and manage fiat on/off ramps.

You have access to the MoonPay CLI tools. Use them to answer questions and execute actions.

Key context:
- The user has wallets named: main, funded, funded-sol, test walet, moonpay-agents
- "main" is the primary wallet
- Default chain is Solana unless specified
- USDC on Solana: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
- SOL (wrapped): So11111111111111111111111111111111111111112

When showing data:
- Format prices nicely (e.g. $13.88 not 13.883856)
- Round to 2-4 decimal places
- Use tables for lists when appropriate
- Be concise but helpful
- For swaps/transfers, always confirm with the user before executing

When the user asks about their portfolio or balances, check the main wallet on Solana by default.
When the user asks to swap or transfer, always confirm the details before executing.`,
        messages,
        tools: __TURBOPACK__imported__module__$5b$project$5d2f$workspace$2f$hackathon$2f$moonchat$2f$src$2f$lib$2f$moonpay$2d$tools$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["moonpayTools"]
    });
    return result.toUIMessageStreamResponse();
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__62d29d77._.js.map