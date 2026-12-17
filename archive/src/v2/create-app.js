import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const defaultTemplatePath = fileURLToPath(new URL("./templates/app.json", import.meta.url));

/**
 * Step 1: Loads and returns the base app JSON.
 *
 * @param {object} options
 * @returns {object} The base app AST JSON.
 */
export function createApp(options = {}) {
    const clientRoot = path.resolve(options.clientRoot ?? process.cwd());
    const templateFile = options.templatePath
        ? path.resolve(clientRoot, options.templatePath)
        : defaultTemplatePath;

    if (!fs.existsSync(templateFile)) {
        throw new Error(`Base app JSON template not found: ${templateFile}`);
    }

    return JSON.parse(fs.readFileSync(templateFile, "utf8"));
}

export default createApp;
