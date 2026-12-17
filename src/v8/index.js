import { createApp } from "./createApp/index.js";
import alterAst from "./alterAst/index.js";
import { emitApp } from "./emit-app.js";

export function buildApp({ tree, outputRoot, appJson, appjsJsons }) {
    const baseJson = createApp({ outputRoot, appJson });

    const alteredJson = alterAst({
        ast: baseJson,
        tree,
        outputRoot,
        appjsJsons
    });

    return emitApp({ ast: alteredJson, outputRoot });
}

export default buildApp;