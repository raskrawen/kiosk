(function () {
    "use strict";

    var labels = ["Ikke godkendt", "Delvist godkendt", "Godkendt med restriktioner", "Godkendt til alle"];
    var consequences = [
        "Lægemidlet blev ikke godkendt. Patienter vil ikke have adgang til behandlingen. 10 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet.",
        "Lægemidlet blev delvist godkendt. Patienter vil have begrænset adgang til behandlingen. 5 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet.",
        "Lægemidlet blev godkendt med restriktioner. Patienter vil have adgang til behandlingen under visse betingelser. 2 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet.",
        "Lægemidlet blev fuldt godkendt. Patienter vil have fuld adgang til behandlingen. Ingen patienter dør som følge af sygdommen pga. behandling med lægemidlet."
    ];
    var page = document.body.getAttribute("data-page");
    var error = document.getElementById("error");
    var base = window.MEDICINRAADET_API_BASE.replace(/\/$/, "");
    var demo = window.MEDICINRAADET_DEMO === true;
    var demoCodes = ["1", "2", "3", "4"];
    var demoPrefix = "medicinraadet-demo-group-";

    if (demo) {
        var banner = document.createElement("p");
        banner.className = "demo-banner";
        banner.textContent = "Testtilstand: Valg gemmes kun i denne browser og deles ikke mellem enheder.";
        var main = document.getElementsByTagName("main")[0];
        main.insertBefore(banner, main.firstChild);
    }

    function showError(message) {
        error.textContent = message;
    }

    function demoRequest(path, data, callback) {
        window.setTimeout(function () {
            if (demoCodes.indexOf(data.code) === -1) {
                callback("Ugyldig gruppekode. I testtilstand kan I bruge 1, 2, 3 eller 4.");
                return;
            }
            if ((path === "/api/choice" || path === "/api/finish") &&
                    (typeof data.choice !== "number" || data.choice % 1 !== 0 || data.choice < 0 || data.choice > 3)) {
                callback("Valget skal være et trin fra 0 til 3.");
                return;
            }
            var stored;
            try {
                stored = localStorage.getItem(demoPrefix + data.code);
            } catch (e) {
                callback("Testgruppens data kunne ikke læses. Kontroller browserens lagringsindstillinger.");
                return;
            }
            var group = null;
            if (stored !== null) {
                try {
                    group = JSON.parse(stored);
                } catch (e) {
                    callback("Testgruppens data er ugyldige. Nulstil gruppen på login-siden.");
                    return;
                }
                if (!group || typeof group.choice !== "number" ||
                        group.choice % 1 !== 0 || group.choice < 0 || group.choice > 3 ||
                        typeof group.locked !== "boolean") {
                    callback("Testgruppens data er ugyldige. Nulstil gruppen på login-siden.");
                    return;
                }
            }
            if (!group && path === "/api/login") {
                group = { choice: 0, locked: false };
            }
            if (!group) {
                callback("Testgruppens fremskridt findes ikke længere. Log ind igen for at starte forfra.");
                return;
            }
            if ((path === "/api/choice" || path === "/api/finish") && !group.locked) {
                group.choice = data.choice;
                if (path === "/api/finish") {
                    group.locked = true;
                }
            }
            try {
                localStorage.setItem(demoPrefix + data.code, JSON.stringify(group));
            } catch (e) {
                callback("Testgruppens data kunne ikke gemmes. Kontroller browserens lagringsindstillinger.");
                return;
            }
            callback(null, { choice: group.choice, locked: group.locked });
        }, 0);
    }

    function request(path, data, callback) {
        if (demo) {
            demoRequest(path, data, callback);
            return;
        }
        var xhr = new XMLHttpRequest();
        xhr.open("POST", base + path, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.timeout = 10000;
        xhr.onload = function () {
            var response;
            try {
                response = JSON.parse(xhr.responseText);
            } catch (e) {
                callback("Serveren sendte et ugyldigt svar.");
                return;
            }
            if (xhr.status < 200 || xhr.status >= 300) {
                callback(response.error || "Serveren kunne ikke behandle anmodningen.");
                return;
            }
            callback(null, response);
        };
        xhr.onerror = xhr.ontimeout = function () {
            callback("Ingen forbindelse til serveren. Kontroller forbindelsen, og prøv igen.");
        };
        xhr.send(JSON.stringify(data));
    }

    function saveCode(code) {
        try {
            sessionStorage.setItem("medicinraadet-group", code);
            return true;
        } catch (e) {
            showError("Gruppen kunne ikke gemmes i browseren. Kontroller browserens lagringsindstillinger.");
            return false;
        }
    }

    function readCode() {
        try {
            return sessionStorage.getItem("medicinraadet-group");
        } catch (e) {
            showError("Gruppen kunne ikke læses i browseren. Kontroller browserens lagringsindstillinger.");
            return null;
        }
    }

    if (page === "login") {
        if (demo) {
            var reset = document.getElementById("demo-reset");
            reset.style.display = "inline-block";
            reset.addEventListener("click", function () {
                var code = document.getElementById("code").value.replace(/^\s+|\s+$/g, "");
                var message = document.getElementById("demo-message");
                message.textContent = "";
                showError("");
                if (demoCodes.indexOf(code) === -1) {
                    showError("Indtast en testkode fra 1 til 4 for at nulstille gruppen.");
                    return;
                }
                if (!window.confirm("Vil du nulstille testgruppe " + code + " på denne enhed?")) {
                    return;
                }
                try {
                    localStorage.removeItem(demoPrefix + code);
                } catch (e) {
                    showError("Testgruppen kunne ikke nulstilles. Kontroller browserens lagringsindstillinger.");
                    return;
                }
                message.textContent = "Testgruppe " + code + " er nulstillet på denne enhed.";
            });
        }
        document.getElementById("login-form").addEventListener("submit", function (event) {
            event.preventDefault();
            var code = document.getElementById("code").value.replace(/^\s+|\s+$/g, "");
            var button = document.getElementById("login-button");
            button.disabled = true;
            showError("");
            request("/api/login", { code: code }, function (err) {
                button.disabled = false;
                if (err) {
                    showError(err);
                } else if (saveCode(code)) {
                    window.location.href = "subside.html";
                }
            });
        });
        return;
    }

    var code = readCode();
    if (!code) {
        if (!error.textContent) {
            window.location.href = "index.html";
        }
        return;
    }
    var slider = document.getElementById("choice");
    var finishButton = document.getElementById("finish-button");
    var pending = null;
    var busy = false;
    var finishing = false;
    var finishChoice = null;

    function render(state) {
        if (state.locked) {
            if (page !== "result") {
                window.location.replace("resultat.html");
                return;
            }
            document.getElementById("result-choice").textContent = labels[state.choice];
            document.getElementById("consequence").textContent = consequences[state.choice];
            return;
        }
        if (page === "result") {
            window.location.replace("subside.html");
            return;
        }
        slider.disabled = finishing;
        finishButton.disabled = finishing;
        if (pending === null && !finishing) {
            slider.value = state.choice;
            document.getElementById("choice-label").textContent = labels[state.choice];
        }
    }

    function sync() {
        if (busy) {
            return;
        }
        var finishingRequest = finishing;
        var sent = finishingRequest ? finishChoice : pending;
        pending = null;
        busy = true;
        var path = finishingRequest ? "/api/finish" : sent === null ? "/api/state" : "/api/choice";
        request(path, sent === null ? { code: code } : { code: code, choice: sent }, function (err, state) {
            busy = false;
            if (err) {
                if (finishingRequest) {
                    finishing = false;
                    pending = finishChoice;
                    slider.disabled = false;
                    finishButton.disabled = false;
                } else if (sent !== null && pending === null) {
                    pending = sent;
                }
                showError(err + " Det senest viste valg er muligvis ikke gemt.");
                if (finishing && !finishingRequest) {
                    sync();
                }
                return;
            }
            showError("");
            render(state);
            if ((finishing || pending !== null) && !state.locked && !finishingRequest) {
                sync();
            }
        });
    }

    if (slider) {
        slider.addEventListener("input", function () {
            pending = Number(slider.value);
            document.getElementById("choice-label").textContent = labels[pending];
            sync();
        });
        slider.addEventListener("change", function () {
            pending = Number(slider.value);
            document.getElementById("choice-label").textContent = labels[pending];
            sync();
        });
        finishButton.addEventListener("click", function () {
            finishChoice = Number(slider.value);
            finishing = true;
            slider.disabled = true;
            finishButton.disabled = true;
            showError("");
            sync();
        });
    }
    sync();
    window.setInterval(sync, 3000);
}());
