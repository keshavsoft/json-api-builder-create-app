import fs from "node:fs";
import path from "node:path";
import injectImport from "./injectImport.js";
import injectMount from "./injectMount.js";

const ROUTE_FILES = ["routes.js", "end-points.js"];

function getRouteFileFromTreeNode(folderNode) {
    return ROUTE_FILES.find(fileName => typeof folderNode[fileName] === "string");
}

function topLevelTreeEntries(tree) {
    if (!tree || typeof tree !== "object" || Array.isArray(tree)) {
        return [];
    }

    return Object.entries(tree).filter(([name, value]) =>
        !ROUTE_FILES.includes(name) &&
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        Boolean(getRouteFileFromTreeNode(value))
    );
}

function topLevelDiskEntries(outputRoot) {
    if (!outputRoot || !fs.existsSync(outputRoot)) {
        return [];
    }

    return fs.readdirSync(outputRoot, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory() && dirent.name !== "node_modules")
        .flatMap(dirent => {
            const folderPath = path.join(outputRoot, dirent.name);
            const routeFile = ROUTE_FILES.find(fileName => fs.existsSync(path.join(folderPath, fileName)));
            return routeFile ? [[dirent.name, { [routeFile]: routeFile }]] : [];
        });
}

const startFunc = ({ entries, tree, outputRoot, ast, appjsJsons }) => {
    const topLevelEntries = entries ?? (tree ? topLevelTreeEntries(tree) : topLevelDiskEntries(outputRoot));

    if (!topLevelEntries.length || !appjsJsons) {
        return ast;
    }

    injectImport({
        entries: topLevelEntries,
        ast,
        importSnippetTemplate: appjsJsons.importJson
    });

    injectMount({
        entries: topLevelEntries,
        ast,
        mountSnippetTemplate: appjsJsons.mountJson
    });

    return ast;
};

export default startFunc;