import copyPackage from "./package.js";

export function createApp({ outputRoot, appJson }) {
    copyPackage({ outputRoot });

    return structuredClone(appJson);
};

export default createApp;
