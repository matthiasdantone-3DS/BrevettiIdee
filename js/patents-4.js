// Brevetti 10-12: luci e accessori indossabili.
export const PATENTS_4 = [
  {
    id: "cappello-luce",
    number: "US 5,741,060 A",
    url: "https://patents.google.com/patent/US5741060A/en",
    titleOriginal: "Baseball cap light",
    titleIt: "Cappello da baseball con luce",
    category: "luci",
    filed: "1996-08-28",
    granted: "1998-04-21",
    expiredOn: "2016-08-28",
    termEnd: "2016-08-28",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Thomas R. Johnson",
    assignee: "Inventore privato",
    patentText: "Il brevetto descrive un cappello da baseball con due lampade fissate sotto la visiera e un micro interruttore centrale. Le lampade puntano in avanti e convergono davanti agli occhi di chi lo indossa. Le batterie stanno in due portabatterie cuciti nella corona del cappello.",
    tags: ["cappello", "luce", "LED", "camminata", "notte", "sicurezza", "ricaricabile", "visiera"],
    idea: {
      name: "Cappello Luce",
      tagline: "Visiera con luce LED ricaricabile davanti e luce rossa dietro per camminare o correre di sera.",
      pitch: "Un cappello con un modulo LED ricaricabile sulla visiera. Illumina la strada davanti a te e una striscia riflettente ti fa vedere da chi arriva da dietro.",
      twist: "Il brevetto del 1998 metteva due lampade e un interruttore sotto la visiera. Oggi un modulo LED USB-C da pochi euro e una striscia riflettente fanno un cappello per camminate e passeggiate serali.",
      difficulty: 1,
      time: "Mezza giornata",
      cost: 20,
      price: "29–39 €",
      tools: ["Ago e filo o colla per tessuti", "Cacciavite piccolo", "Metro"],
      bom: [
        { item: "Cappello con visiera", cost: "10 €" },
        { item: "Modulo LED ricaricabile USB-C con clip", cost: "6 €" },
        { item: "Striscia riflettente adesiva", cost: "2 €" },
        { item: "Clip stampata in 3D o fissata con cuciture", cost: "2 €" }
      ],
      steps: [
        "Prova il modulo LED sulla visiera: deve stare al centro e non coprire la vista.",
        "Fissa la clip con due punti di cucitura o con colla per tessuti, così il modulo si può togliere per ricaricarlo.",
        "Attacca la striscia riflettente sul retro del cappello e sui lati.",
        "Regola l'inclinazione della luce: deve illuminare 3–4 metri davanti ai piedi, non gli occhi di chi arriva.",
        "Prova una passeggiata con una persona dietro: deve vederti da lontano.",
        "Lava il cappello solo dopo aver tolto il modulo."
      ],
      why: [
        "Camminare o correre di sera in città o in campagna è comune e la visibilità è un problema di sicurezza.",
        "Molte lampade frontali sono scomode e costose; un cappello già usato diventa un prodotto nuovo.",
        "Materiali sotto i 20 €: ottimo per mercatini scolastici e regali."
      ],
      safety: "Non abbagliare chi ti viene incontro: inclina la luce verso il basso. Usa solo moduli a bassa tensione con batteria protetta. Non lavare il modulo elettronico e non lasciarlo in carica di notte senza sorveglianza."
    }
  },
  {
    id: "sveglia-proietta",
    number: "US 7,832,917 B2",
    url: "https://patents.google.com/patent/US7832917B2/en",
    titleOriginal: "LED night light with projection feature",
    titleIt: "Luce notturna a LED con funzione di proiezione",
    category: "luci",
    filed: "2008-09-18",
    granted: "2010-11-16",
    expiredOn: "2025-04-12",
    termEnd: "2025-04-12",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Tseng-Lu Chien",
    assignee: "Tseng-Lu Chien e familiari",
    patentText: "Il brevetto descrive una luce notturna a LED da presa o a bassa tensione, con lenti e pellicole per proiettare immagini, messaggi, loghi o l'ora su un muro, sul soffitto o sul pavimento. La luce si usa di notte o in stanze buie.",
    tags: ["lampada", "luce notturna", "proiezione", "bambini", "sveglia", "comodino", "LED"],
    legalNote: "Attenzione: nella stessa famiglia brevettuale risulta ancora attivo US 8,128,274 B2 (domanda 12/907,443). Per un prodotto commerciale progetta una soluzione diversa o fatti aiutare da un esperto.",
    idea: {
      name: "Luna Proietta",
      tagline: "Luce notturna che proietta sul soffitto l'ora e il tempo che manca alla sveglia.",
      pitch: "Una piccola luce da comodino che proietta sul soffitto l'ora e un conto alla rovescia fino alla sveglia. La luce si fa più calda e bassa avvicinandosi alla mattina.",
      twist: "Il brevetto del 2010 descriveva una luce notturna LED con lenti e pellicole per proiettare immagini e ora. Oggi un ESP32 con orologio via Internet, un display OLED e una lente da pochi euro proiettano dati veri e aggiornati.",
      difficulty: 3,
      time: "Un fine settimana",
      cost: 30,
      price: "49–69 €",
      tools: ["Saldatore a stagno", "Taglierino e righello", "Stampante 3D o scatola di cartone rigido", "Computer con Arduino IDE"],
      bom: [
        { item: "ESP32 con Wi-Fi", cost: "8 €" },
        { item: "Modulo proiettore LED con lente o torcia tascabile smontata", cost: "6 €" },
        { item: "Display OLED 0,96 pollici", cost: "5 €" },
        { item: "Modulo LED caldo con resistenze", cost: "3 €" },
        { item: "Speaker piccolo", cost: "2 €" },
        { item: "Base stampata in 3D o scatola rigida", cost: "4 €" },
        { item: "Cavo USB-C", cost: "2 €" }
      ],
      steps: [
        "Costruisci la scatola: da un lato il display OLED, dall'altro la lente. La distanza tra i due decide la dimensione dell'immagine sul soffitto.",
        "Collega l'ESP32 al Wi-Fi e sincronizza l'ora da Internet; mostra ora e conto alla rovescia sul display.",
        "Metti il LED caldo dietro il display con un diffusore, così la luce illumina la stanza e non abbaglia.",
        "Programma lo speaker: un bip dolce quando mancano 5 minuti alla sveglia, senza suonerie forti.",
        "Fai una prova al buio e regola la messa a fuoco della lente; se l'immagine è sfocata, avvicina o allontana il display.",
        "Metti un sensore di luce: la proiezione si accende solo quando la stanza è buia."
      ],
      why: [
        "Chi si addormenta con il telefono in mano controlla l'ora di continuo: una proiezione sul soffitto evita lo schermo.",
        "I bambini piccoli non sanno leggere l'ora: un conto alla rovescia proiettato è più semplice.",
        "Il brevetto è scaduto, ma la sua famiglia va controllata: c'è un membro ancora attivo."
      ],
      safety: "Non puntare mai il fascio di luce verso gli occhi. Usa LED a bassa potenza e un trasformatore USB-C certificato a 5 V. Il brevetto US 7,832,917 B2 è scaduto, ma un membro della stessa famiglia (US 8,128,274 B2) risulta ancora attivo su Google Patents: per un prodotto commerciale progetta una soluzione diversa o fatti aiutare da un esperto."
    }
  },
  {
    id: "lampada-respiro",
    number: "US 6,658,577 B2",
    url: "https://patents.google.com/patent/US6658577B2/en",
    titleOriginal: "Breathing status LED indicator",
    titleIt: "Indicatore di stato a LED con effetto respiro",
    category: "luci",
    filed: "1999-06-14",
    granted: "2003-12-02",
    expiredOn: "2019-06-14",
    termEnd: "2019-06-14",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Brian Q. Huppi, Christopher J. Stringer, Jory Bell, Christopher L. Capener",
    assignee: "Apple Inc. (originariamente Apple Computer)",
    patentText: "Il brevetto descrive un LED di stato che si accende con impulsi a larghezza modulata (PWM). L'intensità della luce cambia seguendo una sinusoide e imita il ritmo del respiro. Era pensato per la spia di standby dei portatili.",
    tags: ["lampada", "LED", "PWM", "respiro", "scrivania", "studio", "sensore", "rumore"],
    idea: {
      name: "Lampada Respiro",
      tagline: "Lampada da scrivania che «respira»: la luce pulsa piano e cambia ritmo in base al rumore della stanza.",
      pitch: "Una lampada con un LED che si accende e si spegne piano, come un respiro. Un piccolo microfono misura il rumore: se la stanza è rumorosa, il respiro accelera e ti ricorda di staccare.",
      twist: "Il brevetto Apple del 2003 usava un LED pilotato a PWM per simulare il respiro della modalità riposo dei portatili. Oggi quello stesso effetto diventa il cuore di una lampada da studio che segnala il rumore in modo gentile.",
      difficulty: 1,
      time: "Un pomeriggio",
      cost: 21,
      price: "39–49 €",
      tools: ["Saldatore a stagno", "Colla a caldo", "Stampante 3D o vasetto di vetro", "Computer con Arduino IDE"],
      bom: [
        { item: "ESP32-C3", cost: "6 €" },
        { item: "Microfono MAX4466 o sensore di rumore", cost: "5 €" },
        { item: "Striscia LED o LED bianco caldo", cost: "4 €" },
        { item: "Diffusore in 3D o vasetto di vetro", cost: "3 €" },
        { item: "Cavo USB-C e alimentatore 5 V", cost: "3 €" }
      ],
      steps: [
        "Collega il LED a un pin PWM della scheda e scrivi la funzione respiro: la luminosità segue una sinusoide con periodo di 4 secondi.",
        "Collega il microfono e misura ogni secondo il livello medio del rumore.",
        "Imposta tre ritmi: calmo (periodo 5 s) sotto 45 dB, normale a 2,5 s, svelto a 1,5 s sopra 65 dB. La luce resta sempre calda e mai lampeggiante.",
        "Metti il LED nel diffusore o nel vasetto di vetro, così la luce è morbida e uniforme.",
        "Aggiungi un pulsante per portare la luce al massimo per 30 minuti.",
        "Prova in una stanza silenziosa e con la TV accesa: il ritmo deve cambiare in modo evidente ma non fastidioso."
      ],
      why: [
        "Studiare o lavorare in ambienti troppo rumorosi stanca; un segnale visivo gentile aiuta a fare una pausa.",
        "Le lampade «respiranti» sono di moda e il brevetto Apple è ormai nel pubblico dominio.",
        "Costa poco e si può usare anche come luce notturna per chi ha bisogno di una luce ritmica."
      ],
      safety: "Alimenta tutto a 5 V con un alimentatore certificato; nessuna parte in tensione a vista. Il microfono misura solo il volume, non registra né trasmette la voce: scrivilo chiaramente sulla confezione. Il sensore non è un fonometro certificato: non usarlo per misurare il rumore nei luoghi di lavoro."
    }
  }
];
