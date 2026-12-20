// ==========================================
// 1. KONSTANTE I STANJE IGRE
// ==========================================
const PITANJA_PO_IGRI = 8;
const VRIJEME_PO_PITANJU = 25;
const EPOHA_DANA = new Date(2026, 10, 1); // 1.11.2026. = #1
const STATS_KEY = "dokle_stats_v1";
const SESSION_KEY = "dokle_session_v1";
const ROUTE_KEY = "dokle_route_id";

const SVG_SOUND_ON = `<svg class="ui-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const SVG_SOUND_OFF = `<svg class="ui-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`;
const SVG_PIN = `<svg class="ui-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
const SVG_CHECK = `<svg class="ui-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

let pitanja = [];
let index = 0;
let prijedeniMetri = 0;
let povijest = [];
let zakljucano = false;
let timerInterval = null;
let dailyCountdownInterval = null;
let preostaloMs = VRIJEME_PO_PITANJU * 1000;
let streak = 0;
let zvukUkljucen = true;

let planiraniDogadajIndex = -1;
let planiraniDogadaj = null;
let dogadajIskoristen = false;

let map = null;
let marker = null;
let prijedenaLinija = null;
let pozadinskaLinija = null;
let pozadinskaObrubLinija = null;
let aktivniTileLayer = null;
let aktivniOverlayLayer = null;
let aktivniStilIdx = 0;
let stopMarkers = [];
let staniceSaKm = [];
let kameraPrati = true;

let routeCoords = [];
let routeCumDist = [];
let routeTotalKm = 0;
let UKUPNO_KM = 11.5;
let aktivnaRuta = ROUTES[0];
let igraAktivna = false;
let igraMod = "daily"; // "daily" | "free"
let fuzzyPending = null;
let audioCtx = null;
let trenutnaFaza = "quiz"; // "quiz" | "fact"
let zadnjiFactPodaci = null;
let zadnjaIkona = "pjesice";
let zadnjeSpremanjeTimera = 0;
let pomocIskoristena = false;
let trenutniHintTekst = "";
let zadnjaTickSekunda = -1;
let stationToastTimer = null;
let routeLoadToken = 0;
let markerAnimId = null;

// ==========================================
// 2. POMOĆNE FUNKCIJE (IKONE, TEKST, DNEVNI SEED)
// ==========================================
window.probajSljedecuEkstenziju = function (el, kljuc, idx) {
    const baza = SLIKE_BAZA[kljuc];
    if (baza && idx < EKSTENZIJE.length) {
        el.onerror = function () { probajSljedecuEkstenziju(el, kljuc, idx + 1); };
        el.src = `${baza}.${EKSTENZIJE[idx]}`;
    } else {
        el.outerHTML = SVG_IKONE[kljuc] || SVG_IKONE.krivo;
    }
};

function getIkonaHTML(kljuc) {
    const baza = SLIKE_BAZA[kljuc];
    if (baza) {
        return `<img src="${baza}.${EKSTENZIJE[0]}" alt="${kljuc}" onerror="probajSljedecuEkstenziju(this,'${kljuc}',1)">`;
    }
    return SVG_IKONE[kljuc] || SVG_IKONE.krivo;
}

function prijevozKm(kljuc) {
    return UKUPNO_KM * PRIJEVOZ_POSTOTCI[kljuc].postotak;
}

function normaliziraj(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/đ/g, "d")
        .replace(/dj/g, "d")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s+#]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function formatDatumKljuc(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function danasnjiKljuc() {
    return formatDatumKljuc(new Date());
}

function jucerKljuc() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return formatDatumKljuc(d);
}

function brojDana() {
    const sada = new Date();
    const danas = new Date(sada.getFullYear(), sada.getMonth(), sada.getDate());
    return Math.max(1, Math.floor((danas - EPOHA_DANA) / 86400000) + 1);
}

function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function mulberry32(seed) {
    return function () {
        let t = (seed += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function shuffle(arr, rng = Math.random) {
    const b = [...arr];
    for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
}

function dailyStorageKey(routeId = aktivnaRuta.id) {
    return `dokle_daily_${danasnjiKljuc()}_${routeId}`;
}

function ucitajDnevniRezultat(routeId = aktivnaRuta.id) {
    try {
        const raw = localStorage.getItem(dailyStorageKey(routeId));
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

// ==========================================
// 3. ZVUK I KONFETI
// ==========================================
function playTon(freq, trajanje = 0.12, tip = "sine", vol = 0.08) {
    if (!zvukUkljucen) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = tip;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + trajanje);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + trajanje);
    } catch (e) {}
}

function zvukTocno() {
    playTon(587, 0.09);
    setTimeout(() => playTon(880, 0.14), 95);
}

function zvukRijetko() {
    playTon(523.25, 0.09, "triangle", 0.1);
    setTimeout(() => playTon(659.25, 0.09, "triangle", 0.1), 85);
    setTimeout(() => playTon(783.99, 0.12, "triangle", 0.1), 170);
    setTimeout(() => playTon(1046.5, 0.22, "triangle", 0.11), 260);
}

function zvukFanfara() {
    const note = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delay = [0, 95, 190, 290, 410, 510];
    note.forEach((f, i) => {
        setTimeout(() => playTon(f, i === note.length - 1 ? 0.35 : 0.12, "triangle", 0.1), delay[i]);
    });
}

// Kratko "ding-dong" kad se prođe kroz usputnu stanicu
function zvukStanica() {
    playTon(784, 0.18, "sine", 0.07);
    setTimeout(() => playTon(587, 0.28, "sine", 0.07), 140);
}

// Zvučno upozorenje u zadnjih 5 sekundi tajmera
function zvukTick(hitno = false) {
    playTon(hitno ? 980 : 720, 0.055, "triangle", hitno ? 0.07 : 0.045);
}

// Zvuk za prometni događaj (pozitivan / negativan)
function zvukDogadaj(tip) {
    if (tip === "pos") {
        setTimeout(() => {
            playTon(659.25, 0.1, "triangle", 0.08);
            setTimeout(() => playTon(987.77, 0.16, "triangle", 0.085), 90);
        }, 220);
    } else {
        setTimeout(() => {
            playTon(330, 0.12, "sawtooth", 0.055);
            setTimeout(() => playTon(233, 0.22, "sawtooth", 0.06), 110);
        }, 220);
    }
}

function zvukHint() {
    playTon(698.46, 0.08, "sine", 0.065);
    setTimeout(() => playTon(880, 0.12, "sine", 0.065), 80);
}

function zvukNetocno() {
    playTon(220, 0.16, "sawtooth", 0.07);
}

function ispaliKonfete(veliki = false) {
    if (typeof confetti !== "function") return;
    if (veliki) {
        confetti({ particleCount: 70, spread: 70, origin: { x: 0.25, y: 0.6 }, colors: ["#f5c518", "#22c55e", "#ffffff"] });
        setTimeout(() => {
            confetti({ particleCount: 70, spread: 70, origin: { x: 0.75, y: 0.6 }, colors: ["#f5c518", "#22c55e", "#ffffff"] });
        }, 180);
    } else {
        confetti({ particleCount: 42, spread: 58, origin: { y: 0.65 }, colors: ["#f5c518", "#22c55e", "#3b82f6", "#a855f7"] });
    }
}

function toggleZvuk() {
    zvukUkljucen = !zvukUkljucen;
    const btn = document.getElementById("btn-sound");
    btn.innerHTML = zvukUkljucen ? SVG_SOUND_ON : SVG_SOUND_OFF;
    btn.classList.toggle("active", zvukUkljucen);
}

// ==========================================
// 3B. SPREMANJE I OBNOVA AKTIVNE PARTIJE (REFRESH)
// ==========================================
function spremiSesiju() {
    if (!igraAktivna || !pitanja.length) return;
    try {
        const payload = {
            v: 2,
            datum: danasnjiKljuc(),
            ts: Date.now(),
            rutaId: aktivnaRuta.id,
            mod: igraMod,
            pitanjaQ: pitanja.map(p => p.q),
            index,
            prijedeniMetri,
            povijest,
            streak,
            dogadajIskoristen,
            planiraniDogadajIndex,
            planiraniDogadajTekst: planiraniDogadaj ? planiraniDogadaj.tekst : null,
            faza: trenutnaFaza,
            preostaloMs: Math.round(preostaloMs),
            zadnjiFact: trenutnaFaza === "fact" ? zadnjiFactPodaci : null,
            zadnjaIkona,
            pomocIskoristena,
            trenutniHintTekst
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch (e) {}
}

function obrisiSesiju() {
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
}

function ucitajSesiju() {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const s = JSON.parse(raw);
        if (!s || s.v !== 2 || !Array.isArray(s.pitanjaQ) || !s.pitanjaQ.length) return null;
        if (s.mod === "daily" && s.datum !== danasnjiKljuc()) {
            obrisiSesiju();
            return null;
        }
        if (Date.now() - (s.ts || 0) > 86400000) {
            obrisiSesiju();
            return null;
        }
        if (typeof s.index !== "number" || s.index < 0 || s.index >= s.pitanjaQ.length) {
            obrisiSesiju();
            return null;
        }
        const mapiranaPitanja = s.pitanjaQ.map(q => svaPitanja.find(p => p.q === q)).filter(Boolean);
        if (mapiranaPitanja.length !== s.pitanjaQ.length) {
            obrisiSesiju();
            return null;
        }
        s._pitanja = mapiranaPitanja;
        return s;
    } catch (e) {
        return null;
    }
}

function obnoviSesiju(s) {
    igraMod = s.mod === "free" ? "free" : "daily";
    document.getElementById("tab-daily").classList.toggle("active", igraMod === "daily");
    document.getElementById("tab-free").classList.toggle("active", igraMod === "free");

    pitanja = s._pitanja;
    index = s.index;
    prijedeniMetri = Math.max(0, Math.min(UKUPNO_KM * 1000, Number(s.prijedeniMetri) || 0));
    povijest = Array.isArray(s.povijest) ? s.povijest : [];
    streak = Number(s.streak) || 0;
    dogadajIskoristen = !!s.dogadajIskoristen;
    planiraniDogadajIndex = typeof s.planiraniDogadajIndex === "number" ? s.planiraniDogadajIndex : -1;
    planiraniDogadaj = s.planiraniDogadajTekst
        ? PROMETNI_DOGADAJI.find(d => d.tekst === s.planiraniDogadajTekst) || null
        : null;
    zadnjaIkona = s.zadnjaIkona || "pjesice";
    pomocIskoristena = !!s.pomocIskoristena;
    trenutniHintTekst = s.trenutniHintTekst || "";
    trenutnaFaza = s.faza === "fact" ? "fact" : "quiz";
    zadnjiFactPodaci = s.zadnjiFact || null;
    igraAktivna = true;

    document.body.classList.add("u-igri");
    document.getElementById("route-menu").classList.remove("open");
    const splash = document.getElementById("splash-screen");
    splash.style.opacity = "0";
    splash.style.display = "none";

    document.getElementById("map-controls").style.display = "flex";
    document.getElementById("progress-wrap").style.display = "flex";
    document.getElementById("mode-pill").style.display = "block";
    document.getElementById("mode-pill").innerText =
        igraMod === "daily" ? `Dnevni #${brojDana()}` : "Slobodna igra";
    document.getElementById("end-board").style.display = "none";

    const badge = document.getElementById("streak-indicator");
    if (streak >= 3) {
        badge.innerText = `Niz x${streak}!`;
        badge.classList.add("active");
    } else {
        badge.classList.remove("active");
    }

    if (marker) marker.setIcon(getMarkerIcon(zadnjaIkona));
    azurirajKartu(false);

    if (trenutnaFaza === "fact" && zadnjiFactPodaci) {
        zakljucano = true;
        prikaziFunFact(
            pitanja[index],
            zadnjiFactPodaci.prijevoz,
            zadnjiFactPodaci.ikonaKljuc,
            zadnjiFactPodaci.pillTekst,
            zadnjiFactPodaci.odabraniTekst,
            zadnjiFactPodaci.odabraniPrijevoz,
            zadnjiFactPodaci.dogadaj
        );
    } else {
        document.getElementById("fact-box").style.display = "none";
        document.getElementById("quiz-box").style.display = "flex";
        const preostalo = Math.max(3000, Math.min(VRIJEME_PO_PITANJU * 1000, Number(s.preostaloMs) || VRIJEME_PO_PITANJU * 1000));
        ucitajPitanje(preostalo, trenutniHintTekst);
    }

    setTimeout(() => {
        map.invalidateSize();
        postaviKameru(true);
    }, 120);
}

// ==========================================
// 4. OSOBNA STATISTIKA (localStorage)
// ==========================================
function praznaStatistika() {
    return {
        odigrano: 0,
        ciljeva: 0,
        ukupnoPct: 0,
        dnevniNiz: 0,
        najboljiDnevniNiz: 0,
        zadnjiDnevniDatum: null,
        osvojeneRute: [],
        prijevozi: { pjesice: 0, nextbike: 0, promet: 0, ftours: 0, rimac: 0, spid: 0, editin: 0 }
    };
}

function ucitajStatistiku() {
    try {
        const raw = localStorage.getItem(STATS_KEY);
        if (!raw) return praznaStatistika();
        const parsed = JSON.parse(raw);
        return {
            ...praznaStatistika(),
            ...parsed,
            osvojeneRute: Array.isArray(parsed.osvojeneRute) ? parsed.osvojeneRute : [],
            prijevozi: { ...praznaStatistika().prijevozi, ...(parsed.prijevozi || {}) }
        };
    } catch (e) {
        return praznaStatistika();
    }
}

function spremiStatistiku(st) {
    try {
        localStorage.setItem(STATS_KEY, JSON.stringify(st));
    } catch (e) {}
}

function zabiljeziPartijuUStatistiku(rezultat) {
    const st = ucitajStatistiku();
    st.odigrano += 1;
    if (rezultat.stigao) {
        st.ciljeva += 1;
        if (rezultat.rutaId && !st.osvojeneRute.includes(rezultat.rutaId)) {
            st.osvojeneRute.push(rezultat.rutaId);
        }
    }
    st.ukupnoPct += rezultat.pct;

    rezultat.povijest.forEach(h => {
        if (h.prijevozKljuc && st.prijevozi[h.prijevozKljuc] !== undefined) {
            st.prijevozi[h.prijevozKljuc] += 1;
        }
    });

    if (rezultat.mod === "daily") {
        const danas = danasnjiKljuc();
        const jucer = jucerKljuc();
        if (st.zadnjiDnevniDatum !== danas) {
            st.dnevniNiz = st.zadnjiDnevniDatum === jucer ? st.dnevniNiz + 1 : 1;
            st.najboljiDnevniNiz = Math.max(st.najboljiDnevniNiz, st.dnevniNiz);
            st.zadnjiDnevniDatum = danas;
        }
    }

    spremiStatistiku(st);
    buildRouteMenu();
}

function otvoriStatistiku() {
    const st = ucitajStatistiku();
    document.getElementById("stat-played").innerText = st.odigrano;
    document.getElementById("stat-streak").innerText = st.dnevniNiz;
    document.getElementById("stat-goals").innerText = st.ciljeva;
    const prosjek = st.odigrano > 0 ? Math.round(st.ukupnoPct / st.odigrano) : 0;
    document.getElementById("stat-avg").innerText = `${prosjek}%`;
    document.getElementById("stat-best-streak").innerText =
        `Najbolji dnevni niz: ${st.najboljiDnevniNiz} ${st.najboljiDnevniNiz === 1 ? "dan" : "dana"}`;

    const osvojene = st.osvojeneRute || [];
    const routesTitle = document.getElementById("stats-routes-title");
    if (routesTitle) routesTitle.innerText = `Osvojene rute (${osvojene.length} / ${ROUTES.length})`;
    const routesEl = document.getElementById("stats-routes");
    if (routesEl) {
        routesEl.innerHTML = ROUTES.map(r => {
            const ok = osvojene.includes(r.id);
            const ime = r.stanice[0].n;
            return `<span class="route-badge ${ok ? "done" : ""}">${ok ? SVG_CHECK : ""}${ime}</span>`;
        }).join("");
    }

    const maxCount = Math.max(1, ...Object.values(st.prijevozi));
    document.getElementById("stats-bars").innerHTML = Object.entries(PRIJEVOZ_POSTOTCI)
        .map(([kljuc, info]) => {
            const cnt = st.prijevozi[kljuc] || 0;
            const width = cnt > 0 ? Math.max(6, Math.round((cnt / maxCount) * 100)) : 0;
            return `
                <div class="stat-bar-row">
                    <span class="stat-bar-label"><span class="mini-ic">${getIkonaHTML(kljuc)}</span> ${info.naziv}</span>
                    <div class="stat-bar-track"><div class="stat-bar-fill" style="width:${width}%"></div></div>
                    <span class="stat-bar-count">${cnt}</span>
                </div>`;
        })
        .join("");

    document.getElementById("stats-modal").classList.add("open");
}

function zatvoriStatistiku(e) {
    if (!e || e.target.id === "stats-modal") {
        document.getElementById("stats-modal").classList.remove("open");
    }
}

function resetirajStatistiku() {
    if (!confirm("Sigurno želiš izbrisati svoju lokalnu statistiku?")) return;
    spremiStatistiku(praznaStatistika());
    buildRouteMenu();
    otvoriStatistiku();
}

// ==========================================
// 5. GEOMETRIJA I STANICE NA RUTI
// ==========================================
function haversineKm(a, b) {
    const R = 6371;
    const dLat = ((b[0] - a[0]) * Math.PI) / 180;
    const dLng = ((b[1] - a[1]) * Math.PI) / 180;
    const la1 = (a[0] * Math.PI) / 180;
    const la2 = (b[0] * Math.PI) / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
}

function izracunajCumDist() {
    routeCumDist = [0];
    for (let i = 1; i < routeCoords.length; i++) {
        routeCumDist.push(routeCumDist[i - 1] + haversineKm(routeCoords[i - 1], routeCoords[i]));
    }
    routeTotalKm = routeCumDist[routeCumDist.length - 1] || 0.001;
}

function projicirajStaniceNaRutu() {
    const stanice = aktivnaRuta.stanice;
    staniceSaKm = [];
    let zadnjiIdx = 0;

    for (let s = 0; s < stanice.length; s++) {
        const st = stanice[s];
        if (s === 0) {
            staniceSaKm.push({ ...st, km: 0, snapLat: routeCoords[0][0], snapLng: routeCoords[0][1] });
            continue;
        }
        if (s === stanice.length - 1) {
            const last = routeCoords[routeCoords.length - 1];
            staniceSaKm.push({ ...st, km: UKUPNO_KM, snapLat: last[0], snapLng: last[1] });
            continue;
        }

        let bestIdx = zadnjiIdx;
        let bestDist = Infinity;
        for (let i = zadnjiIdx; i < routeCoords.length; i++) {
            const d = haversineKm([st.lat, st.lng], routeCoords[i]);
            if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
            }
        }
        zadnjiIdx = bestIdx;
        const km = (routeCumDist[bestIdx] / routeTotalKm) * UKUPNO_KM;
        staniceSaKm.push({
            ...st,
            km,
            snapLat: routeCoords[bestIdx][0],
            snapLng: routeCoords[bestIdx][1]
        });
    }
}

function trenutnaISljedecaStanica(km) {
    if (!staniceSaKm.length) return { trenutna: aktivnaRuta.stanice[0], sljedeca: null };
    let trenutna = staniceSaKm[0];
    let sljedeca = staniceSaKm[1] || null;
    for (let i = 0; i < staniceSaKm.length; i++) {
        if (km >= staniceSaKm[i].km - 0.05) {
            trenutna = staniceSaKm[i];
            sljedeca = staniceSaKm[i + 1] || null;
        }
    }
    return { trenutna, sljedeca };
}

function tockaNaRuti(km) {
    if (!routeCoords || routeCoords.length < 2) {
        const s = aktivnaRuta.stanice[0];
        return { lat: s.lat, lng: s.lng, put: [[s.lat, s.lng]] };
    }
    const fr = Math.max(0, Math.min(1, km / UKUPNO_KM));
    const cilj = fr * routeTotalKm;
    for (let i = 1; i < routeCoords.length; i++) {
        if (routeCumDist[i] >= cilj) {
            const d0 = routeCumDist[i - 1];
            const d1 = routeCumDist[i];
            const t = d1 > d0 ? (cilj - d0) / (d1 - d0) : 0;
            const lat = routeCoords[i - 1][0] + (routeCoords[i][0] - routeCoords[i - 1][0]) * t;
            const lng = routeCoords[i - 1][1] + (routeCoords[i][1] - routeCoords[i - 1][1]) * t;
            return { lat, lng, put: routeCoords.slice(0, i).concat([[lat, lng]]) };
        }
    }
    const last = routeCoords[routeCoords.length - 1];
    return { lat: last[0], lng: last[1], put: routeCoords.slice() };
}

// ==========================================
// 6. FUZZY MATCH (LEVENSHTEIN)
// ==========================================
function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[m][n];
}

function pronadiFuzzyMatch(normUnos, odgovoriMap) {
    if (normUnos.length < 3) return null;
    const maxDozvoljeno = normUnos.length >= 6 ? 2 : 1;
    let najbolji = null;
    let najmanja = 999;
    let drugi = 999;

    for (const kljuc of Object.keys(odgovoriMap)) {
        const d = levenshtein(normUnos, normaliziraj(kljuc));
        if (d < najmanja) {
            drugi = najmanja;
            najmanja = d;
            najbolji = kljuc;
        } else if (d < drugi) {
            drugi = d;
        }
    }
    if (najmanja > 0 && najmanja <= maxDozvoljeno && (drugi - najmanja >= 1 || najmanja === 1)) {
        return { kandidat: najbolji, prijevozKljuc: odgovoriMap[najbolji] };
    }
    return null;
}

// ==========================================
// 7. KARTA, STILOVI I UČITAVANJE RUTE
// ==========================================
function postaviStilKarte(idx) {
    aktivniStilIdx = idx % MAP_STYLES.length;
    const stil = MAP_STYLES[aktivniStilIdx];
    if (aktivniTileLayer) map.removeLayer(aktivniTileLayer);
    if (aktivniOverlayLayer) {
        map.removeLayer(aktivniOverlayLayer);
        aktivniOverlayLayer = null;
    }
    aktivniTileLayer = L.tileLayer(stil.url, stil.options).addTo(map);
    if (stil.overlayUrl) {
        aktivniOverlayLayer = L.tileLayer(stil.overlayUrl, { maxZoom: stil.options.maxZoom || 18, opacity: 0.92 }).addTo(map);
    }
    document.querySelectorAll(".style-opt").forEach((el, i) => el.classList.toggle("active", i === aktivniStilIdx));
    if (pozadinskaObrubLinija) pozadinskaObrubLinija.setStyle({ color: stil.routeCasing || "#ffffff" });
    if (pozadinskaLinija) pozadinskaLinija.setStyle({ color: stil.routeBg });
    if (prijedenaLinija) prijedenaLinija.setStyle({ color: stil.routeDone });
    localStorage.setItem("dokle_map_style", String(aktivniStilIdx));
}

// Stil karte se bira samo na početnom zaslonu
function promijeniStilKarte(idx) {
    if (igraAktivna || document.body.classList.contains("u-igri")) return;
    postaviStilKarte(idx);
}

function iscrtajStanice(trenutnoKm = 0) {
    stopMarkers.forEach(m => map.removeLayer(m));
    stopMarkers = [];

    staniceSaKm.forEach((st, i) => {
        const jeStart = i === 0;
        const jeCilj = i === staniceSaKm.length - 1;
        const predjeno = trenutnoKm >= st.km - 0.05;
        const radius = jeStart || jeCilj ? 7 : 5.5;
        const fillColor = jeCilj ? "#f5c518" : predjeno ? "#22c55e" : "#ffffff";
        const color = jeCilj ? "#111827" : predjeno ? "#ffffff" : "#1e293b";

        const cm = L.circleMarker([st.snapLat, st.snapLng], {
            radius,
            color,
            weight: 2.5,
            fillColor,
            fillOpacity: 1
        }).addTo(map);

        cm.bindTooltip(`${st.n} (${st.km.toFixed(1)} km)`, {
            direction: "top",
            offset: [0, -8],
            className: "stop-tooltip"
        });
        stopMarkers.push(cm);
    });
}

function getMapPadding() {
    if (document.body.classList.contains("u-igri")) {
        const dock = document.getElementById("game-dock");
        const dockH = dock ? Math.max(220, dock.offsetHeight || 260) : 260;
        return {
            paddingTopLeft: [28, 132],
            paddingBottomRight: [28, Math.min(Math.round(window.innerHeight * 0.56), dockH + 28)]
        };
    }
    return {
        paddingTopLeft: [32, 76],
        paddingBottomRight: [32, 32]
    };
}

function centrirajNaTocku(latlng, zoom = null, animate = false) {
    if (!map) return;
    const targetZoom = zoom !== null ? zoom : map.getZoom();
    const dock = document.getElementById("game-dock");
    const dockH = document.body.classList.contains("u-igri") && dock ? (dock.offsetHeight || 260) : 0;
    const offsetY = Math.round(Math.max(0, dockH - 60) / 2.2);
    const projected = map.project(latlng, targetZoom);
    const shifted = L.point(projected.x, projected.y + offsetY);
    const targetLatLng = map.unproject(shifted, targetZoom);
    if (zoom !== null) {
        map.flyTo(targetLatLng, targetZoom, { animate, duration: animate ? 1.0 : 0 });
    } else {
        map.panTo(targetLatLng, { animate });
    }
}

function loadRoute(routeId, onReady = null) {
    const token = ++routeLoadToken;
    const r = ROUTES.find(x => x.id === routeId) || ROUTES[0];
    aktivnaRuta = r;
    try { localStorage.setItem(ROUTE_KEY, r.id); } catch (e) {}
    const startSt = r.stanice[0];
    const endSt = r.stanice[r.stanice.length - 1];

    document.getElementById("route-name-short").innerText = r.kratki;
    const endEl = document.getElementById("end-name");
    if (endEl) endEl.innerText = endSt.n;
    document.getElementById("current-stop").innerText = startSt.n;
    document.querySelectorAll(".route-option").forEach(el => {
        el.classList.toggle("active", el.dataset.id === r.id);
    });

    const coordParam = r.osrmWaypoints.map(p => `${p.lng},${p.lat}`).join(";");

    fetch(`https://router.project-osrm.org/route/v1/driving/${coordParam}?overview=full&geometries=geojson`)
        .then(res => {
            if (!res.ok) throw new Error("OSRM HTTP " + res.status);
            return res.json();
        })
        .then(data => {
            if (token !== routeLoadToken) return;
            if (data.code === "Ok" && data.routes && data.routes[0] && data.routes[0].geometry.coordinates.length > 1) {
                routeCoords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
                UKUPNO_KM = Math.max(1, data.routes[0].distance / 1000);
            } else {
                throw new Error("OSRM bez rute");
            }
        })
        .catch(() => {
            if (token !== routeLoadToken) return;
            routeCoords = r.stanice.map(s => [s.lat, s.lng]);
            izracunajCumDist();
            UKUPNO_KM = Math.max(r.fallbackKm, routeTotalKm);
        })
        .finally(() => {
            if (token !== routeLoadToken) return;
            izracunajCumDist();
            projicirajStaniceNaRutu();

            const stil = MAP_STYLES[aktivniStilIdx];
            if (map) {
                if (pozadinskaObrubLinija) map.removeLayer(pozadinskaObrubLinija);
                if (pozadinskaLinija) map.removeLayer(pozadinskaLinija);
                if (prijedenaLinija) map.removeLayer(prijedenaLinija);
                if (marker) map.removeLayer(marker);

                // Bijeli rub ceste + crvena isprekidana linija (po uzoru na dokle.eu)
                pozadinskaObrubLinija = L.polyline(routeCoords, {
                    color: stil.routeCasing || "#ffffff",
                    weight: 7.5,
                    opacity: 0.9
                }).addTo(map);

                pozadinskaLinija = L.polyline(routeCoords, {
                    color: stil.routeBg,
                    weight: 4,
                    dashArray: "7, 7",
                    opacity: 0.95
                }).addTo(map);

                prijedenaLinija = L.polyline([routeCoords[0]], {
                    color: stil.routeDone,
                    weight: 5.5
                }).addTo(map);

                iscrtajStanice(0);
                marker = L.marker(routeCoords[0], {
                    icon: getMarkerIcon("pjesice"),
                    zIndexOffset: 1000
                }).addTo(map);

                map.fitBounds(pozadinskaLinija.getBounds(), getMapPadding());
                setTimeout(() => map.invalidateSize(), 200);
            }

            document.getElementById("splash-subtitle").innerText = `${r.naziv} · ${UKUPNO_KM.toFixed(1)} km`;
            azurirajPutokaz(0);
            buildLegend();
            ucitajHighScore();
            osvjeziSplashGumb();
            if (typeof onReady === "function") {
                onReady();
            } else if (igraAktivna) {
                restartIgre();
            }
        });
}

function buildLegend() {
    const c = document.getElementById("legend-container");
    c.innerHTML = Object.entries(PRIJEVOZ_POSTOTCI)
        .map(
            ([k, p]) => `
            <div class="legend-item">
                <div class="legend-icon">${getIkonaHTML(p.ikona)}</div>
                <div class="legend-name">${p.naziv}</div>
                <div class="legend-km">+${(UKUPNO_KM * p.postotak).toFixed(1)} km</div>
            </div>`
        )
        .join("");
}

// ==========================================
// 8. IZBORNIK RUTA I MOD IGRE
// ==========================================
function toggleRouteMenu(e) {
    e.stopPropagation();
    if (document.body.classList.contains("u-igri")) return; // ruta se bira samo prije starta
    document.getElementById("route-menu").classList.toggle("open");
}

document.addEventListener("click", () => {
    document.getElementById("route-menu").classList.remove("open");
});

function buildRouteMenu() {
    const osvojene = ucitajStatistiku().osvojeneRute || [];
    document.getElementById("route-menu").innerHTML = ROUTES.map(
        r => {
            const ok = osvojene.includes(r.id);
            return `
        <button class="route-option ${r.id === aktivnaRuta.id ? "active" : ""}" data-id="${r.id}"
                onclick="event.stopPropagation();document.getElementById('route-menu').classList.remove('open');loadRoute('${r.id}')">
            <span class="route-opt-head">
                <span class="route-opt-title">${SVG_PIN} ${r.naziv}</span>
                ${ok ? `<span class="route-done-chip" title="Ruta osvojena">${SVG_CHECK}</span>` : ""}
            </span>
            <small>${r.opis}</small>
        </button>`;
        }
    ).join("");
}

function odaberiMod(mod) {
    igraMod = mod;
    document.getElementById("tab-daily").classList.toggle("active", mod === "daily");
    document.getElementById("tab-free").classList.toggle("active", mod === "free");
    osvjeziSplashGumb();
}

function osvjeziSplashGumb() {
    const btn = document.getElementById("start-btn");
    const note = document.getElementById("daily-done-note");
    const spremljeno = ucitajDnevniRezultat();
    if (igraMod === "daily" && spremljeno) {
        note.style.display = "block";
        btn.innerText = `Pogledaj današnji rezultat (${spremljeno.km.toFixed(1)} km)`;
    } else {
        note.style.display = "none";
        btn.innerText =
            igraMod === "daily"
                ? `Dnevni izazov iz ${aktivnaRuta.startGram}`
                : `Slobodna igra iz ${aktivnaRuta.startGram}`;
    }
}

// ==========================================
// 9. TOK IGRE I VIZUALNA TRAKA VREMENA
// ==========================================
function pokreniIgru() {
    if (igraMod === "daily") {
        const spremljeno = ucitajDnevniRezultat();
        if (spremljeno) {
            prikaziSpremljeniDnevni(spremljeno);
            return;
        }
    }
    igraAktivna = true;
    document.body.classList.add("u-igri");
    document.getElementById("route-menu").classList.remove("open");
    const splash = document.getElementById("splash-screen");
    splash.style.opacity = "0";
    setTimeout(() => { splash.style.display = "none"; }, 350);
    document.getElementById("map-controls").style.display = "flex";
    document.getElementById("progress-wrap").style.display = "flex";
    document.getElementById("mode-pill").style.display = "block";
    document.getElementById("mode-pill").innerText =
        igraMod === "daily" ? `Dnevni #${brojDana()}` : "Slobodna igra";
    document.getElementById("quiz-box").style.display = "flex";
    setTimeout(() => map.invalidateSize(), 100);
    restartIgre();
    postaviKameru(true);
}

function pokreniSlobodnuIgru() {
    odaberiMod("free");
    document.getElementById("end-board").style.display = "none";
    pokreniIgru();
}

function vratiSeNaPocetak() {
    igraAktivna = false;
    obrisiSesiju();
    if (markerAnimId) { cancelAnimationFrame(markerAnimId); markerAnimId = null; }
    fuzzyPending = null;
    document.getElementById("fuzzy-modal").classList.remove("open");
    document.getElementById("station-toast").classList.remove("show");
    document.getElementById("streak-indicator").classList.remove("active");
    document.body.classList.remove("u-igri");
    zaustaviTimer();
    zaustaviDnevniOdbrojavanje();
    document.getElementById("end-board").style.display = "none";
    document.getElementById("splash-screen").style.display = "flex";
    setTimeout(() => { document.getElementById("splash-screen").style.opacity = "1"; }, 30);
    document.getElementById("map-controls").style.display = "none";
    document.getElementById("progress-wrap").style.display = "none";
    document.getElementById("mode-pill").style.display = "none";
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("fact-box").style.display = "none";
    osvjeziSplashGumb();
    map.invalidateSize();
    if (routeCoords.length) {
        map.flyToBounds(L.latLngBounds(routeCoords), { ...getMapPadding(), animate: true, duration: 1.0 });
    }
}

function azurirajTimerUI() {
    const ukupnoMs = VRIJEME_PO_PITANJU * 1000;
    const sekunde = Math.ceil(preostaloMs / 1000);
    const pct = Math.max(0, Math.min(100, (preostaloMs / ukupnoMs) * 100));

    const badge = document.getElementById("timer");
    const secEl = document.getElementById("timer-sec");
    if (secEl) secEl.innerText = `${sekunde}s`;
    badge.style.color = sekunde <= 8 ? "var(--red)" : "var(--text-dim)";

    const bar = document.getElementById("timer-bar-fill");
    bar.style.width = `${pct}%`;
    if (pct > 50) bar.style.backgroundColor = "var(--green-bright)";
    else if (pct > 25) bar.style.backgroundColor = "var(--yellow)";
    else bar.style.backgroundColor = "var(--red)";
}

function pokreniTimer(pocetnoMs = VRIJEME_PO_PITANJU * 1000) {
    zaustaviTimer();
    preostaloMs = pocetnoMs;
    zadnjaTickSekunda = Math.ceil(preostaloMs / 1000);
    azurirajTimerUI();
    let zadnjiTick = performance.now();
    zadnjeSpremanjeTimera = zadnjiTick;

    timerInterval = setInterval(() => {
        if (zakljucano) {
            zaustaviTimer();
            return;
        }
        const sada = performance.now();
        preostaloMs = Math.max(0, preostaloMs - (sada - zadnjiTick));
        zadnjiTick = sada;
        azurirajTimerUI();

        const sek = Math.ceil(preostaloMs / 1000);
        if (sek !== zadnjaTickSekunda) {
            zadnjaTickSekunda = sek;
            if (sek >= 1 && sek <= 5) zvukTick(sek === 1);
        }

        if (sada - zadnjeSpremanjeTimera >= 1000) {
            zadnjeSpremanjeTimera = sada;
            spremiSesiju();
        }

        if (preostaloMs <= 0) {
            zaustaviTimer();
            istekloVrijeme();
        }
    }, 100);
}

function istekloVrijeme() {
    if (zakljucano) return;
    document.getElementById("fuzzy-modal").classList.remove("open");
    fuzzyPending = null;
    document.getElementById("feedback-msg").innerText = "Vrijeme je isteklo!";
    document.getElementById("feedback-msg").style.color = "var(--red)";
    preskociPitanje(true);
}

function zaustaviTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function osvjeziHintGumb() {
    const btn = document.getElementById("btn-hint");
    if (!btn) return;
    btn.disabled = pomocIskoristena;
    btn.title = pomocIskoristena
        ? "Pomoć je već iskorištena u ovoj partiji"
        : "Otkrij prvo slovo jednog odgovora (-3s, jednom po partiji)";
}

function koristiPomoc() {
    if (zakljucano || pomocIskoristena) return;
    const p = pitanja[index];
    if (!p || !p.odgovori) return;

    const kandidati = Object.entries(p.odgovori)
        .filter(([, v]) => v === "promet" || v === "ftours")
        .map(([k]) => k);
    const pool = kandidati.length ? kandidati : Object.keys(p.odgovori);
    const odabrani = pool[Math.floor(Math.random() * pool.length)];
    const prvoSlovo = odabrani.trim().charAt(0).toUpperCase();
    const brojSlova = odabrani.replace(/\s+/g, "").length;
    const rijeci = odabrani.trim().split(/\s+/).length;

    pomocIskoristena = true;
    osvjeziHintGumb();
    zvukHint();

    preostaloMs = Math.max(1000, preostaloMs - 3000);
    azurirajTimerUI();

    trenutniHintTekst = rijeci > 1
        ? `Pomoć (-3s): počinje na "${prvoSlovo}" (${rijeci} riječi, ${brojSlova} slova)`
        : `Pomoć (-3s): počinje na "${prvoSlovo}" (${brojSlova} slova)`;
    const hintEl = document.getElementById("hint-msg");
    if (hintEl) hintEl.innerText = trenutniHintTekst;
    document.getElementById("answer-input").focus();
    spremiSesiju();
}

function ucitajPitanje(pocetnoMs = VRIJEME_PO_PITANJU * 1000, spremljeniHint = "") {
    if (index >= pitanja.length) {
        zavrsiIgru();
        return;
    }
    zakljucano = false;
    trenutnaFaza = "quiz";
    zadnjiFactPodaci = null;
    trenutniHintTekst = spremljeniHint || "";
    const p = pitanja[index];
    document.getElementById("q-category").innerText = p.kategorija;
    document.getElementById("q-counter").innerText = `Pitanje ${index + 1} / ${pitanja.length}`;
    document.getElementById("q-text").innerText = p.q;
    const inp = document.getElementById("answer-input");
    inp.value = "";
    inp.disabled = false;
    inp.focus();
    document.getElementById("feedback-msg").innerText = "";
    const hintEl = document.getElementById("hint-msg");
    if (hintEl) hintEl.innerText = trenutniHintTekst;
    osvjeziHintGumb();
    pokreniTimer(pocetnoMs);
    spremiSesiju();
}

function provjeriOdgovor() {
    if (zakljucano) return;
    const sirovi = document.getElementById("answer-input").value.trim();
    const normUnos = normaliziraj(sirovi);
    if (!normUnos) return;

    const p = pitanja[index];
    const tocanKljuc = Object.keys(p.odgovori).find(k => normaliziraj(k) === normUnos);
    if (tocanKljuc) {
        obradiTocno(p, p.odgovori[tocanKljuc], tocanKljuc, false);
        return;
    }

    const fuzzy = pronadiFuzzyMatch(normUnos, p.odgovori);
    if (fuzzy) {
        fuzzyPending = { kandidat: fuzzy.kandidat, prijevozKljuc: fuzzy.prijevozKljuc };
        document.getElementById("fuzzy-text").innerHTML =
            `Jesi li mislio <span class="fuzzy-word">${fuzzy.kandidat.toUpperCase()}</span>?`;
        document.getElementById("fuzzy-modal").classList.add("open");
        return;
    }

    handleNetocno();
}

function fuzzyPotvrdi(da) {
    document.getElementById("fuzzy-modal").classList.remove("open");
    if (da && fuzzyPending && !zakljucano) {
        obradiTocno(pitanja[index], fuzzyPending.prijevozKljuc, fuzzyPending.kandidat, true);
    } else if (!da && !zakljucano) {
        handleNetocno();
    }
    fuzzyPending = null;
}

function handleNetocno() {
    preostaloMs = Math.max(0, preostaloMs - 2000);
    azurirajTimerUI();

    const quizBox = document.getElementById("quiz-box");
    quizBox.classList.remove("shake");
    void quizBox.offsetWidth;
    quizBox.classList.add("shake");
    setTimeout(() => quizBox.classList.remove("shake"), 380);

    zvukNetocno();

    if (preostaloMs <= 0) {
        zaustaviTimer();
        istekloVrijeme();
        return;
    }

    document.getElementById("feedback-msg").innerText = "Ne poznajem taj odgovor — pokušaj ponovno (-2s)";
    document.getElementById("feedback-msg").style.color = "var(--red)";
    const inp = document.getElementById("answer-input");
    inp.value = "";
    inp.focus();
    spremiSesiju();
}

function obradiTocno(pitanje, prijevozKljuc, prikazaniTekst, isFuzzy = false) {
    zakljucano = true;
    zaustaviTimer();
    document.getElementById("answer-input").disabled = true;

    const baza = PRIJEVOZ_POSTOTCI[prijevozKljuc];
    let osvojeniKm = prijevozKm(prijevozKljuc);
    streak++;

    const bonusi = [];
    if (streak >= 3) {
        osvojeniKm += UKUPNO_KM * 0.03;
        bonusi.push("Niz");
        const badge = document.getElementById("streak-indicator");
        badge.innerText = `Niz x${streak}!`;
        badge.classList.add("active");
    }
    if (preostaloMs >= (VRIJEME_PO_PITANJU - 7) * 1000) {
        osvojeniKm += UKUPNO_KM * 0.02;
        bonusi.push("Brzina");
    }

    let aktiviraniDogadaj = null;
    if (!dogadajIskoristen && index >= planiraniDogadajIndex && planiraniDogadaj) {
        dogadajIskoristen = true;
        const deltaKm = UKUPNO_KM * planiraniDogadaj.deltaPostotak;
        if (!(deltaKm < 0 && prijedeniMetri / 1000 + osvojeniKm >= UKUPNO_KM)) {
            aktiviraniDogadaj = { ...planiraniDogadaj, deltaKm };
        }
    }

    const staroKm = prijedeniMetri / 1000;
    const ukupnoDodanoKm = Math.max(0.1, osvojeniKm + (aktiviraniDogadaj ? aktiviraniDogadaj.deltaKm : 0));
    prijedeniMetri = Math.max(0, Math.min(UKUPNO_KM * 1000, prijedeniMetri + ukupnoDodanoKm * 1000));

    document.getElementById("quiz-box").classList.add("pulse-green");
    setTimeout(() => document.getElementById("quiz-box").classList.remove("pulse-green"), 550);

    povijest.push({
        kategorija: pitanje.kategorija,
        tekst: prikazaniTekst.toUpperCase(),
        km: `+${ukupnoDodanoKm.toFixed(1)} km`,
        oznaka: baza.oznaka || baza.naziv,
        prijevozKljuc,
        uspjeh: true
    });

    zadnjaIkona = baza.ikona;
    marker.setIcon(getMarkerIcon(baza.ikona));

    if (prijevozKljuc === "editin" || prijevozKljuc === "spid") {
        zvukRijetko();
        ispaliKonfete(false);
    } else {
        zvukTocno();
    }
    if (aktiviraniDogadaj) zvukDogadaj(aktiviraniDogadaj.tip);

    const factPrijevoz = { naziv: baza.naziv, km: osvojeniKm, rijetkost: baza.rijetkost, bonusi };
    const pillTekst = `${prikazaniTekst.toUpperCase()}${isFuzzy ? " (prihvaćeno)" : ""}`;
    trenutnaFaza = "fact";
    zadnjiFactPodaci = {
        prijevoz: factPrijevoz,
        ikonaKljuc: baza.ikona,
        pillTekst,
        odabraniTekst: prikazaniTekst,
        odabraniPrijevoz: prijevozKljuc,
        dogadaj: aktiviraniDogadaj
    };

    prikaziFunFact(
        pitanje,
        factPrijevoz,
        baza.ikona,
        pillTekst,
        prikazaniTekst,
        prijevozKljuc,
        aktiviraniDogadaj
    );
    spremiSesiju();
    azurirajKartu(true, staroKm);
}

function preskociPitanje(isteklo = false) {
    if (zakljucano) return;
    zakljucano = true;
    zaustaviTimer();
    document.getElementById("answer-input").disabled = true;
    streak = 0;
    document.getElementById("streak-indicator").classList.remove("active");
    const p = pitanja[index];
    const etiketa = isteklo ? "ISTEKLO VRIJEME" : "PRESKOČENO";
    povijest.push({
        kategorija: p.kategorija,
        tekst: etiketa,
        km: "0.0 km",
        oznaka: "—",
        prijevozKljuc: null,
        uspjeh: false
    });
    const factPrijevoz = { naziv: isteklo ? "Vrijeme isteklo" : "Preskočeno", km: 0, bonusi: [] };
    trenutnaFaza = "fact";
    zadnjiFactPodaci = {
        prijevoz: factPrijevoz,
        ikonaKljuc: "krivo",
        pillTekst: etiketa,
        odabraniTekst: "",
        odabraniPrijevoz: null,
        dogadaj: null
    };
    prikaziFunFact(
        p,
        factPrijevoz,
        "krivo",
        etiketa,
        "",
        null,
        null
    );
    spremiSesiju();
}

function prikaziFunFact(p, prijevoz, ikonaKljuc, pillTekst, odabraniTekst, odabraniPrijevoz, dogadaj) {
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("fact-box").style.display = "flex";
    document.getElementById("fact-text").innerText = p.fact;

    const pill = document.getElementById("fact-answer-pill");
    pill.innerText = pillTekst;
    pill.style.color = ikonaKljuc === "krivo" ? "var(--red)" : "var(--green-bright)";

    const evBanner = document.getElementById("event-banner");
    if (dogadaj) {
        const znak = dogadaj.deltaKm >= 0 ? "+" : "";
        evBanner.className = `event-banner ${dogadaj.tip}`;
        evBanner.innerText = `Prometni događaj: ${dogadaj.tekst} (${znak}${dogadaj.deltaKm.toFixed(1)} km)`;
        evBanner.style.display = "block";
    } else {
        evBanner.style.display = "none";
    }

    document.getElementById("transport-icon").innerHTML = getIkonaHTML(ikonaKljuc);
    document.getElementById("transport-name").innerText = prijevoz.naziv;
    const bonusTxt = prijevoz.bonusi && prijevoz.bonusi.length ? ` (${prijevoz.bonusi.join(" · ")})` : "";
    document.getElementById("transport-km").innerText = `+${prijevoz.km.toFixed(1)} km${bonusTxt}`;

    const rar = document.getElementById("rarity-line");
    if (prijevoz.rijetkost) {
        rar.style.display = "block";
        rar.innerText = `${prijevoz.rijetkost} igrača daje ovaj odgovor`;
    } else {
        rar.style.display = "none";
    }
    document.getElementById("next-btn").innerText =
        index + 1 >= pitanja.length ? "Pogledaj rezultat" : "Dalje →";
}

function sljedecePitanje() {
    document.getElementById("fact-box").style.display = "none";
    index++;
    if (index >= pitanja.length) {
        zavrsiIgru();
        return;
    }
    document.getElementById("quiz-box").style.display = "flex";
    ucitajPitanje();
}

// ==========================================
// 10. AŽURIRANJE KARTE I ANIMACIJA
// ==========================================
// Zeleni putokaz na karti s idućim stanicama i ciljem (po uzoru na dokle.eu)
function azurirajPutokaz(km) {
    const sign = document.getElementById("highway-sign");
    if (!sign || !staniceSaKm.length) return;
    const preostale = staniceSaKm.filter(s => s.km > km + 0.05);
    const cilj = staniceSaKm[staniceSaKm.length - 1];
    const redovi = [];
    if (!preostale.length) {
        redovi.push({ n: cilj.n, dist: 0, cilj: true });
    } else {
        const zaPrikaz = preostale.slice(0, 2);
        if (!zaPrikaz.includes(cilj)) zaPrikaz.push(cilj);
        zaPrikaz.forEach(st => {
            redovi.push({ n: st.n, dist: Math.max(0, st.km - km), cilj: st === cilj });
        });
    }
    sign.innerHTML = redovi
        .map(
            r => `<div class="sign-row ${r.cilj ? "is-goal" : ""}"><span>${r.n}</span><strong>${r.dist.toFixed(1)} km</strong></div>`
        )
        .join("");
}

function prikaziStanicaToast(stanica) {
    const toast = document.getElementById("station-toast");
    if (!toast || !stanica) return;
    document.getElementById("station-toast-kicker").innerText = `STIGAO SI · ${stanica.km.toFixed(1)} KM`;
    document.getElementById("station-toast-name").innerText = stanica.n;
    document.getElementById("station-toast-msg").innerText = stanica.poruka || "";
    toast.classList.add("show");
    if (stationToastTimer) clearTimeout(stationToastTimer);
    stationToastTimer = setTimeout(() => toast.classList.remove("show"), 2900);
}

function azurirajKartu(animiraj = false, odKm = null) {
    const km = prijedeniMetri / 1000;
    const pct = Math.min(100, Math.round((km / UKUPNO_KM) * 100));
    const { trenutna, sljedeca } = trenutnaISljedecaStanica(km);

    document.getElementById("current-stop").innerText = trenutna.n;
    document.getElementById("traveled-km").innerText = `${km.toFixed(1)} km od starta`;
    azurirajPutokaz(km);
    document.getElementById("progress-bar").style.width = `${pct}%`;
    document.getElementById("progress-pct").innerText = `${pct}%`;
    document.getElementById("next-stop-label").innerText = sljedeca
        ? `Sljedeća: ${sljedeca.n} (za ${Math.max(0, sljedeca.km - km).toFixed(1)} km)`
        : "Stigao si na cilj!";

    if (!routeCoords || routeCoords.length < 2) return;

    if (animiraj) {
        animirajMarkerDuZRute(odKm ?? km, km, 1450);
    } else {
        const tocka = tockaNaRuti(km);
        marker.setLatLng([tocka.lat, tocka.lng]);
        prijedenaLinija.setLatLngs(tocka.put);
        iscrtajStanice(km);
        if (kameraPrati) centrirajNaTocku([tocka.lat, tocka.lng], null, false);
    }
}

function animirajMarkerDuZRute(kmOd, kmDo, trajanje) {
    if (markerAnimId) cancelAnimationFrame(markerAnimId);
    const start = performance.now();
    // usputne stanice (bez cilja, njega slavi fanfara) koje marker prolazi na ovom potezu
    const prolazne = kmDo > kmOd
        ? staniceSaKm.slice(1, -1).filter(s => s.km > kmOd + 0.01 && s.km <= kmDo + 0.01)
        : [];
    let sljedecaProlazna = 0;
    function frame(t) {
        const p = Math.min(1, (t - start) / trajanje);
        const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        const curKm = kmOd + (kmDo - kmOd) * ease;
        document.getElementById("traveled-km").innerText = `${curKm.toFixed(1)} km od starta`;
        azurirajPutokaz(curKm);
        while (sljedecaProlazna < prolazne.length && curKm >= prolazne[sljedecaProlazna].km) {
            zvukStanica();
            prikaziStanicaToast(prolazne[sljedecaProlazna]);
            sljedecaProlazna++;
        }
        const tocka = tockaNaRuti(curKm);
        marker.setLatLng([tocka.lat, tocka.lng]);
        prijedenaLinija.setLatLngs(tocka.put);
        if (kameraPrati) centrirajNaTocku([tocka.lat, tocka.lng], null, false);
        if (p < 1) {
            markerAnimId = requestAnimationFrame(frame);
        } else {
            markerAnimId = null;
            iscrtajStanice(kmDo);
        }
    }
    markerAnimId = requestAnimationFrame(frame);
}

function postaviKameru(prati) {
    kameraPrati = prati;
    document.getElementById("btn-follow").classList.toggle("active", prati);
    document.getElementById("btn-full").classList.toggle("active", !prati);
    if (prati && marker) {
        centrirajNaTocku(marker.getLatLng(), 14, true);
    } else if (routeCoords.length) {
        map.flyToBounds(L.latLngBounds(routeCoords), { ...getMapPadding(), animate: true, duration: 1.0 });
    }
}

function getMarkerIcon(kljuc) {
    return L.divIcon({
        className: "custom-marker",
        html: getIkonaHTML(kljuc),
        iconSize: [46, 46],
        iconAnchor: [23, 23]
    });
}

// ==========================================
// 11. ZAVRŠETAK IGRE, DIJELJENJE I EXPORT SLIKE
// ==========================================
function zavrsiIgru() {
    zaustaviTimer();
    igraAktivna = false;
    obrisiSesiju();
    const km = prijedeniMetri / 1000;
    const fali = Math.max(0, UKUPNO_KM - km);
    const pct = Math.min(100, Math.round((km / UKUPNO_KM) * 100));
    const stigao = km >= UKUPNO_KM - 0.05;
    const { trenutna, sljedeca } = trenutnaISljedecaStanica(km);

    const kljucHs = "dokle_hs_" + aktivnaRuta.id;
    const hs = parseFloat(localStorage.getItem(kljucHs)) || 0;
    let noviRekord = false;
    if (km > hs) {
        localStorage.setItem(kljucHs, km.toFixed(2));
        noviRekord = true;
    }
    ucitajHighScore();

    const rezultat = {
        dan: brojDana(),
        mod: igraMod,
        rutaId: aktivnaRuta.id,
        rutaNaziv: aktivnaRuta.naziv,
        km,
        ukupnoKm: UKUPNO_KM,
        fali,
        pct,
        stigao,
        stanica: trenutna.n,
        stanicaLokativ: trenutna.lokativ,
        stanicaPoruka: trenutna.poruka || "",
        sljedeca: sljedeca ? sljedeca.n : null,
        noviRekord,
        povijest
    };

    zabiljeziPartijuUStatistiku(rezultat);

    if (igraMod === "daily") {
        localStorage.setItem(dailyStorageKey(), JSON.stringify(rezultat));
    }

    if (stigao) {
        zvukFanfara();
        ispaliKonfete(true);
    }

    postaviKameru(false);
    prikaziZavrsnuTablu(rezultat);
}

function prikaziSpremljeniDnevni(rezultat) {
    document.body.classList.add("u-igri");
    const splash = document.getElementById("splash-screen");
    splash.style.opacity = "0";
    setTimeout(() => { splash.style.display = "none"; }, 300);
    document.getElementById("map-controls").style.display = "flex";
    document.getElementById("progress-wrap").style.display = "flex";
    document.getElementById("mode-pill").style.display = "block";
    document.getElementById("mode-pill").innerText = `Dnevni #${rezultat.dan}`;
    prijedeniMetri = rezultat.km * 1000;
    azurirajKartu(false);
    postaviKameru(false);
    prikaziZavrsnuTablu(rezultat);
}

// Glatko brojanje od 0 do cilja (npr. kilometri na završnoj tabli)
function animirajBroj(el, cilj, trajanje, format) {
    const start = performance.now();
    function frame(t) {
        const p = Math.min(1, (t - start) / trajanje);
        const ease = 1 - Math.pow(1 - p, 3);
        el.innerText = format(cilj * ease);
        if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

function prikaziZavrsnuTablu(r) {
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("fact-box").style.display = "none";
    document.getElementById("end-board").style.display = "block";

    document.getElementById("result-mode-tag").innerText =
        r.mod === "daily" ? `Dnevni izazov #${r.dan} · ${r.rutaNaziv}` : `Slobodna igra · ${r.rutaNaziv}`;
    document.getElementById("final-location").innerText = r.stigao
        ? `Stigao si na ${r.stanica}!`
        : `Stigao si do ${r.stanicaLokativ}`;
    document.getElementById("final-km").innerText = `${r.km.toFixed(1)} km`;
    animirajBroj(document.getElementById("final-km"), r.km, 900, v => `${v.toFixed(1)} km`);
    document.getElementById("final-pct").innerText = `${r.pct}% rute`;

    let komentar = r.stanicaPoruka || (r.stigao ? "Svaka čast! Stigao si do cilja!" : "");
    if (!r.stigao) {
        komentar += `${komentar ? " " : ""}Falilo ti je još ${r.fali.toFixed(1)} km do cilja.`;
    }
    if (r.noviRekord) komentar += " NOVI REKORD!";
    document.getElementById("final-comment").innerText = komentar;

    document.getElementById("emoji-strip").innerHTML = r.povijest
        .map(h => {
            const kljuc = h.prijevozKljuc || "krivo";
            const naziv = h.prijevozKljuc && PRIJEVOZ_POSTOTCI[h.prijevozKljuc] ? PRIJEVOZ_POSTOTCI[h.prijevozKljuc].naziv : "Preskočeno";
            return `<div class="strip-badge ${h.uspjeh ? "" : "miss"}" title="${naziv}: ${h.tekst}">${getIkonaHTML(kljuc)}</div>`;
        })
        .join("");

    document.getElementById("history-list").innerHTML = r.povijest
        .map(
            (h, i) => `
            <div class="history-item" style="${h.uspjeh ? "" : "opacity:0.68"}">
                <span class="history-left"><span class="mini-ic">${getIkonaHTML(h.prijevozKljuc || "krivo")}</span> <small>${i + 1}.</small> ${h.tekst}</span>
                <strong>${h.km}</strong>
            </div>`
        )
        .join("");

    const freeBtn = document.getElementById("btn-switch-free");
    freeBtn.innerText = r.mod === "daily" ? "Slobodna" : "Nova runda";

    const timerEl = document.getElementById("next-daily-timer");
    if (r.mod === "daily") {
        timerEl.style.display = "block";
        pokreniDnevniOdbrojavanje();
    } else {
        timerEl.style.display = "none";
        zaustaviDnevniOdbrojavanje();
    }

    window._shareData = r;
}

function pokreniDnevniOdbrojavanje() {
    zaustaviDnevniOdbrojavanje();
    const update = () => {
        const sada = new Date();
        const sutra = new Date(sada.getFullYear(), sada.getMonth(), sada.getDate() + 1);
        const diff = Math.max(0, Math.floor((sutra - sada) / 1000));
        const h = String(Math.floor(diff / 3600)).padStart(2, "0");
        const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
        const s = String(diff % 60).padStart(2, "0");
        document.getElementById("next-daily-timer").innerText = `Novi dnevni izazov za: ${h}:${m}:${s}`;
    };
    update();
    dailyCountdownInterval = setInterval(update, 1000);
}

function zaustaviDnevniOdbrojavanje() {
    if (dailyCountdownInterval) {
        clearInterval(dailyCountdownInterval);
        dailyCountdownInterval = null;
    }
}

function kopirajRezultat() {
    const r = window._shareData;
    if (!r) return;
    const traka = r.povijest
        .map(h => {
            if (!h.prijevozKljuc || !PRIJEVOZ_POSTOTCI[h.prijevozKljuc]) return "[—]";
            return `[${PRIJEVOZ_POSTOTCI[h.prijevozKljuc].oznaka}]`;
        })
        .join(" ");
    const naslov = r.mod === "daily" ? `Dokle, brate? #${r.dan}` : "Dokle, brate? (Slobodna)";
    const opis = r.stigao
        ? `Stigao do cilja (${r.stanica})!`
        : `Stigao do ${r.stanicaLokativ} (${r.km.toFixed(1)} / ${r.ukupnoKm.toFixed(1)} km · ${r.pct}%)`;
    const tekst = `${naslov} · ${r.rutaNaziv}\n${opis}\n${traka}`;

    navigator.clipboard
        .writeText(tekst)
        .then(() => {
            const btn = document.getElementById("btn-copy-res");
            const orig = btn.innerHTML;
            btn.innerText = "Kopirano!";
            setTimeout(() => { btn.innerHTML = orig; }, 2000);
        })
        .catch(() => alert(tekst));
}

function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxWidth && line) {
            ctx.fillText(line, x, curY);
            line = words[i];
            curY += lineHeight;
        } else {
            line = test;
        }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
}

function ucitajSlikuCanvas(src) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

async function spremiRezultatSliku() {
    const r = window._shareData;
    if (!r) return;

    const ucitaneSlike = {};
    const kljucevi = [...new Set(r.povijest.map(h => h.prijevozKljuc).filter(Boolean))];
    await Promise.all(
        kljucevi.map(async k => {
            const baza = SLIKE_BAZA[k];
            if (baza) ucitaneSlike[k] = await ucitajSlikuCanvas(`${baza}.${EKSTENZIJE[0]}`);
        })
    );

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#141c28";
    ctx.fillRect(0, 0, W, H);
    const g1 = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 120, 680);
    g1.addColorStop(0, "rgba(245, 197, 24, 0.16)");
    g1.addColorStop(1, "rgba(14, 14, 16, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W / 2, 155);
    ctx.rotate(-0.035);
    drawRoundedRect(ctx, -270, -56, 540, 118, 24);
    ctx.fillStyle = "#b8920a";
    ctx.fill();
    drawRoundedRect(ctx, -270, -68, 540, 118, 24);
    ctx.fillStyle = "#f5c518";
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#111111";
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.font = "900 66px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Dokle, brate?", 0, -6);
    ctx.restore();

    const cx = 74, cy = 275, cw = W - 148, ch = 890;
    drawRoundedRect(ctx, cx, cy, cw, ch, 36);
    ctx.fillStyle = "#136f3a";
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = "800 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const modTag = r.mod === "daily" ? `DNEVNI IZAZOV #${r.dan}` : "SLOBODNA IGRA";
    ctx.fillText(modTag, cx + 52, cy + 78);

    ctx.fillStyle = "#f5c518";
    ctx.font = "800 34px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(r.rutaNaziv, cx + 52, cy + 126);

    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 52, cy + 156);
    ctx.lineTo(cx + cw - 52, cy + 156);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 62px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const naslov = r.stigao ? `Stigao na ${r.stanica}!` : `Do ${r.stanicaLokativ}`;
    wrapCanvasText(ctx, naslov, cx + 52, cy + 245, cw - 104, 72);

    drawRoundedRect(ctx, cx + 52, cy + 320, cw - 104, 150, 22);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fill();

    ctx.fillStyle = "#f5c518";
    ctx.font = "900 72px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(`${r.km.toFixed(1)} km`, cx + 84, cy + 412);

    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 44px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(`${r.pct}% rute`, cx + cw - 84, cy + 408);

    const bx = cx + 52, by = cy + 510, bw = cw - 104, bh = 28;
    drawRoundedRect(ctx, bx, by, bw, bh, 14);
    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.fill();
    drawRoundedRect(ctx, bx, by, Math.max(28, (bw * r.pct) / 100), bh, 14);
    ctx.fillStyle = "#f5c518";
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "600 34px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const poruka = r.stanicaPoruka || (r.stigao ? "Svaka čast! Stigao si do cilja!" : `Falilo još ${r.fali.toFixed(1)} km.`);
    wrapCanvasText(ctx, poruka, cx + 52, cy + 605, cw - 104, 46);

    drawRoundedRect(ctx, cx + 52, cy + 720, cw - 104, 118, 22);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fill();

    const broj = r.povijest.length;
    const rad = 34;
    const gap = 18;
    const totalW = broj * (rad * 2) + Math.max(0, broj - 1) * gap;
    let startX = W / 2 - totalW / 2 + rad;
    const midY = cy + 779;

    r.povijest.forEach(h => {
        const img = h.prijevozKljuc ? ucitaneSlike[h.prijevozKljuc] : null;
        ctx.save();
        ctx.beginPath();
        ctx.arc(startX, midY, rad, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        if (img) {
            ctx.drawImage(img, startX - rad, midY - rad, rad * 2, rad * 2);
        } else {
            ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
            ctx.fillRect(startX - rad, midY - rad, rad * 2, rad * 2);
            ctx.strokeStyle = "#fca5a5";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(startX - 12, midY - 12);
            ctx.lineTo(startX + 12, midY + 12);
            ctx.moveTo(startX + 12, midY - 12);
            ctx.lineTo(startX - 12, midY + 12);
            ctx.stroke();
        }
        ctx.restore();
        ctx.beginPath();
        ctx.arc(startX, midY, rad, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = img ? "rgba(255,255,255,0.85)" : "rgba(239,68,68,0.6)";
        ctx.stroke();
        startX += rad * 2 + gap;
    });

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#a1a1aa";
    ctx.font = "700 30px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText("Dokle, brate? · Dalmacija edition", W / 2, H - 85);

    canvas.toBlob(async blob => {
        if (!blob) return;
        const ime = `dokle-brate-${r.mod === "daily" ? "dan-" + r.dan : "rezultat"}.png`;
        const file = new File([blob], ime, { type: "image/png" });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({ files: [file], title: "Dokle, brate?" });
                return;
            } catch (e) {
                if (e && e.name === "AbortError") return;
            }
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = ime;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);

        const btn = document.getElementById("btn-save-img");
        const orig = btn.innerHTML;
        btn.innerText = "Spremljeno!";
        setTimeout(() => { btn.innerHTML = orig; }, 2000);
    }, "image/png");
}

function ucitajHighScore() {
    const hs = parseFloat(localStorage.getItem("dokle_hs_" + aktivnaRuta.id)) || 0;
    const el = document.getElementById("hs-val");
    if (el) el.innerText = hs > 0 ? `${hs.toFixed(1)} km` : "-";
}

function restartIgre() {
    let rng = Math.random;
    if (igraMod === "daily") {
        rng = mulberry32(hashString(`${danasnjiKljuc()}_${aktivnaRuta.id}`));
        const dnevniPool = svaPitanja.filter(p => p.dnevno);
        pitanja = shuffle(dnevniPool.length >= PITANJA_PO_IGRI ? dnevniPool : svaPitanja, rng).slice(0, PITANJA_PO_IGRI);
    } else {
        pitanja = shuffle(svaPitanja).slice(0, PITANJA_PO_IGRI);
    }

    dogadajIskoristen = false;
    planiraniDogadajIndex = 2 + Math.floor(rng() * 4);
    planiraniDogadaj = PROMETNI_DOGADAJI[Math.floor(rng() * PROMETNI_DOGADAJI.length)];

    index = 0;
    prijedeniMetri = 0;
    povijest = [];
    zakljucano = false;
    streak = 0;
    zadnjaIkona = "pjesice";
    pomocIskoristena = false;
    trenutniHintTekst = "";
    trenutnaFaza = "quiz";
    zadnjiFactPodaci = null;
    zaustaviTimer();
    zaustaviDnevniOdbrojavanje();

    if (routeCoords.length > 0 && marker && prijedenaLinija) {
        marker.setLatLng(routeCoords[0]);
        marker.setIcon(getMarkerIcon("pjesice"));
        prijedenaLinija.setLatLngs([routeCoords[0]]);
        iscrtajStanice(0);
    }

    document.getElementById("end-board").style.display = "none";
    document.getElementById("quiz-box").style.display = "flex";
    document.getElementById("fact-box").style.display = "none";
    document.getElementById("feedback-msg").innerText = "";
    document.getElementById("answer-input").value = "";
    document.getElementById("answer-input").disabled = false;
    document.getElementById("streak-indicator").classList.remove("active");

    azurirajKartu(false);
    ucitajPitanje();
}

// ==========================================
// 12. INICIJALIZACIJA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const dt = new Date();
    document.getElementById("day-counter").innerText =
        `#${brojDana()} · ${dt.getDate()}. ${dt.getMonth() + 1}. ${dt.getFullYear()}.`;

    const stanja = [
        { tip: "ok", tekst: "D8: bez gužve" },
        { tip: "warn", tekst: "Poljička: umjeren promet" },
        { tip: "ok", tekst: "Kaštelanska: sve slobodno" },
        { tip: "warn", tekst: "Širina u Solinu: malo usporeno" },
        { tip: "warn", tekst: "Semafori kod Splita 3: gužva" },
        { tip: "ok", tekst: "Kliška brza cesta: čista" }
    ];
    const odabranoStanje = stanja[Math.floor(Math.random() * stanja.length)];
    const dot = document.getElementById("road-dot");
    if (dot) dot.className = `status-dot ${odabranoStanje.tip}`;
    const txt = document.getElementById("road-status-text");
    if (txt) txt.innerText = "Stanje na cestama: " + odabranoStanje.tekst;

    buildRouteMenu();

    const startSt = ROUTES[0].stanice[0];
    map = L.map("map", { zoomControl: false, attributionControl: true }).setView([startSt.lat, startSt.lng], 13);

    const spremljeniStil = parseInt(localStorage.getItem("dokle_map_style"), 10);
    postaviStilKarte(Number.isNaN(spremljeniStil) ? 0 : spremljeniStil);

    const sesija = ucitajSesiju();
    let pocetnaRuta = ROUTES[0].id;
    try {
        pocetnaRuta = (sesija && sesija.rutaId) || localStorage.getItem(ROUTE_KEY) || ROUTES[0].id;
    } catch (e) {}

    loadRoute(pocetnaRuta, () => {
        if (sesija) obnoviSesiju(sesija);
    });

    window.addEventListener("beforeunload", spremiSesiju);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") spremiSesiju();
    });

    document.getElementById("answer-input").addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            e.stopPropagation();
            provjeriOdgovor();
        }
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && document.getElementById("stats-modal").classList.contains("open")) {
            zatvoriStatistiku();
            return;
        }
        if (document.getElementById("fuzzy-modal").classList.contains("open")) {
            if (e.key === "Enter") {
                e.preventDefault();
                fuzzyPotvrdi(true);
            } else if (e.key === "Escape") {
                e.preventDefault();
                fuzzyPotvrdi(false);
            }
            return;
        }
        if (e.key === "Enter" && document.getElementById("fact-box").style.display === "flex") {
            e.preventDefault();
            sljedecePitanje();
        }
    });

    setTimeout(() => { if (map) map.invalidateSize(); }, 450);
    window.addEventListener("resize", () => { if (map) map.invalidateSize(); });
});
