# Dokle, brate? – Dalmacija edition

Dalmatinska kviz-igra putovanja po uzoru na [dokle.eu](https://dokle.eu). Cilj je stići do **AK Sukoišan** prije nego istekne vrijeme. Svaki točan odgovor te vozi dalje, a način prijevoza ovisi o tome koliko je odgovor rijedak.

## Kako radi

- **5 ruta** prema AK Sukoišan: Žrnovnica, Kaštel Štafilić, Omiš, Trogir i Sinj, s usputnim stanicama, zelenim putokazom i lokalnim komentarima.
- **Dnevni izazov** (isto pitanje i ruta za sve igrače tog dana) i **Slobodna igra**.
- **Tajmer od 25 s** s vizualnom trakom i zvučnim odbrojavanjem zadnjih 5 s. Netočan odgovor kažnjava **−2 s**.
- **58 kategorija pitanja** (37 mlađih i lokalnih kategorija za Dnevni izazov + cijela baza u Slobodnoj igri), od Balkanske scene, YouTubera, Animea i Gradova na S/B/M do Splitskog slenga, Hajduka i Hrvatskih otoka.
- **Pomoć (1× po partiji)**: otkriva prvo slovo i duljinu jednog srednjeg odgovora uz cijenu **−3 s**.
- **7 razina prijevoza** (Pješke, Nextbike, 27-ma bus, Jadrolinija, Uber, Gliser, Krešina Hayabusa). Rjeđi odgovor znači više kilometara.
- **Prometni događaji** nasumično dodaju ili skidaju kilometre (uz zvučne efekte).
- Zvuk pri prolasku kroz usputne stanice (uz karticu dolaska) i fanfara na cilju.
- Značka **Osvojene rute** za svaku rutu koju prođeš 100% do cilja.
- Prepoznavanje odgovora bez obzira na č/ć/š/ž/đ/dj, uz toleranciju na tipfelere.
- Automatsko spremanje aktivne partije u `localStorage` (nakon osvježavanja stranice igra nastavlja točno gdje si stao).
- Osobna statistika i dnevni niz (sprema se u `localStorage`).
- Dijeljenje rezultata: kopiranje teksta ili PNG slika (1080×1350).
- Tri stila karte (Reljef, Tamna, Satelit s oznakama) i ruta biraju se na početnom zaslonu, a tijekom partije su zaključani.

## Pokretanje lokalno

Igra treba mali web server (ne radi pouzdano otvaranjem `index.html` dvoklikom).

```bash
# u mapi projekta
python -m http.server 8000
# (na Windowsu: py -m http.server 8000)
```

Zatim otvori <http://localhost:8000>. Potrebna je internetska veza (Leaflet, karta, OSRM rutiranje).

## Datoteke

| Datoteka | Sadržaj |
| --- | --- |
| `index.html` | struktura stranice |
| `style.css` | dizajn i responzivni izgled |
| `data.js` | rute, događaji, stilovi karte, prijevoz, 58 kategorija pitanja |
| `app.js` | logika igre |
| `manifest.json`, `icon-*.png` | PWA ikone i manifest |
| `pjesice.svg`, `nextbike.svg`, `promet.svg`, `ftours.svg`, `rimac.svg`, `spid.svg`, `editin.svg` | vektorske ikone prijevoza |

> Imena ikona moraju biti **malim slovima** (`.svg`), jer GitHub Pages razlikuje velika i mala slova.

## Objava na GitHub Pages

Postavi datoteke u repozitorij, pa u *Settings → Pages* odaberi granu `main` i mapu `/ (root)`.

## Zahvale

Karte: © Esri, © OpenStreetMap. Rutiranje: OSRM. Inspiracija: dokle.eu.
