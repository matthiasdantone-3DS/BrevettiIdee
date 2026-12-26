// Dati condivisi dell'app: brevetti, categorie, moduli del Laboratorio, destinatari, info sito.
import { PATENTS_1 } from "./patents-1.js";
import { PATENTS_2 } from "./patents-2.js";
import { PATENTS_3 } from "./patents-3.js";
import { PATENTS_4 } from "./patents-4.js";

export const PATENTS = [...PATENTS_1, ...PATENTS_2, ...PATENTS_3, ...PATENTS_4];

export const CATEGORIES = [
  { id: "tutte", label: "Tutte" },
  { id: "casa", label: "Casa" },
  { id: "salute", label: "Salute" },
  { id: "animali", label: "Animali" },
  { id: "officina", label: "Officina" },
  { id: "mobilita", label: "Mobilità" },
  { id: "giardino", label: "Giardino" },
  { id: "luci", label: "Luci" }
];

export const SITE = {
  name: "BrevettiIdee",
  repo: "https://github.com/MatthiasDantone-3DS/BrevettiIdee",
  pages: "https://matthiasdantone-3DS.github.io/BrevettiIdee/",
  author: "Matthias Dantone",
  school: "Istituto Tecnico Buonarroti, Trento",
  verified: "dicembre 2026"
};

// Moduli moderni che si possono aggiungere a un brevetto nel Laboratorio dei mix.
export const LAB_MODULES = [
  {
    id: "app", label: "App e telefono", icon: "phone", suffix: "Connesso",
    gain: "si collega al telefono e manda una notifica",
    power: "Si collega al telefono e manda una notifica quando succede qualcosa.",
    step: "Aggiungi una scheda ESP32 con Wi-Fi, collegalo al sensore e pubblica una piccola pagina web (oppure usa un servizio di notifiche gratuito) per ricevere gli avvisi sul telefono.",
    bom: [{ item: "Scheda ESP32 con Wi-Fi", cost: "8 €" }, { item: "Cavo USB e alimentatore", cost: "4 €" }]
  },
  {
    id: "sensor", label: "Sensore di presenza", icon: "sensor", suffix: "Automatico",
    gain: "si accende da solo quando qualcuno si avvicina",
    power: "Si accende da solo quando qualcuno si avvicina.",
    step: "Collega un sensore PIR (o un accelerometro) alla scheda e imposta nella programmazione l'avvio automatico.",
    bom: [{ item: "Sensore PIR o accelerometro", cost: "3 €" }]
  },
  {
    id: "camera", label: "Fotocamera", icon: "camera", suffix: "Occhio",
    gain: "scatta una foto quando succede qualcosa",
    power: "Scatta una foto quando succede qualcosa e la salva per te.",
    step: "Monta una fotocamera (per esempio una ESP32-CAM), puntala solo sull'area del prodotto e salva le foto su una scheda microSD.",
    bom: [{ item: "Modulo fotocamera ESP32-CAM", cost: "12 €" }, { item: "Scheda microSD da 8 GB", cost: "5 €" }]
  },
  {
    id: "led", label: "Luce LED", icon: "bulb", suffix: "Luminoso",
    gain: "segnala lo stato con una luce",
    power: "Segnala lo stato con una luce che si vede da lontano.",
    step: "Aggiungi una striscia o un anello LED e pilotato con un transistor o un pin PWM: acceso, lampeggio o respiro.",
    bom: [{ item: "Striscia o anello LED 5 V", cost: "5 €" }, { item: "Transistor, resistenze e filo", cost: "2 €" }]
  },
  {
    id: "buzzer", label: "Suono e avviso", icon: "speaker", suffix: "Sonoro",
    gain: "avvisa con un suono o una vibrazione",
    power: "Avvisa con un suono o una vibrazione, anche senza guardare.",
    step: "Aggiungi un cicalino attivo (o un motorino vibrante) e fagli emettere due beep brevi all'evento.",
    bom: [{ item: "Cicalino attivo 5 V", cost: "2 €" }]
  },
  {
    id: "solar", label: "Pannello solare", icon: "sun", suffix: "Solare",
    gain: "funziona a energia solare",
    power: "Funziona a energia solare, senza presa elettrica.",
    step: "Collega un pannellino solare 5 V a un modulo di ricarica con batteria al litio e protezione.",
    bom: [{ item: "Pannellino solare 5 V, 2–6 W", cost: "12 €" }, { item: "Modulo di ricarica con batteria 18650", cost: "8 €" }]
  },
  {
    id: "usbc", label: "Ricarica USB-C", icon: "battery", suffix: "Portatile",
    gain: "si ricarica con un normale cavo USB-C",
    power: "Si ricarica con un normale cavo USB-C, come il telefono.",
    step: "Usa una batteria ricaricabile con porta USB-C e un interruttore generale per spegnere tutto quando non serve.",
    bom: [{ item: "Batteria ricaricabile USB-C (power bank o 18650)", cost: "9 €" }]
  },
  {
    id: "display", label: "Piccolo display", icon: "monitor", suffix: "Schermo",
    gain: "mostra i dati su un piccolo schermo",
    power: "Mostra i dati su un piccolo schermo OLED.",
    step: "Collega un display OLED I2C e mostra lo stato, l'ora o il conteggio in due righe.",
    bom: [{ item: "Display OLED 0,96 pollici I2C", cost: "5 €" }]
  },
  {
    id: "energy", label: "Risparmio energetico", icon: "moon", suffix: "Eco",
    gain: "resta in stand-by per settimane",
    power: "Resta in stand-by per settimane con un consumo minimo.",
    step: "Aggiungi il deep sleep alla scheda e un pulsante di risveglio: il prodotto consuma solo quando lavora.",
    bom: [{ item: "Interruttore e resistenze di pull-up", cost: "2 €" }]
  },
  {
    id: "easy", label: "Uso facile", icon: "person", suffix: "Facile",
    gain: "è facile da usare anche per chi ha poca manualità",
    power: "È facile da usare anche per chi ha poca manualità o la vista debole.",
    step: "Ingrandisci i pulsanti, usa colori ad alto contrasto e aggiungi un'etichetta con istruzioni in italiano.",
    bom: [{ item: "Pulsante grande e adesivi ad alto contrasto", cost: "3 €" }]
  }
];

export const TARGETS = [
  { id: "casa", label: "Casa", adj: "per la casa", why: "In casa serve poco spazio e l'installazione non deve richiedere un elettricista." },
  { id: "anziani", label: "Anziani", adj: "per gli anziani", why: "Molti anziani vivono soli e usano il telefono per sentire i familiari: un avviso semplice fa la differenza." },
  { id: "bambini", label: "Bambini", adj: "per i bambini", why: "I genitori cercano oggetti sicuri, semplici e senza abbonamenti mensili." },
  { id: "animali", label: "Animali domestici", adj: "per gli animali", why: "Sempre più famiglie hanno un cane o un gatto e vogliono tenerli attivi anche quando sono fuori." },
  { id: "bici", label: "Bici e mobilità", adj: "per la bici", why: "La mobilità dolce cresce in città e la sicurezza sulla strada è il primo bisogno." },
  { id: "auto", label: "Auto e officina", adj: "per l'auto", why: "Chi ha un'auto o una moto cerca attrezzi comodi che risolvano un problema in pochi secondi." },
  { id: "ufficio", label: "Studio e ufficio", adj: "per lo studio", why: "Studenti e uffici passano molte ore alla scrivania e apprezzano oggetti utili e silenziosi." }
];
