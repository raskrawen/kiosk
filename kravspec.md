# Kravspecifikation: Medicinrådet

Den aktuelle og fulde kravspecifikation er [brain dump spec.md](./brain%20dump%20spec.md).

## Prototypeomfang

- Login med de fire midlertidige koder `1`, `2`, `3` og `4`; en korrekt ny login nulstiller gruppens forløb.
- Enkelt, fremadrettet beslutningsforløb, hvor valg låses ved fortsættelse.
- Forsøgsresultater, konsekvenser, priser og sundhedsbudget-sammenligninger vises som et tydeligt fiktivt undervisningsscenarie.
- Browseren viser loginforsiden efter genindlæsning. Fremdrift gemmes ikke permanent.
- HTML-, CSS- og JavaScript-klient med Node.js-server; lokal start med `npm start`, tests med `npm test` og deployment via GitHub til Heroku.

Senere udvidelse til ti trecifrede gruppekoder og en ekstra runde med nye oplysninger ligger uden for den nuværende prototype.
