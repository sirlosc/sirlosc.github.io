# Sito personale — Antonio

Sito statico (HTML + CSS + JS, nessun framework) con tema tecnico scuro.

## Struttura

```
index.html                  home: hero, chi sono, competenze, esperienze, certificazioni, progetti, contatti
blog/index.html             elenco articoli
blog/*.html                 articoli
css/style.css               stile
js/main.js                  menu mobile, effetto terminale, animazioni, invio modulo
```

## Da personalizzare (cerca `TODO` nei file)

Chi sono, competenze, esperienze, certificazioni e link LinkedIn sono già compilati dal profilo LinkedIn (dicembre 2026).

1. **Modulo contatti**: già collegato a Formspree (`https://formspree.io/f/mwlbvybb`). I messaggi arrivano all'email registrata su Formspree.

## Aggiungere un articolo

1. Copiare `blog/stealth-cleanup-rule.html` con un nuovo nome e cambiare titolo, descrizione e testo.
2. Aggiungere una `post-card` in `blog/index.html` (e, se si vuole, nell'anteprima in `index.html`).

## Anteprima locale

Aprire `index.html` con doppio clic nel browser.

## Pubblicazione

Online su **https://antoniofulciniti.com** (GitHub Pages, repository `sirlosc/sirlosc.github.io`, branch `main`, root).

- **Aggiornare**: nel repository, *Add file → Upload files*, trascinare i file modificati nella cartella giusta e fare *Commit*. Online in ~1 minuto.
- Il file `CNAME` (contiene `antoniofulciniti.com`) deve restare nella root del repository.
- **DNS (Aruba)**: `@` A → 185.199.108.153 / .109 / .110 / .111.153, `@` AAAA → 2606:50c0:8000–8003::153, `www` CNAME → `sirlosc.github.io`, TXT `_github-pages-challenge-sirlosc` (verifica dominio). MX/SPF della posta Aruba invariati.
- **HTTPS**: certificato Let's Encrypt gestito e rinnovato da GitHub, *Enforce HTTPS* attivo.
- **Statistiche visitatori**: GoatCounter (senza cookie), dashboard https://sirlosc.goatcounter.com. Ogni nuova pagina deve avere prima di `</body>`:
  `<script data-goatcounter="https://sirlosc.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`
