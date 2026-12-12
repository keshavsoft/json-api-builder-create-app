import { createApp } from "./createApp/index.js";
import { hookAppStrategies } from "./hook-app-strategies.js";
import { emitApp } from "./emit-app.js";

export function buildApp({ apiJson, outputRoot, appJson }) {
    const baseJson = createApp({ outputRoot, appJson });

    const alteredJson = hookAppStrategies({ ast: baseJson, apiJson });

    return emitApp({ ast: alteredJson, outputRoot });
};

export default buildApp;