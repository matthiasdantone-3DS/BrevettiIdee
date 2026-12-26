// Brevetti 4-6: salute, officina.
export const PATENTS_2 = [
  {
    id: "tappo-memo",
    number: "US 7,081,807 B2",
    url: "https://patents.google.com/patent/US7081807B2/en",
    titleOriginal: "Automatic pill reminder bottles",
    titleIt: "Flaconi di pillole con promemoria automatico",
    category: "salute",
    filed: "2004-01-14",
    granted: "2006-07-25",
    expiredOn: "2024-01-22",
    termEnd: "2024-01-22",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Joseph Lai",
    assignee: "Inventore privato",
    patentText: "Il brevetto descrive un dispositivo elettronico che si installa dentro un normale tappo di un flacone di pillole. Quando il tappo si chiude, un timer parte in automatico; allo scadere, un segnale luminoso o sonoro ricorda la dose successiva. Quando il flacone si apre, l'avviso si spegne e il timer riparte.",
    tags: ["pillole", "medicina", "promemoria", "tappo", "anziani", "timer", "LED"],
    idea: {
      name: "Tappo Memo",
      tagline: "Un tappo intelligente per flaconi di pillole: suona e si illumina quando è ora della medicina.",
      pitch: "Si avvita su un normale flacone di pillole come un tappo qualunque. All'ora stabilita suona e si illumina; quando apri il flacone, il promemoria si ferma e il timer riparte.",
      twist: "Il brevetto del 2006 proponeva un dispositivo da inserire dentro il tappo, con timer e sensore di apertura. Oggi un microcontrollore da 5 €, un piccolo LED e un sensore magnetico fanno lo stesso in una scatolina grande come una moneta.",
      difficulty: 2,
      time: "Un pomeriggio",
      cost: 20,
      price: "29–39 €",
      tools: ["Saldatore a stagno", "Colla a caldo", "Stampante 3D o scatolina di plastica", "Computer con Arduino IDE"],
      bom: [
        { item: "Microcontrollore Arduino Nano o ATtiny", cost: "5 €" },
        { item: "Cicalino attivo", cost: "2 €" },
        { item: "LED RGB o anello LED", cost: "2 €" },
        { item: "Sensore reed o sensore hall con calamita", cost: "2 €" },
        { item: "Batteria CR2032 con portabatteria o batteria ricaricabile", cost: "4 €" },
        { item: "Scatolina stampata in 3D", cost: "4 €" },
        { item: "Filo, colla e nastro", cost: "1 €" }
      ],
      steps: [
        "Misura il diametro del tappo e progetta una scatolina che si incastri sopra o dentro, senza coprire le filettature di sicurezza.",
        "Monta il sensore magnetico nella scatolina e la calamita sul bordo del flacone: così la scheda capisce se il tappo è chiuso.",
        "Collega cicalino e LED alla scheda e programma gli orari: all'ora giusta il LED pulsa e il cicalino fa due beep; all'apertura tutto si azzera.",
        "Aggiungi un pulsante per ripetere l'avviso dopo 10 minuti e uno per spegnere quando la medicina è finita.",
        "Chiudi tutto e incolla la scatolina sul tappo con biadesivo, lasciando intatto il tappo di sicurezza.",
        "Prova per due giorni con un flacone vuoto e trova il volume giusto per il suono."
      ],
      why: [
        "Molti anziani prendono più medicine al giorno e dimenticano gli orari; un familiare spesso è lontano.",
        "I tappi intelligenti in commercio costano 40–80 € e hanno app e abbonamenti complicati.",
        "Il gesto è semplice: avvitare un tappo e alzare un pulsante."
      ],
      safety: "Questo prodotto non è un dispositivo medico: serve solo a ricordare, non misura dosi e non garantisce che la medicina sia stata presa. Tieni le batterie a bottone lontano dai bambini. Non coprire le avvertenze del flacone e non modificare i tappi a prova di bambino. Chiedi al farmacista prima di usarlo su un flacone reale."
    }
  },
  {
    id: "blister-timer",
    number: "US 7,336,564 B2",
    url: "https://patents.google.com/patent/US7336564B2/en",
    titleOriginal: "Blister pack medication reminder system and method",
    titleIt: "Sistema e metodo di promemoria per farmaci in blister",
    category: "salute",
    filed: "2004-11-01",
    granted: "2008-02-26",
    expiredOn: "2012-02-26",
    termEnd: "2026-07-28",
    expiryReason: "Mancato pagamento dei rinnovi",
    statusEn: "Expired - Fee Related",
    inventors: "Thomas J. Feodoroff",
    assignee: "Inventore privato",
    patentText: "Il brevetto descrive una custodia richiudibile che avvolge un blister settimanale da 28 dosi. Una scheda elettronica programma fino a quattro sveglie al giorno. All'ora giusta un cicalino suona e un LED lampeggia sopra la dose da prendere. Il blister si cambia senza riprogrammare gli allarmi.",
    tags: ["pillole", "blister", "medicina", "promemoria", "anziani", "LED", "sveglia"],
    idea: {
      name: "Blister Timer",
      tagline: "Custodia riutilizzabile per blister settimanali: un LED indica la dose giusta e un promemoria chiama l'ora.",
      pitch: "Una custodia che avvolge il blister della settimana. All'ora stabilita un LED lampeggia sopra la dose da prendere e un cicalino avvisa; il resto del tempo resta silenziosa.",
      twist: "Il brevetto del 2008 usava una custodia con circuito e 28 LED. Oggi una striscia LED guidata da una scheda e un sensore sullo sportello fanno lo stesso, con in più la ricarica via USB-C.",
      difficulty: 2,
      time: "Un pomeriggio",
      cost: 23,
      price: "35–49 €",
      tools: ["Saldatore a stagno", "Taglierino", "Colla a caldo", "Computer con Arduino IDE"],
      bom: [
        { item: "Custodia trasparente rigida per blister", cost: "5 €" },
        { item: "Microcontrollore con orologio (ESP32 o Arduino Nano)", cost: "6 €" },
        { item: "Striscia LED o 4 LED con resistenze", cost: "4 €" },
        { item: "Cicalino attivo", cost: "2 €" },
        { item: "Pulsante e sensore di sportello", cost: "2 €" },
        { item: "Batteria ricaricabile USB-C", cost: "4 €" }
      ],
      steps: [
        "Trova una custodia rigida trasparente in cui entra il blister da 28 dosi e ritaglia le aperture per le colonne.",
        "Incolla i LED in modo che ognuno illumini una colonna: mattina, pranzo, sera, notte.",
        "Collega la scheda, il cicalino e il sensore di sportello: al momento dell'allarme il LED della colonna lampeggia per 60 secondi.",
        "Programma fino a quattro sveglie al giorno e un pulsante «ho preso la dose» che spegne l'avviso.",
        "Alimenta tutto con la batteria USB-C e fissa la scheda nel coperchio, lontano dalle pillole.",
        "Prova con un blister vuoto per una settimana e verifica che gli orari restino giusti."
      ],
      why: [
        "Il blister settimanale è lo standard delle farmacie italiane, ma non ricorda nulla.",
        "Un LED che indica la colonna giusta è più chiaro di un'allerta generica sul telefono.",
        "I materiali costano poco e la custodia si riusa: si cambia solo il blister."
      ],
      safety: "Non è un dispositivo medico. Non superare le quattro sveglie al giorno e non cambiare gli orari delle terapie senza il medico. Tieni i farmaci nella confezione originale, lontano da fonti di calore. La custodia non è impermeabile."
    }
  },
  {
    id: "luce-cric",
    number: "US 7,325,944 B2",
    url: "https://patents.google.com/patent/US7325944B2/en",
    titleOriginal: "Rechargeable LED utility light",
    titleIt: "Lampada da lavoro a LED ricaricabile",
    category: "officina",
    filed: "2004-08-10",
    granted: "2008-02-05",
    expiredOn: "2025-01-13",
    termEnd: "2025-01-13",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "James D. Kovacik, Paul S. Blanch, Joseph J. Smith",
    assignee: "Alert Safety Lite Products Co., Inc.",
    patentText: "Il brevetto descrive una lampada da lavoro portatile a LED, ricaricabile in una base. La luce è formata da una griglia di LED che si accendono a gruppi con un interruttore a più posizioni. Ha un gancio riposto nel retro e due impugnature morbide.",
    tags: ["cric", "auto", "officina", "LED", "luce", "lampada", "ricaricabile", "USB", "gancio"],
    idea: {
      name: "Luce Cric",
      tagline: "Anello LED magnetico e ricaricabile che si aggancia al cric e illumina il punto di sollevamento.",
      pitch: "Un anello di luce che si attacca con una calamita al cric. Illumina dall'alto il punto giusto senza tenere una torcia in mano o in bocca.",
      twist: "Il brevetto del 2008 descriveva una luce LED ricaricabile con base e gancio. Oggi una striscia LED flessibile a 5 V, un power bank e due calamite al neodimio trasformano quella luce in un anello da attaccare al cric.",
      difficulty: 1,
      time: "Un sabato",
      cost: 17,
      price: "29–39 €",
      tools: ["Taglierino e forbici", "Saldatore a stagno (facoltativo)", "Metro", "Colla a caldo"],
      bom: [
        { item: "Anello LED 5 V o striscia LED bianca da 1 m", cost: "4 €" },
        { item: "Power bank 5 V con uscita USB", cost: "5 €" },
        { item: "2 calamite al neodimio", cost: "2 €" },
        { item: "Custodia in gomma o stampa 3D per l'anello", cost: "3 €" },
        { item: "Interruttore a slitta", cost: "1 €" },
        { item: "Elastico o velcro", cost: "2 €" }
      ],
      steps: [
        "Taglia la striscia LED alla lunghezza che copre mezzo cric e incollala su un anello di gomma o di plastica flessibile.",
        "Collega la striscia a un cavo USB maschio con interruttore, oppure usa un anello LED già pronto a 5 V.",
        "Fissa le due calamite sul retro dell'anello, in modo che si aggancino al braccio del cric senza coprire le scritte di sicurezza.",
        "Collega il power bank e bloccalo con un elastico o una tasca di velcro.",
        "Accendi e controlla che la luce arrivi sul punto di sollevamento e non rifletta negli occhi di chi guarda.",
        "Prova su una ruota smontata con la macchina sul cavalletto, prima di usarlo per davvero."
      ],
      why: [
        "Cambiare una ruota di sera è un momento di buio e fretta: serve luce dove si lavora, non in mano.",
        "Una torcia in bocca o nel telefono è scomoda: le mani servono per il cric e la chiave.",
        "Materiali sotto i 20 € e nessun abbonamento: ottimo regalo per chi ha l'auto."
      ],
      safety: "Il cric si usa su terreno piano, con il freno a mano tirato e un cuneo alla ruota opposta; non entrare mai sotto l'auto sollevata. Non lasciare la luce accesa senza sorveglianza e usa un power bank con protezione da cortocircuito. Tieni la batteria lontana da fonti di calore e non usare il prodotto in caso di pioggia forte."
    }
  }
];
