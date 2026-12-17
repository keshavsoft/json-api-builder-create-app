import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import path from "node:path";

import tree from "./tree.json" with {type: "json"};

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import alterontent from "json-api-builder-alter-content";
import builderInput from "json-api-builder-input";

import buildApp from "../../../src/index.js";

const templates = builderInput?.templates;
const routesJsons = builderInput?.snippets?.routes;
const appjsJsons = builderInput?.snippets?.appjs;

const appJson = builderInput?.templates?.appJson;

const outputRoot = path.resolve("test/v8/multiLevel/output");

test("V8 orchestrator builds complete application purely via AST and astring", () => {
    fs.rmSync(outputRoot, { recursive: true, force: true });

    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templates });
    alterontent({ tree, outputRoot, routesJsons });

    const result = buildApp({
        tree,
        outputRoot,
        appJson,
        appjsJsons
    });

    assert.ok(result.code.includes('import apiRoutes from "./api/routes.js";'));
    assert.ok(result.code.includes('app.route("/api", apiRoutes(input));'));
    assert.ok(!result.code.includes("v1Routes"));
    assert.ok(!result.code.includes("receiptsRoutes"));
});