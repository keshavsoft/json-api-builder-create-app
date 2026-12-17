import { createApp } from "./createApp/index.js";
import { hookAppStrategies } from "./hook-app-strategies.js";
import { emitApp } from "./emit-app.js";

/**
 * Pure Linear Pipeline:
 * const baseJson = createApp(options);
 * const alteredJson = hookAppStrategies(baseJson, options);
 * return emitApp(alteredJson, options);
 */
export function buildApp({ clientRoot, outputRoot }) {
    const baseJson = createApp({ outputRoot });

    const alteredJson = hookAppStrategies({ ast: baseJson, clientRoot });

    return emitApp({ ast: alteredJson, outputRoot });
};

export default buildApp;