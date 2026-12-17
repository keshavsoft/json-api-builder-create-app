import fs from "node:fs";
import path from "node:path";
import { generate } from "astring";

/**
 * Step 3: Takes the altered AST JSON, serializes to app.js via astring, and writes to disk.
 *
 * @param {object} ast The altered app AST JSON.
 * @param {object} options
 * @returns {{ code: string, appPath: string }}
 */
export function emitApp(ast, options = {}) {
    if (!ast) {
        throw new Error("emitApp requires an AST JSON object.");
    }

    const clientRoot = path.resolve(options.clientRoot ?? process.cwd());
    const outputRoot = path.resolve(options.outputRoot ?? path.join(clientRoot, "output"));
    const appPath = path.resolve(options.appPath ?? path.join(outputRoot, "app.js"));

    fs.mkdirSync(outputRoot, { recursive: true });

    const code = generate(ast);
    fs.writeFileSync(appPath, code, "utf8");

    return { code, appPath };
}

export default emitApp;
