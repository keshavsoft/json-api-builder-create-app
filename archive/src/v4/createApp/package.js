import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const defaultTemplatePath = fileURLToPath(new URL("./package.json", import.meta.url));

function startFunc({ outputRoot }) {
    const templateFile = defaultTemplatePath;

    if (!fs.existsSync(templateFile)) {
        throw new Error(`Base app JSON template not found: ${templateFile}`);
    }

    const destinationFile = path.join(outputRoot, "package.json");
    fs.copyFileSync(templateFile, destinationFile);
}

export default startFunc;
