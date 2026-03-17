module.exports = [
"[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/workspace/hackathon/moonchat/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "chunks/f13aa_a28d5e47._.js",
  "chunks/[root-of-the-server]__d64402de._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/workspace/hackathon/moonchat/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript)");
    });
});
}),
];