import fs from "node:fs";
import { fileURLToPath } from "node:url";
import copyPackage from "./package.js";

const defaultTemplatePath = fileURLToPath(new URL("../templates/app.json", import.meta.url));

export function createApp({ outputRoot }) {
    const templateFile = defaultTemplatePath;

    if (!fs.existsSync(templateFile)) {
        throw new Error(`Base app JSON template not found: ${templateFile}`);
    };

    copyPackage({ outputRoot });

    return JSON.parse(fs.readFileSync(templateFile, "utf8"));
}

export default createApp;
