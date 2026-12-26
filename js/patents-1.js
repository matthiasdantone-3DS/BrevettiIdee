// Brevetti 1-3: animali, casa/sicurezza.
export const PATENTS_1 = [
  {
    id: "caccia-laser",
    number: "US 5,443,036 A",
    url: "https://patents.google.com/patent/US5443036A/en",
    titleOriginal: "Method of exercising a cat",
    titleIt: "Metodo per far muovere il gatto",
    category: "animali",
    filed: "1993-11-02",
    granted: "1995-08-22",
    expiredOn: "2007-08-22",
    termEnd: "2013-11-02",
    expiryReason: "Mancato pagamento dei rinnovi",
    statusEn: "Expired - Fee Related",
    inventors: "Kevin T. Amiss, Martin H. Abbott",
    assignee: "Inventori privati",
    patentText: "Il brevetto descrive un laser portatile che proietta un puntino luminoso su una superficie opaca, vicino al gatto. Muovendo il laser in modo irregolare, il gatto insegue la luce e fa esercizio. Il brevetto copre il metodo: luce laser visibile, movimento imprevedibile e una superficie chiara su cui farla ballare.",
    tags: ["gatto", "laser", "gioco", "animale", "automatico"],
    idea: {
      name: "FaroGatto",
      tagline: "Caccia al laser automatica per gatti, controllata dal telefono.",
      pitch: "Un robot da tavolo che accende un laser e lo fa ballare in modo imprevedibile. Il gatto gioca da solo; tu accendi, scegli la durata e vai via.",
      twist: "Nel 1995 il laser doveva muoverlo una mano umana. Oggi due servomotori, un laser di classe 1 e un modulo Wi-Fi fanno partire dieci minuti di caccia automatica, con timer e spegnimento di sicurezza.",
      difficulty: 2,
      time: "Un fine settimana",
      cost: 28,
      price: "49–69 €",
      tools: ["Cacciavite a croce", "Saldatore a stagno", "Taglierino e colla a caldo", "Computer con Arduino IDE"],
      bom: [
        { item: "ESP32-C3 con Wi-Fi", cost: "8 €" },
        { item: "2 servomotori SG90", cost: "6 €" },
        { item: "Modulo laser rosso a bassa potenza (classe 1 o 2)", cost: "4 €" },
        { item: "Power bank 5 V oppure 2 batterie 18650 con protezione", cost: "8 €" },
        { item: "Scatola di legno o custodia stampata in 3D", cost: "5 €" },
        { item: "Viti, filo e nastro biadesivo", cost: "2 €" }
      ],
      steps: [
        "Fissa i due servomotori alla base: uno ruota in orizzontale, l'altro inclina il laser in verticale.",
        "Collega il laser al secondo servo con una staffetta di plastica e puntalo verso il basso, così il fascio resta sul pavimento.",
        "Collega servomotori e laser alla ESP32 e alimenta tutto a 5 V dal power bank.",
        "Scrivi il programma: per 10 minuti il puntino si muove a scatti casuali, con pause e cambi di velocità; poi il laser si spegne da solo.",
        "Aggiungi un pulsante grande e una pagina web semplice con il timer. Chiudi tutto in una scatola.",
        "Prova prima senza il gatto: controlla che il puntino non esca dal pavimento e non arrivi all'altezza degli occhi."
      ],
      why: [
        "Il laser per gatti funziona, ma richiede la mano di una persona: chi torna tardi dal lavoro non ha voglia di puntarlo.",
        "I gatti restano soli molte ore e hanno bisogno di muoversi; dieci minuti di gioco automatico al giorno sono un bisogno reale.",
        "La parte elettronica costa meno di 30 € e la pagina web è gratuita: niente abbonamento."
      ],
      safety: "Usa solo un laser di classe 1 o 2, con potenza massima 1 mW. Non usare mai laser da 5 mW o più: possono danneggiare gli occhi. Puntalo verso il pavimento e chiudilo in una custodia. Metti uno spegnimento automatico dopo 10 minuti. Non puntare mai il fascio verso persone o animali."
    }
  },
  {
    id: "posta-smart",
    number: "US 8,655,795 B1",
    url: "https://patents.google.com/patent/US8655795B1/en",
    titleOriginal: "System and method for establishing geographical communication and predicting mail delivery using mailbox-mounted devices",
    titleIt: "Sistema e metodo per comunicare e prevedere la consegna della posta con dispositivi montati sulla cassetta",
    category: "casa",
    filed: "2013-07-30",
    granted: "2014-02-18",
    expiredOn: "2018-02-18",
    termEnd: "2033-07-30",
    expiryReason: "Mancato pagamento dei rinnovi",
    statusEn: "Expired - Fee Related",
    inventors: "Dmitriy Kolchin",
    assignee: "ZiK Inc.",
    patentText: "Il brevetto descrive dispositivi montati sulla cassetta della posta che rilevano da soli la consegna, usando accelerometri, fotocamere e magnetometri. Il dispositivo manda la segnalazione a un telefono o a un computer. Il sistema può anche stimare il percorso del postino e avvisare i vicini.",
    tags: ["cassetta della posta", "lettere", "pacchi", "telecamera", "notifica", "telefono", "kit"],
    idea: {
      name: "Posta Smart",
      tagline: "Un kit per la cassetta della posta: quando arriva la posta, il telefono ti avvisa e vedi chi l'ha lasciata.",
      pitch: "Un scatolino da fissare dentro la cassetta della posta. Quando lo sportello si apre o arriva un pacco, il telefono suona e mostra una foto.",
      twist: "Il brevetto del 2014 descriveva una cassetta con accelerometro, magnete e telecamera che manda la segnalazione a un dispositivo elettronico. Oggi lo costruisci con una ESP32-CAM da 12 €, un sensore magnetico da 2 € e un servizio di notifica gratuito.",
      difficulty: 2,
      time: "Mezza giornata",
      cost: 36,
      price: "69–89 €",
      tools: ["Cacciavite e trapano piccolo", "Saldatore a stagno", "Computer con Arduino IDE", "Metro e matita"],
      bom: [
        { item: "ESP32-CAM con fotocamera", cost: "12 €" },
        { item: "Sensore magnetico reed o sensore hall", cost: "2 €" },
        { item: "Power bank 10.000 mAh oppure batteria 18650 con pannellino solare 5 V", cost: "12 €" },
        { item: "Custodia IP65 da esterno", cost: "5 €" },
        { item: "Cavo USB-C", cost: "3 €" },
        { item: "Nastro biadesivo e fascette", cost: "2 €" }
      ],
      steps: [
        "Fissa il sensore magnetico sullo sportello e la calamita sul telaio: quando lo sportello si apre, il sensore cambia stato.",
        "Collega il sensore a un pin della ESP32-CAM e la fotocamera al modulo. Metti tutto nella custodia IP65, con un foro per l'obiettivo.",
        "Programma la scheda: dopo 3 secondi dall'apertura scatta una foto e la invia a un servizio di notifiche gratuito, per esempio un bot Telegram creato da te.",
        "Metti la scheda in deep sleep e svegliala solo con il sensore: la batteria dura settimane.",
        "Fissa la custodia all'interno dello sportello con biadesivo e fascette. Nessun cavo esce dalla cassetta.",
        "Prova con la cassetta vuota: apri, chiudi e controlla sul telefono che la notifica arrivi in meno di 10 secondi."
      ],
      why: [
        "Lo shopping online porta pacchi quasi ogni giorno e il dubbio «è arrivato?» è quotidiano.",
        "I prodotti simili in commercio costano 150–250 € e spesso richiedono un abbonamento.",
        "Il kit è utile anche per chi non può scendere spesso a controllare la cassetta."
      ],
      safety: "La cassetta è esposta a pioggia e a ladri: usa una custodia IP65, viti a prova di manomissione e nessun dato personale salvato nella scheda. Inquadra solo l'interno della cassetta, non la strada o la casa dei vicini: metti un adesivo che avvisa della fotocamera. Avvisa il postino con un biglietto e rispetta le regole del condominio."
    }
  },
  {
    id: "posta-sicura",
    number: "US 6,987,452 B2",
    url: "https://patents.google.com/patent/US6987452B2/en",
    titleOriginal: "iBOX with home delivery auto-receipt system",
    titleIt: "iBOX, cassetta della posta multifunzione con ricevuta automatica per le consegne a domicilio",
    category: "casa",
    filed: "2003-11-13",
    granted: "2006-01-17",
    expiredOn: "2010-01-17",
    termEnd: "2024-01-10",
    expiryReason: "Mancato pagamento dei rinnovi",
    statusEn: "Expired - Fee Related",
    inventors: "Sunney Yang",
    assignee: "Inventore privato",
    patentText: "iBOX è una cassetta della posta intelligente con più scomparti. Ha una telecamera, una tastiera programmabile, LED che indicano se uno scomparto è occupato e un collegamento a Internet. Serve per consegne che richiedono la firma: il corriere deposita il pacco in uno scomparto con codice e l'utente riceve un avviso sul telefono.",
    tags: ["cassetta della posta", "pacco", "corriere", "serratura", "codice", "telecamera", "LED", "sicurezza"],
    idea: {
      name: "Box Consegna",
      tagline: "Cassetta portapacchi con codice monouso: il corriere deposita il pacco e tu ricevi foto e avviso.",
      pitch: "Una cassetta robusta con sportello a codice che apri da remoto. Il corriere digita il PIN che gli mandi, lascia il pacco e tu vedi tutto sul telefono.",
      twist: "Il brevetto iBOX del 2006 immaginava una cassetta con telecamera, tastiera e avviso via Internet. Oggi una serratura elettrica, una tastiera numerica e una ESP32-CAM permettono di costruire un box per pacchi con codice di apertura usa e getta.",
      difficulty: 3,
      time: "2–3 fine settimana",
      cost: 88,
      price: "199–299 €",
      tools: ["Trapano e avvitatore", "Seghetto o taglierino robusto", "Saldatore a stagno", "Computer con Arduino IDE"],
      bom: [
        { item: "Cassetta di plastica robusta o box portapacchi", cost: "22 €" },
        { item: "Serratura elettrica a 12 V", cost: "15 €" },
        { item: "Tastiera numerica o lettore NFC", cost: "12 €" },
        { item: "ESP32-CAM", cost: "12 €" },
        { item: "Batteria 12 V con riduttore 5 V e pannellino solare", cost: "18 €" },
        { item: "4 LED di stato e cicalino", cost: "3 €" },
        { item: "Guarnizione, viti e serratura manuale di emergenza", cost: "6 €" }
      ],
      steps: [
        "Prepara la cassetta: fai un'apertura per il pacco, monta lo sportello con cerniere e una guarnizione per la pioggia.",
        "Installa la serratura elettrica e collega una serratura manuale di emergenza: deve aprirsi con la chiave se la batteria si scarica.",
        "Collega tastiera, serratura, LED e ESP32-CAM. Programmala per accettare un PIN monouso e per inviare una foto a ogni apertura.",
        "Alimenta con batteria 12 V e pannellino solare; metti l'elettronica in una scatola stagno.",
        "Crea una pagina web semplice: generi il PIN, lo mandi al corriere, vedi lo stato dei LED (libero o occupato) e la foto dell'ultimo ritiro.",
        "Prova con acqua e con un corriere amico: apri, deposita, chiudi, riapri."
      ],
      why: [
        "Sempre più persone comprano online e non sono a casa di giorno: i box per pacchi sono un mercato in crescita.",
        "I modelli commerciali costano 300–500 € e funzionano solo con abbonamento.",
        "Il brevetto descrive anche il controllo dell'occupazione con sensori e LED: è un'idea già pensata e ora libera."
      ],
      safety: "La serratura deve aprirsi con la chiave in caso di emergenza e non deve mai bloccare un bambino dentro. Non usarla per oggetti di valore. Chiedi al condominio prima di montarla e metti un cartello di videosorveglianza. Proteggi le batterie dal caldo."
    }
  }
];
