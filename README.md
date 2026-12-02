# Banko 90

En webapp til bankoværten. Bankopladerne bruges fortsat fysisk; appen trækker tallene og kontrollerer et meldt plade-ID.

## Funktioner

- Træk tilfældige, ikke-gentagne tal fra 1 til 90.
- Registrér manuelt et tal, der allerede er trukket.
- Se alle trukne tal, fortryd seneste træk, og fortsæt efter genindlæsning i samme browser.
- Kontrollér plade-ID 1–24 for én række, to rækker eller fuld plade.

## GitHub Pages

Webappen består af statiske filer: `index.html`, `styles.css`, `app.js` og `bankoplader.json`. Når GitHub Pages er aktiveret for repositoryets `main`-gren og rodmappen, vil den kunne åbnes på:

`https://kdsvinter2016-wq.github.io/Banko90/`

Pladeoplysningerne er offentlige. Spillets trukne tal gemmes i den enkelte browsers lokale lager; de deles ikke automatisk mellem enheder.

## Kør lokalt på Windows

Kør `Start-Banko90.ps1` med PowerShell, og åbn `http://localhost:8080`. Lad PowerShell-vinduet være åbent under spillet; stop serveren med **Ctrl+C**.
