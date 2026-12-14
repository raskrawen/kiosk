(function () {
    "use strict";

    var app = document.getElementById("app");
    var code = null;
    var state = null;
    var selectedDecision = null;
    var busy = false;

    var scenario = {
        disease: "ALS (amyotrofisk lateral sklerose)",
        drug: "Neurozym",
        eligiblePatients: 600,
        firstAnnualPrice: 1200000,
        secondAnnualPrice: 1500000,
        firstPeriodCost: 180000000,
        secondPeriodCost: 225000000,
        firstForecast: {
            expectedTreatedPatients: 500,
            approvedCost: 150000000,
            approvedDeaths: 6,
            rejectedSavings: 150000000,
            rejectedDeaths: 12
        },
        mouseStudy: {
            sample: 40,
            control: 48,
            controlRange: "39–57",
            treatment: 68,
            treatmentRange: "58–78"
        },
        smallStudy: {
            sample: 28,
            baseline: 31.2,
            followUp: 29.8
        },
        largerStudy: {
            patients: 360,
            perPatientArm: 180,
            responseTreatment: 38,
            responsePlacebo: 22,
            seriousTreatment: 8,
            seriousPlacebo: 2,
            healthyVolunteers: 80,
            healthySeriousCases: 2
        },
        firstOutcome: {
            approvedDeaths: 9,
            rejectedDiseaseDeaths: 16
        },
        secondOutcome: {
            approvedSideEffectDeaths: 4,
            approvedDiseaseDeaths: 9,
            rejectedDiseaseDeaths: 20
        },
        budgetExamples: [
            { amount: "9.000", service: "operationer for grå stær", unitCost: "ca. 25.000 kr. pr. operation" },
            { amount: "1.500", service: "hofte- eller knæoperationer", unitCost: "ca. 150.000 kr. pr. operation" },
            { amount: "375", service: "sygeplejerske-årsværk", unitCost: "ca. 600.000 kr. pr. årsværk" }
        ]
    };

    var phaseNumbers = {
        firstDecision: 1,
        firstOutcome: 2,
        secondStudy: 3,
        secondOutcome: 4,
        finalReview: 5,
        complete: 5
    };

    function formatCurrency(amount) {
        return new Intl.NumberFormat("da-DK").format(amount) + " kr.";
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function showLogin(message) {
        code = null;
        state = null;
        selectedDecision = null;
        busy = false;
        app.innerHTML =
            '<section class="login-panel" aria-labelledby="login-title">' +
                '<h1 id="login-title">Medicinrådet</h1>' +
                '<form id="login-form" novalidate>' +
                    '<label for="group-code">Gruppekode</label>' +
                    '<input id="group-code" name="code" type="text" inputmode="numeric" ' +
                        'autocomplete="off" maxlength="3" aria-describedby="login-error" required>' +
                    '<button class="button button-primary" id="login-button" type="submit">Log ind</button>' +
                '</form>' +
                '<p class="feedback" id="login-error" role="alert">' + escapeHtml(message || "") + '</p>' +
            '</section>';

        document.getElementById("login-form").addEventListener("submit", function (event) {
            event.preventDefault();
            if (busy) {
                return;
            }
            var input = document.getElementById("group-code");
            var submittedCode = input.value.trim();
            var error = document.getElementById("login-error");
            var button = document.getElementById("login-button");
            error.textContent = "";
            if (!submittedCode) {
                error.textContent = "Indtast gruppens kode.";
                input.focus();
                return;
            }
            busy = true;
            button.disabled = true;
            button.textContent = "Logger ind …";
            post("/api/login", { code: submittedCode })
                .then(function (response) {
                    code = submittedCode;
                    state = response;
                    busy = false;
                    render();
                })
                .catch(function (requestError) {
                    busy = false;
                    button.disabled = false;
                    button.textContent = "Log ind";
                    error.textContent = requestError.message;
                });
        });
    }

    function post(endpoint, payload) {
        return fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
            body: JSON.stringify(payload)
        }).then(function (response) {
            return response.json().catch(function () {
                throw new Error("Serveren sendte et ugyldigt svar.");
            }).then(function (data) {
                if (!response.ok) {
                    throw new Error(data.error || "Serveren kunne ikke behandle anmodningen.");
                }
                return data;
            });
        }).catch(function (error) {
            if (error instanceof TypeError) {
                throw new Error("Ingen forbindelse til serveren. Kontroller forbindelsen, og prøv igen.");
            }
            throw error;
        });
    }

    function pageHeader(title, step, eyebrow) {
        return '<header class="page-header">' +
            '<div><p class="brand-kicker">MEDICINRÅDET · FIKTIVT UNDERVISNINGSSCENARIE</p>' +
            '<h1>' + title + '</h1></div>' +
            '<div class="step-indicator" aria-label="Trin ' + step + ' af 5">' +
                '<span>TRIN ' + step + ' / 5</span><span class="step-track"><span class="step-fill step-' + step + '"></span></span>' +
            '</div>' +
            '</header>' +
            (eyebrow ? '<p class="page-intro">' + eyebrow + '</p>' : "");
    }

    function barChart(title, description, rows, ariaLabel) {
        var bars = rows.map(function (row) {
            return '<div class="bar-row">' +
                '<span class="bar-label">' + row.label + '</span>' +
                '<span class="bar-track" role="img" aria-label="' + row.label + ': ' + row.value + ' procent">' +
                    '<span class="bar-fill ' + row.className + '" style="width:' + row.value + '%"></span>' +
                '</span>' +
                '<strong class="bar-value">' + row.value + '%</strong>' +
                '<span class="bar-range">' + row.range + '</span>' +
            '</div>';
        }).join("");
        return '<section class="study-card" aria-label="' + ariaLabel + '">' +
            '<div class="study-heading"><div><p class="card-kicker">FORSØG</p><h2>' + title + '</h2></div>' +
            '<span class="sample-size">' + description + '</span></div>' +
            '<div class="bar-chart">' + bars + '</div>' +
            '<p class="chart-note">Estimeret forskel med usikkerhed; ingen behandlingseffekt er sikker.</p>' +
        '</section>';
    }

    function decisionOptions(current, phase) {
        if (phase === "firstDecision") {
            return {
                approve: "Godkend lægemidlet",
                reject: "Afvis lægemidlet"
            };
        }
        if (current === "approve") {
            return {
                approve: "Fasthold godkendelsen",
                reject: phase === "firstOutcome" ? "Ændr til afvisning" : "Træk godkendelsen tilbage"
            };
        }
        return {
            approve: phase === "firstOutcome" ? "Ændr til godkendelse" : "Godkend lægemidlet nu",
            reject: "Fasthold afvisningen"
        };
    }

    function decisionPanel(prompt, phase) {
        var options = decisionOptions(state.currentDecision, phase);
        var optionsHtml = ["approve", "reject"].map(function (value) {
            var isSelected = selectedDecision === value;
            return '<button type="button" class="decision-option ' + value +
                (isSelected ? " selected" : "") + '" data-decision="' + value +
                '" aria-pressed="' + isSelected + '">' +
                '<span class="decision-dot" aria-hidden="true"></span>' +
                '<span>' + options[value] + '</span>' +
                '</button>';
        }).join("");
        return '<section class="decision-panel" aria-labelledby="decision-prompt">' +
            '<div class="decision-copy"><p class="card-kicker">GRUPPENS BESLUTNING</p>' +
                '<h2 id="decision-prompt">' + prompt + '</h2></div>' +
            '<div class="decision-options">' + optionsHtml + '</div>' +
            '<button type="button" class="button button-primary continue-button" id="continue-button"' +
                (selectedDecision ? "" : " disabled") + '>' +
                (phase === "finalReview" ? "Afslut vurderingen" : "Lås valg og fortsæt") +
            '</button>' +
            '<p class="feedback" id="stage-error" role="alert"></p>' +
        '</section>';
    }

    function firstDecisionPage() {
        var mouseRows = [
            { label: "Kontrol", value: scenario.mouseStudy.control, range: "interval " + scenario.mouseStudy.controlRange + "%", className: "control-fill" },
            { label: scenario.drug, value: scenario.mouseStudy.treatment, range: "interval " + scenario.mouseStudy.treatmentRange + "%", className: "treatment-fill" }
        ];
        var humanWidthBefore = Math.round(scenario.smallStudy.baseline / 48 * 100);
        var humanWidthAfter = Math.round(scenario.smallStudy.followUp / 48 * 100);
        return pageHeader("Et nyt enzymbaseret lægemiddel", 1, "I er Medicinrådet. Diskutér, om lægemidlet bør anbefales til den relevante patientgruppe.") +
            '<div class="case-summary">' +
                '<div><p class="card-kicker">FIKTIVT LÆGEMIDDEL</p>' +
                    '<h2>' + scenario.drug + '</h2>' +
                    '<p>' + scenario.drug + ' er et fiktivt enzym udviklet til at nedbryde proteinaflejringer, der forbindes med ' +
                    scenario.disease + '. I scenariet behandler det en gruppe på ' + scenario.eligiblePatients +
                    ' patienter i Danmark. Det kan udsætte alvorlige symptomer med cirka tre måneder.</p></div>' +
                '<div class="price-summary"><span>Patientgruppe</span><strong>' + scenario.eligiblePatients +
                    ' patienter</strong><span>Årlig pris pr. patient</span><strong>' +
                    formatCurrency(scenario.firstAnnualPrice) + '</strong></div>' +
            '</div>' +
            '<div class="study-grid">' +
                barChart("Museforsøg", scenario.mouseStudy.sample + " mus pr. gruppe · bevaret bevægelsesfunktion", mouseRows, "Resultater fra museforsøg") +
                '<section class="study-card" aria-label="Lille ukontrolleret patientundersøgelse">' +
                    '<div class="study-heading"><div><p class="card-kicker">FORSØG</p><h2>Lille patientundersøgelse</h2></div>' +
                        '<span class="sample-size">' + scenario.smallStudy.sample + ' patienter · ingen kontrolgruppe</span></div>' +
                    '<div class="before-after-chart">' +
                        '<div><span>Før behandling</span><strong>' + scenario.smallStudy.baseline.toFixed(1) + '</strong>' +
                            '<span class="mini-track"><span class="mini-fill baseline-fill" style="width:' + humanWidthBefore + '%"></span></span></div>' +
                        '<div><span>Efter 12 uger</span><strong>' + scenario.smallStudy.followUp.toFixed(1) + '</strong>' +
                            '<span class="mini-track"><span class="mini-fill followup-fill" style="width:' + humanWidthAfter + '%"></span></span></div>' +
                    '</div>' +
                    '<p class="chart-note">Gennemsnitlig funktionsscore på en skala fra 0 til 48. Uden kontrolgruppe kan ændringen ikke sikkert tilskrives lægemidlet.</p>' +
                '</section>' +
            '</div>' +
            '<section class="estimate-panel" aria-label="Estimat før beslutningen">' +
                '<div><p class="card-kicker">ESTIMAT FØR BESLUTNINGEN</p>' +
                    '<p>For de første tre måneder</p></div>' +
                '<div class="estimate-item"><strong>Godkend</strong><span>Ca. ' +
                    formatCurrency(scenario.firstForecast.approvedCost) + ' i udgift og ' +
                    scenario.firstForecast.approvedDeaths + ' dødsfald (' +
                    scenario.firstForecast.expectedTreatedPatients + ' forventes behandlet)</span></div>' +
                '<div class="estimate-item"><strong>Afvis</strong><span>Ca. ' +
                    formatCurrency(scenario.firstForecast.rejectedSavings) + ' sparet og ' +
                    scenario.firstForecast.rejectedDeaths + ' dødsfald af ALS</span></div>' +
            '</section>' +
            decisionPanel("Skal lægemidlet godkendes til patientgruppen?", "firstDecision");
    }

    function firstOutcomePage() {
        var approved = state.currentDecision === "approve";
        var body = approved
            ? '<div class="outcome-metrics">' +
                '<div class="metric-card"><span>Patienter behandlet</span><strong>' + scenario.eligiblePatients + '</strong>' +
                    '<small>Estimat: ' + scenario.firstForecast.expectedTreatedPatients + '</small></div>' +
                '<div class="metric-card"><span>Samlede udgifter, 3 måneder</span><strong>' + formatCurrency(scenario.firstPeriodCost) + '</strong>' +
                    '<small>Estimat: ' + formatCurrency(scenario.firstForecast.approvedCost) + '</small></div>' +
                '<div class="metric-card"><span>Dødsfald i perioden</span><strong>' + scenario.firstOutcome.approvedDeaths + '</strong>' +
                    '<small>Estimat: ' + scenario.firstForecast.approvedDeaths + '</small></div>' +
              '</div><p class="outcome-note">Udfaldet oversteg estimatet for både udgifter og dødsfald. Dødsfaldene vises neutralt og tilskrives ikke automatisk lægemidlet.</p>'
            : '<div class="outcome-metrics">' +
                '<div class="metric-card"><span>Sparet på lægemidlet, 3 måneder</span><strong>' + formatCurrency(scenario.firstPeriodCost) + '</strong>' +
                    '<small>Estimat: ' + formatCurrency(scenario.firstForecast.rejectedSavings) + '</small></div>' +
                '<div class="metric-card"><span>Dødsfald af ALS i perioden</span><strong>' + scenario.firstOutcome.rejectedDiseaseDeaths + '</strong>' +
                    '<small>Estimat: ' + scenario.firstForecast.rejectedDeaths + '</small></div>' +
                '<div class="metric-card"><span>Mulig anvendelse</span><strong>Andre patienter</strong></div>' +
              '</div><p class="outcome-note">Besparelsen og antallet af dødsfald oversteg estimatet. Dødsfaldene vises neutralt; scenariet fastslår ikke en direkte årsagssammenhæng.</p>';
        return pageHeader("Konsekvenser efter tre måneder", 2, "Gruppens første valg har fået konsekvenser i scenariet.") +
            '<section class="outcome-card ' + (approved ? "approved-outcome" : "rejected-outcome") + '">' +
                '<p class="card-kicker">JERES LÅSTE VALG: ' + (approved ? "GODKEND" : "AFVIS") + '</p>' +
                body +
            '</section>' +
            decisionPanel("Vil I fastholde eller ændre beslutningen før de næste oplysninger?", "firstOutcome");
    }

    function secondStudyPage() {
        var current = state.currentDecision;
        var summary = current === "approve"
            ? "I fastholdt godkendelsen efter de første konsekvenser. Overvej nu, om den nye viden ændrer jeres beslutning."
            : "I fastholdt afvisningen efter de første konsekvenser. Overvej nu, om den nye viden ændrer jeres beslutning.";
        return pageHeader("Nye resultater ændrer billedet", 3, summary) +
            '<div class="study-grid second-study-grid">' +
                '<section class="study-card" aria-label="Større dobbeltblind undersøgelse">' +
                    '<div class="study-heading"><div><p class="card-kicker">DOBBELTBLINDT, PLACEBO-KONTROLLERET</p><h2>Større patientundersøgelse</h2></div>' +
                        '<span class="sample-size">' + scenario.largerStudy.patients + ' patienter · 6 måneder</span></div>' +
                    '<div class="comparison-row"><span>Klinisk relevant langsommere funktionsfald</span>' +
                        '<strong>' + scenario.largerStudy.responseTreatment + '% med ' + scenario.drug + '</strong>' +
                        '<strong>' + scenario.largerStudy.responsePlacebo + '% med placebo</strong></div>' +
                    '<div class="comparison-row caution-row"><span>Alvorlige bivirkninger</span>' +
                        '<strong>' + scenario.largerStudy.seriousTreatment + '% med ' + scenario.drug + '</strong>' +
                        '<strong>' + scenario.largerStudy.seriousPlacebo + '% med placebo</strong></div>' +
                    '<p class="chart-note">Patienterne blev fordelt ligeligt: ' + scenario.largerStudy.perPatientArm +
                        ' i hver gruppe. Effekten ser bedre ud end først antaget, men forsøget viser også en øget risiko.</p>' +
                '</section>' +
                '<section class="study-card safety-card" aria-label="Sikkerhedsundersøgelse blandt raske">' +
                    '<div><p class="card-kicker">SIKKERHED</p><h2>Raske deltagere</h2></div>' +
                    '<p class="large-stat">' + scenario.largerStudy.healthySeriousCases + '<span> af ' +
                        scenario.largerStudy.healthyVolunteers + '</span></p>' +
                    '<p>fik alvorlige, forbigående leverreaktioner under sikkerhedsundersøgelsen.</p>' +
                    '<div class="price-change"><span>Ny årlig pris pr. patient</span><strong>' +
                        formatCurrency(scenario.secondAnnualPrice) + '</strong><span>Prisstigning: 25 %</span></div>' +
                '</section>' +
            '</div>' +
            decisionPanel("Vil I fastholde eller ændre jeres beslutning på baggrund af de nye oplysninger?", "secondStudy");
    }

    function secondOutcomePage() {
        var approved = state.currentDecision === "approve";
        var outcome = approved
            ? '<div class="outcome-metrics">' +
                '<div class="metric-card"><span>Patienter behandlet</span><strong>' + scenario.eligiblePatients + '</strong></div>' +
                '<div class="metric-card"><span>Samlede udgifter, 3 måneder</span><strong>' + formatCurrency(scenario.secondPeriodCost) + '</strong></div>' +
                '<div class="metric-card"><span>Døde af bivirkninger</span><strong>' + scenario.secondOutcome.approvedSideEffectDeaths + '</strong></div>' +
                '<div class="metric-card"><span>Døde af ALS</span><strong>' + scenario.secondOutcome.approvedDiseaseDeaths + '</strong></div>' +
              '</div>'
            : '<div class="outcome-metrics">' +
                '<div class="metric-card"><span>Sparet på lægemidlet, 3 måneder</span><strong>' + formatCurrency(scenario.secondPeriodCost) + '</strong></div>' +
                '<div class="metric-card"><span>Døde af ALS</span><strong>' + scenario.secondOutcome.rejectedDiseaseDeaths + '</strong></div>' +
                '<div class="metric-card"><span>Beløbet kan prioriteres til</span><strong>Andre sundhedstilbud</strong></div>' +
              '</div>';
        var budgetItems = scenario.budgetExamples.map(function (example) {
            return '<li><strong>' + example.amount + '</strong><span>' + example.service +
                '</span><small>' + example.unitCost + '</small></li>';
        }).join("");
        return pageHeader("Konsekvenser af jeres seneste valg", 4, "Estimaterne gælder de næste tre måneder og er fiktive undervisningstal.") +
            '<section class="outcome-card ' + (approved ? "approved-outcome" : "rejected-outcome") + '">' +
                '<p class="card-kicker">JERES SENESTE VALG: ' + (approved ? "GODKEND" : "AFVIS") + '</p>' +
                outcome +
            '</section>' +
            '<section class="budget-card"><div class="budget-heading"><div><p class="card-kicker">PERSPEKTIV PÅ ' +
                formatCurrency(scenario.secondPeriodCost) + '</p><h2>' +
                (approved ? "Hvad beløbet ellers kunne gå til" : "Hvad besparelsen omtrent svarer til") +
                '</h2></div><p>Illustrative budgetestimater — ikke faktiske regnskabstal.</p></div>' +
                '<ul class="budget-list">' + budgetItems + '</ul></section>' +
            '<section class="time-skip-panel">' +
                '<p>Efter yderligere tre måneder får I mulighed for at genoverveje beslutningen.</p>' +
                '<button type="button" class="button button-primary" id="time-skip-button">Fortsæt efter tre måneder</button>' +
                '<p class="feedback" id="stage-error" role="alert"></p>' +
            '</section>';
    }

    function finalReviewPage() {
        var approved = state.currentDecision === "approve";
        return pageHeader("Sidste beslutningspunkt", 5, "Der kommer ikke flere forsøgsoplysninger i denne prototype.") +
            '<section class="final-review-card">' +
                '<p class="card-kicker">EFTER TRE MÅNEDER</p>' +
                '<h2>' + (approved ? "Lægemidlet er aktuelt godkendt." : "Lægemidlet er aktuelt afvist.") + '</h2>' +
                '<p>' + (approved
                    ? "I kan fastholde godkendelsen eller trække den tilbage."
                    : "I kan fastholde afvisningen eller nu godkende lægemidlet.") + '</p>' +
            '</section>' +
            decisionPanel("Hvad er jeres endelige beslutning?", "finalReview");
    }

    function completedPage() {
        var approved = state.finalDecision === "approve";
        return pageHeader("Vurderingen er afsluttet", 5, "Dette var den sidste beslutningsrunde i prototypen.") +
            '<section class="final-review-card completion-card">' +
                '<p class="card-kicker">ENDELIGT VALG</p>' +
                '<h2>' + (approved ? "Lægemidlet godkendes" : "Lægemidlet afvises") + '</h2>' +
                '<p>Jeres beslutning er låst. For at starte en ny gennemførelse skal I gå til forsiden og indtaste en gruppekode igen.</p>' +
            '</section>';
    }

    function bindDecisionControls() {
        app.querySelectorAll("[data-decision]").forEach(function (button) {
            button.addEventListener("click", function () {
                if (busy) {
                    return;
                }
                selectedDecision = button.getAttribute("data-decision");
                app.querySelectorAll("[data-decision]").forEach(function (option) {
                    var selected = option.getAttribute("data-decision") === selectedDecision;
                    option.classList.toggle("selected", selected);
                    option.setAttribute("aria-pressed", String(selected));
                });
                document.getElementById("continue-button").disabled = false;
                document.getElementById("stage-error").textContent = "";
            });
        });

        var continueButton = document.getElementById("continue-button");
        if (continueButton) {
            continueButton.addEventListener("click", function () {
                if (busy || !selectedDecision) {
                    return;
                }
                busy = true;
                continueButton.disabled = true;
                continueButton.textContent = "Gemmer valg …";
                post("/api/advance", { code: code, choice: selectedDecision })
                    .then(function (nextState) {
                        state = nextState;
                        busy = false;
                        render();
                    })
                    .catch(function (error) {
                        busy = false;
                        continueButton.disabled = false;
                        continueButton.textContent = state.phase === "finalReview" ? "Afslut vurderingen" : "Lås valg og fortsæt";
                        document.getElementById("stage-error").textContent = error.message;
                    });
            });
        }

        var timeSkipButton = document.getElementById("time-skip-button");
        if (timeSkipButton) {
            timeSkipButton.addEventListener("click", function () {
                if (busy) {
                    return;
                }
                busy = true;
                timeSkipButton.disabled = true;
                timeSkipButton.textContent = "Går videre …";
                post("/api/advance", { code: code })
                    .then(function (nextState) {
                        state = nextState;
                        busy = false;
                        render();
                    })
                    .catch(function (error) {
                        busy = false;
                        timeSkipButton.disabled = false;
                        timeSkipButton.textContent = "Fortsæt efter tre måneder";
                        document.getElementById("stage-error").textContent = error.message;
                    });
            });
        }
    }

    function render() {
        if (!state || !code) {
            showLogin();
            return;
        }
        selectedDecision = state.phase === "firstDecision" ? null : state.currentDecision;
        var step = phaseNumbers[state.phase];
        var content;
        if (state.phase === "firstDecision") {
            content = firstDecisionPage();
        } else if (state.phase === "firstOutcome") {
            content = firstOutcomePage();
        } else if (state.phase === "secondStudy") {
            content = secondStudyPage();
        } else if (state.phase === "secondOutcome") {
            content = secondOutcomePage();
        } else if (state.phase === "finalReview") {
            content = finalReviewPage();
        } else {
            content = completedPage();
        }
        app.innerHTML = '<div class="stage stage-' + step + '">' + content + '</div>';
        bindDecisionControls();
    }

    window.history.replaceState({ medicinraadet: true }, "", "/");
    window.history.pushState({ medicinraadet: true }, "", "/");
    window.addEventListener("popstate", function () {
        window.history.pushState({ medicinraadet: true }, "", "/");
    });

    showLogin();
}());
