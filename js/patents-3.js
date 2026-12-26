// Brevetti 7-9: animali, mobilità, giardino.
export const PATENTS_3 = [
  {
    id: "penna-insegui",
    number: "US 6,892,675 B1",
    url: "https://patents.google.com/patent/US6892675B1/en",
    titleOriginal: "Cat toy",
    titleIt: "Gioco per gatti",
    category: "animali",
    filed: "2004-03-16",
    granted: "2005-05-17",
    expiredOn: "2024-04-12",
    termEnd: "2024-04-12",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Paul H. Comerford",
    assignee: "PetWise Inc.",
    patentText: "Il brevetto descrive un gioco per gatti con una base, un motore elettrico e un braccio girevole. All'estremità del braccio pende un oggetto attaccato a un filo, che si muove in modo irregolare per attirare il gatto. Il circuito può avere un sensore che accende il motore quando l'animale si avvicina.",
    tags: ["gatto", "gioco", "motore", "sensore", "piume", "automatico"],
    idea: {
      name: "Penna Insegui",
      tagline: "Gioco motorizzato con bacchette e piume: si accende quando il gatto si avvicina.",
      pitch: "Una base con un braccio girevole e una piuma che gira a scatti irregolari. Un sensore capisce quando il gatto arriva e accende il gioco da solo.",
      twist: "Il brevetto del 2005 usava un motore, una bacchetta e un sensore di presenza. Oggi un servo, un sensore PIR da 2 € e una scheda programmabile lo rendono silenzioso e sicuro per il gatto.",
      difficulty: 2,
      time: "Un pomeriggio",
      cost: 25,
      price: "39–55 €",
      tools: ["Saldatore a stagno", "Cacciavite", "Colla a caldo", "Computer con Arduino IDE"],
      bom: [
        { item: "Motorino 5 V con riduttore", cost: "6 €" },
        { item: "Sensore PIR", cost: "2 €" },
        { item: "Microcontrollore ESP32 o Arduino Nano", cost: "6 €" },
        { item: "Batteria o power bank", cost: "4 €" },
        { item: "Asta in legno leggero, piume e corda", cost: "3 €" },
        { item: "Base stampata in 3D o scatola di legno", cost: "3 €" },
        { item: "Filo e nastro", cost: "1 €" }
      ],
      steps: [
        "Assembla la base con il motorino: il perno ruota in orizzontale e regge un braccio di 25–30 cm.",
        "Attacca all'estremità del braccio una corda con piume e un sonaglio: l'oggetto deve essere leggero e senza parti staccabili.",
        "Collega il sensore PIR e la scheda: se il gatto entra nel raggio di 2 metri, il motore parte per 5 minuti.",
        "Programma velocità e pause casuali. Dopo 10 minuti di attività, spegni tutto per 20 minuti.",
        "Fissa la base al pavimento con un peso antiscivolo, così il gatto non la rovescia.",
        "Prova prima a vuoto: controlla che la corda non possa avvolgersi intorno al collo del gatto."
      ],
      why: [
        "Il gioco motorizzato tiene il gatto attivo anche quando nessuno è in casa.",
        "Il sensore di presenza evita che il motore resti acceso a vuoto e consumi batteria.",
        "Il brevetto descrive già il movimento irregolare e il rilevamento dell'animale: la parte difficile è pensata."
      ],
      safety: "Niente parti piccole che si staccano e niente corde lasciate in giro: il gatto non deve restare impigliato. Usa materiali atossici e lava le piume prima dell'uso. Spegni il gioco quando non ci sei e non lasciarlo acceso di notte."
    }
  },
  {
    id: "stop-bici",
    number: "US 8,770,808 B1",
    url: "https://patents.google.com/patent/US8770808B1/en",
    titleOriginal: "Bicycle tail light",
    titleIt: "Luce posteriore per bicicletta",
    category: "mobilita",
    filed: "2011-04-15",
    granted: "2014-07-08",
    expiredOn: "2026-07-08",
    termEnd: "2032-06-14",
    expiryReason: "Mancato pagamento dei rinnovi",
    statusEn: "Expired - Fee Related",
    inventors: "Damon Campbell, Roxanne Lo, Christopher McCaslin, Doug Foss, Daniel T. Emerson",
    assignee: "SeeScan, Inc. (originariamente Light & Motion Industries)",
    patentText: "Il brevetto descrive una luce posteriore per bici con LED e batteria in un unico guscio. Ha un supporto universale per portapacchi, telaio o zaino e si regola in inclinazione. Emette luce rossa dietro e luce ambra ai lati, per essere visto anche di fianco. La batteria si ricarica con una porta micro USB.",
    tags: ["bici", "bicicletta", "luce", "LED", "sicurezza", "strada", "notte", "USB"],
    idea: {
      name: "StopBici",
      tagline: "Luce posteriore per bici che diventa stop quando freni e accende luci laterali ambra.",
      pitch: "Una luce posteriore intelligente: un accelerometro capisce quando freni e accende uno stop più forte. Le luci laterali ambra aumentano la visibilità di notte.",
      twist: "Il brevetto del 2014 descriveva una luce posteriore a LED con visibilità oltre 180°, ricarica USB e supporto universale. Oggi aggiungiamo un accelerometro e una scheda programmabile per uno stop automatico.",
      difficulty: 2,
      time: "Un fine settimana",
      cost: 27,
      price: "49–69 €",
      tools: ["Saldatore a stagno", "Cacciavite piccolo", "Computer con Arduino IDE", "Colla a caldo"],
      bom: [
        { item: "ESP32-C3 o Arduino Nano", cost: "6 €" },
        { item: "Accelerometro MPU-6050", cost: "3 €" },
        { item: "Striscia LED rossa e 2 LED ambra", cost: "5 €" },
        { item: "Batteria 18650 con modulo di ricarica USB-C", cost: "7 €" },
        { item: "Custodia stampata in 3D o scatola stagno", cost: "4 €" },
        { item: "Sensore di luce (facoltativo)", cost: "2 €" }
      ],
      steps: [
        "Monta i LED in una custodia con la parte rossa verso dietro e due finestrelle ambra ai lati.",
        "Collega l'accelerometro e la scheda. Programma la lettura dell'accelerazione: una frenata decisa accende lo stop per 2 secondi.",
        "Aggiungi il sensore di luce: la luce si accende da sola al buio e si spegne di giorno.",
        "Alimenta con la batteria 18650 e il modulo USB-C; metti un interruttore generale.",
        "Fissa la luce al reggisella o al portapacchi con la staffa, inclinata verso l'alto.",
        "Prova in cortile: pedala, frena e controlla che lo stop si accenda solo quando freni davvero; poi puliscila con uno straccio bagnato."
      ],
      why: [
        "Le luci posteriori normali non segnalano la frenata: chi segue in auto vede solo un puntino rosso.",
        "La luce laterale rende visibili agli incroci, il punto più pericoloso per chi va in bici.",
        "Il brevetto è libero e descrive già la visibilità oltre 180° e la ricarica USB: la base è pronta."
      ],
      safety: "Rispetta il Codice della strada: luce bianca davanti, rossa dietro e catarifrangenti installati. Non coprire il catarifrangente originale. La luce non sostituisce casco e giubbotto rilettente. Testa la tenuta all'acqua prima di usarla su strada e non guardare mai direttamente i LED."
    }
  },
  {
    id: "ombrello-luce",
    number: "US 6,612,713 B1",
    url: "https://patents.google.com/patent/US6612713B1/en",
    titleOriginal: "Umbrella apparatus",
    titleIt: "Ombrellone con impianto di illuminazione",
    category: "giardino",
    filed: "2002-02-07",
    granted: "2003-09-02",
    expiredOn: "2022-02-07",
    termEnd: "2022-02-07",
    expiryReason: "Fine naturale della durata",
    statusEn: "Expired - Lifetime",
    inventors: "Gregory G. Kuelbs",
    assignee: "Lakesouth Holdings LLC (originariamente World Factory, Inc.)",
    patentText: "Il brevetto descrive un ombrellone da giardino con luci integrate sotto la tela, a LED o a tubi luminosi. L'ombrellone è modulare: luci, ventole, nebulizzatori e motorino di apertura si possono cambiare. Le luci illuminano il tavolo e l'area sotto l'ombrellone.",
    tags: ["ombrellone", "giardino", "LED", "solare", "terrazza", "luce", "estate"],
    idea: {
      name: "Ombrello Solare",
      tagline: "Ombrellone da giardino con striscia LED, pannello solare e presa USB per il telefono.",
      pitch: "Una striscia di LED sotto i costoloni dell'ombrellone si accende da sola al tramonto. Un pannellino solare ricarica una batteria e ti dà anche una presa USB.",
      twist: "Il brevetto del 2002 descriveva un ombrellone con luci integrate e moduli sostituibili. Oggi strisce LED a 12 V impermeabili, un pannellino solare economico e una batteria ricaricabile rendono tutto semplice e senza fili.",
      difficulty: 2,
      time: "Un fine settimana",
      cost: 75,
      price: "149–199 €",
      tools: ["Cacciavite", "Forbici e fascette", "Nastro isolante", "Metro"],
      bom: [
        { item: "Ombrellone da giardino con costoloni", cost: "30 €" },
        { item: "Striscia LED 12 V IP65", cost: "10 €" },
        { item: "Pannellino solare 5–6 W", cost: "15 €" },
        { item: "Batteria 12 V o power bank con ingresso solare", cost: "12 €" },
        { item: "Interruttore crepuscolare o sensore di luce", cost: "3 €" },
        { item: "Fascette, guaina termorestringente e silicone", cost: "5 €" }
      ],
      steps: [
        "Stendi la striscia LED lungo i costoloni, partendo dal centro verso l'esterno, e fissala con fascette piccole.",
        "Fai passare il cavo lungo l'asta e portalo alla base dentro una guaina.",
        "Collega la striscia al pannellino solare e alla batteria con il sensore di luce: quando scende il buio, le luci si accendono.",
        "Metti la batteria in una scatola stagno alla base; aggiungi una presa USB per caricare il telefono.",
        "Fissa il pannellino sulla parte alta dell'ombrellone, esposta al sole.",
        "Accendi e prova una sera: controlla che cavi e giunzioni siano protetti dall'acqua."
      ],
      why: [
        "Cena e serate in giardino sono più piacevoli con la luce giusta e senza prolunghe.",
        "Il pannello solare evita di forare il muro e di chiamare un elettricista.",
        "Il brevetto è libero e descrive l'idea di un ombrellone modulare con luci e accessori."
      ],
      safety: "Usa solo componenti a bassa tensione (5–12 V) e impermeabili IP65. Non collegare mai la striscia LED alla rete elettrica a 230 V. Metti un fusibile sul cavo della batteria e smonta tutto in caso di vento forte. Tieni i cavi lontani da bambini e animali."
    }
  }
];
