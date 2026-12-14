"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const config = fs.readFileSync(require.resolve("./config.js"), "utf8");
const app = fs.readFileSync(require.resolve("./app.js"), "utf8");

function storage() {
    const values = new Map();
    return {
        getItem: key => values.has(key) ? values.get(key) : null,
        setItem: (key, value) => values.set(key, value),
        removeItem: key => values.delete(key)
    };
}

function browser(demo, deferred) {
    const elements = {};
    for (const id of ["error", "demo-reset", "demo-message", "login-form", "code", "login-button",
        "choice", "choice-label", "finish-button", "result-choice", "consequence"]) {
        elements[id] = {
            style: {},
            addEventListener: function (event, handler) { this[event] = handler; }
        };
    }
    elements.code.value = "1";
    const main = { insertBefore: () => {} };
    const requests = [];
    const window = { location: { replace: url => { window.location.href = url; } }, setTimeout: fn => fn(), setInterval: () => {} };
    const context = {
        window,
        document: {
            body: { getAttribute: () => "login" },
            getElementById: id => elements[id],
            createElement: () => ({}),
            getElementsByTagName: () => [main]
        },
        localStorage: storage(),
        sessionStorage: storage(),
        XMLHttpRequest: function () {
            this.open = (method, url) => { requests.push({ method, url }); };
            this.setRequestHeader = () => {};
            this.send = body => {
                const request = requests[requests.length - 1];
                request.body = JSON.parse(body);
                request.respond = (status, response) => {
                    this.status = status;
                    this.responseText = JSON.stringify(response);
                    this.onload();
                };
                if (!deferred) {
                    request.respond(200, {});
                }
            };
        }
    };
    vm.runInNewContext(config, context);
    window.MEDICINRAADET_DEMO = demo;
    vm.runInNewContext(app, context);
    return { context, elements, requests, window };
}

test("demo login saves the group and its progress", () => {
    const page = browser(true);
    page.elements["login-form"].submit({ preventDefault: () => {} });
    assert.equal(page.context.sessionStorage.getItem("medicinraadet-group"), "1");
    assert.equal(JSON.parse(page.context.localStorage.getItem("medicinraadet-demo-group-1")).choice, 0);
    assert.equal(page.window.location.href, "subside.html");
    page.context.document.body.getAttribute = () => "scenario";
    vm.runInNewContext(app, page.context);
    assert.equal(page.elements.choice.disabled, false);
    page.elements.choice.value = "2";
    page.elements.choice.input();
    page.elements["finish-button"].click();
    assert.deepEqual(JSON.parse(page.context.localStorage.getItem("medicinraadet-demo-group-1")), { choice: 2, locked: true });
    assert.equal(page.window.location.href, "resultat.html");
    page.context.document.body.getAttribute = () => "result";
    vm.runInNewContext(app, page.context);
    assert.equal(page.elements["result-choice"].textContent, "Godkendt med restriktioner");
});

test("finishing waits for an in-flight update and locks the latest visible choice", () => {
    const page = browser(false, true);
    page.elements["login-form"].submit({ preventDefault: () => {} });
    page.requests[0].respond(200, { choice: 0, locked: false });
    page.context.document.body.getAttribute = () => "scenario";
    vm.runInNewContext(app, page.context);
    page.requests[1].respond(200, { choice: 0, locked: false });
    page.elements.choice.value = "1";
    page.elements.choice.input();
    page.elements.choice.value = "3";
    page.elements.choice.input();
    page.elements["finish-button"].click();
    assert.equal(page.requests.length, 3);
    assert.equal(page.elements.choice.disabled, true);
    page.requests[2].respond(200, { choice: 1, locked: false });
    assert.equal(page.requests[3].url, "/api/finish");
    assert.equal(page.requests[3].body.choice, 3);
    page.requests[3].respond(200, { choice: 3, locked: true });
    assert.equal(page.window.location.href, "resultat.html");
});

test("a failed finish can be retried without losing the selected choice", () => {
    const page = browser(false, true);
    page.elements["login-form"].submit({ preventDefault: () => {} });
    page.requests[0].respond(200, { choice: 0, locked: false });
    page.context.document.body.getAttribute = () => "scenario";
    vm.runInNewContext(app, page.context);
    page.requests[1].respond(200, { choice: 0, locked: false });
    page.elements.choice.value = "2";
    page.elements["finish-button"].click();
    page.requests[2].respond(500, { error: "Fejl" });
    assert.equal(page.elements["finish-button"].disabled, false);
    assert.equal(page.elements.choice.value, "2");
    assert.match(page.elements.error.textContent, /Fejl/);
    page.elements["finish-button"].click();
    assert.equal(page.requests[3].body.choice, 2);
    page.requests[3].respond(200, { choice: 2, locked: true });
    assert.equal(page.window.location.href, "resultat.html");
});

test("server login uses the configured API and saves the group", () => {
    const page = browser(false);
    page.elements["login-form"].submit({ preventDefault: () => {} });
    assert.equal(page.requests[0].url, "/api/login");
    assert.equal(page.requests[0].body.code, "1");
    assert.equal(page.context.sessionStorage.getItem("medicinraadet-group"), "1");
    assert.equal(page.window.location.href, "subside.html");
});
