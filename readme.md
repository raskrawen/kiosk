# Medicinrådet

Et dilemmaspil til Safari på iPad 2 med iOS 9.3.5. Siderne bruger almindelig HTML, CSS og JavaScript uden eksterne biblioteker. Spillet kan afprøves på GitHub Pages uden server eller bruge en Node.js-server til at dele gruppernes tid og valg mellem enheder.

## Test på GitHub Pages uden server

Testtilstand er slået til som standard i `config.js`:

```js
window.KIOSK_DEMO = true;
window.KIOSK_API_BASE = "";
```

Udgiv projektets statiske filer med GitHub Pages, og åbn GitHub Pages-adressen i Safari på iPad'en. Testkoderne er `1`, `2`, `3` og `4`. Tiden er tre minutter som i det færdige spil. Indtast en kode på login-siden, og vælg **Nulstil den indtastede testgruppe**, hvis gruppen skal starte forfra.

I testtilstand gemmes tid og valg kun i den pågældende browsers lokale lagring. De deles ikke med andre iPads og kan forsvinde, hvis browserdata slettes. Testkoderne giver ikke sikker adgangskontrol. En gul besked på siderne viser, at testtilstanden er aktiv.

## Skift til serverdrift

Ret `config.js` til følgende, og udgiv filen igen:

```js
window.KIOSK_DEMO = false;
window.KIOSK_API_BASE = "https://min-app.herokuapp.com";
```

Erstat adressen med din egen Heroku-apps HTTPS-origin uden afsluttende skråstreg. Hvis både sider og API hostes på Heroku, skal `KIOSK_API_BASE` i stedet være `""`. For at skifte tilbage til testtilstand sættes `KIOSK_DEMO` til `true`, og filen udgives igen. Browserdata fra testtilstanden overføres ikke til serveren.

Serveren skal være kørende og konfigureret som beskrevet under **Udgivelse**. Der skiftes ikke automatisk til testtilstand ved serverfejl.

## Start lokalt

Installér Node.js 22, og kør:

```text
npm start
```

Åbn `http://localhost:3000` på computeren. For at teste på en iPad skal den kunne nå computeren over netværket. Sæt `KIOSK_DEMO` til `false` for at bruge API'et lokalt. Kør `npm test` for at teste API'et.

## Udgivelse

Serveren kan hostes på Heroku. Sæt disse konfigurationsvariabler:

- `GROUP_CODES`: Kommaadskilte, unikke gruppekoder, for eksempel `kode-a,kode-b,kode-c,kode-d`. Hvis variablen ikke er sat, bruges pladsholderne `1,2,3,4`. Koderne skal uddeles separat til grupperne.
- `FRONTEND_ORIGIN`: GitHub Pages-sidens origin, for eksempel `https://brugernavn.github.io`, uden stien til repositoryet eller afsluttende skråstreg. Variablen behøves ikke, hvis Heroku også leverer siderne.

For serverdrift skal `KIOSK_DEMO` sættes til `false`, og de statiske filer udgives på GitHub Pages og Node.js-appen på Heroku. GitHub Pages alene kan ikke køre Node.js-serveren. Alternativt kan både sider og API leveres af Heroku med en tom `KIOSK_API_BASE`.

Serveren starter gruppens tre minutter ved første login. Ved senere login med samme kode fortsætter gruppen fra samme tilstand. Det seneste valg, som serveren har modtaget inden fristen, låses ved fristens udløb. Siden viser en fejl ved forbindelsesproblemer; sørg for, at valget når frem før tiden udløber.

Fremskridt gemmes **kun i én serverprocess' hukommelse**. En genstart eller udskiftning af Heroku-dynoet sletter alle gruppers fremskridt, og flere dynoer deler ikke data. Brug præcis ét aktivt web-dyno, som ikke går i dvale under spillet. For at starte grupperne forfra kan serveren genstartes; dette nulstiller alle grupper.

Gruppekoderne adskiller gruppernes data, men er ikke sikker adgangskontrol: alle, der kender eller gætter en kode, kan se og ændre gruppens valg. Brug ikke løsningen til følsomme oplysninger. Brug HTTPS ved udgivelse.

---

model: iPad 2 med iOS 9.3.5


Din iPad 2 kører iOS 9.3.5, så vi ved nu præcis, hvilket system vi skal arbejde med.

Det betyder:
- Forenklet adgang (Guided Access) er understøttet.
- Single App Mode er understøttet på administrerede enheder.
- Automatisk åbning af din bestemte hjemmeside efter genstart kræver en særskilt løsning.
Jeg vil helst bruge Single App Mode, fordi du netop ønsker, at eleverne ikke skal kunne slippe ud af kiosk-tilstanden ved at genstarte iPad'en.

Apple bekræfter, at Single App Mode genåbner den valgte app efter genstart. Apple Support (UK)

Næste trin: Tjek din Mac
På din Mac:
1. Klik på  øverst til venstre.
2. Vælg Om denne Mac.
3. Find macOS-versionen.
Hvilken version står der? Fx macOS Sonoma 14, Sequoia 15 eller Tahoe 26.

Så kan jeg hjælpe dig videre med den rigtige version af Apple Configurator, uden at vi risikerer at nulstille iPad'en unødigt.

Sequola 15.7.9
Din Mac med macOS Sequoia 15.7.9 opfylder kravene til Apple Configurator. Apple kræver mindst macOS 15.7. Apple Support


Vi har nu:
Enhed	Version	Status
Mac	macOS 15.7.9	Kompatibel
iPad 2	iOS 9.3.5	Understøtter Single App Mode
Apple Configurator	2.20	Skal installeres
Der er stadig en usikkerhed om, hvorvidt den aktuelle Apple Configurator kan klargøre netop din gamle iPad 2. Det tester vi først.
Trin 1: Installer Apple Configurator
Apple Configurator

Gratis program fra Apple til administration af iPads og andre Apple-enheder.
Åbn i Mac App Store
1. Åbn linket på din Mac.
2. Klik på Hent eller Installer.
3. Åbn Apple Configurator.
4. Tilslut iPad 2 med dit 30-pin USB-kabel.
5. Lås iPad'en op, og godkend computeren, hvis du bliver spurgt.
Stop her foreløbig. Du skal ikke vælge Prepare, Erase eller Restore endnu, da de kan slette iPad'en.
Trin 2: Fortæl mig resultatet
Hvad sker der, når du tilslutter iPad'en?
iPad'en vises i Apple Configurator
iPad'en vises ikke
Der kommer en fejlmeddelelse
Jeg kan ikke installere Apple Configurator
Fortsæt 
Når vi ved, at iPad'en genkendes, fortsætter vi med at gøre den administreret og låse den til Safari.

iPad'en vises i Apple Configurator. Hjælp mig med næste trin til kiosk-mode.
Næste trin: Gør din iPad 2 klar til kiosk-mode
Nu hvor Apple Configurator kan se din iPad 2 med iOS 9.3.5, kan vi gå videre.

Målet er at gøre iPad'en administreret (supervised), så vi efterfølgende kan låse den til Safari med Single App Mode.
Trin 1. Vigtigt før du fortsætter
Klargøringen sletter normalt alt på iPad'en.

Sørg for, at du ikke har billeder, dokumenter eller andet på iPad'en, som skal gemmes. Du skal også kunne fjerne en eventuel aktiveringslås.
Du skal ikke slette noget manuelt endnu.
Trin 2. Start klargøringen i Apple Configurator
1. Markér din iPad i Apple Configurator.
2. Vælg Actions → Prepare i menulinjen.
3. I vinduet Prepare Devices vælger du følgende:
Indstilling	Vælg
Prepare with	Manual Configuration
Add to Apple School Manager	Fra
Supervise devices	Til
Allow devices to pair with other computers	Til
Enable Shared iPad	Fra
4. Klik på Next.
5. Vælg Do not enroll in Device Management.
6. Klik på Next.
7. Opret en ny organisation, fx Elev-iPad.
8. Vælg at generere en ny Supervision Identity, hvis du bliver spurgt.
9. Gennemgå opsætningsskærmene, og vælg eventuelt en Wi-Fi-profil.
Disse trin følger Apples officielle vejledning. Apple Support (ID)

Trin 3. Gennemfør klargøringen
Når du er klar til at slette iPad'en, klikker du på Prepare.

Lad iPad'en være tilsluttet, mens processen kører. Hvis Apple Configurator melder, at enheden ikke understøttes, skal du stoppe og sende fejlteksten til mig.

Når klargøringen er færdig, gennemfører du den almindelige opsætning på iPad'en og forbinder den til Wi-Fi.
Trin 4. Aktivér Single App Mode
Når iPad'en er administreret:
1. Åbn din hjemmeside i Safari på iPad'en.
2. Markér iPad'en i Apple Configurator.
3. Vælg Actions → Advanced → Start Single App Mode.
4. Vælg Safari.
5. Klik på Apply og derefter Select App.
Safari bliver nu den eneste tilladte app og genåbnes automatisk efter genstart. Apple Support


Det låser dog endnu ikke Safari til dit domæne, og det garanterer ikke, at din startside genindlæses efter genstart. Det tager vi som næste del, når vi har bekræftet, at Single App Mode virker på iPad 2.
Fortæl mig, hvor langt du er
Jeg er nået til Prepare-vinduet
iPad'en er nu administreret (supervised)
Safari er låst med Single App Mode
Jeg får en fejl under opsætningen
Fortsæt 

Efter pkt 6 får jeg: sign in with Apple school manager or Apple business. Email or phone
Du skal ikke logge ind med Apple School Manager eller Apple Business Manager. Vi ønsker at administrere iPad'en lokalt via Apple Configurator.

Prøv følgende:
1. Klik på Back (Tilbage).
2. Gå tilbage til skærmen Manual Configuration.
3. Kontrollér, at:
   - Add to Apple School Manager or Apple Business Manager ikke er markeret.
   - Supervise devices er markeret.
4. Klik på Next.
5. Vælg Do not enroll in Device Management, hvis muligheden vises.
Du burde nu kunne fortsætte uden at logge ind på Apple School Manager.

Hvis du stadig får loginvinduet, skal du ikke indtaste noget.

Fortæl mig i stedet: Er der en Skip, Cancel eller Back-knap på loginvinduet?

Så guider jeg dig videre uden at risikere at ændre den forkerte indstilling.

Jeg kan se på dit billede, at der er en Skip-knap nederst til højre.

Gør følgende:
1. Klik på Skip nederst til højre.
2. Du skal ikke indtaste Apple-id eller adgangskode.
3. Se, hvilket vindue der kommer frem bagefter.
Det er helt normalt at springe login over, når vi vil administrere iPad'en lokalt uden Apple School Manager.

Send gerne et billede af næste skærmbillede, så guider jeg dig videre trin for trin.

Vi venter med at trykke på Prepare, indtil vi har kontrolleret indstillingerne.

Du er nu nået til det rigtige sted: Create an Organization.

Her skal du oprette en lokal organisation, som bruges til at administrere iPad'en. Du behøver ikke være registreret hos Apple School Manager.
Gør følgende:
1. Name: Skriv Elev-iPad
2. Phone: Lad feltet være tomt.
3. Email: Lad feltet være tomt.
4. Address: Lad feltet være tomt.
5. Klik på Next nederst til højre.
Det er kun navnet, der er obligatorisk.

Vigtigt: Denne organisation bliver knyttet til iPad'ens administration, så behold den i Apple Configurator.

Send gerne et billede af næste skærm. Så tager vi næste trin, inden du gennemfører klargøringen.

SG-kiosk-ipad?
Ja, SG-kiosk-ipad er et fint navn.

Skriv det i feltet Name, lad de øvrige felter være tomme, og klik på Next.

Send gerne næste skærmbillede, så fortsætter vi.

Du er nu ved at oprette en Supervision Identity til din organisation SG-kiosk-ipad.

Gør følgende:
1. Vælg den øverste mulighed:
   Generate a new supervision identity.
2. Klik på Next.
Det opretter en ny administrationsidentitet til din iPad.

Vigtigt: Når opsætningen er gennemført, bør du gemme en sikkerhedskopi af denne identitet, så du også senere kan administrere iPad'en fra en anden Mac.

Send gerne et billede af næste skærm, inden du fortsætter.

Du er nu nået til sidste trin før selve klargøringen af din iPad 2.

På skærmen Configure iOS Setup Assistant skal du gøre følgende:
1. Klik på rullemenuen, hvor der står Show all steps.
2. Vælg Show only some steps, hvis den mulighed findes.
3. Behold kun de nødvendige opsætningstrin, fx sprog, region og Wi-Fi.
Du kan også lade Show all steps stå. Det betyder blot, at du skal gennemgå flere spørgsmål på iPad'en efter klargøringen.
Vigtigt før du klikker Prepare
Prepare vil normalt slette alt på iPad'en. Den kan også forsøge at installere iOS igen. Da din iPad 2 er meget gammel, er det ikke sikkert, at den nyeste Apple Configurator kan gennemføre hele processen.

Hvis du har gemt alt vigtigt og accepterer nulstillingen:
1. Lad gerne Show all steps stå.
2. Klik på den blå Prepare-knap nederst til højre.
3. Lad iPad'en være tilsluttet Mac'en.
4. Vent på resultatet.
Hvis der kommer en fejlmeddelelse, skal du ikke forsøge Restore eller Erase. Send i stedet et billede af fejlen.

Når klargøringen er gennemført, fortsætter vi med at låse Safari til din hjemmeside.

Hvor er wifi?
Wi-Fi findes ikke på den liste, du viser. Det er helt normalt.

Listen styrer kun, hvilke trin der vises under iPad'ens første opsætning.
Gør følgende:
1. Behold Show only some steps.
2. Behold flueben ved:
   - Language
   - Region
   - Keyboards
3. Lad resten være umarkeret.
4. Klik på Prepare, hvis du er klar til, at iPad'en bliver slettet og klargjort.
Hvad med Wi-Fi?
Når iPad'en starter op efter klargøringen, kan du normalt vælge dit Wi-Fi-netværk direkte på iPad'en.

Vigtigt: At Wi-Fi ikke står på listen, betyder ikke, at Wi-Fi bliver deaktiveret.

Når du har trykket Prepare, så fortæl mig, hvad der sker. Vi tager næste trin derfra.

Fejlmeddelelsen fortæller os noget interessant: Din iPad er allerede blevet klargjort (prepared) tidligere.

Det kan betyde, at den allerede er administreret (supervised), og at vi derfor ikke behøver at slette den.
Gør følgende nu:
1. Klik på Stop til venstre.
2. Luk eventuelle resterende dialogvinduer.
3. Markér iPad'en i Apple Configurator.
4. Kig efter oplysninger om Supervised i enhedens information.
Tryk ikke på Erase endnu! Det vil slette alt på iPad'en, og det er måske helt unødvendigt.
Lad os teste, om iPad'en allerede kan låses
Med iPad'en markeret i Apple Configurator:
1. Klik på Actions i menulinjen.
2. Vælg Advanced.
3. Se efter Start Single App Mode.
Mit spørgsmål: Kan du vælge Start Single App Mode, eller er punktet gråt/deaktiveret?

Det afgør, om vi kan fortsætte direkte til kiosk-mode uden at nulstille iPad'en.

Jeg kan se, at din iPad 2 er korrekt tilsluttet Apple Configurator, og at den kører iOS 9.3.5.

Vi skal nu undersøge, om den allerede er administreret (supervised). Det kan jeg ikke afgøre ud fra dette billede alene.
Gør følgende:
1. Sørg for, at iPad'en er markeret i Apple Configurator.
2. Klik på Actions i menulinjen øverst på Mac'en.
3. Vælg Advanced.
4. Find punktet Start Single App Mode.
Kan du vælge Start Single App Mode?
- Ja, punktet kan vælges: Så forsøger vi at låse Safari uden at nulstille iPad'en.
- Nej, punktet er gråt: Så skal vi undersøge, om iPad'en allerede er supervised af en anden organisation.
Send gerne et billede af Actions → Advanced, mens menuen er åben.

Undlad fortsat at vælge Erase.

Der er ikke noget advanced menupunkt
Det kan skyldes, at menupunktet ligger et andet sted i din version af Apple Configurator.

Prøv i stedet:
1. Gå tilbage til oversigten, hvor du kan se din iPad.
2. Højreklik på iPad'en (eller hold Ctrl nede, mens du klikker).
3. Se, om der findes et menupunkt, der hedder Advanced eller Single App Mode.
Du skal ikke vælge Prepare eller Erase igen.

Send gerne et billede af den menu, der kommer frem, når du højreklikker på iPad'en.

Så kan jeg se præcis, hvilke muligheder din version af Apple Configurator tilbyder, i stedet for at gætte på menunavnene.

Nu har vi fundet årsagen!

Fejlmeddelelsen siger:

"Svendborg Gymnasiums iPad is not supervised."

Det betyder, at iPad'en endnu ikke er administreret, og derfor kan vi ikke aktivere Single App Mode.
Hvad skal du gøre nu?
1. Klik på Stop (ikke Prepare endnu).
2. Vi ved nu, at iPad'en skal gøres supervised.
3. Da Apple Configurator tidligere fortalte, at iPad'en allerede var prepared, skal vi sandsynligvis nulstille den og klargøre den igen.
Min anbefaling
Vi skal bruge Erase + Prepare, så iPad'en kan blive administreret af din nye organisation SG-kiosk-ipad.

Det vil slette alt indhold på iPad'en.

Inden vi gør det, skal jeg spørge om én ting:

Er det OK, at vi sletter alt på iPad'en?

Hvis ja, guider jeg dig gennem den korrekte nulstilling og klargøring, så vi kan fortsætte med kiosk-mode.

Ja
Så fortsætter vi med at nulstille og klargøre din iPad 2 til kiosk-mode.
Trin 1. Start klargøringen igen
Du står ved vinduet, hvor der står:

"Svendborg Gymnasiums iPad is not supervised."
1. Klik på Prepare (knappen til højre).
2. Hvis Apple Configurator åbner klargøringsguiden, skal du vælge:
   - Manual Configuration
   - Supervise devices: Til
   - Add to Apple School Manager: Fra
   - Do not enroll in Device Management
   - Organization: SG-kiosk-ipad
3. Fortsæt gennem guiden.
Trin 2. Bekræft sletning
Hvis du får beskeden:

"Device has already been prepared"

med knapperne Stop og Erase:
1. Klik på Erase.
2. Apple Configurator vil nu forsøge at slette iPad'en og klargøre den som administreret.
3. Lad iPad'en være tilsluttet Mac'en under hele processen.
Vigtigt: Sletningen kan ikke fortrydes. Da din iPad er fra 2011, kan der desuden opstå kompatibilitetsproblemer under klargøringen. Afbryd ikke forbindelsen, mens processen kører.
Trin 3. Fortæl mig resultatet
Når processen er færdig, vil jeg gerne vide, hvad Apple Configurator viser.
iPad'en er blevet slettet og klargjort
iPad'en arbejder stadig
Der kommer en fejlmeddelelse
Der vises noget andet
Fortsæt 
Når iPad'en er administreret, går vi videre til Single App Mode, så eleverne ikke kan forlade Safari.

Du er igen ved sidste trin før klargøringen. Indstillingerne på billedet ser fine ud.
Gør følgende:
1. Behold Show only some steps.
2. Behold de fire flueben:
   - Language
   - Region
   - Preferred Language
   - Keyboards
3. Lad resten være umarkeret.
4. Klik på den blå Prepare-knap nederst til højre.
Hvad sker der bagefter?
Du vil sandsynligvis få beskeden:

"This device has already been prepared"

med knapperne Stop og Erase.

Hvis den kommer, skal du vælge Erase.

Du har allerede bekræftet, at indholdet gerne må slettes. Apple Configurator vil derefter forsøge at nulstille iPad'en og gøre den administreret (supervised).

Lad USB-kablet sidde i under hele processen.

Send et billede af næste skærm, især hvis der kommer en anden besked end forventet. Så fortsætter vi derfra.

Efter
På billedet kan jeg se, at Apple Configurator nu viser en iPad med startskærmen. Det er et godt tegn, men vi skal kontrollere, om klargøringen faktisk er gennemført.
Næste trin
1. Kig på din fysiske iPad, ikke billedet på Mac'en.
2. Er iPad'en startet op med den normale startskærm, eller viser den en velkomstskærm med "Hej"?
3. Hvis den viser "Hej", skal du gennemføre opsætningen og forbinde den til Wi-Fi.
Kontrollér derefter supervision
På Mac'en:
1. Åbn Apple Configurator.
2. Markér iPad'en.
3. Højreklik, og se efter Advanced → Start Single App Mode, eller find funktionen i menulinjen.
Hvis funktionen kan aktiveres uden en fejl om not supervised, er vi klar til næste trin.

Ét spørgsmål: Viser din fysiske iPad nu startskærmen med apps, eller står der "Hej" på skærmen?

Nu er du kommet til Single App Mode, hvor vi skal vælge Safari som den eneste tilladte app.
Gør følgende:
1. Klik i søgefeltet øverst til højre, hvor der står Search.
2. Skriv Safari.
3. Klik på Safari i listen.
4. Klik på Select App nederst til højre.
Vigtigt: Inden du klikker på Select App, bør du åbne din ønskede hjemmeside i Safari på selve iPad'en, hvis det er muligt.

Når du har valgt Safari, forsøger Apple Configurator at låse iPad'en til denne app.
Næste trin
Når låsningen er gennemført, skal vi:
- Kontrollere, at Home-knappen ikke kan afslutte Safari.
- Begrænse Safari, så eleverne kun kan besøge dit domæne og dets undersider.
- Undersøge, hvordan hjemmesiden kan åbnes igen efter genstart.
Vælg Safari og klik på Select App. Fortæl mig derefter, hvad der sker på iPad'en.

Ipad låst til safari. Fik ikke indtaster adressen
Det er helt i orden. Vi kan låse Safari op midlertidigt, indtaste hjemmesidens adresse og derefter låse Safari igen.

Du behøver ikke nulstille iPad'en.
Trin 1. Ophæv Single App Mode midlertidigt
På din Mac:
1. Åbn Apple Configurator.
2. Markér din iPad.
3. Find den samme funktion, som du brugte til at aktivere Single App Mode.
4. Vælg Stop Single App Mode.
Nu skulle iPad'en fungere normalt igen.
Trin 2. Åbn din hjemmeside
På selve iPad'en:
1. Åbn Safari.
2. Indtast adressen til din hjemmeside.
3. Tryk på Gå.
4. Kontrollér, at hjemmesiden fungerer, og at du kan navigere mellem undersiderne.
Lad Safari stå åben på hjemmesiden.
Trin 3. Lås Safari igen
På Mac'en:
1. Markér iPad'en i Apple Configurator.
2. Vælg Start Single App Mode.
3. Vælg Safari.
4. Klik på Select App.
Nu skulle Safari være låst til den app igen, med din hjemmeside åben.
Vigtigt: Vi mangler stadig to ting
- At forhindre eleverne i at besøge andre hjemmesider.
- At sikre, at den ønskede hjemmeside åbnes efter genstart.
Det er ikke automatisk løst ved Single App Mode.

Hvad er adressen til din hjemmeside?

Skriv fx https://eksempel.dk.

Så kan jeg hjælpe dig med at begrænse Safari til netop den hjemmeside og dens undersider.

Låst til safari, men jeg kan stadig indtaste en anden url
Ja, det er forventet. Single App Mode låser iPad'en til Safari, men begrænser ikke, hvilke hjemmesider eleverne kan besøge.

Vi skal derfor tilføje en ekstra begrænsning.
Løsning: Web Content Filter
På din iPad 2 med iOS 9.3.5 kan vi forsøge at bruge en konfigurationsprofil, der kun tillader bestemte hjemmesider.

Det gør vi via Apple Configurator på din Mac.
Trin 1. Opret en profil
1. Åbn Apple Configurator på Mac'en.
2. Vælg File → New Profile.
3. Giv profilen navnet SG-kiosk-webfilter.
4. Find Web Content Filter i venstre side.
5. Vælg Configure, hvis knappen vises.
6. Undersøg, om du kan vælge Specific Websites Only.
Denne type filtrering kan begrænse Safari til udvalgte hjemmesider, men på iOS 9 skal vi teste, om den også tillader alle de undersider og ressourcer, du har brug for.

Bemærk: Vi skal ikke ændre din eksisterende Single App Mode endnu.
Et spørgsmål før vi fortsætter
Hvad er webadressen på den hjemmeside, eleverne skal bruge?

Fx https://minside.dk.

Så kan jeg hjælpe dig med at konfigurere filteret, så eleverne kan navigere på hjemmesidens undersider, men ikke frit indtaste andre URL'er.

Vi skal også efterfølgende teste, hvad der sker efter genstart.

Og det påvirker ikke macbooken?
Nej, det påvirker ikke din MacBook.

Når du opretter en konfigurationsprofil i Apple Configurator, sker følgende:
- MacBook: Fungerer præcis som før. Ingen hjemmesider bliver blokeret.
- iPad: Begrænsningerne gælder kun for den iPad, du installerer profilen på.
- Andre enheder: Påvirkes ikke.
Du kan altså fortsat bruge Safari, Chrome og alle hjemmesider på din MacBook uden begrænsninger.

Vigtigt: Profilen skal installeres på iPad'en. Det er ikke nok blot at oprette den på Mac'en.

Vi kan også senere fjerne profilen via Apple Configurator, hvis du vil ændre begrænsningerne.

Videre
Trin 1. Opret webfilteret
Vi fortsætter i Apple Configurator på din MacBook.
1. Klik på File → New Profile i menulinjen.
2. Der åbnes et vindue til en ny konfigurationsprofil.
3. Vælg General i venstre side.
4. Udfyld:
   - Name: SG-kiosk-webfilter
   - Identifier: Lad det automatisk foreslåede stå, hvis der er et.
   - Organization: SG-kiosk-ipad, hvis feltet findes.
5. Find Web Content Filter i venstre side.
6. Klik på Configure.
Trin 2. Vælg filtrering
Se efter en indstilling som hedder:

Specific Websites Only eller Allowed Websites.

Hvis den findes, skal vi bruge den til at begrænse elevernes adgang til din hjemmeside.

Bemærk, at Apple Configurator kan vise forskellige filtreringsmuligheder afhængigt af iOS-versionen. Vi skal derfor kontrollere valgene, før profilen installeres.

Stop her et øjeblik.

Send et billede af skærmen under Web Content Filter, så fortæller jeg præcis, hvad du skal vælge til din iPad 2 med iOS 9.3.5.

Vi ændrer ikke noget på MacBookens egen internetadgang.

Du har valgt den rigtige indstilling! På billedet kan jeg se:
- Filter Type: Built-in: Specific Websites Only ✓
- URL: https://raskrawen.github.io/kiosk
- Name: kiosk
Det er præcis den type filter, vi skal bruge.
Trin 1. Ret eventuelt webadressen
Jeg anbefaler, at du bruger adressen med afsluttende skråstreg:

https://raskrawen.github.io/kiosk/

Det er især relevant, hvis hjemmesiden har undersider.

Bemærk: Vi skal teste, om filteret tillader alle undersider under /kiosk/. Det er ikke sikkert, at alle adresser automatisk bliver tilladt.
Trin 2. Gem profilen
1. Vælg File → Save.
2. Gem profilen som SG-kiosk-webfilter.mobileconfig.
3. Lad Apple Configurator være åbent.
Trin 3. Installer profilen på iPad'en
1. Gå tilbage til hovedvinduet i Apple Configurator.
2. Markér din iPad.
3. Vælg Actions → Add → Profiles.
4. Find filen SG-kiosk-webfilter.mobileconfig.
5. Vælg Add.
Det installerer webfilteret på iPad'en, ikke på din MacBook.
Trin 4. Test
Når profilen er installeret, skal du prøve følgende på iPad'en:
1. Åbn https://raskrawen.github.io/kiosk/.
2. Kontrollér, at siden vises korrekt.
3. Prøv at navigere til en underside.
4. Prøv at indtaste https://www.google.com.
Google bør blive blokeret, mens din egen hjemmeside gerne skulle fungere.

Vigtigt: Webfilteret og Single App Mode er to forskellige begrænsninger. Vi skal teste begge, og derefter undersøge, om din startside åbnes efter genstart.

Fortsæt med at gemme og installere profilen. Fortæl mig, om Apple Configurator accepterer installationen.

Hvilken mappe skal jeg gemme i?
Du kan gemme filen i Dokumenter (Documents) på din MacBook.

Gør sådan:
1. Vælg File → Save.
2. Vælg mappen Dokumenter.
3. Giv filen navnet SG-kiosk-webfilter.mobileconfig.
4. Klik på Save (Gem).
Det er ligegyldigt, hvilken mappe du vælger. Filen skal blot kunne findes igen, når vi installerer den på iPad'en.

Når du har gemt filen, fortsætter vi med installationen via Apple Configurator.

Videre
Trin 4. Installer webfilteret på iPad'en
Nu skal vi overføre din gemte profil SG-kiosk-webfilter.mobileconfig til iPad'en.
På din MacBook
1. Gå tilbage til hovedvinduet i Apple Configurator.
2. Sørg for, at iPad'en stadig er tilsluttet med USB-kablet.
3. Markér din iPad.
4. Vælg Actions → Add → Profiles i menulinjen.
5. Find mappen Dokumenter.
6. Vælg filen SG-kiosk-webfilter.mobileconfig.
7. Klik på Add (Tilføj).
Apple Configurator vil nu forsøge at installere webfilteret på iPad'en.
Hvis installationen lykkes
Test følgende i Safari:
- https://raskrawen.github.io/kiosk/ skal kunne åbnes.
- Undersider på din hjemmeside skal fungere.
- https://www.google.com skal blokeres.
Hvis Safari stadig er låst med Single App Mode, kan du foretage testen direkte der.

Bemærk: Vi skal kontrollere, at filteret faktisk begrænser adgangen til de ønskede adresser. Det er ikke nok, at profilen er installeret.
Hvad sker der, når du tilføjer profilen?
Profilen blev installeret uden fejl
Apple Configurator viser en fejl
Jeg kan ikke finde Add → Profiles
Fortsæt 

Webfilterprofilen er installeret på min iPad 2. Hjælp mig med at teste URL-begrænsningen og genstart.
Nu skal vi teste, om din iPad 2 fungerer som kiosk, og om begrænsningerne holder efter genstart.

Vi tester først webfilteret og derefter genstart.
Trin 1. Test din hjemmeside
På selve iPad'en, mens Safari er låst med Single App Mode:

1. Indtast denne adresse i Safari:

https://raskrawen.github.io/kiosk/
2. Kontrollér, at hjemmesiden åbnes korrekt.
3. Klik på links til eventuelle undersider.
4. Kontrollér, at du kan navigere tilbage.
Trin 2. Test blokering af andre hjemmesider
Prøv nu at indtaste:

https://www.google.com

Forventet resultat: Safari skal blokere hjemmesiden eller vise en besked om, at den ikke er tilladt.

Prøv også:

https://www.dr.dk

Den skal ligeledes blokeres.

Hvis begge adresser blokeres, er det et godt tegn på, at webfilteret fungerer.
Trin 3. Test genstart
Når webfilteret fungerer:
1. Åbn din kioskhjemmeside igen.
2. Hold iPad'ens tænd/sluk-knap nede.
3. Sluk iPad'en.
4. Vent cirka 10 sekunder.
5. Tænd den igen.
Undersøg derefter:
Test	Ønsket resultat
Safari åbner automatisk	Ja
Home-knappen kan ikke afslutte Safari	Ja
Andre hjemmesider er blokeret	Ja
Din kioskhjemmeside vises automatisk	Helst
Vigtigt: Single App Mode kan fastholde Safari efter genstart, men garanterer ikke, at din bestemte URL automatisk åbnes. Hvis Safari viser en tom side, skal vi finde en særskilt løsning til startsiden.
Fortæl mig testresultaterne
1. Virker din kioskhjemmeside?Ja, også undersiderne
Kun delvist
Nej
2. Blokeres Google og DR?Ja, begge blokeres
Nej, jeg kan stadig åbne dem
Ikke testet endnu
3. Hvad sker der efter genstart?Ikke testet endnu
Min kioskhjemmeside vises automatisk
Safari åbner, men ikke min hjemmeside
iPad'en er ikke længere låst til Safari
Der opstår en fejl
Send testresultater 
Når vi kender resultaterne, kan vi afgøre, om kioskopsætningen er færdig, eller om vi skal forbedre opstarten.

er der en måde at fjerne navigationsbarren på safari, å bruger ikke kan få adgang til den?
Ja, du kan skjule Safaris navigationslinje på din iPad 2 med iOS 9.3.5, men det kræver en anden metode end almindelig Single App Mode.

Da du selv ejer hjemmesiden, har vi en god mulighed.
Løsning: Webapp i fuldskærm
Du kan gøre din hjemmeside til en webapp, som åbnes uden Safaris adresselinje og navigationsknapper.
Almindelig Safari

Adresselinje og navigationsknapper
Webapp

Hjemmesiden uden Safaris navigationslinje
Trin 1. Tilføj følgende i din hjemmesides HTML
Indsæt dette i <head>:
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="SG Kiosk">
Disse indstillinger understøttes af iOS 9.
Trin 2. Føj hjemmesiden til hjemmeskærmen
1. Ophæv midlertidigt Single App Mode.
2. Åbn https://raskrawen.github.io/kiosk/ i Safari.
3. Tryk på Del-knappen.
4. Vælg Føj til hjemmeskærm.
5. Åbn hjemmesiden via det nye ikon.
Nu skulle hjemmesiden åbne uden Safaris adresselinje.
Trin 3. Lås webappen
Her er den vigtige begrænsning:

Single App Mode kan ikke nødvendigvis låse en hjemmeskærms-webapp som en selvstændig app. Derfor kan vi ikke love, at den nuværende permanente låsning efter genstart fungerer med denne metode.

En mulighed er at bruge Forenklet adgang (Guided Access), men den giver ikke samme beskyttelse efter genstart.
Min anbefaling
Jeg ville først afprøve webapp-metoden uden at ændre din eksisterende webfilterprofil.

Et spørgsmål: Er det vigtigst, at:
Navigationslinjen er helt væk
iPad'en forbliver låst efter genstart
Begge dele er nødvendige