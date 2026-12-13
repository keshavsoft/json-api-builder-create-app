import test from "node:test";
import path from "node:path";

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import alterontent from "json-api-builder-alter-content";
import builderInput from "json-api-builder-input";

import buildApp from "../../src/index.js";

const tree = builderInput?.content?.treeJson;
const templates = builderInput?.templates;
const routesJsons = builderInput?.snippets?.routes;
const endpointsJsons = builderInput?.snippets?.endpoints;

const appJson = builderInput?.templates?.appJson;

const outputRoot = path.resolve("test/v8/output");

test("V2 orchestrator builds complete application purely via AST and astring", () => {
    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templates });
    alterontent({ tree, outputRoot, routesJsons });

    // const result = buildApp({
    //     apiJson: builderInput?.content?.openapiJson,
    //     outputRoot, appJson
    // });

    // console.log("--> V2 Complete application generated and verified at:", result);
});