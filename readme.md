# Kalkulator Przedawnienia Zobowiązań Podatkowych

**Static-web · PL/EN · Apache 2.0**

A browser-only calculator that reports the limitation (time-bar) date for a
Polish tax payment deadline under **Art. 70 § 1 of the Polish Tax Ordinance**
(*Ordynacja podatkowa*). No backend, no tracking, no cookies — all computation
happens locally in your browser.

> **Disclaimer** — This tool provides general information about statutory
> limitation periods. It is not legal advice and must not be used as the
> sole basis for any decision. Always consult a qualified tax advisor or the
> official guidance of the National Revenue Administration (*Krajowa
> Informacja Podatkowa*).

[🇵🇱 Polski](#polski) | [🇬🇧 English](#english)

---

## <a name="polski"></a>🇵🇱 Polski

### O aplikacji

Kalkulator przedawnienia zobowiązań podatkowych to prosta aplikacja webowa
(działająca w całości w przeglądarce), która pomaga obliczyć datę przedawnienia
zobowiązań podatkowych. Zgodnie z Art. 70 § 1 Ordynacji podatkowej zobowiązanie
podatkowe przedawnia się z upływem 5 lat, licząc od końca roku kalendarzowego,
w którym upłynął termin płatności podatku.

### Funkcje

- Obliczanie daty przedawnienia dla wprowadzonej daty terminu płatności.
- Wyświetlanie liczby dni pozostałych do przedawnienia.
- Informowanie o już przedawnionych zobowiązaniach.
- Wyświetlanie daty, do której wszystkie zobowiązania podatkowe są już przedawnione.
- Tryb jasny i ciemny oraz responsywny interfejs.

### Technologie

- HTML5, CSS3, JavaScript (ES Modules) — bez zależności, bez budowania.
- Docker + Nginx (jako serwer w kontenerze).

### Uruchomienie

Wymagany jest tylko **Docker** (lub **Docker Compose**).

```bash
# Zbuduj i uruchom
docker compose up -d --build

# Aplikacja: http://localhost:8080
# Zatrzymanie:
docker compose down
```

Alternatywnie, bez Dockera — otwórz `index.html` w przeglądarce lub uruchom
prosty serwer statyczny, np.:

```bash
python3 -m http.server 8080
```

### Struktura projektu

```
.
├── index.html              # punkt wejścia / układ
├── assets/
│   ├── css/styles.css       # styl (motyw jasny/ciemny)
│   └── js/
│       ├── i18n.js           # tłumaczenia PL/EN
│       ├── limitation.js     # czysta logika obliczeń (bez DOM)
│       └── app.js            # warstwa UI
├── test/
│   └── limitation.test.js   # testy jednostkowe (node --test)
├── Dockerfile
├── docker-compose.yaml
├── nginx.conf
├── package.json
└── LICENSE
```

### Testy

```bash
npm test
```

### Podstawa prawna

Aplikacja opiera się na **Art. 70 § 1 Ordynacji podatkowej** (ustawa z dnia
29 sierpnia 1997 r.). Pełny tekst artykułu dostępny jest w sekcji „Podstawa
prawna" w aplikacji (link do sip.lex.pl).

---

## <a name="english"></a>🇬🇧 English

### About

A browser-only Tax Obligation Limitation Calculator. It reports the date on
which a tax obligation becomes time-barred under **Art. 70 § 1 of the Polish
Tax Ordinance**: a liability expires after 5 years, counted from the end of the
calendar year in which the tax payment deadline fell. No backend, no tracking,
no cookies — all computation happens locally in your browser.

### Features

- Calculate the limitation date for a given payment deadline.
- Show the number of days remaining until expiration.
- Flag obligations that have already expired.
- Show the latest deadline date that is already fully time-barred.
- Light/dark mode and a responsive interface.

### Technologies

- HTML5, CSS3, JavaScript (ES Modules) — no dependencies, no build step.
- Docker + Nginx (as the server in the container).

### Running

Only **Docker** (or **Docker Compose**) is required.

```bash
# Build and run
docker compose up -d --build

# App: http://localhost:8080
# To stop:
docker compose down
```

Alternatively, without Docker — open `index.html` in a browser, or run a simple
static server, e.g.:

```bash
python3 -m http.server 8080
```

### Project structure

```
.
├── index.html              # entry / layout
├── assets/
│   ├── css/styles.css       # styles (light/dark theme)
│   └── js/
│       ├── i18n.js           # PL/EN translations
│       ├── limitation.js     # pure calculation logic (no DOM)
│       └── app.js            # UI wiring
├── test/
│   └── limitation.test.js   # unit tests (node --test)
├── Dockerfile
├── docker-compose.yaml
├── nginx.conf
├── package.json
└── LICENSE
```

### Tests

```bash
npm test
```

### Legal basis

The calculator is based on **Article 70 § 1 of the Polish Tax Ordinance**
(*Ordynacja podatkowa*, Act of 29 August 1997). The full text of the article is
available via the link in the app's "Legal basis" section (sip.lex.pl).