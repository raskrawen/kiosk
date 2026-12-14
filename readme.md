# Medicinrådet — prototype

En dansk, browserbaseret gruppeøvelse om vurdering af et nyt lægemiddel. Klienten er bygget med HTML, CSS og JavaScript; Node.js-serveren leverer siderne og styrer gruppens fremdrift.

Det viste lægemiddel og alle forsøgs- og konsekvenstal er fiktive undervisningsestimater. De er ikke medicinsk rådgivning eller faktiske behandlingsresultater.

Den samlede kravspecifikation findes i [brain dump spec.md](./brain%20dump%20spec.md).

## Krav

- Node.js 22.x.
- En moderne browser.

## Start lokalt

Fra projektmappen:

```powershell
npm start
```

Serveren viser den adresse og port, den lytter på, for eksempel `http://localhost:3000`. Åbn adressen i browseren. De første gruppekoder er `1`, `2`, `3` og `4`.

Hver godkendt kodeindtastning starter gruppens forløb forfra. En genindlæsning sender browseren til forsiden. Fremdrift opbevares kun i serverens hukommelse og forsvinder, når serveren genstartes.

Kør testene med:

```powershell
npm test
```

## Udgivelse på Heroku via GitHub

1. Forbind GitHub-repositoriet til en Heroku-app i Herokus Deployment-indstillinger.
2. Deploy den ønskede branch fra GitHub.
3. Åbn appens Heroku-adresse og gennemfør en test med en gruppekode.

Heroku leverer porten via `PORT`; serveren bruger den automatisk. Gruppens tilstand ligger kun i hukommelsen, så brug én serverinstans, og vær opmærksom på, at en genstart nulstiller alle aktive forløb.

## Sikkerhed og begrænsninger

- Koderne `1`–`4` er testkoder, ikke sikker adgangskontrol.
- `.gitignore` udelukker `node_modules`, lokale miljøfiler og almindelige lokale hemmelighedsfiler. Læg aldrig hemmeligheder i kildekoden eller Git.
- Prototypeforløbet er låst fremad; genindlæsning går tilbage til forsiden, og genindlogning nulstiller den valgte gruppes forløb.
