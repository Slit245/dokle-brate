// ==========================================
// 1. RUTE, USPUTNE STANICE I FORA-KOMENTARI
// ==========================================
const ROUTES = [
    {
        id: "zrna-suko",
        naziv: "Žrnovnica → AK Sukoišan",
        kratki: "Žrnovnica → Sukoišan",
        opis: "Korešnica · Stobreč · Sirobuja · Lovrinac · Split 3 · Gripe",
        startGram: "Žrnovnice",
        fallbackKm: 11.5,
        osrmWaypoints: [
            { lat: 43.5238, lng: 16.5575 },
            { lat: 43.5085, lng: 16.5065 },
            { lat: 43.5072, lng: 16.4675 },
            { lat: 43.5162, lng: 16.4435 }
        ],
        stanice: [
            { n: "Žrnovnica",   lokativ: "Žrnovnice",   lat: 43.5238, lng: 16.5575, poruka: "Nisi ni izaša iz mista — ajde po kavu pa ispočetka!" },
            { n: "Korešnica",   lokativ: "Korešnice",   lat: 43.5165, lng: 16.5415, poruka: "Tek si se spustia nizbrdo, a već stalo." },
            { n: "Stobreč",     lokativ: "Stobreča",    lat: 43.5068, lng: 16.5235, poruka: "Stani na kavu u Stobreču pa nastavi sutra." },
            { n: "Sirobuja",    lokativ: "Sirobuje",    lat: 43.5085, lng: 16.5065, poruka: "Zapelo na Sirobuji — taman kad si uša na magistralu." },
            { n: "Lovrinac",    lokativ: "Lovrinca",    lat: 43.5105, lng: 16.4910, poruka: "Stigao do Lovrinca — bar ti je mirno!" },
            { n: "Split 3",     lokativ: "Splita 3",    lat: 43.5072, lng: 16.4675, poruka: "Uhvatilo te crveno kod Prime 3, a cilj je bia blizu." },
            { n: "Gripe",       lokativ: "Gripa",       lat: 43.5082, lng: 16.4505, poruka: "Na korak od cilja! S Gripa do Sukoišana možeš i pješke." },
            { n: "AK Sukoišan", lokativ: "AK Sukoišan", lat: 43.5162, lng: 16.4435, poruka: "Svaka čast! Stigao si na AK Sukoišan prije reda vožnje!" }
        ]
    },
    {
        id: "stafilic-suko",
        naziv: "Kaštel Štafilić → AK Sukoišan",
        kratki: "K. Štafilić → Sukoišan",
        opis: "Kroz svih 7 Kaštela · Solin (Širina) · AK Sukoišan",
        startGram: "Kaštel Štafilića",
        fallbackKm: 20.0,
        osrmWaypoints: [
            { lat: 43.5510, lng: 16.3260 },
            { lat: 43.5540, lng: 16.3845 },
            { lat: 43.5385, lng: 16.4825 },
            { lat: 43.5162, lng: 16.4435 }
        ],
        stanice: [
            { n: "Kaštel Štafilić",   lokativ: "Kaštel Štafilića",  lat: 43.5510, lng: 16.3260, poruka: "Osta si u Štafiliću — 37-ica je prošla bez tebe." },
            { n: "Kaštel Novi",       lokativ: "Kaštel Novog",      lat: 43.5525, lng: 16.3340, poruka: "Jedva si maka iz Štafilića, tek je prvi Kaštel iza tebe." },
            { n: "Kaštel Stari",      lokativ: "Kaštel Starog",     lat: 43.5540, lng: 16.3480, poruka: "U Starom si — lipa riva, ali Split je još daleko." },
            { n: "Kaštel Lukšić",     lokativ: "Kaštel Lukšića",    lat: 43.5565, lng: 16.3660, poruka: "Na pola Kaštela si — taman kod dvorca Vitturi." },
            { n: "Kaštel Kambelovac", lokativ: "Kaštel Kambelovca", lat: 43.5540, lng: 16.3845, poruka: "Kambelovac! Proša si pola puta, al čeka te Širina." },
            { n: "Kaštel Gomilica",   lokativ: "Kaštel Gomilice",   lat: 43.5520, lng: 16.4015, poruka: "Gomilica — još malo pa izlaziš iz Kaštela." },
            { n: "Kaštel Sućurac",    lokativ: "Kaštel Sućurca",    lat: 43.5490, lng: 16.4280, poruka: "Doša si do Sućurca, Split ti već maše priko zaljeva." },
            { n: "Solin (Širina)",    lokativ: "Solina (Širina)",   lat: 43.5385, lng: 16.4825, poruka: "Klasika — zapelo na Širini u Solinu!" },
            { n: "AK Sukoišan",       lokativ: "AK Sukoišan",       lat: 43.5162, lng: 16.4435, poruka: "Proša si svih 7 Kaštela i Širinu bez zastoja!" }
        ]
    },
    {
        id: "omis-suko",
        naziv: "Omiš → AK Sukoišan",
        kratki: "Omiš → Sukoišan",
        opis: "Dugi Rat · Jesenice · Podstrana · Stobreč · Lovrinac · Split 3",
        startGram: "Omiša",
        fallbackKm: 25.0,
        osrmWaypoints: [
            { lat: 43.4440, lng: 16.6922 },
            { lat: 43.4842, lng: 16.5631 },
            { lat: 43.5085, lng: 16.5065 },
            { lat: 43.5162, lng: 16.4435 }
        ],
        stanice: [
            { n: "Omiš",        lokativ: "Omiša",       lat: 43.4440, lng: 16.6922, poruka: "Zapea si kraj Cetine — nisi ni proša most!" },
            { n: "Dugi Rat",    lokativ: "Dugog Rata",  lat: 43.4465, lng: 16.6435, poruka: "Tek Dugi Rat, a magistrala prema Splitu duga ko godina." },
            { n: "Jesenice",    lokativ: "Jesenica",    lat: 43.4638, lng: 16.6097, poruka: "U Jesenicama si — bar imaš pogled na Brač." },
            { n: "Podstrana",   lokativ: "Podstrane",   lat: 43.4842, lng: 16.5631, poruka: "Podstrana! Kolona liti ovdje stoji od zore." },
            { n: "Stobreč",     lokativ: "Stobreča",    lat: 43.5068, lng: 16.5235, poruka: "Skoro si u Splitu — stani na kavu u Stobreču." },
            { n: "Lovrinac",    lokativ: "Lovrinca",    lat: 43.5105, lng: 16.4910, poruka: "Lovrinac! Dobar đir iz Omiša, fali još par minuta." },
            { n: "Split 3",     lokativ: "Splita 3",    lat: 43.5072, lng: 16.4675, poruka: "Preša si skoro cilu magistralu i stao kod Prime 3!" },
            { n: "AK Sukoišan", lokativ: "AK Sukoišan", lat: 43.5162, lng: 16.4435, poruka: "Iz Omiša do Sukoišana bez zastoja u Podstrani — majstore!" }
        ]
    },
    {
        id: "trogir-suko",
        naziv: "Trogir → AK Sukoišan",
        kratki: "Trogir → Sukoišan",
        opis: "Resnik · Kaštel Štafilić · Stari · Kambelovac · Sućurac · Solin",
        startGram: "Trogira",
        fallbackKm: 28.0,
        osrmWaypoints: [
            { lat: 43.5170, lng: 16.2510 },
            { lat: 43.5510, lng: 16.3260 },
            { lat: 43.5385, lng: 16.4825 },
            { lat: 43.5162, lng: 16.4435 }
        ],
        stanice: [
            { n: "Trogir",            lokativ: "Trogira",           lat: 43.5170, lng: 16.2510, poruka: "Osta si na trogirskoj rivi — di ti je priša?" },
            { n: "Resnik",            lokativ: "Resnika",           lat: 43.5367, lng: 16.2999, poruka: "Doša si do aerodroma — možda lakše avionom nego busom." },
            { n: "Kaštel Štafilić",   lokativ: "Kaštel Štafilića",  lat: 43.5510, lng: 16.3260, poruka: "Tek ulaziš u Kaštela, imaš još vozit." },
            { n: "Kaštel Stari",      lokativ: "Kaštel Starog",     lat: 43.5540, lng: 16.3480, poruka: "U Kaštel Starom si — taman na pola puta." },
            { n: "Kaštel Kambelovac", lokativ: "Kaštel Kambelovca", lat: 43.5540, lng: 16.3845, poruka: "Kambelovac — lip tempo iz Trogira!" },
            { n: "Kaštel Sućurac",    lokativ: "Kaštel Sućurca",    lat: 43.5490, lng: 16.4280, poruka: "Sućurac! Još samo da preživiš Širinu." },
            { n: "Solin (Širina)",    lokativ: "Solina (Širina)",   lat: 43.5385, lng: 16.4825, poruka: "Stao na Širini — a već si mirisa Split!" },
            { n: "AK Sukoišan",       lokativ: "AK Sukoišan",       lat: 43.5162, lng: 16.4435, poruka: "Cila 37-ica od Trogira do Sukoišana u jednom dahu!" }
        ]
    },
    {
        id: "sinj-suko",
        naziv: "Sinj → AK Sukoišan",
        kratki: "Sinj → Sukoišan",
        opis: "Brnaze · Dicmo · Dugopolje · Klis · Solin (Širina) · Split",
        startGram: "Sinja",
        fallbackKm: 35.0,
        osrmWaypoints: [
            { lat: 43.7037, lng: 16.6394 },
            { lat: 43.6280, lng: 16.5894 },
            { lat: 43.5605, lng: 16.5245 },
            { lat: 43.5162, lng: 16.4435 }
        ],
        stanice: [
            { n: "Sinj",           lokativ: "Sinja",           lat: 43.7037, lng: 16.6394, poruka: "Nisi ni izaša iz Sinja — ajde po arambašiće pa opet!" },
            { n: "Brnaze",         lokativ: "Brnaza",          lat: 43.6790, lng: 16.6470, poruka: "Zapelo na rotoru u Brnazama!" },
            { n: "Dicmo",          lokativ: "Dicma",           lat: 43.6280, lng: 16.5894, poruka: "Dicmo! Bar si na pravcu prema moru." },
            { n: "Dugopolje",      lokativ: "Dugopolja",       lat: 43.5805, lng: 16.5990, poruka: "Dugopolje — već se spuštaš prema Splitu!" },
            { n: "Klis",           lokativ: "Klisa",           lat: 43.5605, lng: 16.5245, poruka: "S Kliške tvrđave vidiš cili Split, samo još mrvicu fali!" },
            { n: "Solin (Širina)", lokativ: "Solina (Širina)", lat: 43.5385, lng: 16.4825, poruka: "Spustia se s brda i zapelo na Širini — klasika!" },
            { n: "AK Sukoišan",    lokativ: "AK Sukoišan",     lat: 43.5162, lng: 16.4435, poruka: "U sridu! Iz Sinja do AK Sukoišan ko pravi alkar!" }
        ]
    }
];

// ==========================================
// 2. NASUMIČNI PROMETNI DOGAĐAJI (1x PO PARTIJI)
// ==========================================
const PROMETNI_DOGADAJI = [
    { tekst: "Zeleni val niz Poljičku!", deltaPostotak: 0.035, tip: "pos" },
    { tekst: "Prijatelj te pokupia usput autom!", deltaPostotak: 0.040, tip: "pos" },
    { tekst: "Bura u leđa — cesta potpuno prazna!", deltaPostotak: 0.030, tip: "pos" },
    { tekst: "Prometov bus stiga točno na sekundu!", deltaPostotak: 0.025, tip: "pos" },
    { tekst: "Gužva na Širini u Solinu — milimo u koloni!", deltaPostotak: -0.025, tip: "neg" },
    { tekst: "Uhvatilo te crveno na svakom semaforu!", deltaPostotak: -0.020, tip: "neg" },
    { tekst: "Radovi na D8 — vozi se jednim trakom!", deltaPostotak: -0.025, tip: "neg" },
    { tekst: "Bus ti pobjega ispred nosa!", deltaPostotak: -0.020, tip: "neg" }
];

// ==========================================
// 3. STILOVI KARTE (BEZ API KLJUČA — ESRI RELJEF / TAMNA / SATELIT + OZNAKE)
// ==========================================
const MAP_STYLES = [
    {
        id: "topo",
        label: "Reljef",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        options: { maxZoom: 18, attribution: "© Esri · OpenStreetMap" },
        routeBg: "#dc2626",
        routeCasing: "#ffffff",
        routeDone: "#147a3e"
    },
    {
        id: "dark",
        label: "Tamna",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        overlayUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        options: { maxZoom: 16, attribution: "© Esri · HERE · Garmin" },
        routeBg: "#f87171",
        routeCasing: "#1e293b",
        routeDone: "#22c55e"
    },
    {
        id: "sat",
        label: "Satelit",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        overlayUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        options: { maxZoom: 18, attribution: "© Esri · Maxar" },
        routeBg: "#ffffff",
        routeCasing: "#0f172a",
        routeDone: "#f5c518"
    }
];

// ==========================================
// 4. IKONE I PRIJEVOZ (7 RAZINA)
// ==========================================
const SLIKE_BAZA = {
    pjesice: "pjesice",
    nextbike: "nextbike",
    promet: "promet",
    ftours: "ftours",
    rimac: "rimac",
    spid: "spid",
    editin: "editin",
    krivo: null
};

const EKSTENZIJE = ["svg"]; // vektorske ikone (malim slovima zbog GitHub Pages)

const SVG_IKONE = {
    pjesice: `<svg viewBox="0 0 24 24" fill="#f5c518"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg>`,
    nextbike: `<svg viewBox="0 0 24 24" fill="#3b82f6"><path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z"/></svg>`,
    promet: `<svg viewBox="0 0 24 24" fill="#ef4444"><path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/></svg>`,
    ftours: `<svg viewBox="0 0 24 24" fill="#f5c518"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>`,
    rimac: `<svg viewBox="0 0 24 24" fill="#22c55e"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>`,
    spid: `<svg viewBox="0 0 24 24" fill="#3b82f6"><path d="M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.86a2 2 0 0 0 1.74-1 10 10 0 0 0-2.29-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z"/></svg>`,
    editin: `<svg viewBox="0 0 24 24" fill="#ef4444"><path d="M21 11c0-.55-.45-1-1-1h-2.56l-1.47-3.68c-.3-.75-1.02-1.25-1.83-1.29L13 5h-2l-1.14.03c-.81.04-1.53.54-1.83 1.29L6.56 10H4c-.55 0-1 .45-1 1v1h2.56l.44 1.1c.3.75 1.02 1.25 1.83 1.29L9 14.41V17H7v2h10v-2h-2v-2.59l1.17-.03c.81-.04 1.53-.54 1.83-1.29l.44-1.1H21v-1zM12 13c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>`,
    krivo: `<svg viewBox="0 0 24 24" fill="#ef4444"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`
};

const PRIJEVOZ_POSTOTCI = {
    pjesice:  { naziv: "Pješke",            postotak: 0.035, ikona: "pjesice",  oznaka: "Pješke",   rijetkost: "~40%" },
    nextbike: { naziv: "Nextbike",          postotak: 0.065, ikona: "nextbike", oznaka: "Nextbike", rijetkost: "~24%" },
    promet:   { naziv: "27-ma bus",         postotak: 0.095, ikona: "promet",   oznaka: "27-ma",    rijetkost: "~15%" },
    ftours:   { naziv: "Jadrolinija",       postotak: 0.125, ikona: "ftours",   oznaka: "Trajekt",  rijetkost: "~9%" },
    rimac:    { naziv: "Uber",              postotak: 0.155, ikona: "rimac",    oznaka: "Uber",     rijetkost: "~6%" },
    spid:     { naziv: "Gliser",            postotak: 0.190, ikona: "spid",     oznaka: "Gliser",   rijetkost: "~3%" },
    editin:   { naziv: "Krešina Hayabusa",  postotak: 0.240, ikona: "editin",   oznaka: "Hayabusa", rijetkost: "~1%" }
};

// ==========================================
// 5. PROŠIRENA BAZA PITANJA (58 KATEGORIJA)
// ==========================================
const svaPitanja = [
    {
        kategorija: "GEOGRAFIJA",
        dnevno: true,
        q: "Navedi državu Europske unije:",
        fact: "EU ima 27 država članica. Hrvatska je najmlađa članica (pristupila 1. srpnja 2013.), a Malta je površinom najmanja.",
        odgovori: {
            "hrvatska": "pjesice", "njemačka": "pjesice", "francuska": "pjesice", "italija": "pjesice",
            "španjolska": "nextbike", "austrija": "nextbike", "slovenija": "nextbike", "mađarska": "nextbike",
            "poljska": "promet", "grčka": "promet", "nizozemska": "promet", "belgija": "promet",
            "portugal": "ftours", "švedska": "ftours", "češka": "ftours", "rumunjska": "ftours",
            "irska": "rimac", "finska": "rimac", "danska": "rimac", "bugarska": "rimac",
            "slovačka": "spid", "litva": "spid", "cipar": "spid",
            "estonija": "editin", "latvija": "editin", "malta": "editin", "luksemburg": "editin"
        }
    },
    {
        kategorija: "ZNANOST",
        q: "Navedi planet Sunčevog sustava:",
        fact: "Sunčev sustav ima 8 planeta. Jupiter je najveći, Venera najtoplija, a Merkur najmanji i najbliži Suncu.",
        odgovori: {
            "zemlja": "pjesice", "mars": "pjesice",
            "jupiter": "nextbike", "saturn": "nextbike",
            "venera": "promet",
            "merkur": "ftours",
            "neptun": "rimac",
            "uran": "editin"
        }
    },
    {
        kategorija: "ŽIVOTINJE",
        q: "Navedi divlju životinju koja živi u Hrvatskoj:",
        fact: "Hrvatska je jedna od rijetkih europskih zemalja u kojima obitavaju sve tri velike zvijeri: medvjed, vuk i ris.",
        odgovori: {
            "medvjed": "pjesice", "vuk": "pjesice", "lisica": "pjesice", "zec": "pjesice",
            "jelen": "nextbike", "srna": "nextbike", "divlja svinja": "nextbike", "vepar": "nextbike",
            "ris": "promet", "jazavac": "promet", "vjeverica": "promet", "jež": "promet",
            "orao": "ftours", "sokol": "ftours", "dupin": "ftours", "delfin": "ftours", "sova": "ftours",
            "vidra": "rimac", "kuna": "rimac", "divokoza": "rimac", "poskok": "rimac",
            "čagalj": "spid", "šakal": "spid", "muflon": "spid", "bjeloglavi sup": "spid", "lasica": "spid",
            "čovječja ribica": "editin", "puh": "editin", "ćuk": "editin", "dabar": "editin", "sredozemna medvjedica": "editin"
        }
    },
    {
        kategorija: "KEMIJA",
        q: "Navedi kemijski element:",
        fact: "Periodni sustav ima 118 elemenata. Vodik je najzastupljeniji u svemiru, a u Zemljinoj atmosferi dominira dušik (78%).",
        odgovori: {
            "kisik": "pjesice", "vodik": "pjesice", "zlato": "pjesice", "željezo": "pjesice",
            "ugljik": "nextbike", "srebro": "nextbike", "dušik": "nextbike", "helij": "nextbike",
            "kalcij": "promet", "natrij": "promet", "bakar": "promet", "aluminij": "promet", "klor": "promet",
            "sumpor": "ftours", "magnezij": "ftours", "kalij": "ftours", "olovo": "ftours", "živa": "ftours",
            "cink": "rimac", "fosfor": "rimac", "silicij": "rimac", "uranij": "rimac", "uran": "rimac", "titanij": "rimac",
            "neon": "spid", "argon": "spid", "jod": "spid", "litij": "spid", "krom": "spid", "nikal": "spid", "platina": "spid",
            "volfram": "editin", "galij": "editin", "cezij": "editin", "bizmut": "editin", "kripton": "editin", "ksenon": "editin", "osmij": "editin", "radon": "editin"
        }
    },
    {
        kategorija: "KNJIŽEVNOST",
        q: "Navedi hrvatskog književnika ili književnicu:",
        fact: "Marko Marulić iz Splita nosi titulu oca hrvatske književnosti, a Miroslav Krleža najplodniji je autor 20. stoljeća.",
        odgovori: {
            "krleža": "pjesice", "miroslav krleža": "pjesice", "andrić": "pjesice", "ivo andrić": "pjesice", "marulić": "pjesice", "marko marulić": "pjesice",
            "šenoa": "nextbike", "august šenoa": "nextbike", "ivana brlić mažuranić": "nextbike", "gundulić": "nextbike", "ivan gundulić": "nextbike",
            "tin ujević": "promet", "ujević": "promet", "nazor": "promet", "vladimir nazor": "promet", "mažuranić": "promet", "ivan mažuranić": "promet", "matoš": "promet",
            "cesarić": "ftours", "dobriša cesarić": "ftours", "držić": "ftours", "marin držić": "ftours", "zagorka": "ftours", "marija jurić zagorka": "ftours",
            "tadijanović": "rimac", "vidrić": "rimac", "kranjčević": "rimac", "šimić": "rimac", "antun branko šimić": "rimac",
            "ranko marinković": "spid", "marinković": "spid", "slobodan novak": "spid", "vesna parun": "spid", "parun": "spid", "goran kovačić": "spid",
            "vladan desnica": "editin", "desnica": "editin", "janko polić kamov": "editin", "kamov": "editin", "petar zoranić": "editin", "hanibal lucić": "editin", "pavao pavličić": "editin"
        }
    },
    {
        kategorija: "KNJIŽEVNOST",
        q: "Navedi svjetskog književnika:",
        fact: "William Shakespeare napisao je 37 drama i 154 soneta, a Johann Wolfgang von Goethe proslavio se romanom Patnje mladog Werthera.",
        odgovori: {
            "shakespeare": "pjesice", "william shakespeare": "pjesice", "dostojevski": "pjesice", "rowling": "pjesice", "jk rowling": "pjesice",
            "tolstoj": "nextbike", "kafka": "nextbike", "franz kafka": "nextbike", "tolkien": "nextbike", "king": "nextbike", "stephen king": "nextbike",
            "orwell": "promet", "george orwell": "promet", "hemingway": "promet", "goethe": "promet", "agatha christie": "promet", "christie": "promet",
            "dante": "ftours", "homer": "ftours", "hugo": "ftours", "victor hugo": "ftours", "dickens": "ftours", "twain": "ftours", "mark twain": "ftours",
            "camus": "rimac", "albert camus": "rimac", "verne": "rimac", "jules verne": "rimac", "balzac": "rimac", "poe": "rimac", "edgar allan poe": "rimac",
            "cervantes": "spid", "jane austen": "spid", "austen": "spid", "flaubert": "spid", "čehov": "spid", "puškin": "spid", "wilde": "spid",
            "marquez": "editin", "borges": "editin", "hesse": "editin", "joyce": "editin", "boccaccio": "editin", "moliere": "editin", "petrarca": "editin", "sofoklo": "editin"
        }
    },
    {
        kategorija: "FILM",
        dnevno: true,
        q: "Navedi poznati svjetski film:",
        fact: "Avatar (2009.) i Avengers: Endgame najuspješniji su filmovi na kino-blagajnama u povijesti.",
        odgovori: {
            "titanic": "pjesice", "avatar": "pjesice", "harry potter": "pjesice", "kum": "pjesice", "godfather": "pjesice",
            "matrix": "nextbike", "star wars": "nextbike", "ratovi zvijezda": "nextbike", "shrek": "nextbike", "spiderman": "nextbike", "batman": "nextbike",
            "interstellar": "promet", "gladiator": "promet", "gladijator": "promet", "inception": "promet", "avengers": "promet", "gospodar prstenova": "promet", "lotr": "promet",
            "forrest gump": "ftours", "terminator": "ftours", "joker": "ftours", "rocky": "ftours", "sam u kući": "ftours", "home alone": "ftours",
            "fight club": "rimac", "pulp fiction": "rimac", "pakleni šund": "rimac", "scarface": "rimac", "vuk s wall streeta": "rimac", "oppenheimer": "rimac",
            "shawshank": "spid", "iskupljenje u shawshanku": "spid", "se7en": "spid", "goodfellas": "spid", "dredd": "spid", "jurassic park": "spid", "alien": "spid",
            "blade runner": "editin", "parasite": "editin", "parazit": "editin", "whiplash": "editin", "memento": "editin", "casablanca": "editin", "psiho": "editin", "taxi driver": "editin"
        }
    },
    {
        kategorija: "GLAZBA",
        dnevno: true,
        q: "Navedi stranog glazbenika ili bend:",
        fact: "The Beatles su najprodavaniji bend svih vremena, dok je Queenov nastup na Live Aidu 1985. jedan od najlegendarnijih koncerata u povijesti rocka.",
        odgovori: {
            "beatles": "pjesice", "the beatles": "pjesice", "queen": "pjesice", "michael jackson": "pjesice", "eminem": "pjesice", "taylor swift": "pjesice",
            "nirvana": "nextbike", "abba": "nextbike", "ac dc": "nextbike", "acdc": "nextbike", "metallica": "nextbike", "drake": "nextbike", "the weeknd": "nextbike", "weeknd": "nextbike",
            "madonna": "promet", "elvis": "promet", "elvis presley": "promet", "travis scott": "promet", "kanye west": "promet", "rihanna": "promet", "coldplay": "promet", "2pac": "promet", "tupac": "promet",
            "pink floyd": "ftours", "rolling stones": "ftours", "guns n roses": "ftours", "kendrick lamar": "ftours", "beyonce": "ftours", "adele": "ftours", "linkin park": "ftours",
            "led zeppelin": "rimac", "daft punk": "rimac", "red hot chili peppers": "rimac", "rhcp": "rimac", "david bowie": "rimac", "bowie": "rimac", "snoop dogg": "rimac", "50 cent": "rimac",
            "radiohead": "spid", "arctic monkeys": "spid", "bob marley": "spid", "iron maiden": "spid", "frank sinatra": "spid", "freddie dredd": "spid", "central cee": "spid",
            "gorillaz": "editin", "depeche mode": "editin", "the smiths": "editin", "tame impala": "editin", "fleetwood mac": "editin", "nemzz": "editin", "kraftwerk": "editin", "joy division": "editin"
        }
    },
    {
        kategorija: "LOKALNA GLAZBA",
        dnevno: true,
        q: "Navedi dalmatinskog ili splitskog glazbenika / grupu:",
        fact: "Split je dao niz velikana hrvatske glazbe — od Olivera Dragojevića i Miše Kovača do TBF-a, Dječaka i Vojka V.",
        odgovori: {
            "oliver": "pjesice", "oliver dragojević": "pjesice", "mišo kovač": "pjesice", "mišo": "pjesice", "gibonni": "pjesice", "severina": "pjesice",
            "thompson": "nextbike", "marko perković thompson": "nextbike", "petar grašo": "nextbike", "grašo": "nextbike", "dino dvornik": "nextbike", "jelena rozga": "nextbike", "rozga": "nextbike",
            "grše": "promet", "vojko v": "promet", "vojko": "promet", "tbf": "promet", "magazin": "promet", "doris dragović": "promet", "danijela martinović": "promet",
            "daleka obala": "ftours", "marijan ban": "ftours", "dječaci": "ftours", "vuco": "ftours", "siniša vuco": "ftours", "jasmin stavros": "ftours", "mladen grdović": "ftours", "grdović": "ftours",
            "matko i brane": "rimac", "klapa intrade": "rimac", "tomislav bralić": "rimac", "giuliano": "rimac", "tedi spalato": "rimac", "krešo bengalka": "rimac", "peki": "rimac",
            "meri cetinić": "spid", "vinko coce": "spid", "coce": "spid", "đavoli": "spid", "neno belan": "spid", "luka nižetić": "spid", "bore balboa": "spid", "žuvi": "spid",
            "toma bebić": "editin", "kuzma i shaka zulu": "editin", "valentino bošković": "editin", "mjesni odbor": "editin", "stillness": "editin", "diktatori": "editin", "vice vukov": "editin"
        }
    },
    {
        kategorija: "ŠPORT",
        dnevno: true,
        q: "Navedi poznatog sportaša ili sportašicu:",
        fact: "Usain Bolt drži svjetski rekord na 100 m (9,58 s), a Luka Modrić je 2018. prekinuo desetogodišnju dominaciju Messija i Ronalda za Zlatnu loptu.",
        odgovori: {
            "messi": "pjesice", "lionel messi": "pjesice", "ronaldo": "pjesice", "cristiano ronaldo": "pjesice", "modrić": "pjesice", "luka modrić": "pjesice", "đoković": "pjesice", "novak đoković": "pjesice",
            "jordan": "nextbike", "michael jordan": "nextbike", "lebron": "nextbike", "lebron james": "nextbike", "neymar": "nextbike", "mbappe": "nextbike", "livaja": "nextbike", "marko livaja": "nextbike",
            "bolt": "promet", "usain bolt": "promet", "federer": "promet", "nadal": "promet", "kobe": "promet", "kobe bryant": "promet", "dražen petrović": "promet", "janica kostelić": "promet",
            "khabib": "ftours", "mcgregor": "ftours", "conor mcgregor": "ftours", "tyson": "ftours", "mike tyson": "ftours", "hamilton": "ftours", "verstappen": "ftours", "schumacher": "ftours", "phelps": "ftours",
            "ivanišević": "rimac", "goran ivanišević": "rimac", "toni kukoč": "rimac", "kukoč": "rimac", "blanka vlašić": "rimac", "sandra perković": "rimac", "jon jones": "rimac", "islam makhachev": "rimac", "makhachev": "rimac",
            "mirko filipović": "spid", "cro cop": "spid", "ilia topuria": "spid", "topuria": "spid", "charles oliveira": "spid", "oliveira": "spid", "serena williams": "spid", "ali": "spid", "muhammad ali": "spid",
            "mate parlov": "editin", "parlov": "editin", "tom aspinall": "editin", "aspinall": "editin", "simone biles": "editin", "wayne gretzky": "editin", "stipe pletikosa": "editin", "pletikosa": "editin", "duplantis": "editin"
        }
    },
    {
        kategorija: "LOKALNO · HAJDUK",
        dnevno: true,
        q: "Navedi igrača ili legendu HNK Hajduka:",
        fact: "HNK Hajduk Split osnovan je 13. veljače 1911. u Pragu, a najbolji strijelac u povijesti kluba je Frane Matošić.",
        odgovori: {
            "livaja": "pjesice", "marko livaja": "pjesice", "perišić": "pjesice", "ivan perišić": "pjesice", "rakitić": "pjesice", "ivan rakitić": "pjesice", "srna": "pjesice", "darijo srna": "pjesice",
            "pletikosa": "nextbike", "stipe pletikosa": "nextbike", "nikola kalinić": "nextbike", "kalinić": "nextbike", "kranjčar": "nextbike", "niko kranjčar": "nextbike", "pašalić": "nextbike", "mario pašalić": "nextbike",
            "vlašić": "promet", "nikola vlašić": "promet", "krovinović": "promet", "filip krovinović": "promet", "subašić": "promet", "danijel subašić": "promet", "bilić": "promet", "slaven bilić": "promet", "bokšić": "promet", "alen bokšić": "promet",
            "ibričić": "ftours", "senijad ibričić": "ftours", "vukas": "ftours", "bernard vukas": "ftours", "bajdo": "ftours", "štimac": "ftours", "igor štimac": "ftours", "asanović": "ftours", "aljoša asanović": "ftours", "jarni": "ftours", "robert jarni": "ftours",
            "matošić": "rimac", "frane matošić": "rimac", "beara": "rimac", "vladimir beara": "rimac", "šurjak": "rimac", "ivica šurjak": "rimac", "jerković": "rimac", "jurica jerković": "rimac", "melnjak": "rimac", "pukštas": "rimac", "vušković": "rimac",
            "slišković": "spid", "blaž slišković": "spid", "baka slišković": "spid", "rapaić": "spid", "milan rapaić": "spid", "vujović": "spid", "zlatko vujović": "spid", "caktaš": "spid", "vukušić": "spid", "sigur": "spid",
            "gudelj": "editin", "ivan gudelj": "editin", "vulić": "editin", "zoran vulić": "editin", "računica": "editin", "pralija": "editin", "vučević": "editin", "srđan andrić": "editin", "vejić": "editin", "gabrić": "editin"
        }
    },
    {
        kategorija: "NOGOMET",
        dnevno: true,
        q: "Navedi europski nogometni klub:",
        fact: "Real Madrid drži rekord po broju osvojenih naslova europskog prvaka, a engleska Premier liga najgledanije je domaće prvenstvo na svijetu.",
        odgovori: {
            "real madrid": "pjesice", "real": "pjesice", "barcelona": "pjesice", "barca": "pjesice", "hajduk": "pjesice", "hajduk split": "pjesice", "dinamo": "pjesice", "dinamo zagreb": "pjesice",
            "bayern": "nextbike", "bayern munchen": "nextbike", "manchester united": "nextbike", "manchester city": "nextbike", "liverpool": "nextbike", "psg": "nextbike", "juventus": "nextbike",
            "arsenal": "promet", "chelsea": "promet", "milan": "promet", "ac milan": "promet", "inter": "promet", "inter milan": "promet", "atletico madrid": "promet", "rijeka": "promet",
            "tottenham": "ftours", "borussia dortmund": "ftours", "dortmund": "ftours", "napoli": "ftours", "roma": "ftours", "osijek": "ftours", "ajax": "ftours", "benfica": "ftours",
            "porto": "rimac", "sporting": "rimac", "sevilla": "rimac", "lazio": "rimac", "marseille": "rimac", "lyon": "rimac", "celtic": "rimac", "newcastle": "rimac",
            "atalanta": "spid", "bayer leverkusen": "spid", "leverkusen": "spid", "aston villa": "spid", "watford": "spid", "west ham": "spid", "feyenoord": "spid", "psv": "spid", "šibenik": "spid",
            "athletic bilbao": "editin", "bilbao": "editin", "fiorentina": "editin", "braga": "editin", "bodo glimt": "editin", "rnk split": "editin", "solin": "editin", "dugopolje": "editin", "club brugge": "editin"
        }
    },
    {
        kategorija: "LOKALNO · SLENG",
        dnevno: true,
        q: "Navedi dalmatinsku ili splitsku rič (sleng):",
        fact: "Splitski govor pun je posuđenica iz venecijanskog i talijanskog jezika (ponistra, šugaman, kušin, tiramola) i neprevodivih stanja uma poput fjake.",
        odgovori: {
            "fjaka": "pjesice", "ae": "pjesice", "brale": "pjesice", "pomalo": "pjesice", "spiza": "pjesice", "đir": "pjesice",
            "marenda": "nextbike", "ćakula": "nextbike", "bevanda": "nextbike", "šugaman": "nextbike", "balun": "nextbike", "dišpet": "nextbike", "gušt": "nextbike",
            "ponistra": "promet", "kušin": "promet", "bičve": "promet", "šporko": "promet", "šoldi": "promet", "škovace": "promet", "priša": "promet", "lipo": "promet",
            "tiramola": "ftours", "lancun": "ftours", "šlape": "ftours", "pijat": "ftours", "pirun": "ftours", "ožica": "ftours", "teća": "ftours", "mudante": "ftours",
            "rebatinke": "rimac", "jaketa": "rimac", "lavandin": "rimac", "špina": "rimac", "škure": "rimac", "redikul": "rimac", "šušur": "rimac", "barba": "rimac", "šjor": "rimac",
            "batuda": "spid", "grintav": "spid", "škrovada": "spid", "pršura": "spid", "beštima": "spid", "ćapiti": "spid", "vridan": "spid", "kantun": "spid",
            "ćiribimba": "editin", "kacavida": "editin", "škovacera": "editin", "špaker": "editin", "šug": "editin", "lumbrela": "editin", "kredenca": "editin", "furešti": "editin", "trliš": "editin"
        }
    },
    {
        kategorija: "LOKALNO · PLAŽE",
        dnevno: true,
        q: "Navedi poznatu plažu u Splitu ili Dalmaciji:",
        fact: "Splitske Bačvice kolijevka su picigina, a bolski Zlatni rat na Braču mijenja oblik vrha ovisno o vjetru i morskim strujama.",
        odgovori: {
            "bačvice": "pjesice", "žnjan": "pjesice", "zlatni rat": "pjesice", "kašjuni": "pjesice",
            "bene": "nextbike", "firule": "nextbike", "trstenik": "nextbike", "ovčice": "nextbike", "stobreč": "nextbike", "makarska": "nextbike",
            "ježinac": "promet", "zvončac": "promet", "podstrana": "promet", "brela": "promet", "punta rata": "promet", "stiniva": "promet", "sakarun": "promet",
            "banje": "ftours", "tučepi": "ftours", "baška voda": "ftours", "duće": "ftours", "obojena": "ftours", "kaštelet": "ftours", "prva voda": "ftours",
            "nugal": "rimac", "pasjača": "rimac", "lovrečina": "rimac", "kraljičina plaža": "rimac", "slanica": "rimac", "omiš": "rimac", "velika plaža": "rimac",
            "murvica": "spid", "ploče": "spid", "kava": "spid", "dubovica": "spid", "pupnatska luka": "spid", "saplunara": "spid", "vruja": "spid",
            "divna": "editin", "šunj": "editin", "prapratno": "editin", "bili žal": "editin", "porat": "editin", "srebrna": "editin", "podrače": "editin", "jagodna": "editin"
        }
    },
    {
        kategorija: "LOKALNO · DALMACIJA",
        dnevno: true,
        q: "Navedi dalmatinski grad (obala, otoci ili Zagora):",
        fact: "Dalmacija se proteže od sjevera kod Zadra i Paga sve do juga kod Dubrovnika, obuhvaćajući obalu, otoke i Dalmatinsku zagoru.",
        odgovori: {
            "split": "pjesice", "zadar": "pjesice", "šibenik": "pjesice", "dubrovnik": "pjesice",
            "makarska": "nextbike", "trogir": "nextbike", "omiš": "nextbike", "sinj": "nextbike", "solin": "nextbike", "kaštela": "nextbike",
            "imotski": "promet", "knin": "promet", "metković": "promet", "vodice": "promet", "hvar": "promet", "korčula": "promet", "supetar": "promet",
            "ploče": "ftours", "biograd": "ftours", "biograd na moru": "ftours", "drniš": "ftours", "trilj": "ftours", "vis": "ftours", "pag": "ftours",
            "benkovac": "rimac", "vrgorac": "rimac", "stari grad": "rimac", "komiža": "rimac", "nin": "rimac", "skradin": "rimac",
            "obrovac": "spid", "opuzen": "spid", "cavtat": "spid", "primošten": "spid", "rogoznica": "spid", "bol": "spid",
            "jelsa": "editin", "vela luka": "editin", "vrlika": "editin", "gradac": "editin", "tisno": "editin", "tribunj": "editin"
        }
    },
    {
        kategorija: "GEOGRAFIJA",
        q: "Navedi rijeku u Hrvatskoj:",
        fact: "Sava je najduža rijeka koja teče kroz Hrvatsku (562 km kroz RH), a Cetina izvire pod Dinarom i ulijeva se u more kod Omiša.",
        odgovori: {
            "sava": "pjesice", "drava": "pjesice", "dunav": "pjesice",
            "cetina": "nextbike", "krka": "nextbike", "kupa": "nextbike",
            "neretva": "promet", "una": "promet", "korana": "promet",
            "zrmanja": "ftours", "mura": "ftours", "jadro": "ftours",
            "dobra": "rimac", "mrežnica": "rimac", "žrnovnica": "rimac", "mirna": "rimac",
            "bosut": "spid", "lonja": "spid", "gacka": "spid", "rječina": "spid", "lika": "spid",
            "vuka": "editin", "bednja": "editin", "ombla": "editin", "dragonja": "editin", "sutla": "editin", "krapina": "editin", "ilova": "editin"
        }
    },
    {
        kategorija: "GEOGRAFIJA",
        dnevno: true,
        q: "Navedi europski glavni grad:",
        fact: "Beč i Bratislava najbliži su glavni gradovi dviju susjednih država u Europi — udaljeni su svega šezdesetak kilometara.",
        odgovori: {
            "zagreb": "pjesice", "pariz": "pjesice", "berlin": "pjesice", "rim": "pjesice", "london": "pjesice",
            "madrid": "nextbike", "beč": "nextbike", "ljubljana": "nextbike", "beograd": "nextbike", "sarajevo": "nextbike",
            "amsterdam": "promet", "prag": "promet", "budimpešta": "promet", "atena": "promet", "lisabon": "promet", "varšava": "promet",
            "bruxelles": "ftours", "brisel": "ftours", "stockholm": "ftours", "oslo": "ftours", "dublin": "ftours", "moskva": "ftours", "kijev": "ftours",
            "kopenhagen": "rimac", "helsinki": "rimac", "bratislava": "rimac", "bukurešt": "rimac", "sofija": "rimac", "bern": "rimac", "podgorica": "rimac",
            "skopje": "spid", "tirana": "spid", "reykjavik": "spid", "riga": "spid", "vilnius": "spid", "tallinn": "spid", "talin": "spid",
            "valletta": "editin", "valeta": "editin", "vaduz": "editin", "kišinjev": "editin", "nikozija": "editin", "minsk": "editin", "san marino": "editin", "andorra la vella": "editin"
        }
    },
    {
        kategorija: "GEOGRAFIJA",
        dnevno: true,
        q: "Navedi hrvatski otok:",
        fact: "Hrvatska ima više od tisuću otoka, otočića i hridi. Cres i Krk gotovo su identične površine (405,78 km²).",
        odgovori: {
            "brač": "pjesice", "hvar": "pjesice", "krk": "pjesice", "pag": "pjesice",
            "korčula": "nextbike", "vis": "nextbike", "šolta": "nextbike", "cres": "nextbike", "rab": "nextbike",
            "mljet": "promet", "čiovo": "promet", "lošinj": "promet", "vir": "promet", "murter": "promet",
            "dugi otok": "ftours", "ugljan": "ftours", "pašman": "ftours", "kornat": "ftours", "lastovo": "ftours", "brijuni": "ftours",
            "biševo": "rimac", "prvić": "rimac", "zlarin": "rimac", "drvenik": "rimac", "drvenik veli": "rimac", "susak": "rimac", "silba": "rimac",
            "olib": "spid", "molat": "spid", "ist": "spid", "lopud": "spid", "šipan": "spid", "koločep": "spid", "ilovik": "spid",
            "palagruža": "editin", "jabuka": "editin", "krapanj": "editin", "žirje": "editin", "unije": "editin", "premuda": "editin", "iž": "editin", "svetac": "editin", "mali drvenik": "editin", "drvenik mali": "editin"
        }
    },
    {
        kategorija: "PRIRODA",
        q: "Navedi planinu ili planinski vrh u Hrvatskoj:",
        fact: "Dinara (vrh Sinjal, 1831 m) najviši je vrh Hrvatske, a Mosor se uzdiže izravno iznad Žrnovnice i Splita.",
        odgovori: {
            "dinara": "pjesice", "velebit": "pjesice", "biokovo": "pjesice", "mosor": "pjesice",
            "sljeme": "nextbike", "medvednica": "nextbike", "kozjak": "nextbike", "učka": "nextbike",
            "papuk": "promet", "risnjak": "promet", "sveti jure": "promet", "sv jure": "promet", "kapela": "promet", "velika kapela": "promet",
            "sinjal": "ftours", "snježnik": "ftours", "klek": "ftours", "kamešnica": "ftours", "svilaja": "ftours", "vidova gora": "ftours",
            "psunj": "rimac", "ivanščica": "rimac", "kalnik": "rimac", "bjelolasica": "rimac", "vaganski vrh": "rimac", "perun": "rimac",
            "bilogora": "spid", "moslavačka gora": "spid", "žumberak": "spid", "plješivica": "spid", "promina": "spid", "omiška dinara": "spid",
            "zavižan": "editin", "tulove grede": "editin", "petrova gora": "editin", "zrinska gora": "editin", "rilić": "editin", "krndija": "editin", "požeška gora": "editin"
        }
    },
    {
        kategorija: "POVIJEST",
        q: "Navedi vladara, bana ili kneza iz hrvatske povijesti:",
        fact: "Kralj Tomislav vladao je u 10. stoljeću, a ban Josip Jelačić ukinuo je kmetstvo u Hrvatskoj 1848. godine.",
        odgovori: {
            "tomislav": "pjesice", "kralj tomislav": "pjesice", "jelačić": "pjesice", "ban jelačić": "pjesice", "josip jelačić": "pjesice",
            "zvonimir": "nextbike", "dmitar zvonimir": "nextbike", "zrinski": "nextbike", "nikola šubić zrinski": "nextbike", "petar zrinski": "nextbike",
            "branimir": "promet", "trpimir": "promet", "petar krešimir": "promet", "krešimir": "promet", "frankopan": "promet",
            "petar svačić": "ftours", "svačić": "ftours", "ljudevit posavski": "ftours", "borna": "ftours", "matija gubec": "ftours",
            "domagoj": "rimac", "mislav": "rimac", "ivan mažuranić": "rimac", "stjepan držislav": "rimac", "držislav": "rimac",
            "višeslav": "spid", "pavao šubić": "spid", "petar berislavić": "spid", "toma bakač": "spid", "muncimir": "spid",
            "mutimir": "editin", "zdeslav": "editin", "koloman": "editin", "slavac": "editin", "ban borić": "editin"
        }
    },
    {
        kategorija: "ZNANOST",
        q: "Navedi svjetskog ili hrvatskog znanstvenika:",
        fact: "Nikola Tesla rođen je u Smiljanu, Ruđer Bošković u Dubrovniku, a Marie Curie jedina je osoba s Nobelovim nagradama iz dviju različitih znanosti.",
        odgovori: {
            "einstein": "pjesice", "albert einstein": "pjesice", "tesla": "pjesice", "nikola tesla": "pjesice", "newton": "pjesice", "isaac newton": "pjesice",
            "darwin": "nextbike", "charles darwin": "nextbike", "curie": "nextbike", "marie curie": "nextbike", "hawking": "nextbike", "stephen hawking": "nextbike",
            "galileo": "promet", "galilei": "promet", "galileo galilei": "promet", "edison": "promet", "ruđer bošković": "promet", "bošković": "promet", "arhimed": "promet",
            "penkala": "ftours", "slavoljub penkala": "ftours", "kopernik": "ftours", "pitagora": "ftours", "pasteur": "ftours", "louis pasteur": "ftours", "turing": "ftours", "alan turing": "ftours",
            "mendeljejev": "rimac", "bohr": "rimac", "niels bohr": "rimac", "faraday": "rimac", "fleming": "rimac", "faust vrančić": "rimac", "vrančić": "rimac",
            "maxwell": "spid", "planck": "spid", "schrodinger": "spid", "oppenheimer": "spid", "andrija mohorovičić": "spid", "mohorovičić": "spid", "lavoslav ružička": "spid",
            "heisenberg": "editin", "fermi": "editin", "kepler": "editin", "vladimir prelog": "editin", "prelog": "editin", "ivan đikić": "editin", "euler": "editin", "gauss": "editin", "hertz": "editin"
        }
    },
    {
        kategorija: "TEHNOLOGIJA",
        q: "Navedi programski jezik:",
        fact: "Python i JavaScript dominiraju modernim razvojem, dok C i Assembly i dalje pokreću jezgre operacijskih sustava i mikrokontrolere.",
        odgovori: {
            "python": "pjesice", "javascript": "pjesice", "js": "pjesice", "java": "pjesice", "c++": "pjesice", "cpp": "pjesice",
            "c": "nextbike", "c#": "nextbike", "csharp": "nextbike", "php": "nextbike",
            "typescript": "promet", "ts": "promet", "sql": "promet", "swift": "promet", "kotlin": "promet",
            "go": "ftours", "golang": "ftours", "rust": "ftours", "ruby": "ftours", "assembly": "ftours", "asembler": "ftours",
            "pascal": "rimac", "dart": "rimac", "r": "rimac", "matlab": "rimac", "lua": "rimac",
            "scala": "spid", "perl": "spid", "bash": "spid", "delphi": "spid", "scratch": "spid", "basic": "spid",
            "haskell": "editin", "cobol": "editin", "fortran": "editin", "elixir": "editin", "erlang": "editin", "zig": "editin", "prolog": "editin", "lisp": "editin", "ocaml": "editin"
        }
    },
    {
        kategorija: "GASTRONOMIJA",
        q: "Navedi vrstu voća:",
        fact: "Neretvanska mandarina i dalmatinska smokva među najpoznatijim su autohtonim plodovima Dalmacije.",
        odgovori: {
            "jabuka": "pjesice", "banana": "pjesice", "naranča": "pjesice", "jagoda": "pjesice",
            "kruška": "nextbike", "lubenica": "nextbike", "grožđe": "nextbike", "mandarina": "nextbike", "limun": "nextbike", "breskva": "nextbike",
            "trešnja": "promet", "višnja": "promet", "šljiva": "promet", "ananas": "promet", "kivi": "promet", "dinja": "promet",
            "smokva": "ftours", "malina": "ftours", "borovnica": "ftours", "marelica": "ftours", "mango": "ftours", "šipak": "ftours", "nar": "ftours",
            "kupina": "rimac", "nektarina": "rimac", "grejp": "rimac", "avokado": "rimac", "kokos": "rimac", "limeta": "rimac",
            "dunja": "spid", "papaja": "spid", "datulja": "spid", "brusnica": "spid", "ribiz": "spid", "ribizl": "spid", "kaki": "spid",
            "marakuja": "editin", "liči": "editin", "kumkvat": "editin", "ogrozd": "editin", "mušmula": "editin", "dud": "editin", "murva": "editin", "rogač": "editin", "pomelo": "editin", "guava": "editin"
        }
    },
    {
        kategorija: "DALMATINSKA KUHINJA",
        dnevno: true,
        q: "Navedi tradicionalno dalmatinsko jelo ili slasticu:",
        fact: "Dalmatinska pašticada priprema se satima u marinadi od kvasine i prošeka, a soparnik iz Poljica zaštićeno je kulturno dobro.",
        odgovori: {
            "pašticada": "pjesice", "fritule": "pjesice", "pršut": "pjesice", "peka": "pjesice",
            "soparnik": "nextbike", "crni rižot": "nextbike", "rižot": "nextbike", "brudet": "nextbike", "brujet": "nextbike", "gradele": "nextbike",
            "rožata": "promet", "kroštule": "promet", "blitva": "promet", "srdele": "promet", "lignje": "promet", "hobotnica ispod peke": "promet",
            "gregada": "ftours", "buzara": "ftours", "arambašići": "ftours", "arambaši": "ftours", "janjetina": "ftours", "bakalar": "ftours",
            "viška pogača": "rimac", "komiška pogača": "rimac", "rapska torta": "rimac", "makarana": "rimac", "torta makarana": "rimac", "tingul": "rimac",
            "vitalac": "spid", "tripice": "spid", "fileki": "spid", "manistra usuvo": "spid", "kotonjata": "spid", "smokvenjak": "spid", "hib": "spid",
            "skradinski rižot": "editin", "imotska torta": "editin", "lumblija": "editin", "mandulat": "editin", "paprenjak": "editin", "popara": "editin", "žrnovski makaruni": "editin", "pinca": "editin"
        }
    },
    {
        kategorija: "GEOGRAFIJA",
        dnevno: true,
        q: "Navedi državu izvan Europe:",
        fact: "Kanada ima najdulju morsku obalu na svijetu, a Brazil je jedina država u Južnoj Americi gdje je službeni jezik portugalski.",
        odgovori: {
            "sad": "pjesice", "amerika": "pjesice", "kina": "pjesice", "japan": "pjesice", "brazil": "pjesice",
            "australija": "nextbike", "kanada": "nextbike", "indija": "nextbike", "meksiko": "nextbike", "argentina": "nextbike", "egipat": "nextbike",
            "južna koreja": "promet", "koreja": "promet", "maroko": "promet", "tunis": "promet", "kuba": "promet", "tajland": "promet", "novi zeland": "promet",
            "kolumbija": "ftours", "peru": "ftours", "čile": "ftours", "indonezija": "ftours", "vijetnam": "ftours", "kenija": "ftours", "nigerija": "ftours", "južnoafrička republika": "ftours",
            "pakistan": "rimac", "iran": "rimac", "irak": "rimac", "saudijska arabija": "rimac", "filipini": "rimac", "malezija": "rimac", "urugvaj": "rimac", "venezuela": "rimac",
            "mongolija": "spid", "nepal": "spid", "etiopija": "spid", "gana": "spid", "senegal": "spid", "singapur": "spid", "šri lanka": "spid", "madagaskar": "spid",
            "butan": "editin", "surinam": "editin", "bolivija": "editin", "paragvaj": "editin", "namibija": "editin", "bocvana": "editin", "oman": "editin", "fidži": "editin", "laos": "editin", "uzbekistan": "editin"
        }
    },
    {
        kategorija: "LOKALNO · SPLIT",
        dnevno: true,
        q: "Navedi poznatu znamenitost ili lokaciju u Splitu:",
        fact: "Dioklecijanova palača sagrađena je oko 305. godine i pod zaštitom je UNESCO-a od 1979., a park-šuma Marjan je zelena oaza grada.",
        odgovori: {
            "riva": "pjesice", "dioklecijanova palača": "pjesice", "palača": "pjesice", "marjan": "pjesice", "poljud": "pjesice",
            "peristil": "nextbike", "bačvice": "nextbike", "sveti duje": "nextbike", "katedrala sv duje": "nextbike", "katedrala": "nextbike", "grgur ninski": "nextbike",
            "zvonik": "promet", "marmontova": "promet", "pjaca": "promet", "prokurative": "promet", "žnjan": "promet", "podrumi": "promet", "dioklecijanovi podrumi": "promet",
            "vestibul": "ftours", "zlatna vrata": "ftours", "srebrna vrata": "ftours", "voćni trg": "ftours", "matejuška": "ftours", "sustipan": "ftours", "gripe": "ftours",
            "jupiterov hram": "rimac", "tvrđava gripe": "rimac", "galerija meštrović": "rimac", "meštrović": "rimac", "hnk split": "rimac", "hnk": "rimac", "vidilica": "rimac",
            "kašjuni": "spid", "bene": "spid", "ježinac": "spid", "pazar": "spid", "peškarija": "spid", "zapadna obala": "spid", "željezna vrata": "spid",
            "mjedena vrata": "editin", "crkva sv frane": "editin", "zvjezdano selo": "editin", "stari plac": "editin", "villa dalmacija": "editin", "arheološki muzej": "editin", "spaladium": "editin"
        }
    },
    {
        kategorija: "LOKALNO · SPLIT",
        dnevno: true,
        q: "Navedi splitski gradski kotar ili kvart:",
        fact: "Split ima 27 gradskih kotareva i 7 mjesnih odbora — među kojima su Žrnovnica, Stobreč, Kamen i Slatine.",
        odgovori: {
            "split 3": "pjesice", "mertojak": "pjesice", "sućidar": "pjesice", "bačvice": "pjesice", "spinut": "pjesice", "pujanke": "pjesice",
            "blatine": "nextbike", "gripe": "nextbike", "bol": "nextbike", "varoš": "nextbike", "veli varoš": "nextbike", "žnjan": "nextbike", "firule": "nextbike",
            "meje": "promet", "kman": "promet", "kocunar": "promet", "brda": "promet", "visoka": "promet", "trstenik": "promet", "lokve": "promet", "skalice": "promet",
            "plokite": "ftours", "ravne njive": "ftours", "mejaši": "ftours", "sirobuja": "ftours", "pazdigrad": "ftours", "lovret": "ftours", "manuš": "ftours",
            "lučac": "rimac", "neslanovac": "rimac", "kila": "rimac", "kopilica": "rimac", "dobri": "rimac", "škrape": "rimac", "dragovode": "rimac",
            "kamen": "spid", "šine": "spid", "stobreč": "spid", "žrnovnica": "spid", "smrdečac": "spid", "križine": "spid", "grad": "spid",
            "slatine": "editin", "sitno gornje": "editin", "sitno donje": "editin", "srinjine": "editin", "dujmovača": "editin", "pojišan": "editin", "zenta": "editin"
        }
    },
    {
        kategorija: "LOKALNO · OKOLICA",
        dnevno: true,
        q: "Navedi jedno od sedam Kaštela ili okolno mjesto (Solin, Podstrana, Omiš...):",
        fact: "Sedam Kaštela nastalo je uz obalu oko utvrda iz 15. i 16. stoljeća: Štafilić, Novi, Stari, Lukšić, Kambelovac, Gomilica i Sućurac.",
        odgovori: {
            "solin": "pjesice", "stobreč": "pjesice", "podstrana": "pjesice", "omiš": "pjesice", "trogir": "pjesice",
            "kaštel sućurac": "nextbike", "sućurac": "nextbike", "kaštel stari": "nextbike", "klis": "nextbike", "žrnovnica": "nextbike", "dugopolje": "nextbike",
            "kaštel gomilica": "promet", "gomilica": "promet", "kaštel lukšić": "promet", "lukšić": "promet", "kaštel novi": "promet", "sinj": "promet", "strožanac": "promet",
            "kaštel kambelovac": "ftours", "kambelovac": "ftours", "kaštel štafilić": "ftours", "štafilić": "ftours", "sirobuja": "ftours", "kamen": "ftours", "vranjic": "ftours",
            "mravince": "rimac", "kučine": "rimac", "dugi rat": "rimac", "jesenice": "rimac", "korešnica": "rimac", "trilj": "rimac",
            "srinjine": "spid", "mutogras": "spid", "grljevac": "spid", "sveti martin": "spid", "ninčevići": "spid", "rupotine": "spid",
            "sitno": "editin", "tugare": "editin", "gata": "editin", "naklice": "editin", "bisko": "editin", "muć": "editin", "dicmo": "editin", "lećevica": "editin"
        }
    },
    {
        kategorija: "AUTOMOBILI",
        dnevno: true,
        q: "Navedi marku automobila:",
        fact: "Rimac Automobili iz Svete Nedelje proizveli su Neveru, jedan od najbržih električnih hiperautomobila na svijetu.",
        odgovori: {
            "bmw": "pjesice", "mercedes": "pjesice", "audi": "pjesice", "volkswagen": "pjesice", "vw": "pjesice", "ferrari": "pjesice",
            "toyota": "nextbike", "ford": "nextbike", "opel": "nextbike", "renault": "nextbike", "peugeot": "nextbike", "škoda": "nextbike", "lamborghini": "nextbike",
            "porsche": "promet", "fiat": "promet", "tesla": "promet", "honda": "promet", "hyundai": "promet", "kia": "promet", "citroen": "promet", "nissan": "promet",
            "mazda": "ftours", "volvo": "ftours", "seat": "ftours", "dacia": "ftours", "suzuki": "ftours", "alfa romeo": "ftours", "jeep": "ftours", "rimac": "ftours",
            "bugatti": "rimac", "maserati": "rimac", "chevrolet": "rimac", "dodge": "rimac", "mitsubishi": "rimac", "subaru": "rimac", "mini": "rimac", "land rover": "rimac", "jaguar": "rimac",
            "aston martin": "spid", "mclaren": "spid", "bentley": "spid", "rolls royce": "spid", "lexus": "spid", "cupra": "spid", "lancia": "spid", "cadillac": "spid",
            "koenigsegg": "editin", "pagani": "editin", "saab": "editin", "lotus": "editin", "polestar": "editin", "rivian": "editin", "byd": "editin", "zastava": "editin", "lada": "editin", "maybach": "editin"
        }
    },
    {
        kategorija: "GLAZBENI INSTRUMENTI",
        q: "Navedi glazbeni instrument:",
        fact: "Najstariji poznati glazbeni instrument na svijetu koštana je flauta stara više od 40.000 godina.",
        odgovori: {
            "gitara": "pjesice", "klavir": "pjesice", "bubnjevi": "pjesice", "bubanj": "pjesice", "violina": "pjesice",
            "truba": "nextbike", "flauta": "nextbike", "harmonika": "nextbike", "saksofon": "nextbike", "bas gitara": "nextbike", "bas": "nextbike",
            "tamburica": "promet", "tambura": "promet", "mandolina": "promet", "klarinet": "promet", "harfa": "promet", "orgulje": "promet",
            "violončelo": "ftours", "čelo": "ftours", "kontrabas": "ftours", "ukulele": "ftours", "sintisajzer": "ftours", "klavijature": "ftours",
            "trombon": "rimac", "tuba": "rimac", "viola": "rimac", "ksilofon": "rimac", "bendžo": "rimac", "banjo": "rimac", "gajde": "rimac",
            "oboa": "spid", "fagot": "spid", "gusle": "spid", "cimbal": "spid", "triangl": "spid", "činele": "spid", "bisernica": "spid",
            "marimba": "editin", "sitar": "editin", "teremin": "editin", "diple": "editin", "sopile": "editin", "lijerica": "editin", "balalajka": "editin", "čembalo": "editin", "okarina": "editin"
        }
    },
    {
        kategorija: "VIDEOIGRE",
        dnevno: true,
        q: "Navedi poznatu videoigru ili serijal:",
        fact: "Minecraft je najprodavanija videoigra svih vremena s preko 300 milijuna prodanih primjeraka, a odmah iza njega je Grand Theft Auto V.",
        odgovori: {
            "minecraft": "pjesice", "gta": "pjesice", "gta 5": "pjesice", "gta 6": "pjesice", "fortnite": "pjesice", "fifa": "pjesice",
            "roblox": "nextbike", "call of duty": "nextbike", "cod": "nextbike", "csgo": "nextbike", "cs2": "nextbike", "counter strike": "nextbike", "super mario": "nextbike", "mario": "nextbike",
            "league of legends": "promet", "lol": "promet", "clash of clans": "promet", "clash royale": "promet", "brawl stars": "promet", "valorant": "promet", "ea fc": "promet", "fc 26": "promet",
            "red dead redemption": "ftours", "rdr2": "ftours", "the witcher": "ftours", "witcher": "ftours", "zelda": "ftours", "pokemon": "ftours", "god of war": "ftours", "tetris": "ftours",
            "elden ring": "rimac", "cyberpunk": "rimac", "skyrim": "rimac", "assassins creed": "rimac", "the last of us": "rimac", "need for speed": "rimac", "sims": "rimac",
            "dark souls": "spid", "half life": "spid", "portal": "spid", "doom": "spid", "fallout": "spid", "terraria": "spid", "among us": "spid", "geoguessr": "spid", "rocket league": "spid",
            "hollow knight": "editin", "stardew valley": "editin", "bioshock": "editin", "metal gear solid": "editin", "baldurs gate": "editin", "sekiro": "editin", "bloodborne": "editin", "hades": "editin", "serious sam": "editin"
        }
    },
    {
        kategorija: "POVRĆE",
        q: "Navedi vrstu povrća:",
        fact: "Rajčica, krastavac i paprika botanički su plodovi (voće), ali ih u kulinarstvu ubrajamo u povrće.",
        odgovori: {
            "krumpir": "pjesice", "mrkva": "pjesice", "rajčica": "pjesice", "poma": "pjesice", "paradajz": "pjesice", "luk": "pjesice", "kapula": "pjesice",
            "krastavac": "nextbike", "paprika": "nextbike", "kupus": "nextbike", "salata": "nextbike", "zelena salata": "nextbike", "češnjak": "nextbike",
            "blitva": "promet", "špinat": "promet", "brokula": "promet", "tikvica": "promet", "grašak": "promet", "grah": "promet", "fažol": "promet",
            "cvjetača": "ftours", "karfiol": "ftours", "patlidžan": "ftours", "balancana": "ftours", "cikla": "ftours", "kelj": "ftours", "kukuruz": "ftours",
            "celer": "rimac", "peršin": "rimac", "poriluk": "rimac", "rotkvica": "rimac", "bundeva": "rimac", "tikva": "rimac", "mahune": "rimac",
            "šparoga": "spid", "šparoge": "spid", "artičoka": "spid", "bob": "spid", "leća": "spid", "slanutak": "spid", "raštika": "spid", "batat": "spid",
            "komorač": "editin", "korabica": "editin", "pastrnjak": "editin", "radič": "editin", "rukola": "editin", "prokulice": "editin", "repa": "editin", "bamija": "editin"
        }
    },
    {
        kategorija: "JADRANSKO MORE",
        q: "Navedi jadransku ribu ili morski plod:",
        fact: "U Jadranskom moru živi više od 440 vrsta riba, a srdela je stoljećima bila glavna hraniteljica Dalmacije.",
        odgovori: {
            "srdela": "pjesice", "orada": "pjesice", "komarča": "pjesice", "brancin": "pjesice", "lubin": "pjesice", "tuna": "pjesice", "lignja": "pjesice", "lignje": "pjesice",
            "hobotnica": "nextbike", "dagnja": "nextbike", "dagnje": "nextbike", "škamp": "nextbike", "škampi": "nextbike", "skuša": "nextbike", "inćun": "nextbike", "sipa": "nextbike",
            "zubatac": "promet", "škarpina": "promet", "oslić": "promet", "mol": "promet", "girice": "promet", "gavun": "promet", "kamenica": "promet", "kamenice": "promet", "jastog": "promet",
            "kovač": "ftours", "šanpjer": "ftours", "trlja": "ftours", "barbun": "ftours", "arbuni": "ftours", "arbun": "ftours", "cipal": "ftours", "palamida": "ftours", "kozica": "ftours", "kozice": "ftours",
            "pagar": "rimac", "ugor": "rimac", "murina": "rimac", "raža": "rimac", "gof": "rimac", "šarag": "rimac", "fratar": "rimac", "hlap": "rimac",
            "kirnja": "spid", "pauk": "spid", "list": "spid", "grdobina": "spid", "kokot": "spid", "kantar": "spid", "škrpun": "spid", "jakobova kapica": "spid", "prstac": "spid",
            "lampuga": "editin", "rumenac": "editin", "salpa": "editin", "ušata": "editin", "bukva": "editin", "knez": "editin", "pic": "editin", "volak": "editin", "trp": "editin"
        }
    },
    {
        kategorija: "DALMATINSKA ZAGORA",
        q: "Navedi mjesto, grad ili selo u Dalmatinskoj zagori:",
        fact: "Dalmatinska zagora proteže se zaleđem od zaleđa Šibenika preko Sinja i Imotskog sve do Vrgorca, a poznata je po vrtačama, rijekama Cetini i Krki te sinjskoj Alki.",
        odgovori: {
            "sinj": "pjesice", "imotski": "pjesice", "knin": "pjesice", "drniš": "pjesice", "dugopolje": "pjesice", "klis": "pjesice",
            "trilj": "nextbike", "vrgorac": "nextbike", "dicmo": "nextbike", "benkovac": "nextbike", "vrlika": "nextbike",
            "muć": "promet", "bisko": "promet", "cista provo": "promet", "lovreć": "promet", "proložac": "promet", "zmijavci": "promet", "runovići": "promet",
            "hrvace": "ftours", "otok": "ftours", "šestanovac": "ftours", "zadvarje": "ftours", "zagvozd": "ftours", "unešić": "ftours", "kijevo": "ftours",
            "lećevica": "rimac", "potravlje": "rimac", "prapatnica": "rimac", "podbablje": "rimac", "studenci": "rimac", "aržano": "rimac", "grabovac": "rimac",
            "čavoglave": "spid", "ružić": "spid", "promina": "spid", "biskupija": "spid", "civljane": "spid", "tijarica": "spid", "kamensko": "spid",
            "zelovo": "editin", "rumin": "editin", "bitelić": "editin", "maovice": "editin", "slivno": "editin", "krstatice": "editin", "neorić": "editin", "sutina": "editin", "prpuša": "editin"
        }
    },
    {
        kategorija: "PIĆA I KOKTELI",
        dnevno: true,
        q: "Navedi poznato piće, vino ili koktel:",
        fact: "Splitsko piće Pipi proizvodi se od 1971. godine, a reklama s Anom Sasso iz 1983. jedna je od najpoznatijih u povijesti dalmatinske pop-kulture.",
        odgovori: {
            "voda": "pjesice", "kava": "pjesice", "pivo": "pjesice", "vino": "pjesice", "coca cola": "pjesice", "kola": "pjesice", "sok": "pjesice",
            "pipi": "nextbike", "bevanda": "nextbike", "gemišt": "nextbike", "cedevita": "nextbike", "fanta": "nextbike", "sprite": "nextbike", "čaj": "nextbike", "rakija": "nextbike",
            "mojito": "promet", "aperol spritz": "promet", "aperol": "promet", "gin tonic": "promet", "džin tonik": "promet", "pelinkovac": "promet", "pelin": "promet", "travarica": "promet", "jagermeister": "promet",
            "plavac mali": "ftours", "plavac": "ftours", "pošip": "ftours", "malvazija": "ftours", "graševina": "ftours", "prošek": "ftours", "pina colada": "ftours", "margarita": "ftours", "negroni": "ftours",
            "babić": "rimac", "dingač": "rimac", "postup": "rimac", "orahovac": "rimac", "višnjevac": "rimac", "maraskino": "rimac", "maraschino": "rimac", "cosmopolitan": "rimac", "daiquiri": "rimac",
            "lozovača": "spid", "loza": "spid", "viljamovka": "spid", "grk": "spid", "vugava": "spid", "kujundžuša": "spid", "old fashioned": "spid", "espresso martini": "spid", "caipirinha": "spid",
            "bikla": "editin", "rogalj": "editin", "smreka": "editin", "medica": "editin", "terano": "editin", "teranino": "editin", "žlahtina": "editin", "škrlet": "editin", "bellini": "editin", "sazerac": "editin"
        }
    },
    {
        kategorija: "SLATKIŠI I KOLAČI",
        dnevno: true,
        q: "Navedi poznati slatkiš, kolač ili desert:",
        fact: "Splitska torta s bademima, smokvama i grožđicama tradicionalni je blagdanski kolač koji se u Dalmaciji sprema stoljećima.",
        odgovori: {
            "čokolada": "pjesice", "sladoled": "pjesice", "palačinke": "pjesice", "palačinka": "pjesice", "torta": "pjesice", "krafna": "pjesice", "krafne": "pjesice",
            "fritule": "nextbike", "tiramisu": "nextbike", "cheesecake": "nextbike", "baklava": "nextbike", "kremšnita": "nextbike", "bajadera": "nextbike", "napolitanke": "nextbike",
            "kroštule": "promet", "rožata": "promet", "čupavci": "promet", "mađarica": "promet", "štrudla": "promet", "savijača": "promet", "brownie": "promet", "muffin": "promet", "panna cotta": "promet",
            "makovnjača": "ftours", "orahnjača": "ftours", "pita od jabuka": "ftours", "buhtla": "ftours", "buhtle": "ftours", "krempita": "ftours", "tulumba": "ftours", "ledeni vjetar": "ftours", "bananko": "ftours",
            "splitska torta": "rimac", "rafioli": "rimac", "ravioli": "rimac", "trogirski rafioli": "rimac", "medenjaci": "rimac", "bakić": "rimac", "knedle": "rimac", "germknedla": "rimac", "profiteroli": "rimac",
            "macarons": "spid", "makaronsi": "spid", "cannoli": "spid", "kanoli": "spid", "creme brulee": "spid", "pavlova": "spid", "sacher torta": "spid", "saherica": "spid", "linzeri": "spid",
            "kotonjata": "editin", "mantala": "editin", "hib": "editin", "arancini": "editin", "bruštulani menduli": "editin", "menduli": "editin", "smokvenjak": "editin", "paradižot": "editin", "šnenokle": "editin", "bregovska pita": "editin"
        }
    },
    {
        kategorija: "TV SERIJE",
        dnevno: true,
        q: "Navedi poznatu TV ili streaming seriju:",
        fact: "Dijelovi serije Igra prijestolja (Game of Thrones) snimani su u Dioklecijanovim podrumima u Splitu, na Kliškoj tvrđavi i u Žrnovnici.",
        odgovori: {
            "game of thrones": "pjesice", "igra prijestolja": "pjesice", "breaking bad": "pjesice", "stranger things": "pjesice", "friends": "pjesice", "prijatelji": "pjesice",
            "peaky blinders": "nextbike", "la casa de papel": "nextbike", "money heist": "nextbike", "squid game": "nextbike", "the office": "nextbike", "simpsoni": "nextbike", "simpsons": "nextbike",
            "better call saul": "promet", "vikings": "promet", "vikinzi": "promet", "prison break": "promet", "zakon braće": "promet", "narcos": "promet", "wednesday": "promet", "the witcher": "promet", "the walking dead": "promet",
            "sopranos": "ftours", "obitelj soprano": "ftours", "the last of us": "ftours", "chernobyl": "ftours", "černobil": "ftours", "sherlock": "ftours", "black mirror": "ftours", "how i met your mother": "ftours", "velo misto": "ftours", "malo misto": "ftours",
            "the wire": "rimac", "žica": "rimac", "dark": "rimac", "succession": "rimac", "nasljeđe": "rimac", "house": "rimac", "dr house": "rimac", "lost": "rimac", "izgubljeni": "rimac", "bitange i princeze": "rimac", "smogovci": "rimac",
            "true detective": "spid", "fargo": "spid", "the boys": "spid", "arcane": "spid", "mandalorian": "spid", "the bear": "spid", "mr robot": "spid", "crno bijeli svijet": "spid", "novine": "spid",
            "twin peaks": "editin", "seinfeld": "editin", "mad men": "editin", "band of brothers": "editin", "združena braća": "editin", "severance": "editin", "mindhunter": "editin", "bojack horseman": "editin", "prosjaci i sinovi": "editin", "kuda idu divlje svinje": "editin"
        }
    },
    {
        kategorija: "HRVATSKA GLAZBA",
        q: "Navedi hrvatskog pjevača, pjevačicu ili bend:",
        fact: "Prljavo kazalište je 17. listopada 1989. na Trgu bana Jelačića u Zagrebu održalo legendarni koncert pred više od 250.000 ljudi.",
        odgovori: {
            "oliver": "pjesice", "oliver dragojević": "pjesice", "severina": "pjesice", "gibonni": "pjesice", "thompson": "pjesice", "prljavo kazalište": "pjesice",
            "parni valjak": "nextbike", "jelena rozga": "nextbike", "petar grašo": "nextbike", "tony cetinski": "nextbike", "nina badrić": "nextbike", "mišo kovač": "nextbike", "magazin": "nextbike",
            "hladno pivo": "promet", "psihomodo pop": "promet", "let 3": "promet", "tbf": "promet", "daleka obala": "promet", "baby lasagna": "promet", "grše": "promet", "vojko v": "promet",
            "azra": "ftours", "haustor": "ftours", "film": "ftours", "jura stublić": "ftours", "josipa lisac": "ftours", "arsen dedić": "ftours", "massimo": "ftours", "džoni štulić": "ftours", "pips chips videoclips": "ftours",
            "majke": "rimac", "goran bare": "rimac", "elemental": "rimac", "detour": "rimac", "silente": "rimac", "tram 11": "rimac", "kiša metaka": "rimac", "dječaci": "rimac", "urban": "rimac", "damir urban": "rimac",
            "kawasaki 3p": "spid", "gustafi": "spid", "kud idijoti": "spid", "fit": "spid", "boa": "spid", "denis i denis": "spid", "vještice": "spid", "svadbas": "spid", "z++": "spid", "hiljson mandela": "spid",
            "time": "editin", "dado topić": "editin", "grupa 220": "editin", "drago mlinarec": "editin", "šarlo akrobata": "editin", "mayales": "editin", "nipplepeople": "editin", "porto morto": "editin", "chui": "editin", "m.o.r.t.": "editin", "mort": "editin"
        }
    },
    {
        kategorija: "SPORTOVI",
        dnevno: true,
        q: "Navedi sport:",
        fact: "Picigin se na splitskim Bačvicama igra od 1908. godine i zaštićeno je nematerijalno kulturno dobro Republike Hrvatske.",
        odgovori: {
            "nogomet": "pjesice", "košarka": "pjesice", "rukomet": "pjesice", "tenis": "pjesice", "odbojka": "pjesice", "plivanje": "pjesice",
            "vaterpolo": "nextbike", "atletika": "nextbike", "boks": "nextbike", "skijanje": "nextbike", "biciklizam": "nextbike", "gimnastika": "nextbike", "hokej": "nextbike",
            "picigin": "promet", "veslanje": "promet", "jedrenje": "promet", "formula 1": "promet", "mma": "promet", "judo": "promet", "karate": "promet", "stolni tenis": "promet", "golf": "promet",
            "boćanje": "ftours", "balote": "ftours", "ragbi": "ftours", "bejzbol": "ftours", "badminton": "ftours", "taekwondo": "ftours", "hrvanje": "ftours", "dizanje utega": "ftours", "kuglanje": "ftours",
            "mačevanje": "rimac", "streličarstvo": "rimac", "streljaštvo": "rimac", "kajak": "rimac", "kanu": "rimac", "triatlon": "rimac", "pikado": "rimac", "biljar": "rimac", "šah": "rimac",
            "skvoš": "spid", "squash": "spid", "kriket": "spid", "padel": "spid", "penjanje": "spid", "slobodno penjanje": "spid", "surfanje": "spid", "jedrenje na dasci": "spid", "windsurfing": "spid", "biatlon": "spid",
            "curling": "editin", "karling": "editin", "lacrosse": "editin", "polo": "editin", "bob": "editin", "sanjkanje": "editin", "skeleton": "editin", "kitesurfing": "editin", "ronjenje na dah": "editin", "sinjska alka": "editin"
        }
    },
    {
        kategorija: "PTICE",
        q: "Navedi vrstu ptice:",
        fact: "Sivi sokol u obrušavanju postiže brzinu preko 320 km/h i najbrže je živo biće na planetu.",
        odgovori: {
            "golub": "pjesice", "galeb": "pjesice", "vrabac": "pjesice", "orao": "pjesice", "vrana": "pjesice", "sova": "pjesice", "papiga": "pjesice",
            "lastavica": "nextbike", "roda": "nextbike", "labud": "nextbike", "patka": "nextbike", "sokol": "nextbike", "pingvin": "nextbike", "paun": "nextbike", "noj": "nextbike",
            "svraka": "promet", "gavran": "promet", "kos": "promet", "djetlić": "promet", "jastreb": "promet", "fazan": "promet", "flamingo": "promet", "pelikan": "promet", "kolibrić": "promet",
            "čaplja": "ftours", "slavuj": "ftours", "kukavica": "ftours", "sjenica": "ftours", "kanarinac": "ftours", "prepelica": "ftours", "guska": "ftours", "ćuk": "ftours", "škanjac": "ftours",
            "bjeloglavi sup": "rimac", "sup": "rimac", "kondor": "rimac", "albatros": "rimac", "tukan": "rimac", "kivi": "rimac", "emu": "rimac", "kormoran": "rimac", "vranac": "rimac",
            "vodomar": "spid", "češljugar": "spid", "grdelin": "spid", "crvendać": "spid", "čvorak": "spid", "žuna": "spid", "pupavac": "spid", "ševa": "spid", "tetrijeb": "spid",
            "pčelarica": "editin", "čiopa": "editin", "kraljić": "editin", "zlatovrana": "editin", "bukač": "editin", "grmuša": "editin", "brgljez": "editin", "šljuka": "editin"
        }
    },
    {
        kategorija: "HRVATSKE ŽUPANIJE",
        q: "Navedi jednu od 20 hrvatskih županija (ili Grad Zagreb):",
        fact: "Splitsko-dalmatinska županija površinom je najveća hrvatska županija (4.540 km²) i ima najviše otoka.",
        odgovori: {
            "splitsko dalmatinska": "pjesice", "grad zagreb": "pjesice", "zagrebačka": "pjesice", "istarska": "pjesice", "zadarska": "pjesice",
            "šibensko kninska": "nextbike", "dubrovačko neretvanska": "nextbike", "primorsko goranska": "nextbike", "osječko baranjska": "nextbike",
            "ličko senjska": "promet", "karlovačka": "promet", "varaždinska": "promet", "međimurska": "promet", "vukovarsko srijemska": "promet",
            "brodsko posavska": "ftours", "sisačko moslavačka": "ftours", "krapinsko zagorska": "ftours",
            "bjelovarsko bilogorska": "rimac", "koprivničko križevačka": "rimac",
            "požeško slavonska": "spid",
            "virovitičko podravska": "editin"
        }
    },
    {
        kategorija: "SVJETSKI GLAVNI GRADOVI",
        q: "Navedi glavni grad države izvan Europe:",
        fact: "Tokio je najnaseljenije metropolitansko područje na svijetu s preko 37 milijuna stanovnika.",
        odgovori: {
            "washington": "pjesice", "tokio": "pjesice", "tokyo": "pjesice", "peking": "pjesice", "beijing": "pjesice", "kairo": "pjesice", "cairo": "pjesice",
            "seul": "nextbike", "seoul": "nextbike", "bangkok": "nextbike", "buenos aires": "nextbike", "brasilia": "nextbike", "mexico city": "nextbike", "ottawa": "nextbike", "otava": "nextbike", "canberra": "nextbike", "kanbera": "nextbike",
            "new delhi": "promet", "delhi": "promet", "ankara": "promet", "jeruzalem": "promet", "rijad": "promet", "teheran": "promet", "bagdad": "promet", "havana": "promet", "lima": "promet", "bogota": "promet",
            "santiago": "ftours", "jakarta": "ftours", "džakarta": "ftours", "manila": "ftours", "hanoi": "ftours", "kuala lumpur": "ftours", "abu dhabi": "ftours", "doha": "ftours", "wellington": "ftours", "velington": "ftours",
            "nairobi": "rimac", "najrobi": "rimac", "rabat": "rimac", "tunis": "rimac", "alžir": "rimac", "pretoria": "rimac", "caracas": "rimac", "montevideo": "rimac", "quito": "rimac", "kito": "rimac", "islamabad": "rimac",
            "astana": "spid", "taškent": "spid", "katmandu": "spid", "dhaka": "spid", "daka": "spid", "addis ababa": "spid", "adis abeba": "spid", "accra": "spid", "dakar": "spid", "amman": "spid", "beirut": "spid", "bejrut": "spid",
            "thimphu": "editin", "timpu": "editin", "ulan bator": "editin", "ulaanbaatar": "editin", "suva": "editin", "paramaribo": "editin", "asuncion": "editin", "la paz": "editin", "sucre": "editin", "windhoek": "editin", "gaborone": "editin", "muscat": "editin", "maskat": "editin"
        }
    },
    {
        kategorija: "KULTNI AUTOMOBILI",
        dnevno: true,
        q: "Navedi poznati model automobila (ne samo marku):",
        fact: "Zastava 750 — legendarni Fićo — bio je prvi auto tisućama dalmatinskih obitelji, a proizvodio se punih 30 godina (1955.–1985.).",
        odgovori: {
            "golf": "pjesice", "golf 2": "pjesice", "golf dvojka": "pjesice", "passat": "pjesice", "polo": "pjesice", "clio": "pjesice", "octavia": "pjesice", "fićo": "pjesice",
            "yugo": "nextbike", "jugo": "nextbike", "stojadin": "nextbike", "punto": "nextbike", "corsa": "nextbike", "astra": "nextbike", "focus": "nextbike", "fiesta": "nextbike", "corolla": "nextbike",
            "civic": "promet", "megane": "promet", "fabia": "promet", "ibiza": "promet", "leon": "promet", "mustang": "promet", "nevera": "promet", "buba": "promet", "beetle": "promet", "twingo": "promet",
            "panda": "ftours", "peugeot 206": "ftours", "206": "ftours", "peugeot 208": "ftours", "renault 4": "ftours", "četvorka": "ftours", "spaček": "ftours", "porsche 911": "ftours", "911": "ftours", "supra": "ftours", "model 3": "ftours",
            "giulia": "rimac", "impreza": "rimac", "lancer": "rimac", "skyline": "rimac", "gtr": "rimac", "charger": "rimac", "camaro": "rimac", "corvette": "rimac", "defender": "rimac", "wrangler": "rimac",
            "multipla": "spid", "fiat 500": "spid", "fićek": "spid", "peglica": "spid", "lada niva": "spid", "niva": "spid", "mx5": "spid", "miata": "spid", "delorean": "spid", "countach": "spid",
            "tristać": "editin", "wartburg": "editin", "trabant": "editin", "citroen ds": "editin", "žaba": "editin", "lancia delta": "editin", "delta integrale": "editin", "testarossa": "editin", "veyron": "editin", "chiron": "editin", "concept one": "editin"
        }
    },
    {
        kategorija: "STRIPOVI I SUPERJUNACI",
        dnevno: true,
        q: "Navedi strip junaka ili superjunaka:",
        fact: "Alan Ford je u Hrvatskoj i Dalmaciji postao kultni fenomen ponajviše zahvaljujući legendarnom prijevodu Nenada Brixyja.",
        odgovori: {
            "spiderman": "pjesice", "spider man": "pjesice", "batman": "pjesice", "superman": "pjesice", "iron man": "pjesice", "hulk": "pjesice",
            "thor": "nextbike", "deadpool": "nextbike", "captain america": "nextbike", "kapetan amerika": "nextbike", "wolverine": "nextbike", "joker": "nextbike", "alan ford": "nextbike",
            "zagor": "promet", "wonder woman": "promet", "flash": "promet", "aquaman": "promet", "black panther": "promet", "doctor strange": "promet", "asterix": "promet", "obelix": "promet", "garfield": "promet",
            "dylan dog": "ftours", "tex": "ftours", "tex willer": "ftours", "blek": "ftours", "veliki blek": "ftours", "miki maus": "ftours", "pajo patak": "ftours", "popaj": "ftours", "daredevil": "ftours", "venom": "ftours",
            "bob rock": "rimac", "broj jedan": "rimac", "superhik": "rimac", "sir oliver": "rimac", "grunt": "rimac", "komandant mark": "rimac", "mister no": "rimac", "marti misterija": "rimac", "martin mystere": "rimac", "tintin": "rimac",
            "corto maltese": "spid", "korto malteze": "spid", "hellboy": "spid", "spawn": "spid", "punisher": "spid", "watchmen": "spid", "rorschach": "spid", "talicni tom": "spid", "lucky luke": "spid", "iznogud": "spid",
            "nathan never": "editin", "ken parker": "editin", "dampyr": "editin", "diabolik": "editin", "modesty blaise": "editin", "sandman": "editin", "invincible": "editin", "kapetan miki": "editin", "čiko": "editin", "chico": "editin"
        }
    },
    {
        kategorija: "GLUMCI I GLUMICE",
        dnevno: true,
        q: "Navedi poznatog glumca ili glumicu (svjetskog ili domaćeg):",
        fact: "Boris Dvornik, legenda splitskog i hrvatskog glumišta, odigrao je preko 40 dugometražnih filmova i nezaboravnog Roka Prča u Malom mistu.",
        odgovori: {
            "leonardo dicaprio": "pjesice", "dicaprio": "pjesice", "brad pitt": "pjesice", "tom cruise": "pjesice", "johnny depp": "pjesice", "will smith": "pjesice", "angelina jolie": "pjesice",
            "robert downey jr": "nextbike", "keanu reeves": "nextbike", "margot robbie": "nextbike", "tom hanks": "nextbike", "morgan freeman": "nextbike", "scarlett johansson": "nextbike", "dwayne johnson": "nextbike", "the rock": "nextbike",
            "al pacino": "promet", "robert de niro": "promet", "de niro": "promet", "denzel washington": "promet", "cillian murphy": "promet", "ryan gosling": "promet", "emma stone": "promet", "boris dvornik": "promet", "goran višnjić": "promet",
            "anthony hopkins": "ftours", "meryl streep": "ftours", "jack nicholson": "ftours", "christian bale": "ftours", "matthew mcconaughey": "ftours", "zendaya": "ftours", "timothee chalamet": "ftours", "rade šerbedžija": "ftours", "ivo gregurević": "ftours",
            "marlon brando": "rimac", "clint eastwood": "rimac", "joaquin phoenix": "rimac", "heath ledger": "rimac", "pedro pascal": "rimac", "kate winslet": "rimac", "natalie portman": "rimac", "mustafa nadarević": "rimac", "fabijan šovagović": "rimac",
            "gary oldman": "spid", "willem dafoe": "spid", "daniel day lewis": "spid", "cate blanchett": "spid", "mads mikkelsen": "spid", "christoph waltz": "spid", "rene bitorajac": "spid", "goran navojec": "spid", "zdravka krstulović": "spid",
            "karlo bulić": "editin", "ivica vidović": "editin", "relja bašić": "editin", "špiro guberina": "editin", "josip genda": "editin", "mia oremović": "editin", "frances mcdormand": "editin", "philip seymour hoffman": "editin", "tilda swinton": "editin"
        }
    },
    {
        kategorija: "DALMATINSKE FEŠTE I OBIČAJI",
        q: "Navedi poznatu dalmatinsku manifestaciju, feštu ili običaj:",
        fact: "Sinjska alka održava se bez prekida od 1715. godine u čast pobjede nad Osmanlijama, a na UNESCO-ovom je popisu nematerijalne baštine.",
        odgovori: {
            "alka": "pjesice", "sinjska alka": "pjesice", "ultra": "pjesice", "ultra europe": "pjesice", "sveti duje": "pjesice", "sudamja": "pjesice",
            "splitski festival": "nextbike", "splitsko lito": "nextbike", "splitsko ljeto": "nextbike", "dubrovačke ljetne igre": "nextbike", "klapa": "nextbike", "klape": "nextbike", "ribarska noć": "nextbike", "ribarska fešta": "nextbike",
            "omiški festival": "promet", "festival dalmatinskih klapa": "promet", "maraton lađa": "promet", "moreška": "promet", "mrdujska regata": "promet", "mrduja": "promet", "picigin": "promet",
            "šibenski festival djeteta": "ftours", "međunarodni festival djeteta": "ftours", "dani dioklecijana": "ftours", "noć dioklecijana": "ftours", "festa svetog vlaha": "ftours", "sveti vlaho": "ftours", "krnjeval": "ftours", "maškare": "ftours",
            "za križen": "rimac", "procesija za križen": "rimac", "uskoci": "rimac", "uskočki boj": "rimac", "bitka za klis": "rimac", "gusarska bitka": "rimac", "omiški gusari": "rimac", "balote": "rimac", "briškula": "rimac", "trešeta": "rimac",
            "kumpanjija": "spid", "linđo": "spid", "nijemo kolo": "spid", "ojkanje": "spid", "rera": "spid", "ganga": "spid", "velika gospa": "spid", "gospa sinjska": "spid", "latinsko idro": "spid",
            "škraping": "editin", "lastovski poklad": "editin", "potezanje mrduje": "editin", "bila noć": "editin", "kokošijada": "editin", "saljske užance": "editin", "komiška regata": "editin", "rota palagruzona": "editin", "stari zanati": "editin"
        }
    },
    {
        kategorija: "MODNI I SPORTSKI BRENDOVI",
        dnevno: true,
        q: "Navedi poznati brend odjeće, obuće ili sportske opreme:",
        fact: "Adidas i Puma osnovala su dva posvađana brata iz istog njemačkog gradića — Adolf (Adi) i Rudolf Dassler.",
        odgovori: {
            "nike": "pjesice", "adidas": "pjesice", "puma": "pjesice", "zara": "pjesice", "gucci": "pjesice", "h&m": "pjesice", "hm": "pjesice",
            "pull and bear": "nextbike", "bershka": "nextbike", "new balance": "nextbike", "converse": "nextbike", "vans": "nextbike", "lacoste": "nextbike", "tommy hilfiger": "nextbike", "calvin klein": "nextbike",
            "ralph lauren": "promet", "louis vuitton": "promet", "prada": "promet", "versace": "promet", "balenciaga": "promet", "under armour": "promet", "reebok": "promet", "the north face": "promet", "levis": "promet", "levi s": "promet",
            "armani": "ftours", "hugo boss": "ftours", "boss": "ftours", "chanel": "ftours", "dior": "ftours", "asics": "ftours", "salomon": "ftours", "jordan": "ftours", "air jordan": "ftours", "diesel": "ftours", "mango": "ftours",
            "stone island": "rimac", "moncler": "rimac", "burberry": "rimac", "fendi": "rimac", "valentino": "rimac", "carhartt": "rimac", "patagonia": "rimac", "columbia": "rimac", "champion": "rimac", "fila": "rimac", "macron": "rimac",
            "kappa": "spid", "umbro": "spid", "diadora": "spid", "lotto": "spid", "mizuno": "spid", "hoka": "spid", "uniqlo": "spid", "massimo dutti": "spid", "supreme": "spid", "stussy": "spid",
            "varteks": "editin", "borovo": "editin", "startas": "editin", "galeb": "editin", "bottega veneta": "editin", "loewe": "editin", "arcteryx": "editin", "on running": "editin", "veja": "editin", "cp company": "editin"
        }
    },
    {
        kategorija: "SVJETSKA POVIJEST",
        q: "Navedi poznatu povijesnu ličnost iz svjetske povijesti:",
        fact: "Rimski car Dioklecijan rođen je u Saloni kraj današnjeg Solina i jedini je rimski car koji je dobrovoljno abdicirao te se povukao u palaču iz koje je izrastao Split.",
        odgovori: {
            "napoleon": "pjesice", "julije cezar": "pjesice", "cezar": "pjesice", "aleksandar veliki": "pjesice", "dioklecijan": "pjesice", "kleopatra": "pjesice",
            "kolumbo": "nextbike", "kristofor kolumbo": "nextbike", "leonardo da vinci": "nextbike", "da vinci": "nextbike", "abraham lincoln": "nextbike", "lincoln": "nextbike", "george washington": "nextbike", "gandhi": "nextbike", "mahatma gandhi": "nextbike",
            "karlo veliki": "promet", "martin luther": "promet", "martin luther king": "promet", "nelson mandela": "promet", "mandela": "promet", "winston churchill": "promet", "churchill": "promet", "džingis kan": "promet", "ivana orleanska": "promet",
            "marko polo": "ftours", "magellan": "ftours", "ferdinand magellan": "ftours", "kraljica elizabeta": "ftours", "kraljica viktorija": "ftours", "marija terezija": "ftours", "franjo josip": "ftours", "sokrat": "ftours", "platon": "ftours", "aristotel": "ftours",
            "hanibal": "rimac", "spartak": "rimac", "neron": "rimac", "oktavijan august": "rimac", "august": "rimac", "konstantin": "rimac", "atila": "rimac", "petar veliki": "rimac", "katarina velika": "rimac", "bismarck": "rimac",
            "saladin": "spid", "sulejman": "spid", "sulejman veličanstveni": "spid", "makijaveli": "spid", "machiavelli": "spid", "gutenberg": "spid", "vasco da gama": "spid", "simón bolívar": "spid", "bolivar": "spid", "che guevara": "spid",
            "hamurabi": "editin", "tutankamon": "editin", "ramzes": "editin", "periklo": "editin", "leonida": "editin", "justinijan": "editin", "luj xiv": "editin", "robespierre": "editin", "garibaldi": "editin", "metternich": "editin"
        }
    },
    {
        kategorija: "HRVATSKI SPORTSKI KLUBOVI",
        dnevno: true,
        q: "Navedi hrvatski sportski klub (nogomet, košarka, vaterpolo, rukomet...):",
        fact: "KK Split (nekadašnja Jugoplastika) jedini je klub u modernoj povijesti koji je tri puta zaredom osvojio Kup europskih prvaka u košarci (1989., 1990., 1991.).",
        odgovori: {
            "hajduk": "pjesice", "dinamo": "pjesice", "rijeka": "pjesice", "osijek": "pjesice", "jugoplastika": "pjesice", "kk split": "pjesice",
            "cibona": "nextbike", "zadar": "nextbike", "kk zadar": "nextbike", "jadran": "nextbike", "vk jadran": "nextbike", "jug": "nextbike", "vk jug": "nextbike", "lokomotiva": "nextbike",
            "istra": "promet", "istra 1961": "promet", "varaždin": "promet", "slaven belupo": "promet", "gorica": "promet", "šibenik": "promet", "rk zagreb": "promet", "mladost": "promet", "havk mladost": "promet",
            "rnk split": "ftours", "solin": "ftours", "nk solin": "ftours", "dugopolje": "ftours", "nk dugopolje": "ftours", "cedevita": "ftours", "nexe": "ftours", "podravka": "ftours", "medveščak": "ftours",
            "mornar": "rimac", "vk mornar": "rimac", "pošk": "rimac", "alkar": "rimac", "kk alkar": "rimac", "junak": "rimac", "nk junak": "rimac", "hrvatski dragovoljac": "rimac", "cibalia": "rimac", "rudeš": "rimac",
            "uskok": "spid", "nk uskok": "spid", "jadran kaštel sućurac": "spid", "val": "spid", "gošk": "spid", "šibenka": "spid", "gkk šibenka": "spid", "mnk split": "spid", "novo vrijeme": "spid", "olmissum": "spid", "torcida": "spid",
            "gusar": "editin", "hvk gusar": "editin", "labud": "editin", "jk labud": "editin", "rk nada": "editin", "nada": "editin", "ork dalmacija": "editin", "zmaj makarska": "editin", "neretva": "editin", "croatia zmijavci": "editin", "orijent": "editin"
        }
    },
    {
        kategorija: "GLAZBENI ŽANROVI",
        dnevno: true,
        q: "Navedi glazbeni žanr ili stil:",
        fact: "Klapa (višeglasno a cappella pjevanje) upisana je 2012. na UNESCO-ov popis nematerijalne kulturne baštine čovječanstva.",
        odgovori: {
            "pop": "pjesice", "rock": "pjesice", "rap": "pjesice", "hip hop": "pjesice", "hiphop": "pjesice", "turbofolk": "pjesice", "cajke": "pjesice",
            "trap": "nextbike", "metal": "nextbike", "heavy metal": "nextbike", "jazz": "nextbike", "klasika": "nextbike", "klasična": "nextbike", "techno": "nextbike", "tehno": "nextbike", "house": "nextbike",
            "punk": "promet", "reggae": "promet", "blues": "promet", "rnb": "promet", "r&b": "promet", "disco": "promet", "funk": "promet", "soul": "promet", "klapa": "promet", "klapska": "promet", "zabavna": "promet",
            "indie": "ftours", "grunge": "ftours", "country": "ftours", "edm": "ftours", "trance": "ftours", "dubstep": "ftours", "drum and bass": "ftours", "dnb": "ftours", "reggaeton": "ftours", "latin": "ftours", "tamburica": "ftours",
            "ska": "rimac", "gospel": "rimac", "opera": "rimac", "flamenco": "rimac", "bossa nova": "rimac", "samba": "rimac", "tango": "rimac", "synthwave": "rimac", "lo fi": "rimac", "lofi": "rimac", "drill": "rimac",
            "afrobeats": "spid", "kpop": "spid", "k pop": "spid", "ambient": "spid", "progressive rock": "spid", "prog rock": "spid", "post punk": "spid", "shoegaze": "spid", "emo": "spid", "chanson": "spid", "šansona": "spid",
            "sevdah": "editin", "sevdalinka": "editin", "fado": "editin", "psytrance": "editin", "hardstyle": "editin", "bluegrass": "editin", "swing": "editin", "bebop": "editin", "trip hop": "editin", "vaporwave": "editin", "hyperpop": "editin"
        }
    },
    {
        kategorija: "BALKANSKA SCENA",
        dnevno: true,
        q: "Navedi poznatog izvođača ili grupu s Balkana (trap, rap, pop...):",
        fact: "Splitska i regionalna trap/rap scena posljednjih je godina među najslušanijima na streaming servisima u cijeloj regiji.",
        odgovori: {
            "grše": "pjesice", "vojko v": "pjesice", "vojko": "pjesice", "jala brat": "pjesice", "buba corelli": "pjesice", "buba": "pjesice", "jala": "pjesice", "severina": "pjesice", "rasta": "pjesice",
            "nucci": "nextbike", "voyage": "nextbike", "devito": "nextbike", "breskvica": "nextbike", "senidah": "nextbike", "aleksandra prijović": "nextbike", "prijović": "nextbike", "tea tairović": "nextbike", "relja": "nextbike", "baby lasagna": "nextbike",
            "desingerica": "promet", "crni cerak": "promet", "seksi": "promet", "hiljson mandela": "promet", "hiljson": "promet", "peki": "promet", "miach": "promet", "nikolija": "promet", "teodora": "promet", "coby": "promet", "dino merlin": "promet", "merlin": "promet",
            "krešo bengalka": "ftours", "bengalka": "ftours", "kuku$": "ftours", "kukus": "ftours", "z++": "ftours", "bore balboa": "ftours", "baks": "ftours", "mimi mercedez": "ftours", "corona": "ftours", "rimski": "ftours", "henny": "ftours", "sajfer": "ftours",
            "high5": "rimac", "buntai": "rimac", "ttm": "rimac", "30zona": "rimac", "ružno pače": "rimac", "klinac": "rimac", "fox": "rimac", "surreal": "rimac", "mili": "rimac", "edo maajka": "rimac", "tbf": "rimac", "dječaci": "rimac",
            "kiša metaka": "spid", "žuvi": "spid", "smoke mardeljano": "spid", "ajs nigrutin": "spid", "bad copy": "spid", "frenkie": "spid", "kontra": "spid", "beogradski sindikat": "spid", "marčelo": "spid", "kendi": "spid", "biber": "spid", "joker out": "spid",
            "bata barata": "editin", "swana": "editin", "goca r.i.p.": "editin", "goca rip": "editin", "shin": "editin", "podočnjaci": "editin", "luzeri": "editin", "tam": "editin", "buč kesidi": "editin", "zoi": "editin", "spejs noksi": "editin", "prti bee gee": "editin", "mikri maus": "editin"
        }
    },
    {
        kategorija: "GRAD NA SLOVO S",
        dnevno: true,
        q: "Navedi grad na slovo S (Hrvatska ili svijet):",
        fact: "Split je drugi najveći grad u Hrvatskoj, a na slovo S počinju i brojni susjedni gradovi poput Solina, Sinja i Sarajeva.",
        odgovori: {
            "split": "pjesice", "sarajevo": "pjesice", "solin": "pjesice", "sinj": "pjesice", "sydney": "pjesice", "sidnej": "pjesice",
            "sisak": "nextbike", "slavonski brod": "nextbike", "samobor": "nextbike", "seul": "nextbike", "seoul": "nextbike", "stockholm": "nextbike", "sofija": "nextbike", "skopje": "nextbike", "skoplje": "nextbike",
            "san francisco": "promet", "singapur": "promet", "singapore": "promet", "sevilla": "promet", "sevilja": "promet", "stuttgart": "promet", "salzburg": "promet", "supetar": "promet", "senj": "promet", "subotica": "promet",
            "sao paulo": "ftours", "santiago": "ftours", "seattle": "ftours", "san diego": "ftours", "skradin": "ftours", "stari grad": "ftours", "ston": "ftours", "slatina": "ftours", "slunj": "ftours", "smederevo": "ftours",
            "strasbourg": "rimac", "strazbur": "rimac", "sankt peterburg": "rimac", "saint petersburg": "rimac", "shanghai": "rimac", "šangaj": "rimac", "santo domingo": "rimac", "san jose": "rimac", "san marino": "rimac", "sveta nedelja": "rimac", "sveti ivan zelina": "rimac",
            "stavanger": "spid", "sapporo": "spid", "saporo": "spid", "salerno": "spid", "siena": "spid", "sirakuza": "spid", "syracuse": "spid", "sheffield": "spid", "southampton": "spid", "szeged": "spid", "segdin": "spid", "sombor": "spid",
            "suva": "editin", "sucre": "editin", "samarkand": "editin", "sanaa": "editin", "salamanca": "editin", "santander": "editin", "san sebastian": "editin", "scranton": "editin", "skadar": "editin", "shkoder": "editin", "stara zagora": "editin"
        }
    },
    {
        kategorija: "GRAD NA SLOVO B",
        dnevno: true,
        q: "Navedi grad na slovo B (Hrvatska ili svijet):",
        fact: "Barcelona, Berlin, Beč i Beograd među najčešćim su odgovorima na slovo B, dok u Dalmaciji imamo Biograd, Benkovac i Bol.",
        odgovori: {
            "berlin": "pjesice", "barcelona": "pjesice", "beograd": "pjesice", "beč": "pjesice", "budimpešta": "pjesice",
            "brisel": "nextbike", "bruxelles": "nextbike", "boston": "nextbike", "bangkok": "nextbike", "bjelovar": "nextbike", "biograd": "nextbike", "biograd na moru": "nextbike", "banja luka": "nextbike", "budva": "nextbike",
            "buenos aires": "promet", "bratislava": "promet", "bukurešt": "promet", "bern": "promet", "bol": "promet", "benkovac": "promet", "birmingham": "promet", "bologna": "promet", "bolonja": "promet", "bogota": "promet",
            "brasilia": "ftours", "bari": "ftours", "bilbao": "ftours", "bordeaux": "ftours", "basel": "ftours", "belfast": "ftours", "bristol": "ftours", "bihać": "ftours", "bar": "ftours", "buzet": "ftours", "beli manastir": "ftours",
            "brugge": "rimac", "bruges": "rimac", "bergen": "rimac", "brisbane": "rimac", "beirut": "rimac", "bejrut": "rimac", "bagdad": "rimac", "baltimore": "rimac", "baku": "rimac", "belišće": "rimac", "bakar": "rimac",
            "bremen": "spid", "bonn": "spid", "brno": "spid", "bydgoszcz": "spid", "bergamo": "spid", "brescia": "spid", "brindisi": "spid", "bijeljina": "spid", "brčko": "spid", "bitola": "spid", "burgas": "spid",
            "bandung": "editin", "busan": "editin", "bengaluru": "editin", "bamako": "editin", "brazzaville": "editin", "bloemfontein": "editin", "boise": "editin", "buffalo": "editin", "baden baden": "editin"
        }
    },
    {
        kategorija: "GRAD NA SLOVO M",
        dnevno: true,
        q: "Navedi grad na slovo M (Hrvatska ili svijet):",
        fact: "Makarska, Mostar, Madrid, Milano i Miami — slovo M ima gomilu poznatih gradova na svim kontinentima.",
        odgovori: {
            "madrid": "pjesice", "milano": "pjesice", "makarska": "pjesice", "moskva": "pjesice", "miami": "pjesice", "majami": "pjesice",
            "minhen": "nextbike", "munchen": "nextbike", "munich": "nextbike", "mostar": "nextbike", "manchester": "nextbike", "marseille": "nextbike", "marsej": "nextbike", "melbourne": "nextbike", "metković": "nextbike", "maribor": "nextbike",
            "mexico city": "promet", "montreal": "promet", "manila": "promet", "mumbai": "promet", "minsk": "promet", "monako": "promet", "monaco": "promet", "malaga": "promet", "mali lošinj": "promet", "murter": "promet",
            "marrakech": "ftours", "marakeš": "ftours", "montevideo": "ftours", "medellin": "ftours", "malmo": "ftours", "modena": "ftours", "mainz": "ftours", "memphis": "ftours", "minneapolis": "ftours", "milwaukee": "ftours",
            "macau": "rimac", "makao": "rimac", "mascat": "rimac", "muscat": "rimac", "maskat": "rimac", "messina": "rimac", "mantova": "rimac", "murcia": "rimac", "mannheim": "rimac", "mursko središće": "rimac",
            "mombasa": "spid", "maputo": "spid", "monterrey": "spid", "manaus": "spid", "merida": "spid", "montpellier": "spid", "metz": "spid", "mulhouse": "spid", "maastricht": "spid", "magdeburg": "spid",
            "mendoza": "editin", "maracaibo": "editin", "mazatlan": "editin", "matsumoto": "editin", "mashhad": "editin", "mazar i sharif": "editin", "mbabane": "editin", "moroni": "editin", "majuro": "editin", "malabo": "editin"
        }
    },
    {
        kategorija: "YOUTUBERI I STREAMERI",
        dnevno: true,
        q: "Navedi poznatog YouTubera, streamera ili TikTokera (svjetskog ili balkanskog):",
        fact: "MrBeast je prvi individualni kreator na YouTubeu koji je prešao 300 milijuna pretplatnika, a IShowSpeed je tijekom turneje 2024. obišao i Hrvatsku.",
        odgovori: {
            "mrbeast": "pjesice", "mr beast": "pjesice", "ishowspeed": "pjesice", "speed": "pjesice", "pewdiepie": "pjesice", "baka prase": "pjesice", "mudja": "pjesice",
            "kai cenat": "nextbike", "ksi": "nextbike", "logan paul": "nextbike", "jake paul": "nextbike", "choda": "nextbike", "janko": "nextbike", "dex rock": "nextbike", "omco": "nextbike", "markokofs": "nextbike",
            "ninja": "promet", "sidemen": "promet", "dream": "promet", "markiplier": "promet", "nugato": "promet", "bloodmaster": "promet", "stuberi": "promet", "thesikrt": "promet", "layz": "promet", "malajski tapir": "promet",
            "xqc": "ftours", "caseoh": "ftours", "jynxzi": "ftours", "pokimane": "ftours", "shroud": "ftours", "tfue": "ftours", "dennis domian": "ftours", "davor gerbus": "ftours", "petra damic": "ftours", "goldenito": "ftours", "serbian": "ftours", "serbiangamesbl": "ftours",
            "mkbhd": "rimac", "marques brownlee": "rimac", "moistcr1tikal": "rimac", "penguinz0": "rimac", "ludwig": "rimac", "asmongold": "rimac", "hasanabi": "rimac", "dude perfect": "rimac", "jacksepticeye": "rimac", "kurzgesagt": "rimac", "agadmator": "rimac",
            "veritasium": "spid", "vsauce": "spid", "mark rober": "spid", "linus tech tips": "spid", "linus": "spid", "casey neistat": "spid", "emma chamberlain": "spid", "khabane lame": "spid", "khaby lame": "spid", "charli damelio": "spid", "ibai": "spid",
            "lemmino": "editin", "3blue1brown": "editin", "dunkey": "editin", "videogamedunkey": "editin", "nakeyjakey": "editin", "fireship": "editin", "tom scott": "editin", "geowizard": "editin", "rainbolt": "editin", "balkan tech": "editin"
        }
    },
    {
        kategorija: "APLIKACIJE I MREŽE",
        dnevno: true,
        q: "Navedi poznatu mobilnu aplikaciju ili društvenu mrežu:",
        fact: "TikTok je u manje od pet godina postao najbrže rastuća društvena mreža na svijetu, a WhatsApp svakodnevno prenese preko 100 milijardi poruka.",
        odgovori: {
            "instagram": "pjesice", "tiktok": "pjesice", "tik tok": "pjesice", "whatsapp": "pjesice", "youtube": "pjesice", "snapchat": "pjesice", "facebook": "pjesice",
            "discord": "nextbike", "spotify": "nextbike", "netflix": "nextbike", "viber": "nextbike", "twitter": "nextbike", "x": "nextbike", "reddit": "nextbike", "telegram": "nextbike",
            "twitch": "promet", "pinterest": "promet", "uber": "promet", "bolt": "promet", "wolt": "promet", "glovo": "promet", "chatgpt": "promet", "google maps": "promet", "messenger": "promet",
            "bereal": "ftours", "threads": "ftours", "linkedin": "ftours", "shazam": "ftours", "duolingo": "ftours", "steam": "ftours", "canva": "ftours", "revolut": "ftours", "keks pay": "ftours", "njuškalo": "ftours",
            "soundcloud": "rimac", "apple music": "rimac", "deezer": "rimac", "tinder": "rimac", "bumble": "rimac", "airbnb": "rimac", "booking": "rimac", "strava": "rimac", "notion": "rimac", "figma": "rimac", "capcut": "rimac",
            "letterboxd": "spid", "goodreads": "spid", "vsco": "spid", "tumblr": "spid", "signal": "spid", "patreon": "spid", "kick": "spid", "temu": "spid", "shein": "spid", "vinted": "spid", "sofascore": "spid",
            "bluesky": "editin", "mastodon": "editin", "substack": "editin", "anki": "editin", "obsidian": "editin", "bandcamp": "editin", "flightradar24": "editin", "flightradar": "editin", "photomath": "editin", "windy": "editin"
        }
    },
    {
        kategorija: "ANIME I CRTIĆI",
        dnevno: true,
        q: "Navedi poznati anime, crtani film ili crtanu seriju:",
        fact: "One Piece je najprodavanija manga u povijesti s više od 500 milijuna tiskanih primjeraka, a Spužva Bob se emitira još od 1999. godine.",
        odgovori: {
            "naruto": "pjesice", "dragon ball": "pjesice", "pokemon": "pjesice", "spužva bob": "pjesice", "spongebob": "pjesice", "tom i jerry": "pjesice", "shrek": "pjesice",
            "one piece": "nextbike", "attack on titan": "nextbike", "death note": "nextbike", "simpsoni": "nextbike", "simpsons": "nextbike", "rick and morty": "nextbike", "south park": "nextbike", "cars": "nextbike", "auti": "nextbike",
            "demon slayer": "promet", "jujutsu kaisen": "promet", "family guy": "promet", "avatar": "promet", "scooby doo": "promet", "ben 10": "promet", "kralj lavova": "promet", "lion king": "promet", "frozen": "promet", "toy story": "promet",
            "bleach": "ftours", "hunter x hunter": "ftours", "my hero academia": "ftours", "chainsaw man": "ftours", "tokyo ghoul": "ftours", "one punch man": "ftours", "futurama": "ftours", "adventure time": "ftours", "gravity falls": "ftours", "profesor baltazar": "ftours",
            "fullmetal alchemist": "rimac", "jojo": "rimac", "berserk": "rimac", "vinland saga": "rimac", "blue lock": "rimac", "haikyuu": "rimac", "arcane": "rimac", "bojack horseman": "rimac", "pink panter": "rimac", "šegrt hlapić": "rimac",
            "cowboy bebop": "spid", "evangelion": "spid", "neon genesis evangelion": "spid", "code geass": "spid", "steins gate": "spid", "mob psycho": "spid", "spirited away": "spid", "totoro": "spid", "čudesna šuma": "spid", "phineas and ferb": "spid",
            "monster": "editin", "akira": "editin", "ghost in the shell": "editin", "samurai champloo": "editin", "gurren lagann": "editin", "frieren": "editin", "dandadan": "editin", "over the garden wall": "editin", "pat i mat": "editin", "a je to": "editin"
        }
    },
    {
        kategorija: "BRZA HRANA I JELA",
        dnevno: true,
        q: "Navedi popularno jelo ili fast food (svjetski ili domaći):",
        fact: "Napuljska pizza Margherita nastala je 1889. godine u bojama talijanske zastave — rajčica, mozzarella i bosiljak.",
        odgovori: {
            "pizza": "pjesice", "burger": "pjesice", "hamburger": "pjesice", "ćevapi": "pjesice", "burek": "pjesice", "kebab": "pjesice", "pomfrit": "pjesice",
            "sushi": "nextbike", "tacos": "nextbike", "taco": "nextbike", "lazanje": "nextbike", "pasta": "nextbike", "tjestenina": "nextbike", "sendvič": "nextbike", "hot dog": "nextbike", "tortilja": "nextbike",
            "giros": "promet", "gyros": "promet", "ramen": "promet", "burrito": "promet", "nachos": "promet", "piletina": "promet", "nuggets": "promet", "pljeskavica": "promet", "sarma": "promet", "carbonara": "promet", "bolognese": "promet",
            "falafel": "ftours", "humus": "ftours", "quesadilla": "ftours", "pad thai": "ftours", "curry": "ftours", "waffles": "ftours", "vafli": "ftours", "fish and chips": "ftours", "risotto": "ftours", "rižoto": "ftours", "punjene paprike": "ftours",
            "pho": "rimac", "poke bowl": "rimac", "poke": "rimac", "shawarma": "rimac", "šavarma": "rimac", "gyoza": "rimac", "dim sum": "rimac", "paella": "rimac", "gnocchi": "rimac", "njoki": "rimac", "gulaš": "rimac",
            "bao buns": "spid", "bao": "spid", "bibimbap": "spid", "empanada": "spid", "arancini": "spid", "focaccia": "spid", "fokača": "spid", "bruschetta": "spid", "shakshuka": "spid", "ceviche": "spid", "poutine": "spid",
            "takoyaki": "editin", "okonomiyaki": "editin", "banh mi": "editin", "arepa": "editin", "khachapuri": "editin", "hačapuri": "editin", "laksa": "editin", "rendang": "editin", "pierogi": "editin", "moussaka": "editin", "musaka": "editin"
        }
    }
];
