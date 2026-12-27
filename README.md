# Bobleland

Reklamefri småspil til de mindste (2-3 år). Ingen tekst, ingen køb, og man kan ikke tabe.

- `index.html`: fælles tegninger, lyde, boblemenuen og spillet Boblevenner
- `games/`: ét spil pr. fil. Et nyt spil sætter `MINI.<id>` og slås til i `GAMES` i `index.html`
- `sw.js`: gør, at spillet virker uden net. Nye spilfiler skal føjes til `FILES`

Prøv det lokalt: `python3 -m http.server` og åbn `http://localhost:8000`
