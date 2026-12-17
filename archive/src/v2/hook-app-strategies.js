import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const snippetsDir = fileURLToPath(new URL("./templates/snippets", import.meta.url));

function loadSnippet(fileName) {
    const filePath = path.join(snippetsDir, fileName);
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

/**
 * Step 2: Receives an app AST JSON, alters it based on api.json, and returns the altered JSON.
 * Pure transformation: JSON in -> Altered JSON out.
 *
 * @param {object} ast The base app AST JSON.
 * @param {object} options
 * @returns {object} The altered app AST JSON.
 */
export function hookAppStrategies(ast, options = {}) {
    if (!ast?.body) {
        throw new Error("hookAppStrategies requires an AST JSON with a body array.");
    }

    const clientRoot = path.resolve(options.clientRoot ?? process.cwd());
    const apiPath = path.resolve(clientRoot, options.apiPath ?? "input/api.json");
    const api = options.api ?? JSON.parse(fs.readFileSync(apiPath, "utf8"));

    // 1. API Route Snippet
    if (api.root) {
        const snippet = loadSnippet("api-routes.json");
        if (api.root !== "api") {
            snippet.import.source.value = `./${api.root}/routes.js`;
            snippet.import.source.raw = JSON.stringify(`./${api.root}/routes.js`);
            snippet.mount.expression.arguments[0].value = `/${api.root}`;
            snippet.mount.expression.arguments[0].raw = JSON.stringify(`/${api.root}`);
        }
        ast.body.unshift(snippet.import);

        const exportIdx = ast.body.findIndex(n => n.type === "ExportDefaultDeclaration");
        ast.body.splice(exportIdx >= 0 ? exportIdx : ast.body.length, 0, snippet.mount);
    }

    // 2. File-Sync Strategies (e.g. fs -> file-sync)
    for (const [strategyName, strategyConfig] of Object.entries(api.strategies ?? {})) {
        if (strategyName === "fs" && strategyConfig?.["file-sync"]) {
            const fsSnippet = loadSnippet("fs-sync.json");
            ast.body.unshift(...fsSnippet.imports);

            const exportIdx = ast.body.findIndex(n => n.type === "ExportDefaultDeclaration");
            ast.body.splice(exportIdx >= 0 ? exportIdx : ast.body.length, 0, fsSnippet.mount);
        }
    }

    // 3. Start Server Lifecycle Snippet
    const defaultPort = Number(api.port ?? 3000);
    const serverSnippet = loadSnippet("start-server.json");

    if (defaultPort !== 3000) {
        serverSnippet[0].declaration.params[0].right.arguments[0].right.value = defaultPort;
        serverSnippet[0].declaration.params[0].right.arguments[0].right.raw = String(defaultPort);
        serverSnippet[1].expression.arguments[0].arguments[0].right.value = defaultPort;
        serverSnippet[1].expression.arguments[0].arguments[0].right.raw = String(defaultPort);
    }

    ast.body.push(...serverSnippet);

    return ast;
}

export default hookAppStrategies;
