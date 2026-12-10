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

## Pubblicazione (opzioni gratuite)

- **GitHub Pages**: creare il repository `<utente>.github.io`, caricare i file e attivare Pages.
- **Netlify / Cloudflare Pages**: trascinare la cartella nel pannello (deploy manuale) oppure collegare il repository.
- Dominio personalizzato: si configura poi dal pannello del servizio scelto con un record CNAME.
