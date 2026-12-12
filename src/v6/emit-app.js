import fs from "node:fs";
import path from "node:path";
import { generate } from "astring";

export function emitApp({ ast, outputRoot }) {
    if (!ast) {
        throw new Error("emitApp requires an AST JSON object.");
    };

    const appPath = path.join(outputRoot, "app.js");

    fs.mkdirSync(outputRoot, { recursive: true });

    const code = generate(ast);
    fs.writeFileSync(appPath, code, "utf8");

    return { code, appPath };
}

export default emitApp;
