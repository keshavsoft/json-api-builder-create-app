import { createApp } from "./createApp/index.js";
import alterAst from "./alterAst/index.js";
import { emitApp } from "./emit-app.js";

export function buildApp({ apiJson, outputRoot, appJson }) {
    const baseJson = createApp({ outputRoot, appJson });

    const alteredJson = alterAst({ ast: baseJson, apiJson });

    return emitApp({ ast: alteredJson, outputRoot });
}

export default buildApp;