import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import builderInput from "json-api-builder-input";

const snippetsDir = fileURLToPath(new URL("./templates/snippets", import.meta.url));

function loadSnippet(fileName) {
    const filePath = path.join(snippetsDir, fileName);
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function deepClone(value) {
    return structuredClone(value);
}

function createApiRouteNodes(api) {
    const rootName = api.root;
    const localName = `${rootName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "").replace(/^./, c => c.toLowerCase())}Routes`;
    const importPath = `./${rootName}/routes.js`;
    const routePath = `/${rootName}`;

    const importNode = deepClone(builderInput.snippets.routes?.importJson);
    importNode.specifiers[0].local.name = localName;
    importNode.source.value = importPath;
    importNode.source.raw = JSON.stringify(importPath);

    const mountNode = deepClone(builderInput.snippets.routes?.mountJson);
    const routeLiteral = mountNode.expression.arguments[0];
    routeLiteral.value = routePath;
    routeLiteral.raw = JSON.stringify(routePath);
    mountNode.expression.arguments[1].callee.name = localName;

    return { importNode, mountNode };
}

export function hookAppStrategies({ ast, apiJson }) {
    if (!ast?.body) {
        throw new Error("hookAppStrategies requires an AST JSON with a body array.");
    }

    const api = apiJson ?? {};

    if (api.root) {
        const { importNode, mountNode } = createApiRouteNodes(api);
        ast.body.unshift(importNode);
        const exportIdx = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
        ast.body.splice(exportIdx >= 0 ? exportIdx : ast.body.length, 0, mountNode);
    }

    for (const [strategyName, strategyConfig] of Object.entries(api.strategies ?? {})) {
        if (strategyName === "fs" && strategyConfig?.["file-sync"]) {
            const fsSnippet = loadSnippet("fs-sync.json");
            ast.body.unshift(...fsSnippet.imports);
            const exportIdx = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
            ast.body.splice(exportIdx >= 0 ? exportIdx : ast.body.length, 0, fsSnippet.mount);
        }
    }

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
