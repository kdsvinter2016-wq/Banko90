# Banko 90

En webapp til bankov�rten. Bankopladerne bruges fortsat fysisk; appen tr�kker tallene og kontrollerer et meldt plade-ID.

## Funktioner

- Tr�k tilf�ldige, ikke-gentagne tal fra 1 til 90.
- Registr�r manuelt et tal, der allerede er trukket.
- Se alle trukne tal, fortryd seneste tr�k, og forts�t efter genindl�sning i samme browser.
- Kontroll�r plade-ID 1-24 for �n r�kke, to r�kker eller fuld plade.

## GitHub Pages

Webappen best�r af statiske filer: `index.html`, `styles.css`, `app.js` og `bankoplader.json`. N�r GitHub Pages er aktiveret for repositoryets `main`-gren og rodmappen, vil den kunne �bnes p�:

`https://kdsvinter2016-wq.github.io/Banko90/`

Pladeoplysningerne er offentlige. Spillets trukne tal gemmes i den enkelte browsers lokale lager; de deles ikke automatisk mellem enheder.

## K�r lokalt p� Windows

K�r `Start-Banko90.ps1` med PowerShell, og �bn `http://localhost:8080`. Lad PowerShell-vinduet v�re �bent under spillet; stop serveren med **Ctrl+C**.

