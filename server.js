"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_CODES = ["1", "2", "3", "4"];
const MAX_BODY_LENGTH = 4096;
const STATIC_FILES = {
    "/": ["index.html", "text/html; charset=utf-8"],
    "/index.html": ["index.html", "text/html; charset=utf-8"],
    "/app.js": ["app.js", "text/javascript; charset=utf-8"],
    "/style.css": ["style.css", "text/css; charset=utf-8"]
};
const PHASES = ["firstDecision", "firstOutcome", "secondStudy", "secondOutcome", "finalReview", "complete"];
const DECISIONS = ["approve", "reject"];

function sendJson(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
    });
    res.end(JSON.stringify(data));
}

function createInitialState() {
    return {
        phase: "firstDecision",
        currentDecision: null,
        firstDecision: null,
        postFirstOutcomeDecision: null,
        secondDecision: null,
        finalDecision: null
    };
}

function createServer(options) {
    const settings = options || {};
    const configuredCodes = settings.codes === undefined ? DEFAULT_CODES : settings.codes;
    if (!Array.isArray(configuredCodes) || configuredCodes.length === 0 ||
            configuredCodes.some(code => typeof code !== "string" || !code.trim()) ||
            new Set(configuredCodes.map(code => code.trim())).size !== configuredCodes.length) {
        throw new Error("codes must be a non-empty array of unique, non-empty strings.");
    }

    const codes = new Set(configuredCodes.map(code => code.trim()));
    const groups = new Map();

    function advance(group, choice) {
        if (group.phase === "firstDecision") {
            group.firstDecision = choice;
            group.currentDecision = choice;
            group.phase = "firstOutcome";
        } else if (group.phase === "firstOutcome") {
            group.postFirstOutcomeDecision = choice;
            group.currentDecision = choice;
            group.phase = "secondStudy";
        } else if (group.phase === "secondStudy") {
            group.secondDecision = choice;
            group.currentDecision = choice;
            group.phase = "secondOutcome";
        } else if (group.phase === "finalReview") {
            group.finalDecision = choice;
            group.currentDecision = choice;
            group.phase = "complete";
        } else if (group.phase === "secondOutcome") {
            group.phase = "finalReview";
        }
        return { ...group };
    }

    return http.createServer((req, res) => {
        let url;
        try {
            url = new URL(req.url || "/", "http://localhost");
        } catch (error) {
            sendJson(res, 400, { error: "Adressen er ugyldig." });
            return;
        }

        if (req.method === "GET") {
            const file = STATIC_FILES[url.pathname];
            if (!file) {
                res.writeHead(404, {
                    "Content-Type": "text/plain; charset=utf-8",
                    "Cache-Control": "no-store",
                    "X-Content-Type-Options": "nosniff"
                });
                res.end("Siden findes ikke.");
                return;
            }

            fs.readFile(path.join(__dirname, file[0]), (error, contents) => {
                if (error) {
                    console.error("Could not read static file:", error);
                    sendJson(res, 500, { error: "Siden kunne ikke indlæses." });
                    return;
                }
                res.writeHead(200, {
                    "Content-Type": file[1],
                    "Cache-Control": "no-store",
                    "X-Content-Type-Options": "nosniff"
                });
                res.end(contents);
            });
            return;
        }

        if (req.method !== "POST" || !["/api/login", "/api/advance"].includes(url.pathname)) {
            sendJson(res, 404, { error: "Adressen findes ikke." });
            return;
        }

        let body = "";
        let tooLarge = false;
        req.setEncoding("utf8");
        req.on("data", chunk => {
            if (body.length + chunk.length > MAX_BODY_LENGTH) {
                tooLarge = true;
                body = "";
                return;
            }
            if (!tooLarge) {
                body += chunk;
            }
        });
        req.on("end", () => {
            if (tooLarge) {
                sendJson(res, 413, { error: "Anmodningen er for stor." });
                return;
            }

            let data;
            try {
                data = JSON.parse(body);
            } catch (error) {
                sendJson(res, 400, { error: "Anmodningen er ugyldig." });
                return;
            }
            if (!data || typeof data.code !== "string" || !codes.has(data.code.trim())) {
                sendJson(res, 401, { error: "Ugyldig gruppekode." });
                return;
            }
            const code = data.code.trim();

            if (url.pathname === "/api/login") {
                const state = createInitialState();
                groups.set(code, state);
                sendJson(res, 200, { ...state });
                return;
            }

            const group = groups.get(code);
            if (!group) {
                sendJson(res, 409, { error: "Gruppens forløb findes ikke. Log ind igen for at starte forfra." });
                return;
            }
            if (!PHASES.includes(group.phase) || group.phase === "complete") {
                sendJson(res, 409, { error: "Gruppens forløb er afsluttet. Log ind igen for at starte forfra." });
                return;
            }

            if (group.phase === "secondOutcome") {
                if (Object.hasOwn(data, "choice")) {
                    sendJson(res, 400, { error: "Gå videre til den afsluttende vurdering, før I vælger igen." });
                    return;
                }
                sendJson(res, 200, advance(group, null));
                return;
            }
            if (!DECISIONS.includes(data.choice)) {
                sendJson(res, 400, { error: "Vælg, om lægemidlet skal godkendes eller afvises." });
                return;
            }

            sendJson(res, 200, advance(group, data.choice));
        });
        req.on("error", error => {
            console.error("Could not read request:", error);
            if (!res.headersSent) {
                sendJson(res, 400, { error: "Anmodningen kunne ikke læses." });
            }
        });
    });
}

if (require.main === module) {
    const port = Number(process.env.PORT || 3000);
    if (!Number.isInteger(port) || port < 0 || port > 65535) {
        throw new Error("PORT must be a valid TCP port.");
    }

    const server = createServer();
    server.listen(port, () => {
        const address = server.address();
        console.log("Medicinrådet kører på http://localhost:" + address.port);
    });
}

module.exports = { createServer };
