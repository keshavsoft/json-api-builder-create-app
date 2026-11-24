import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as v2 from "../../src/v2/index.js";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));
const outputRoot = path.join(clientRoot, "output");
const appPath = path.join(outputRoot, "app.js");

test("V2 exports the stage API", () => {
    for (const name of ["createApp", "hookAppStrategies", "emitApp", "startServer", "buildApp"]) {
        assert.equal(typeof v2[name], "function", `${name} must be exported from v2`);
    }
});

test("V2 createApp returns in-memory base AST directly from JSON template", () => {
    const baseAst = v2.createApp({ clientRoot });
    assert.equal(baseAst.type, "Program");
    assert.equal(Array.isArray(baseAst.body), true);
    assert.equal(baseAst.body.length, 3);
});

test("V2 3-step pipeline builds and establishes test/v2/output/app.js", () => {
    // Clean previous output before running
    fs.rmSync(outputRoot, { recursive: true, force: true });

    // Step 1: Base JSON (app.json -> base AST)
    const baseAst = v2.createApp({ clientRoot });
    assert.equal(baseAst.type, "Program");
    assert.equal(baseAst.body.length, 3);

    // Step 2: Hook Strategies (Alters AST JSON using input/api.json & snippets)
    const alteredAst = v2.hookAppStrategies(baseAst, { clientRoot });
    assert.ok(alteredAst.body.length > 5, "AST body should be enriched with imports and route calls");

    // Step 3: Emit final JS via astring to output/app.js
    const result = v2.emitApp(alteredAst, { clientRoot, outputRoot });
    assert.equal(result.appPath, appPath);
    assert.equal(fs.existsSync(appPath), true, "test/v2/output/app.js must be created on disk");

    const code = fs.readFileSync(appPath, "utf8");
    assert.match(code, /import\s+\{\s*Hono\s*\}\s+from\s+"hono"/);
    assert.match(code, /app\.route\("\/api",\s*apiRoutes\)/);
    assert.match(code, /app\.route\("\/fs",\s*fsRoutes\)/);
    assert.match(code, /export function startServer/);
    assert.match(code, /startServer\(Number\(process\.env\.PORT \?\? 3000\)\)/);

    console.log("--> Output established at:", appPath);
});

test("V2 buildApp end-to-end linear runner produces the same app.js", () => {
    const result = v2.buildApp({ clientRoot, outputRoot });

    assert.equal(fs.existsSync(result.appPath), true);
    assert.ok(result.code.includes('app.route("/api", apiRoutes);'));
    assert.ok(result.code.includes('app.route("/fs", fsRoutes);'));
});
