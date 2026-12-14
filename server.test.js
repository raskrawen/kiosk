"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

test("finishing locks the selected choice for the group", async t => {
    const server = createServer({ codes: ["1", "2"] });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => new Promise(resolve => server.close(resolve)));
    const base = "http://127.0.0.1:" + server.address().port;

    async function post(path, data) {
        const response = await fetch(base + path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        return { status: response.status, body: await response.json() };
    }

    assert.equal((await post("/api/login", { code: "3" })).status, 401);
    assert.equal((await post("/api/state", { code: "1" })).status, 404);
    assert.deepEqual((await post("/api/login", { code: "1" })).body, { choice: 0, locked: false });
    await post("/api/login", { code: "2" });
    assert.equal((await post("/api/choice", { code: "1", choice: 3 })).body.choice, 3);
    assert.equal((await post("/api/state", { code: "2" })).body.choice, 0);
    assert.equal((await post("/api/choice", { code: "1", choice: 4 })).status, 400);
    assert.equal((await post("/api/finish", { code: "1", choice: 4 })).status, 400);
    assert.deepEqual((await post("/api/state", { code: "1" })).body, { choice: 3, locked: false });
    assert.deepEqual((await post("/api/finish", { code: "1", choice: 2 })).body, { choice: 2, locked: true });
    assert.deepEqual((await post("/api/choice", { code: "1", choice: 0 })).body, { choice: 2, locked: true });
    assert.deepEqual((await post("/api/finish", { code: "1", choice: 1 })).body, { choice: 2, locked: true });
    assert.deepEqual((await post("/api/login", { code: "1" })).body, { choice: 2, locked: true });
    assert.deepEqual((await post("/api/state", { code: "2" })).body, { choice: 0, locked: false });
});

test("CORS is enabled only for the configured frontend", async t => {
    const server = createServer({ frontendOrigin: "https://example.github.io" });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => new Promise(resolve => server.close(resolve)));
    const url = "http://127.0.0.1:" + server.address().port + "/api/login";
    const allowed = await fetch(url, { method: "OPTIONS", headers: { Origin: "https://example.github.io" } });
    const other = await fetch(url, { method: "OPTIONS", headers: { Origin: "https://other.example" } });
    assert.equal(allowed.headers.get("access-control-allow-origin"), "https://example.github.io");
    assert.equal(other.headers.get("access-control-allow-origin"), null);
});
