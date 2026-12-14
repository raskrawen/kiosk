# Kravspecifikation: Medicinrådet

## Platform og drift

- Spillet skal fungere i en almindelig, opdateret desktopbrowser på Windows og macOS.
- Både websider og server skal hostes på Heroku og tilgås via samme webadresse.
- Serveren skal håndtere login og gruppernes valg. De midlertidige gruppekoder er `1`, `2`, `3` og `4`.
- Koderne er pladsholdere og giver ikke sikker adgangskontrol.

## Spilforløb

Brugerne arbejder i grupper og logger ind med en gruppekode. Hver kode identificerer en gruppe, så gruppernes valg og forløb ikke blandes sammen. Den samme gruppe kan bruge flere enheder og se det samme valg.

Gruppen kan ændre sit valg, indtil en bruger trykker på **Se resultatet**. Derefter låses valget for hele gruppen, og resultatet vises.

### Side 0: Login

Brugerne indtaster gruppens kode for at åbne spillet. Ugyldige koder skal give en fejlmeddelelse.

### Side 1: Scenarie

Siden viser instruktionen, dilemmaet og en skyder med fire trin. Skyderen starter på "Ikke godkendt":

0. Ikke godkendt
1. Delvist godkendt
2. Godkendt med restriktioner
3. Godkendt til alle

Instruktion: "I er udpeget til at udgøre Danmarks medicinråd. I skal beslutte, om et nyt lægemiddel skal godkendes til brug i Danmark. Godkendte lægemidler betales af staten. Diskuter fordele og ulemper ved lægemidlet, og brug slideren til at angive jeres beslutning. Når I er klar, kan I låse jeres valg og se konsekvenserne af jeres beslutning."

Dilemma: "I skal beslutte om et nyt lægemiddel skal godkendes til brug i Danmark. Lægemidlet har vist sig at være effektivt, men der er bekymringer om bivirkninger og omkostninger. Diskuter fordele og ulemper ved lægemidlet, og brug slideren til at angive jeres beslutning."

### Side 2: Resultat

Siden viser gruppens låste beslutning og den tilhørende konsekvens:

- Trin 0: "Lægemidlet blev ikke godkendt. Patienter vil ikke have adgang til behandlingen. 10 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet."
- Trin 1: "Lægemidlet blev delvist godkendt. Patienter vil have begrænset adgang til behandlingen. 5 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet."
- Trin 2: "Lægemidlet blev godkendt med restriktioner. Patienter vil have adgang til behandlingen under visse betingelser. 2 patienter dør om året, som følger af sygdommen, som kunne have været behandlet med lægemidlet."
- Trin 3: "Lægemidlet blev fuldt godkendt. Patienter vil have fuld adgang til behandlingen. Ingen patienter dør som følge af sygdommen pga. behandling med lægemidlet."
