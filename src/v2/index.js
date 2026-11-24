import { createApp } from "./create-app.js";
import { hookAppStrategies } from "./hook-app-strategies.js";
import { emitApp } from "./emit-app.js";
import { startServer } from "./start-server.js";

/**
 * Pure Linear Pipeline:
 * const baseJson = createApp(options);
 * const alteredJson = hookAppStrategies(baseJson, options);
 * return emitApp(alteredJson, options);
 */
export function buildApp(options = {}) {
    const baseJson = createApp(options);
    const alteredJson = hookAppStrategies(baseJson, options);
    return emitApp(alteredJson, options);
}

export {
    createApp,
    hookAppStrategies,
    emitApp,
    startServer
};

export default {
    createApp,
    hookAppStrategies,
    emitApp,
    startServer,
    buildApp
};
