# Vue Latijnse Wordle

[Live demo](https://latijnwordle.netlify.app)

Een Latijnse Vue-implementatie van het [Wordle-spel](https://www.powerlanguage.co.uk/wordle/). Dit is gewoon voor de lol en is niet bedoeld om het origineel 100% na te maken.

Je kunt je eigen Wordle maken en naar vrienden sturen door een woord te base64-encoderen en het als URL-query op te nemen, bijv. [https://latijnwordle.netlify.app?ZmlsaWE=](https://latijnwordle.netlify.app/?ZmlsaWE=) (dit laat ook woorden toe die niet in het woordenboek staan).

Via **Eigen woord** kun je ook rechtstreeks een link maken. Base64 is omkeerbaar. Gebruik geen geheime informatie als woord.

## Lokaal ontwikkelen

Installeer Node.js en npm. Voer in de hoofdmap `npm ci` uit en start de ontwikkelserver met `npm run dev`. Open de URL uit de terminal.

## Bouwen en publiceren

1. Voer `npm run build` uit. Bekijk het resultaat met `npm run preview`.
2. Controleer op mobiel en desktop of VERBA verschijnt en of je de intro kunt overslaan. Test een eigen woord, de score en de woordenboeklink na afloop.
3. Controleer voor publicatie de Netlify-instellingen. Gebruik `main` als productiebranch, de hoofdmap als basis, `npm run build` als bouwopdracht en `dist` als publicatiemap.
4. Controleer na de push de deploystatus en open de live demo. Bij handmatige publicatie upload je de inhoud van de nieuwe `dist/` naar de hoofdmap van de site.

De woordenlijst uit `src/words.ts` zit in de bundel. Deze repository volgt `dist/` in Git. Bouw opnieuw bij elke wijziging aan de app en neem ook de gewijzigde en verwijderde bestanden uit `dist/` op in de commit.

Gedeelde links verwijzen naar het productiedomein in `src/variant.ts`. Vervang bij een lokale test het domein door de lokale URL en behoud de query.

## Gebruik

Dit archief is alleen open source voor leerdoeleinden - de originele maker(s) van Wordle bezitten alle toepasselijke rechten op het spel zelf.
