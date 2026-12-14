# Medicinrådet

Et browserbaseret dilemmaspil til grupper på Windows og macOS. Applikationen består af en webside og en Node.js-server, som leverer siden og holder styr på gruppernes valg. Hele applikationen hostes på Heroku.

## Spillet

Åbn applikationens Heroku-adresse i en almindelig, opdateret desktopbrowser. Log ind med en gruppekode: `1`, `2`, `3` eller `4`. Det er midlertidige pladsholderkoder, ikke sikker adgangskontrol.

Gruppen diskuterer dilemmaet og vælger et af fire trin. Når gruppen trykker på **Se resultatet**, låses valget for hele gruppen, og konsekvensen vises. Enheder, der bruger samme kode, deler valget; forskellige koder har hver deres forløb.

## Konfiguration til serverdrift

For lokal test af serverdrift eller udgivelse til Heroku skal `config.js` indeholde:

```js
window.MEDICINRAADET_DEMO = false;
window.MEDICINRAADET_API_BASE = "";
```

En tom API-adresse betyder, at browseren bruger samme server til både sider og API. Sørg for at gemme ændringen i den version, der udgives.

Hvis `MEDICINRAADET_DEMO` sættes til `true`, gemmes data i stedet kun i den enkelte browser.

Efter ændringen af browserens lagringsnøgler kan tidligere testdata og aktive browser-sessioner ikke længere bruges. Log ind igen.

## Start lokalt

Installér Node.js 22, og kør:

```text
npm start
```

Åbn `http://localhost:3000` i browseren. Kør `npm test` for at teste serverens API.

## Udgiv på Heroku

1. Konfigurer `config.js` til serverdrift som beskrevet ovenfor, og commit ændringen.
2. Opret en Heroku-app, og forbind projektet til appen med Heroku CLI.
3. Udgiv projektet til Heroku, f.eks. med `git push heroku HEAD:main`.
4. Åbn appens Heroku-adresse i browseren, og test login og spil med en af koderne.

Serveren bruger automatisk Herokus `PORT`. Hvis `GROUP_CODES` ikke er sat, er koderne `1`, `2`, `3` og `4`. `GROUP_CODES` kan sættes til en kommasepareret liste af unikke, ikke-tomme koder. `FRONTEND_ORIGIN` er ikke nødvendig, når Heroku leverer både siden og API'et.

Gruppers fremskridt gemmes kun i serverens hukommelse og går tabt, når serveren genstarter. Flere serverinstanser deler ikke data; brug én instans, hvis grupper skal dele valg på tværs af enheder.
