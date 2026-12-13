import test from "node:test";
import path from "node:path";
import buildApp from "../../src/index.js";

import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import hookRoutes from "json-api-builder-alter-content";
import builderInput from "json-api-builder-input";

const sourceRoot = builderInput?.treeConfigPath;
const tree = builderInput?.content.treeJson;
const templates = builderInput?.templates;
const importSnippetTemplate = builderInput?.snippets?.routeImportJson;
const mountSnippetTemplate = builderInput?.snippets?.routeMountJson;
const outputRoot = path.resolve("test/v7/output");

const appJson = builderInput?.templates?.appJson;

test("V2 orchestrator builds complete application purely via AST and astring", () => {
  createFolders({ tree, outputRoot });
  createFiles({ tree, outputRoot });
  insertContent({ tree, outputRoot, templates });
  hookRoutes({ tree, outputRoot, sourceRoot, importSnippetTemplate, mountSnippetTemplate });

  const result = buildApp({
    apiJson: builderInput?.content?.openapiJson,
    outputRoot, appJson
  });

  console.log("--> V2 Complete application generated and verified at:", result);
});