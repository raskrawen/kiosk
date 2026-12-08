"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const duration = 3 * 60 * 1000;
const staticFiles = {
    "/": ["index.html", "text/html; charset=utf-8"],
    "/index.html": ["index.html", "text/html; charset=utf-8"],
    "/subside.html": ["subside.html", "text/html; charset=utf-8"],
    "/resultat.html": ["resultat.html", "text/html; charset=utf-8"],
    "/style.css": ["style.css", "text/css; charset=utf-8"],
    "/app.js": ["app.js", "application/javascript; charset=utf-8"],
    "/config.js": ["config.js", "application/javascript; charset=utf-8"]
};

function createServer(options) {
    const settings = options || {};
    const codes = settings.codes || ["1", "2", "3", "4"];
    const frontendOrigin = settings.frontendOrigin || "";
    const now = settings.now || Date.now;
    const groups = new Map();

    function send(res, status, data) {
        res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        res.end(JSON.stringify(data));
    }

    return http.createServer((req, res) => {
        if (frontendOrigin && req.headers.origin === frontendOrigin) {
            res.setHeader("Access-Control-Allow-Origin", frontendOrigin);
            res.setHeader("Vary", "Origin");
            res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
            res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        }
        if (req.method === "OPTIONS" && req.url.startsWith("/api/")) {
            res.writeHead(204);
            res.end();
            return;
        }
        if (req.method === "GET" && staticFiles[req.url]) {
            const file = staticFiles[req.url];
            fs.readFile(path.join(__dirname, file[0]), (err, contents) => {
                if (err) {
                    console.error("Could not read static file:", err);
                    send(res, 500, { error: "Siden kunne ikke indlæses." });
                    return;
                }
                res.writeHead(200, { "Content-Type": file[1], "Cache-Control": "no-store" });
                res.end(contents);
            });
            return;
        }
        if (req.method !== "POST" || !["/api/login", "/api/state", "/api/choice"].includes(req.url)) {
            send(res, 404, { error: "Adressen findes ikke." });
            return;
        }

        let body = "";
        let tooLarge = false;
        req.setEncoding("utf8");
        req.on("data", chunk => {
            body += chunk;
            if (body.length > 4096) {
                tooLarge = true;
                body = "";
            }
        });
        req.on("end", () => {
            if (tooLarge) {
                send(res, 413, { error: "Anmodningen er for stor." });
                return;
            }
            let data;
            try {
                data = JSON.parse(body);
            } catch (err) {
                send(res, 400, { error: "Anmodningen er ugyldig." });
                return;
            }
            if (!data || typeof data.code !== "string" || !codes.includes(data.code)) {
                send(res, 401, { error: "Ugyldig gruppekode." });
                return;
            }
            if (req.url === "/api/choice" && (!Number.isInteger(data.choice) || data.choice < 0 || data.choice > 3)) {
                send(res, 400, { error: "Valget skal være et trin fra 0 til 3." });
                return;
            }

            let group = groups.get(data.code);
            if (!group && req.url === "/api/login") {
                group = { deadline: now() + duration, choice: 0 };
                groups.set(data.code, group);
            }
            if (!group) {
                send(res, 404, { error: "Gruppens fremskridt findes ikke længere. Log ind igen for at starte forfra." });
                return;
            }
            const remainingMs = Math.max(0, group.deadline - now());
            const locked = remainingMs === 0;
            if (req.url === "/api/choice" && !locked) {
                group.choice = data.choice;
            }
            send(res, 200, { choice: group.choice, remainingMs: remainingMs, locked: locked });
        });
        req.on("error", err => {
            console.error("Could not read request:", err);
        });
    });
}

if (require.main === module) {
    const codes = (process.env.GROUP_CODES || "1,2,3,4").split(",").map(code => code.trim());
    if (codes.some(code => !code) || new Set(codes).size !== codes.length) {
        throw new Error("GROUP_CODES must contain unique, non-empty comma-separated codes.");
    }
    const port = process.env.PORT || 3000;
    createServer({ codes: codes, frontendOrigin: process.env.FRONTEND_ORIGIN }).listen(port, () => {
        console.log("Medicinrådet listening on port " + port);
    });
}

module.exports = { createServer };
