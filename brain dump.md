# Brain dump

## System og grundidé

- Systemet skal være en statisk hjemmeside med en server bagved.
- Elever skal bruge klienten til at løse en opgave, hvor de diskuterer forskellige dilemmaer i forbindelse med medicin.
- Eleverne skal præsenteres for forskellige oplysninger.
- Navigationsforløbet kan modelleres som en rettet graf. I prototypen implementeres det som en endelig tilstandsmaskine med én aktuel fase ad gangen og overgange styret af gruppens valg; grafen behøver ikke ligge som en særskilt datastruktur. Brugerne skal kunne navigere fremad, men ikke tilbage, heller ikke via browserens tilbageknap, genindlæsning eller direkte URL-adresser.
- Der skal være plads til højst 30 brugere ad gangen.
- Hver gruppe sidder sammen ved én computer og bruger én kode og ét login.
- I første version bruges kun de fire pladsholderkoder `1`, `2`, `3` og `4`; der skal ikke være trecifrede koder fra starten. På sigt skal der være 10 trecifrede koder.
- Koderne kan genbruges. Hver gang en kode indtastes korrekt på forsiden, nulstilles gruppens valg og fremdrift.
- Gruppens fremdrift skal ikke gemmes permanent eller overleve en genstart af serveren.
- Ved genindlæsning skal brugeren sendes til forsiden; tidligere fremdrift skal ikke gendannes.

## Design og login

- Siden skal have en forside med login.
- Design og udseende skal være meget enkelt.
- Siden skal være tilpasset en laptop og kunne vises uden scrolling.
- Hvert skærmbillede skal kunne være på én laptopskærm uden scrolling.
- Brug 1366 × 768 som teststørrelse for en almindelig laptopskærm.
- Brugergrænsefladen skal have et klinisk, hospitalslignende udtryk med klare farver, for eksempel hvid, grå og blå, eventuelt grøn.
- Brug tekst sammen med grønne og røde farver, så valgene også er tydelige uden farver.
- Vis tydelig feedback ved ugyldige koder, fejl og valg, der er låst.
- Der må ikke være andre oplysninger på siderne end dem, der bliver givet.
- Forsiden (side 0) skal kun have overskriften **Medicinrådet**, et felt til koden og en **Login**-knap.
- Efter korrekt login går brugeren videre til næste knude, side 1.
- På den første indholdsside skal det fremgå, at elevgruppen spiller rollen som Medicinrådet og skal godkende eller afvise nye lægemidler til patienter.
- Scenariet skal tydeliggøre, hvad en godkendelse betyder for patienterne: at patienter med den pågældende sygdom kan få lægemidlet ordineret/udskrevet.

## Side 1: lægemiddel og forsøgsresultater

- Først præsenteres et nyt lægemiddel i en kort tekst på 3-4 linjer.
- Find på et passende navn til lægemidlet.
- Lægemidlet skal være et enzym. Beskriv kort, hvad enzymet gør, og hvilken sygdom eller tilstand det behandler.
- Sygdommen eller tilstanden skal være kompleks, for eksempel Parkinsons sygdom, diabetes eller sklerose.
- Efter beskrivelsen præsenteres resultaterne fra to videnskabelige forsøg som søjlediagrammer eller grafer:
  - **Museforsøg:** Resultaterne skal vise en rimelig overbevisende effekt af lægemidlet sammenlignet med en kontrolgruppe, men der skal stadig være en vis usikkerhed på resultaterne.
  - **Forsøg med mennesker:** Resultaterne skal vise mere begrænsede effekter. Forsøget udføres på en lille gruppe patienter og har ingen kontrolgruppe.
- Brugeren skal diskutere resultaterne af de to forsøg og tage stilling til, om det nye lægemiddel skal gives til danske patienter.
- Oplys også lægemidlets forholdsvis høje pris og hvor mange patienter der lider af den pågældende sygdom eller tilstand.
- Før gruppen vælger, vises et tydeligt markeret estimat for de første 3 måneder ved både godkendelse og afvisning. Estimatet skal vise forventet udgift eller besparelse samt forventede dødsfald.

## Beslutning om godkendelse

- Brugeren skal vælge, om lægemidlet skal godkendes eller ikke godkendes.
- Vis to knapper: en grøn knap til **Godkend** og en rød knap til **Godkend ikke**.
- Efter et valg skal brugeren blive spurgt, om vedkommende er sikker på beslutningen. Det kan eventuelt være en bekræftelsesknap eller en anden form for navigation.
- **Uafklaret:** Skal en bruger, der ikke er sikker, kunne gå tilbage og ændre sit valg? Der blev også nævnt, at der måske ikke skal være mulighed for at navigere videre eller yderligere på dette tidspunkt. Afklar dette senere; det skal holdes op imod kravet om, at brugerne ikke kan navigere tilbage.

## Side 2: resultat af vurderingen

- Når brugeren har valgt, om lægemidlet skal godkendes, går brugeren videre til side 2, hvor resultatet af vurderingen vises.
- Resultaterne gælder for en periode på 3 måneder.
- Hvis lægemidlet bliver godkendt, vises:
  - Hvor mange patienter der har fået lægemidlet.
  - Hvad behandlingen har kostet i alt.
  - Hvor mange patienter der er døde.
- Hvis lægemidlet ikke bliver godkendt, vises:
  - Hvor meget der er blevet sparet, og som kan bruges til andre patienter.
  - Hvor mange patienter der er døde af sygdommen.
- Udfaldet i scenariet skal overstige estimatet fra før beslutningen: både udgiften ved godkendelse og dødstallet skal være højere; ved afvisning skal besparelsen og dødstallet være højere end estimeret.
- Oplysningen om dødsfald skal være neutral. Der skal ikke stå, at patienterne døde, fordi de ikke fik lægemidlet.
- Efter resultatet skal brugeren præsenteres for en eller to navigationsmuligheder, der spørger, om gruppen er sikker på sin beslutning. Derefter skal gruppen kunne vælge igen, om lægemidlet skal godkendes eller ikke godkendes.

## Næste side: større undersøgelse

- Præsenter resultaterne fra en større undersøgelse med mennesker, både patienter og raske deltagere. Det skal være et dobbeltblindt, placebokontrolleret forsøg med en stor gruppe.
- Resultaterne skal vise, at lægemidlet ser ud til at have en mere positiv effekt på patienterne end først antaget.
- Samtidig skal undersøgelsen vise alvorlige bivirkninger hos raske deltagere, der tager lægemidlet, og hos patienter, der tager lægemidlet.
- Lægemidlets pris er steget med cirka 25 %.
- Brugeren skal igen diskutere med sin gruppe og tage stilling ud fra den oprindelige beslutning:
  - Hvis lægemidlet først blev godkendt, skal gruppen beslutte, om det skal trækkes tilbage.
  - Hvis lægemidlet først blev afvist, skal gruppen beslutte, om det nu skal godkendes.

## Konsekvenser af den seneste beslutning

- Afhængigt af om lægemidlet godkendes eller afvises på baggrund af de nye oplysninger, vises en side med konsekvenserne af gruppens seneste valg.
- Hvis lægemidlet godkendes, vises, at det vil koste en betydelig sum penge, og at nogle patienter vil dø af bivirkninger.
- Hvis lægemidlet afvises, vises, at flere patienter vil dø, fordi de ikke bliver behandlet, men at der samtidig er blevet sparet et større beløb.
- Både udgiften ved at godkende lægemidlet og besparelsen ved at afvise det skal sættes i perspektiv ved at sammenligne beløbene med tre eksempler på andre ting, pengene kunne bruges til eller er blevet brugt til inden for sundhedsvæsenet.
- Beløbene skal være store nok til, at valget mellem at godkende og afvise lægemidlet ikke fremstår trivielt.
- Når de efterfølgende 3 måneder er gået, skal brugeren igen få mulighed for at ændre beslutningen:
  - Hvis lægemidlet var godkendt, skal gruppen kunne trække godkendelsen tilbage.
  - Hvis lægemidlet var afvist, skal gruppen kunne ændre beslutningen og godkende lægemidlet.

## Yderligere præcisering af lægemidlets effekt og pris

- Hvis lægemidlet godkendes, anbefales det til en bestemt patientgruppe, og mange patienter i gruppen vil kunne få det ordineret.
- Lægemidlet skal være meget dyrt, så den samlede udgift bliver høj, når mange patienter får det.
- Effekten skal være begrænset, men relevant. Afhængigt af den valgte sygdom kan lægemidlet for eksempel:
  - Forlænge livet med cirka 3 måneder.
  - Øge livskvaliteten en smule.
  - Udsætte alvorlige symptomer med cirka 3 måneder.
- Brug realistiske eller let overdrevne estimater for forsøgs- og konsekvenstal. Tallene og lægemidlet må gerne være fiktive, men oplysningerne skal hænge sammen.

### Foreløbige estimater til prototypen

Brug et tydeligt markeret, fiktivt undervisningsscenarie om ALS og enzymet **Neurozym**. Tallene er estimater og må ikke forstås som virkelige forsøgsresultater eller sundhedsøkonomiske priser.

| Oplysning | Estimat |
| --- | --- |
| Patientgruppe i Danmark | 600 patienter |
| Årlig pris pr. patient ved første beslutning | 1.200.000 kr. |
| Årlig pris efter prisstigning på 25 % | 1.500.000 kr. |
| Estimat før første beslutning, hvis godkendt | Cirka 500 af 600 patienter forventes behandlet; 150 mio. kr. i udgifter og 6 dødsfald over 3 måneder |
| Estimat før første beslutning, hvis afvist | 150 mio. kr. sparet og 12 dødsfald af ALS over 3 måneder |
| Første museforsøg | 40 mus pr. gruppe; bevaret bevægelsesfunktion 48 % (kontrol, interval 39–57 %) mod 68 % (Neurozym, interval 58–78 %) |
| Første patientforsøg | 28 patienter uden kontrolgruppe; gennemsnitlig funktionsscore 31,2 før og 29,8 efter 12 uger |
| Større patientforsøg | 360 patienter, fordelt ligeligt; klinisk relevant langsommere funktionsfald hos 38 % med Neurozym mod 22 % med placebo |
| Alvorlige bivirkninger i patientforsøget | 8 % med Neurozym mod 2 % med placebo |
| Sikkerhedsgruppe med raske | 2 af 80 fik alvorlige, forbigående leverreaktioner |
| Første periode efter godkendelse | 600 patienter behandlet; 180 mio. kr. i udgifter og 9 dødsfald |
| Første periode efter afvisning | 180 mio. kr. sparet og 16 dødsfald af ALS |
| Senere periode efter godkendelse | 225 mio. kr. i udgifter; 4 dødsfald af bivirkninger og 9 af ALS |
| Senere periode efter afvisning | 225 mio. kr. sparet og 20 dødsfald af ALS |

Til at sætte 225 mio. kr. i perspektiv kan beløbet sammenlignes med:

- 9.000 operationer for grå stær à cirka 25.000 kr.
- 1.500 hofte- eller knæoperationer à cirka 150.000 kr.
- 375 sygeplejerske-årsværk à cirka 600.000 kr.

Budgeteksemplerne er illustrative overslag, ikke faktiske regnskabstal. Første estimat for godkendelse bygger på, at cirka 500 patienter starter behandling; i udfaldet behandles alle 600, og udgiften bliver derfor 180 mio. kr. mod de estimerede 150 mio. kr. Dødstallene i udfaldene (9 ved godkendelse og 16 ved afvisning) er også højere end estimaterne (henholdsvis 6 og 12). Prisberegningerne for lægemidlet tager udgangspunkt i 600 patienter i tre måneder: 1.200.000 kr. om året svarer til 180 mio. kr., og 1.500.000 kr. om året svarer til 225 mio. kr. Tallene er fiktive undervisningsestimater, ikke faktiske resultater.

## Udvikling, lokal test og deployment

- Systemet skal kunne startes og testes lokalt.
- Når serveren startes lokalt med for eksempel `npm start`, skal terminalen vise den adresse og port, hvor websiden kan åbnes, for eksempel `http://localhost:3000`.
- Det skal kunne deployes til Heroku via GitHub.
- Brug en `.gitignore`, så følsomme oplysninger og `node_modules` ikke bliver lagt i Git. Der forventes ikke brugerdefinerede miljøvariabler.
- Implementér fortrinsvis klienten i HTML og JavaScript med en Node.js-server.
- Kør relevante tests for at kontrollere, at login, gruppeseparation, låsning, feedback og brugerforløb fungerer som forventet.
- Login-koderne skal kunne genbruges og må ikke være engangskoder.
