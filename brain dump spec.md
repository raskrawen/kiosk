# Specifikation: Medicinrådet

## 1. Formål

Systemet er en læringsøvelse for elever, der i grupper skal diskutere dilemmaer om medicin og træffe beslutninger om godkendelse af et nyt lægemiddel. Eleverne spiller rollen som Medicinrådet.

## 2. Målgruppe og anvendelse

- Systemet skal kunne bruges af højst 30 brugere ad gangen.
- Hver gruppe sidder sammen ved én computer og bruger én kode og ét login.
- I første version bruges kun de fire pladsholderkoder `1`, `2`, `3` og `4`; der skal ikke være trecifrede koder fra starten. På sigt skal koderne erstattes af 10 trecifrede koder.
- Koderne er genbrugelige, ikke engangskoder. Hver gang en kode indtastes og accepteres på forsiden, nulstilles den gruppes valg og fremdrift.
- Gruppens valg og fremdrift er fælles og skal holdes adskilt fra de andre gruppers.

## 3. Teknisk ramme og navigation

- Klienten skal være en statisk hjemmeside med en server bagved.
- Klienten skal fortrinsvis bygges med HTML, CSS og JavaScript. Serveren skal køre på Node.js.
- Systemet skal kunne startes lokalt med `npm start`, og relevante tests skal kunne køres med `npm test`.
- Når serveren startes lokalt, skal terminalen vise den fulde webadresse og port, hvor systemet kan åbnes, for eksempel `http://localhost:3000`.
- Systemet skal kunne deployes til Heroku via GitHub.
- En `.gitignore` skal udelukke `node_modules` samt eventuelle lokale filer med følsomme oplysninger. Hemmeligheder må ikke committes. Der forventes ikke brugerdefinerede miljøvariabler; Herokus tildelte `PORT` skal dog bruges af serveren.
- Indholdet og beslutningsforløbet skal kunne modelleres som en rettet graf.
- Brugeren må kun kunne navigere fremad og ikke tilbage. Dette gælder også browserens Tilbage-knap, genindlæsning og direkte URL-adresser.
- Ved genindlæsning skal brugeren sendes til forsiden; tidligere fremdrift skal ikke gendannes.
- Et valg låses, når gruppen trykker på knappen for at fortsætte til næste knude i grafen.
- Forløbet modelleres som en rettet graf, men prototypen implementerer navigationen som en endelig tilstandsmaskine med én aktuel fase ad gangen. Overgangene udføres med betinget logik; der kræves ikke en særskilt grafdatastruktur.
- Serveren skal holde gruppernes forløb adskilt.
- Gruppens fremdrift skal ikke gemmes permanent eller overleve en genstart af serveren.

## 4. Visuelt design

- Brugergrænsefladen skal være enkel og have et klinisk, hospitalslignende udtryk.
- Brug klare farver, for eksempel hvid, grå og blå, eventuelt grøn.
- Siderne skal være tilpasset en laptop. Hvert skærmbillede skal kunne vises på én skærm uden scrolling.
- Brug 1366 × 768 som teststørrelse for en almindelig laptopskærm.
- Vis kun oplysninger, der er en del af opgaven.
- Brug grøn til valget om at godkende og rød til valget om ikke at godkende.
- Alle valg skal også have tydelige tekstetiketter; farve må ikke være den eneste forskel.
- Vis tydelig tekstfeedback ved ugyldige koder, fejl og valg, der er låst.

## 5. Brugerforløb

### 5.1 Forside — side 0

Forsiden skal indeholde:

- Overskriften **Medicinrådet**.
- Et felt til at indtaste en kode.
- En **Login**-knap.

En gyldig kode fører brugeren videre til indholdssiden. Ugyldige koder skal ikke give adgang.

### 5.2 Første indholdsside — side 1

Siden skal forklare, at elevgruppen spiller rollen som Medicinrådet og skal tage stilling til, om et nyt lægemiddel skal anbefales som behandling til patienter.

I virkeligheden er en markedsføringstilladelse fra Lægemiddelstyrelsen eller Europa-Kommissionen ikke det samme som en automatisk ret for alle patienter til at få lægemidlet. Medicinrådet udarbejder anbefalinger om nye lægemidler til regionerne, og behandling gives til patienter, der opfylder de relevante kriterier efter en sundhedsfaglig vurdering. Øvelsens godkendelse bør derfor beskrives som en anbefaling om at tilbyde lægemidlet til en nærmere defineret patientgruppe, ikke som en automatisk individuel patientret. Se [Lægemiddelstyrelsens beskrivelse af godkendelse](https://laegemiddelstyrelsen.dk/da/godkendelse/) og [Medicinrådets beskrivelse af sin rolle](https://medicinraadet.dk/om-os).

Præsenter derefter lægemidlet og den tilgængelige evidens:

- En kort beskrivelse på 3-4 linjer med et passende navn til lægemidlet.
- Lægemidlet skal være et enzym. Beskriv kort, hvad enzymet gør, og hvilken kompleks sygdom eller tilstand det behandler, for eksempel Parkinsons sygdom, diabetes eller sklerose.
- Vælg en begrænset, men relevant effekt, der passer til sygdommen: lægemidlet kan for eksempel forlænge livet med cirka tre måneder, øge livskvaliteten en smule eller udsætte alvorlige symptomer med cirka tre måneder.
- Resultater fra to videnskabelige forsøg skal vises som søjlediagrammer eller grafer:
  - **Museforsøg:** En rimelig overbevisende effekt sammenlignet med en kontrolgruppe, men stadig med en vis usikkerhed.
  - **Menneskeforsøg:** Mere begrænsede effekter fra en lille gruppe patienter. Forsøget har ingen kontrolgruppe.
- Oplys lægemidlets meget høje pris og hvor mange patienter der har sygdommen eller tilstanden. Hvis lægemidlet anbefales til patientgruppen, skal mange patienter kunne få det ordineret, så den samlede udgift bliver høj.
  - Før gruppen beslutter sig, vises et tydeligt markeret estimat for de første tre måneder ved både godkendelse og afvisning. Estimatet skal vise den forventede udgift eller besparelse og det forventede antal dødsfald.

Gruppen skal diskutere resultaterne og beslutte, om lægemidlet skal godkendes eller ikke godkendes.

### 5.3 Første beslutning

Vis to valg:

- Grøn knap: **Godkend**.
- Rød knap: **Godkend ikke**.

Gruppen vælger før den fortsætter. Valget låses, når gruppen trykker på knappen for at gå videre til næste knude i grafen. Der er ingen mulighed for at navigere tilbage.

### 5.4 Konsekvenser af første beslutning — side 2

Vis konsekvenserne efter, at der er gået tre måneder siden gruppens valg:

- **Hvis lægemidlet godkendes:** Vis hvor mange patienter der har fået lægemidlet, de samlede behandlingsudgifter og hvor mange patienter der er døde.
- **Hvis lægemidlet ikke godkendes:** Vis hvor meget der er sparet, at besparelsen kan bruges til andre patienter, og hvor mange patienter der er døde af sygdommen.
- Udfaldet i det fiktive scenarie skal overstige estimatet fra før beslutningen: ved godkendelse skal både udgiften og dødstallet være højere; ved afvisning skal både besparelsen og dødstallet være højere.
- Oplysninger om dødsfald skal formuleres neutralt. Der må ikke stå, at patienter døde, fordi de ikke fik lægemidlet.

Efter visningen af konsekvenserne skal gruppen kunne fastholde eller ændre sin beslutning, inden den fortsætter til de næste oplysninger. Beslutningen låses, når gruppen trykker for at fortsætte.

### 5.5 Nye forsøgsresultater og revideret beslutning

Præsenter resultater fra en større undersøgelse:

- Et stort, dobbeltblindt, placebokontrolleret forsøg med både patienter og raske deltagere.
- Resultaterne tyder på en mere positiv effekt på patienterne end først antaget.
- Der er samtidig alvorlige bivirkninger hos både raske deltagere og patienter, der tager lægemidlet.
- Lægemidlets pris er steget med cirka 25 %.

Gruppen skal diskutere, om den vil ændre sin seneste låste beslutning:

- Hvis lægemidlet senest blev godkendt, skal gruppen tage stilling til, om godkendelsen skal trækkes tilbage.
- Hvis lægemidlet senest blev afvist, skal gruppen tage stilling til, om det nu skal godkendes.

### 5.6 Konsekvenser af den seneste beslutning

Vis konsekvenserne af gruppens seneste valg:

- **Hvis lægemidlet godkendes:** Vis den betydelige udgift og at nogle patienter vil dø af bivirkninger.
- **Hvis lægemidlet afvises:** Vis at flere patienter vil dø af sygdommen, og at et større beløb er blevet sparet.
- Ved en besparelse skal beløbet sammenlignes med tre eksempler på, hvad pengene er blevet brugt til inden for sundhedsvæsenet.
- Ved en udgift skal beløbet sammenlignes med tre eksempler på, hvad pengene kunne have været brugt til inden for sundhedsvæsenet.
- Beløbene skal gøre valget reelt vanskeligt, ikke trivielt.

Efter de følgende tre måneder skal gruppen igen kunne ændre sin beslutning:

- Hvis lægemidlet var godkendt, skal gruppen kunne trække godkendelsen tilbage.
- Hvis lægemidlet var afvist, skal gruppen kunne godkende det.

## 6. Indhold og tal

Prototypen bruger et tydeligt markeret, fiktivt undervisningsscenarie om ALS og enzymet **Neurozym**. Tallene er realistiske eller let overdrevne estimater og må ikke forstås som virkelige forsøgsresultater eller sundhedsøkonomiske priser.

| Oplysning | Prototype-estimat |
| --- | --- |
| Patientgruppe i Danmark | 600 patienter |
| Årlig pris pr. patient ved første beslutning | 1.200.000 kr. |
| Årlig pris efter prisstigning på 25 % | 1.500.000 kr. |
| Estimat før første beslutning, hvis godkendt | Cirka 500 af 600 patienter forventes behandlet; 150 mio. kr. i udgifter og 6 dødsfald over tre måneder |
| Estimat før første beslutning, hvis afvist | 150 mio. kr. sparet og 12 dødsfald af ALS over tre måneder |
| Første museforsøg | 40 mus pr. gruppe; bevaret bevægelsesfunktion 48 % (kontrol, interval 39–57 %) mod 68 % (Neurozym, interval 58–78 %) |
| Første patientforsøg | 28 patienter uden kontrolgruppe; gennemsnitlig funktionsscore 31,2 før og 29,8 efter 12 uger |
| Større patientforsøg | 360 patienter, fordelt ligeligt; klinisk relevant langsommere funktionsfald hos 38 % med Neurozym mod 22 % med placebo |
| Alvorlige bivirkninger i patientforsøget | 8 % med Neurozym mod 2 % med placebo |
| Sikkerhedsgruppe med raske | 2 af 80 fik alvorlige, forbigående leverreaktioner |
| Første periode efter godkendelse | 600 patienter behandlet; 180 mio. kr. i udgifter og 9 dødsfald |
| Første periode efter afvisning | 180 mio. kr. sparet og 16 dødsfald af ALS |
| Senere periode efter godkendelse | 225 mio. kr. i udgifter; 4 dødsfald af bivirkninger og 9 af ALS |
| Senere periode efter afvisning | 225 mio. kr. sparet og 20 dødsfald af ALS |

Til at sætte 225 mio. kr. i perspektiv bruges tre illustrative budgetækvivalenter:

- 9.000 operationer for grå stær à cirka 25.000 kr.
- 1.500 hofte- eller knæoperationer à cirka 150.000 kr.
- 375 sygeplejerske-årsværk à cirka 600.000 kr.

Beløbene er fiktive overslag, ikke faktiske regnskabstal. Første estimat for godkendelse bygger på, at cirka 500 patienter starter behandling; i udfaldet behandles alle 600, og udgiften bliver derfor 180 mio. kr. mod de estimerede 150 mio. kr. Dødstallene i udfaldene (9 ved godkendelse og 16 ved afvisning) er også højere end estimaterne (henholdsvis 6 og 12). Prisberegningerne for lægemidlet tager udgangspunkt i 600 patienter i tre måneder: 1.200.000 kr. om året svarer til 180 mio. kr., og 1.500.000 kr. om året svarer til 225 mio. kr.

## 7. Uafklarede spørgsmål

Der er ingen kendte blokkerende spørgsmål for den første prototype. Udvidelsen til de ti trecifrede koder er senere arbejde; de fire første koder er `1`, `2`, `3` og `4`.

## 8. Ikke med i denne specifikation endnu

En yderligere runde med nye oplysninger og endnu en godkendelses-/afvisningsbeslutning, efterfulgt af muligheden for at trække beslutningen tilbage, er nævnt, men skal ikke tilføjes endnu.
