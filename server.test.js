"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

async function startServer(t, options) {
    const server = createServer(options);
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
    }));
    return "http://127.0.0.1:" + server.address().port;
}

async function post(base, route, data) {
    const response = await fetch(base + route, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return { status: response.status, body: await response.json() };
}

test("serves the single-page app and rejects old or direct page URLs", async t => {
    const base = await startServer(t);
    const home = await fetch(base + "/");
    const script = await fetch(base + "/app.js");
    const style = await fetch(base + "/style.css");
    const oldPage = await fetch(base + "/subside.html");

    assert.equal(home.status, 200);
    assert.match(home.headers.get("content-type"), /text\/html/);
    assert.match(await home.text(), /id="app"/);
    assert.equal(script.status, 200);
    assert.match(script.headers.get("content-type"), /javascript/);
    assert.match(await script.text(), /FIKTIVT UNDERVISNINGSSCENARIE/);
    assert.equal(style.status, 200);
    assert.match(style.headers.get("content-type"), /text\/css/);
    assert.equal(oldPage.status, 404);
});

test("valid login starts a fresh group flow and invalid codes are rejected", async t => {
    const base = await startServer(t);

    assert.equal((await post(base, "/api/login", { code: "9" })).status, 401);
    assert.equal((await post(base, "/api/login", { code: "" })).status, 401);
    assert.deepEqual((await post(base, "/api/login", { code: " 1 " })).body, {
        phase: "firstDecision",
        currentDecision: null,
        firstDecision: null,
        postFirstOutcomeDecision: null,
        secondDecision: null,
        finalDecision: null
    });
});

test("groups are isolated and a reused code resets the group's progress", async t => {
    const base = await startServer(t);
    await post(base, "/api/login", { code: "1" });
    await post(base, "/api/login", { code: "2" });
    await post(base, "/api/advance", { code: "1", choice: "approve" });

    assert.equal((await post(base, "/api/advance", { code: "2", choice: "reject" })).body.phase, "firstOutcome");
    assert.equal((await post(base, "/api/advance", { code: "1", choice: "reject" })).body.phase, "secondStudy");

    const restartedGroup = await post(base, "/api/login", { code: "1" });
    assert.equal(restartedGroup.body.phase, "firstDecision");
    const firstChoiceAgain = await post(base, "/api/advance", { code: "1", choice: "reject" });
    assert.equal(firstChoiceAgain.body.firstDecision, "reject");
    assert.equal(firstChoiceAgain.body.postFirstOutcomeDecision, null);
});

test("advances through the decision graph, records choices, and locks after completion", async t => {
    const base = await startServer(t);
    await post(base, "/api/login", { code: "3" });

    const firstOutcome = await post(base, "/api/advance", { code: "3", choice: "approve" });
    assert.equal(firstOutcome.body.phase, "firstOutcome");
    assert.equal(firstOutcome.body.firstDecision, "approve");

    const secondStudy = await post(base, "/api/advance", { code: "3", choice: "reject" });
    assert.equal(secondStudy.body.phase, "secondStudy");
    assert.equal(secondStudy.body.postFirstOutcomeDecision, "reject");

    const secondOutcome = await post(base, "/api/advance", { code: "3", choice: "approve" });
    assert.equal(secondOutcome.body.phase, "secondOutcome");
    assert.equal(secondOutcome.body.secondDecision, "approve");

    assert.equal((await post(base, "/api/advance", { code: "3", choice: "reject" })).status, 400);
    const finalReview = await post(base, "/api/advance", { code: "3" });
    assert.equal(finalReview.body.phase, "finalReview");

    const complete = await post(base, "/api/advance", { code: "3", choice: "reject" });
    assert.equal(complete.body.phase, "complete");
    assert.equal(complete.body.finalDecision, "reject");

    const extraAdvance = await post(base, "/api/advance", { code: "3", choice: "approve" });
    assert.equal(extraAdvance.status, 409);
});

test("advance requires an existing group and a valid binary decision", async t => {
    const base = await startServer(t);

    assert.equal((await post(base, "/api/advance", { code: "4", choice: "approve" })).status, 409);
    await post(base, "/api/login", { code: "4" });
    assert.equal((await post(base, "/api/advance", { code: "4", choice: "partial" })).status, 400);
    assert.equal((await post(base, "/api/advance", { code: "4", choice: 1 })).status, 400);
});

test("rejects malformed and oversized request bodies", async t => {
    const base = await startServer(t);
    const malformed = await fetch(base + "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{"
    });
    const oversized = await fetch(base + "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "x".repeat(5000)
    });

    assert.equal(malformed.status, 400);
    assert.equal(oversized.status, 413);
});

test("rejects invalid configured code lists", () => {
    assert.throws(() => createServer({ codes: [] }), /codes must be/);
    assert.throws(() => createServer({ codes: ["1", "1"] }), /codes must be/);
});
