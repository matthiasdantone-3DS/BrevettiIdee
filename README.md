# BrevettiIdee

App web in italiano che pesca tra **brevetti veri e scaduti** e li trasforma in idee di prodotto da costruire oggi. Ogni scheda spiega come costruire il prodotto: materiali, costi, passi, sicurezza e prezzo ipotetico.

Autore: **Matthias Dantone**, studente dell'Istituto Tecnico Buonarroti di Trento.
Sito online: https://matthiasdantone-3DS.github.io/BrevettiIdee/

## Funzioni

- **Catalogo** con 12 brevetti scaduti e verificati: ricerca per parola (anche su numero, titolo e tag), filtro per categoria, ordinamento e pulsante «Idea casuale».
- **Scheda brevetto** con: cosa dice il brevetto, fonte su Google Patents, come trasformarlo in prodotto, lista materiali con costi, attrezzi, passi di costruzione, motivi per cui può funzionare oggi, sicurezza, stato e date di scadenza.
- **Laboratorio dei mix**: scegli un brevetto, aggiungi moduli moderni (app, sensore, fotocamera, LED, suono, solare, USB-C, display, risparmio energetico, uso facile), scegli il destinatario e genera una nuova idea con materiali e passi extra. Puoi copiarla e salvarla.
- **Quaderno**: salva schede e mix nel browser (localStorage), aggiungi note, esporta in JSON, stampa o svuota.
- **Responsive**: barra di navigazione in basso su telefono, layout a colonne su computer.
- **Accessibilità**: lingua italiana, link di salto, focus visibile, etichette ARIA, supporto a `prefers-reduced-motion`.

## Dati dei brevetti

Tutti i brevetti sono **statunitensi**, concessi tra il 1995 e il 2014 e risultati scaduti su Google Patents a dicembre 2026 (stato `Expired - Lifetime` o `Expired - Fee Related`). La scadenza è per fine durata oppure per mancato pagamento dei rinnovi.

| Idea | Brevetto | Concesso | Scaduto | Motivo |
|---|---|---|---|---|
| FaroGatto | US 5,443,036 A | 1995 | 2007 | Rinnovi non pagati (fine durata 2013) |
| Posta Smart | US 8,655,795 B1 | 2014 | 2018 | Rinnovi non pagati (fine durata 2033) |
| Box Consegna | US 6,987,452 B2 | 2006 | 2010 | Rinnovi non pagati (fine durata 2024) |
| Tappo Memo | US 7,081,807 B2 | 2006 | 2024 | Fine durata |
| Blister Timer | US 7,336,564 B2 | 2008 | 2012 | Rinnovi non pagati (fine durata 2026) |
| Luce Cric | US 7,325,944 B2 | 2008 | 2025 | Fine durata |
| Penna Insegui | US 6,892,675 B1 | 2005 | 2024 | Fine durata |
| StopBici | US 8,770,808 B1 | 2014 | 2026 | Rinnovi non pagati (fine durata 2032) |
| Ombrello Solare | US 6,612,713 B1 | 2003 | 2022 | Fine durata |
| Cappello Luce | US 5,741,060 A | 1998 | 2016 | Fine durata |
| Luna Proietta | US 7,832,917 B2 | 2010 | 2025 | Fine durata (famiglia con US 8,128,274 B2 attivo) |
| Lampada Respiro | US 6,658,577 B2 | 2003 | 2019 | Fine durata |

Fonti: Google Patents, pagine `/patent/<numero>/en`. Le date esatte e i link sono in `js/patents-1.js` … `js/patents-4.js`.

> Nota: il progetto non è consulenza legale. Prima di vendere un prodotto controlla famiglia brevettuale, marchi e norme tecniche.

## Struttura

```
index.html          pagina unica con intestazione, navigazione e piè di pagina
css/styles.css      tutti gli stili (tema carta/inchiostro, responsive, stampa)
js/data.js          unione brevetti + categorie, moduli del Laboratorio, destinatari
js/patents-1..4.js  i 12 brevetti con schede progetto
js/ui.js            icone SVG, date, difficoltà, escape HTML
js/app.js           stato, router a hash, catalogo, scheda, quaderno
js/views.js         Laboratorio, Quaderno, Informazioni
favicon.svg         icona
.nojekyll           pubblicazione statica con GitHub Pages
```

## Privacy e sicurezza

- Nessun account e nessuna password: non ci sono credenziali da salvare.
- Nessun backend, nessun database, nessuna chiave o segreto nel codice del browser.
- Le idee e le note restano solo nel browser dell'utente (`localStorage`, chiave `brevetti_idee_quaderno_v1`).
- Nessuna libreria esterna di JavaScript e nessun tracciamento. I font arrivano da Google Fonts; senza rete il sito usa i font di sistema.

## Avvio in locale

I moduli ES richiedono un server HTTP:

```bash
python3 -m http.server 3000
# poi apri http://localhost:3000
```

## Pubblicazione

Il sito è statico: GitHub Pages serve la radice del ramo `main`. In Repository Settings → Pages: Source = Deploy from a branch, Branch = `main`, cartella `/ (root)`.
