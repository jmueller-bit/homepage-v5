# Architektur-Konzept: Website + eigene Redaktion mit Vercel & Contentful

Dieses Dokument beschreibt das wiederverwendbare Architekturmuster aus diesem Projekt so, dass eine andere KI (oder ein:e Entwickler:in) es **für ein neues Projekt 1:1 nachbauen** kann – ohne eigene Datenbank, im kostenlosen/kleinen Tarif (Vercel Hobby + Contentful Free) und ohne dass Redakteur:innen sich jemals in Contentful anmelden müssen.

---

## 1. Kernidee & Datenfluss

Eine einzige Codebase (React + Vite SPA) bedient zwei getrennte Pfade:

1. **Öffentliche Website (Lesen):** Vorgerenderte HTML-Seiten für SEO/Performance, dynamische Inhalte direkt im Browser über die **Contentful Delivery API (CDA)** mit schreibgeschütztem Token.
2. **Eigene Verwaltung `/admin` (Schreiben):** Redakteur:innen melden sich per Google an; Schreibvorgänge laufen ausschließlich über **Vercel Functions (`/api/*`)** gegen die **Contentful Management API (CMA)**. Der CMA-Token verlässt niemals den Server.

```text
Browser (öffentlich)
  ├─ statisches HTML + Sitemap ◄── Vercel Static (prerendered beim Build)
  └─ Live-Inhalte (News, Team…) ◄── Contentful Delivery API (CDA, public read token)

Browser (/admin, lazy, noindex)
  ├─ Login: Google ID-Token ──► POST /api/auth?aktion=login
  │                               └─ prüft Token (JWKS) + Rolle ─► HttpOnly JWT-Cookie
  └─ CRUD & Uploads ──────────► Vercel Functions (/api/*.js)
                                  ├─ Origin-Check + Live-Rollenprüfung
                                  ├─ Contentful Management API (CMA, server-only token)
                                  └─ Audit-Log als Entwurf-Eintrag in Contentful
```

**Warum dieses Muster?**
- **Kein CMS-Zugang für Redakteur:innen:** Keine Contentful-Seats nötig, extrem einfache mobile Oberfläche statt komplexem CMS.
- **Keine eigene Datenbank:** Contentful speichert Inhalte, Assets, Redakteur-Zugänge (`redakteur`) und Änderungsprotokoll (`protokoll`).
- **Sofort live ohne Rebuild:** Neue Beiträge/Fotos erscheinen sofort über die CDA, während statische Seiten vorgerendert und sofort crawlbar sind.
- **Minimale Abhängigkeiten:** Kein schweres CMA-SDK (nur `fetch`), kein Next.js/SSR-Server nötig.

---

## 2. Harte Plattform-Grenzen & Pflicht-Lösungen

Diese Grenzen führen beim naiven Nachbau fast immer zu Fehlern. Sie müssen **von Anfang an** eingeplant werden:

| Plattform-Grenze | Auswirkung | Lösung im Konzept |
| --- | --- | --- |
| **Vercel Hobby: max. 12 Functions** | Jede `.js`-Datei direkt unter `api/` zählt als eigene Function. | Hilfslogik nach `api/_lib/` auslagern (zählt nicht). Verwandte Endpunkte per Query-Parameter bündeln (`api/auth.js?aktion=login\|logout`, `api/datei.js?zweck=…`, `api/zugaenge.js?ansicht=protokoll`). Automatischer Selbsttest (`api/_lib/funktionen.test.mjs`) erzwingt `<= 12`. |
| **Vercel Request-Body: max. 4,5 MB** | Smartphone-Fotos (5–15 MB) schlagen mit `413` fehl. | Browser verkleinert Fotos vor Upload per `createImageBitmap(..., { imageOrientation: 'from-image' })` + `<canvas>` auf max. `2400 px` (JPEG, Qualität `0.85`). Server prüft `<= 4_400_000` Bytes. |
| **Vercel Timeout: Default 10 s** | Contentful Asset-Upload + Verarbeitung + Polling überschreiten 10 s leicht. | In `vercel.json` für alle Upload-Routen explizit `"maxDuration": 60` setzen. |
| **Contentful CMA Rate-Limit (`429`)** | Parallele/mehrfache Schreibrequests werden gedrosselt. | Zentraler `fetch`-Wrapper (`api/_lib/cma.js`) wiederholt bei HTTP `429` bis zu 4× und wartet `x-contentful-ratelimit-reset` Sekunden (gedeckt auf 10 s) + Jitter. |
| **Contentful Optimistic Locking** | `PUT`/Publish/Archive ohne aktuelle Version liefert `409 Conflict`. | Immer aktuellen Eintrag laden und `x-contentful-version: String(entry.sys.version)` mitschicken. Nach jedem Schritt neue `sys.version` aus der Antwort verwenden. |
| **Contentful Locale-Struktur (CMA)** | CMA erwartet Felder als `{ "<locale>": wert }` (oft `en-US`, auch bei deutschen Seiten!). | Zentrale Helfer `feld(fields, name)` und `lokal(wert, bisher)` in `cma.js`. `lokal` merged mit `...bisher`, damit andere Locales nicht überschrieben werden. |
| **Lokal entwickeln ohne `vercel dev`** | `vite` kennt `/api/*` nicht. | Kleines Vite-Plugin in `vite.config.js` (~35 Zeilen) lädt `api/<name>.js` via `ssrLoadModule`, baut ein Standard-`Request`-Objekt und ruft `GET`/`POST`/`PUT`/`DELETE` auf. `loadEnv(mode, cwd, '')` lädt auch Server-Variablen ohne `VITE_`. |

---

## 3. Ziel-Dateistruktur (Blaupause)

```text
├── vercel.json                  # cleanUrls, SPA-Rewrite (/spa), Cache-Header, maxDuration
├── vite.config.js               # React + lokales /api-Middleware-Plugin + loadEnv
├── scripts/
│   ├── prerender.mjs            # Erzeugt dist/spa.html, vorgerenderte HTMLs, sitemap.xml
│   └── prerender-lib.mjs        # Reine Funktionen (Meta-Injection, Sitemap) + Test
├── api/                         # MAX. 12 .js-Dateien direkt hier (Web-Handler: GET/POST/PUT/DELETE)
│   ├── auth.js                  # GET Session, POST ?aktion=login|logout
│   ├── datei.js                 # POST Entwurf-Uploads (?zweck=news|team|stelle)
│   ├── <ressource>.js           # z. B. neuigkeiten.js, alben.js, termine.js, zugaenge.js
│   └── _lib/                    # Beliebig viele Hilfsmodule + *.test.mjs (zählen nicht zu den 12)
│       ├── cma.js               # Schlanker CMA-fetch-Client (429-Retry, Upload, Locale-Helfer)
│       ├── sitzung.js           # Google JWKS-Verify, HS256-Session-JWT, Cookie, Origin-Check
│       ├── redakteure.js        # Rollenauflösung (ADMIN_EMAILS + Contentful-Typ redakteur)
│       ├── route.js             # geschuetzt(handler, rollen): CSRF, Auth, Fehler, Audit-Log
│       ├── crud.js              # Factory für Standard-CRUD-Endpunkte
│       ├── eintraege.js         # Generische CMA-Abläufe (Liste, Anlegen, Ändern, Archivieren)
│       ├── assets.js            # Upload -> Process -> Poll -> Publish, Magic Bytes, Präfix-Schutz
│       ├── eingabe.js           # Eingabefehler + Validierung (IDs, Texte)
│       ├── protokoll.js         # Audit-Log als Contentful-Entwurf (max. 500)
│       └── funktionen.test.mjs  # Guard: max. 12 Dateien unter api/
└── src/
    ├── main.jsx                 # hydrateRoot wenn vorgerendert, sonst createRoot
    ├── prerender.jsx            # react-dom/static prerender() + StaticRouter
    ├── services/
    │   ├── contentful.js        # CDA-Client (fail-soft ohne Env-Vars) + Fetch-Funktionen
    │   └── contentfulMapper.js  # Entkoppelt CMS-Feldnamen vom Frontend
    └── pages/admin/             # Lazy-loaded Admin-SPA (noindex)
        ├── adminApi.js          # fetch-Client (same-origin) + XHR für Upload-Fortschritt
        └── bild.js              # Clientseitige Bildverkleinerung (< 4,5 MB)
```

---

## 4. Architektur-Bausteine im Detail

### 4.1 Auth, Rollen & Sicherheit (Zero-DB)

1. **Anmeldung (`api/auth.js`, `api/_lib/sitzung.js`):**
   - Frontend bindet Google Identity Services (GIS) ein und sendet das Google-ID-Token (`credential`) an `POST /api/auth?aktion=login`.
   - Server verifiziert das Token mit `jose` (`createRemoteJWKSet` auf `https://www.googleapis.com/oauth2/v3/certs`), prüft `issuer`, `audience === VITE_GOOGLE_CLIENT_ID` und `email_verified === true`.
   - Bei berechtigter E-Mail setzt der Server ein **signiertes HS256-JWT** (`SESSION_SECRET`, mind. 32 Zeichen) als Cookie:
     `HttpOnly; SameSite=Lax; Path=/; Max-Age=28800` (+ `; Secure` außerhalb von `localhost`).

2. **Rollenmodell (`api/_lib/redakteure.js`):**
   - `admin`: kommt **ausschließlich** aus der Server-Env `ADMIN_EMAILS` (kommagetrennt). **Wichtig:** Nie aus Contentful lesen! Sonst könnten Redakteure mit CMS-Zugriff sich selbst zu Admins machen, und bei Contentful-Ausfall wären Admins ausgesperrt.
   - `redakteur` (hier `lehrer`): veröffentlichter, nicht archivierter Contentful-Eintrag vom Typ `redakteur` mit Feld `email`.
   - **Live-Prüfung:** `verlangeSitzung(request, rollen)` schlägt die Rolle bei **jedem** Request frisch nach. Entzieht ein Admin einen Zugang, wirkt das sofort ohne auf Cookie-Ablauf zu warten.

3. **Route-Wrapper `geschuetzt(handler, rollen)` (`api/_lib/route.js`):**
   - Jede nicht-`GET`-Anfrage erfordert `Origin === new URL(request.url).origin` (CSRF-Schutz zusätzlich zu `SameSite=Lax`).
   - Prüft Session & Rolle (`401`/`403`).
   - Fängt bekannte `Eingabefehler` (`400`) und `CmaFehler(404)` (`404`) sauber ab; alle anderen Fehler liefern generisches `500` (keine Stacktraces an Client).
   - Protokolliert jede erfolgreiche Schreibanfrage nach `protokoll` (Protokollfehler werden geloggt, brechen aber nie die eigentliche Aktion ab).

### 4.2 Contentful Management API (`api/_lib/cma.js` & `eintraege.js`)

- **Endpunkt:** `https://api.contentful.com/spaces/${space}/environments/${env}`
- **Header:** `authorization: Bearer ${token}`, `content-type: application/vnd.contentful.management.v1+json`, optional `x-contentful-version` und `x-contentful-content-type`.
- **Safe Create:** Eintrag anlegen → optionale Vorarbeiten (z. B. Assets veröffentlichen) → veröffentlichen. Schlägt Schritt 2 oder 3 fehl, den angelegten Entwurf sofort archivieren, damit keine Halbleichen entstehen.
- **Safe Update:** Nur neu veröffentlichen, wenn `entry.sys.publishedVersion` bereits gesetzt war (bewusste Entwürfe bleiben Entwurf).
- **Safe Delete (Soft-Delete):** Nie hart löschen. Erst `DELETE /entries/{id}/published` (falls veröffentlicht), dann `PUT /entries/{id}/archived` mit neuer `version`. Alle Listen-Abfragen filtern `&sys.archivedAt[exists]=false`.
- **Status-Logik (Entwurf / Online / Geändert):**
  ```js
  if (!sys.publishedVersion) return 'entwurf'
  return sys.version > sys.publishedVersion + 1 ? 'geaendert' : 'online'
  ```

### 4.3 Medien-Uploads (`api/_lib/assets.js` & `src/pages/admin/bild.js`)

1. **Client:** Bild per Canvas auf max. 2400 px JPEG verkleinern; Versand per `XMLHttpRequest` (`POST /api/datei?zweck=...&name=...`, Body = roher Blob, `Content-Type: image/jpeg`) für echten Upload-Fortschritt (`xhr.upload.onprogress`).
2. **Server-Validierung:**
   - Content-Type-Whitelist (`image/jpeg`, `image/png`, `image/webp`, optional `application/pdf`).
   - Größenlimit (`<= 4_400_000` Bytes).
   - **Magic-Bytes prüfen** (`ffd8ff` JPEG, `89504e470d0a1a0a` PNG, `RIFF....WEBP`, `%PDF-`).
   - Server setzt unveränderliches Dateinamen-Präfix je Zweck (z. B. `neuigkeit-`, `team-`, `stelle-`). Beim späteren Veröffentlichen/Archivieren prüft der Server dieses Präfix, damit niemand fremde Asset-IDs aus dem Space kapern kann.
3. **Contentful 4-Schritt-Upload:**
   1. `POST https://upload.contentful.com/spaces/{space}/uploads` (Body = Rohbytes, `application/octet-stream`) → `uploadId`.
   2. `POST /assets` mit `uploadFrom` Link auf `uploadId` → `asset`.
   3. `PUT /assets/{id}/files/{locale}/process` → danach pollen (`GET /assets/{id}` alle 500 ms, max. 20×) bis `fields.file[locale].url` existiert.
   4. Optional `PUT /assets/{id}/published` (sofort bei Galeriefotos, oder erst beim Speichern des Beitrags als Entwurf-Upload). Bei Fehler in Schritt 3/4: Asset aufräumen/archivieren.
4. **Sicheres Aufräumen:** Beim Entfernen eines Fotos aus einem Eintrag zuerst via `GET /entries?links_to_asset={id}` prüfen, ob kein anderer nicht-archivierter Eintrag das Asset noch referenziert; erst dann archivieren.

### 4.4 Rich-Text-Brücke (optional, für Artikel/Texte)

Wenn Contentful Rich-Text-Felder im eigenen Admin-Editor bearbeitet werden sollen:
- Nur eine sichere, einfache Teilmenge im Editor unterstützen (Absätze, `**fett**`, `[Link](https://…)`, angehängte Fotos).
- **Wichtiges Contentful-Detail:** Jeder `paragraph`-Knoten muss mit einem `text`-Knoten beginnen und enden (notfalls leerer `text`-Knoten `""` vor/nach einem `hyperlink`).
- **Datenverlust-Schutz:** Beim Laden prüfen (`vonRichText`), ob das Dokument komplexe Knoten enthält (Überschriften, Listen, Tabellen, Kursiv). Falls ja, Eintrag im Admin-UI als **nur lesbar** markieren statt ihn beim Speichern kaputtzuschreiben.

### 4.5 Audit-Log ohne Datenbank (`api/_lib/protokoll.js`)

- Content-Type `protokoll` (`wann`, `wer`, `aktion`, `eintrag`).
- Einträge werden per `POST /entries` angelegt und **bewusst nie veröffentlicht** → sie sind über die öffentliche CDA niemals sichtbar.
- Probabilistisches Cleanup (z. B. bei 5 % der Schreibvorgänge alles ab `skip=500` löschen), hält den Space klein ohne Cronjob.

### 4.6 Öffentlicher Lesepfad (`src/services/contentful.js`)

- **Fail-Soft-Initialisierung:** Fehlen `VITE_CONTENTFUL_SPACE_ID` oder `VITE_CONTENTFUL_ACCESS_TOKEN`, stürzt die App nicht ab; ein Dummy-Client lehnt nur die CMS-Abfragen ab, sodass Fehlerzustände/Fallbacks sauber greifen.
- **Mapper-Schicht (`contentfulMapper.js`):** Trennt Contentful-Feldnamen (z. B. deutsch) von stabilen Frontend-Props und ergänzt fehlende optionale Felder.
- **Asset-URLs:** Contentful liefert protokoll-relative URLs (`//images.ctfassets.net/...`) → immer `https:` voranstellen.

### 4.7 Vercel Routing, Caching & Prerendering (`vercel.json`, `scripts/prerender.mjs`)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "cleanUrls": true,
  "rewrites": [
    { "source": "/((?!api/).*)", "destination": "/spa" }
  ],
  "headers": [
    { "source": "/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }] },
    { "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ],
  "functions": {
    "api/datei.js": { "maxDuration": 60 }
  }
}
```

**Zusammenspiel `prerender.mjs` + `vercel.json` + `main.jsx`:**
1. `npm run build` führt aus:
   `vite build && vite build --ssr src/prerender.jsx --outDir dist-ssr && node scripts/prerender.mjs`
2. `prerender.mjs` kopiert zuerst die leere `dist/index.html` nach `dist/spa.html` (Fallback-Hülle für dynamische Routen wie `/news/:slug`, `/admin` und 404).
3. Danach rendert es jede statische Route über `react-dom/static` (`prerender()`) + `StaticRouter` nach `dist/<route>.html` (und `/` nach `dist/index.html`) sowie `dist/sitemap.xml`.
4. `cleanUrls: true` sorgt dafür, dass Vercel `/kontakt` direkt aus `dist/kontakt.html` ausliefert; alle unbekannten Pfade (außer `/api/*`) landen über den Rewrite auf `/spa` (`dist/spa.html` ohne `.html`!).
5. `src/main.jsx` prüft `root.hasChildNodes()`: vorhanden → `hydrateRoot`, sonst `createRoot`.
6. **Hydration-Regel:** Alles, was vom aktuellen Datum (`new Date()`) oder Browser-APIs abhängt, erst nach dem ersten Client-Render einblenden (z. B. via `useImBrowser`-Hook), sonst gibt es Hydration-Mismatches.

---

## 5. Contentful-Mindestmodell (System-Typen)

Zusätzlich zu den fachlichen Content-Types des neuen Projekts (z. B. `newsArtikel`, `teamMitglied`, `termin`, …) werden genau **zwei System-Typen** benötigt:

| Content-Type ID | Zweck | Felder (alle in der Default-Locale des Space) | Veröffentlicht? |
| --- | --- | --- | --- |
| `redakteur` | Freigabe für `/admin` (Rolle Redakteur) | `name` (Short text), `email` (Short text, eindeutig/kleingeschrieben geprüft) | Ja (nur veröffentlichte zählen) |
| `protokoll` | Internes Änderungsprotokoll | `wann` (Short text, ISO-Date), `wer` (Short text), `aktion` (Short text), `eintrag` (Short text, optional) | **Nein** (immer Entwurf!) |

---

## 6. Umgebungsvariablen

| Variable | Sichtbarkeit | Pflicht | Beschreibung / Fallstrick |
| --- | --- | --- | --- |
| `VITE_CONTENTFUL_SPACE_ID` | Client + Server | Ja | Contentful Space-ID |
| `VITE_CONTENTFUL_ACCESS_TOKEN` | Client (read-only) | Ja | Content Delivery API (CDA) Token |
| `VITE_CONTENTFUL_ENVIRONMENT` | Client + Server | Nein | Default: `master` |
| `VITE_GOOGLE_CLIENT_ID` | Client + Server | Für `/admin` | Google OAuth Web-Client-ID; **Authorized JavaScript Origins** müssen Produktionsdomain **und** `http://localhost:5173` enthalten |
| `CONTENTFUL_MANAGEMENT_TOKEN` | **Nur Server** (nie `VITE_`) | Für `/admin` | Personal Access Token (CMA). **Fallstrick:** In Contentful explizit für den Ziel-Space autorisieren! |
| `SESSION_SECRET` | **Nur Server** | Für `/admin` | Mind. 32 zufällige Zeichen (`openssl rand -base64 48`) |
| `ADMIN_EMAILS` | **Nur Server** | Für `/admin` | Kommagetrennte Google-E-Mail-Adressen der Admins |

---

## 7. Nachbau-Fahrplan für eine andere KI

Eine KI sollte das Muster in genau dieser Reihenfolge aufbauen und nach jedem Schritt per Node-Selbsttest prüfen (`node api/_lib/*.test.mjs`, kein schweres Test-Framework nötig):

1. **Projekt & lokale API-Bridge:** Vite + React + React Router + `contentful` + `jose` installieren. `vite.config.js` mit dem `/api`-Middleware-Plugin und `loadEnv` einrichten.
2. **CMA-Kern (`api/_lib/cma.js`):** `cma()`, `hochladen()`, 429-Retry (`mitWiederholung`), `feld()`, `lokal()`. **Wichtig:** Default-Locale des neuen Contentful-Space prüfen (`en-US` vs. `de`) und als Konstante `SPRACHE` setzen.
3. **Auth & Route-Schutz (`sitzung.js`, `redakteure.js`, `route.js`, `api/auth.js`):** Google-ID-Token-Prüfung, HttpOnly-JWT-Cookie, Origin-Check, Live-Rollenprüfung, Fehlerbehandlung.
4. **Generische Daten- & Asset-Schicht (`eintraege.js`, `crud.js`, `assets.js`, `protokoll.js`):** Soft-Delete, 4-Schritt-Upload mit Magic-Bytes + Dateinamen-Präfix, Audit-Log.
5. **Endpunkte (`api/*.js`) + Guard-Test:** Fachliche Routen bauen, dabei strikt `<= 12` Dateien unter `api/` einhalten und `api/_lib/funktionen.test.mjs` anlegen.
6. **Frontend:**
   - Öffentlich: `contentful.js` (CDA, fail-soft) + Mapper + Seiten.
   - `/admin`: per `React.lazy` laden, `<meta name="robots" content="noindex">`, `adminApi.js`, `bild.js` (Client-Resize).
7. **Build, Prerender & Vercel:** `src/prerender.jsx`, `scripts/prerender.mjs`, `main.jsx` (`hydrateRoot`/`createRoot`) und `vercel.json` einrichten. `npm run build` laufen lassen und per Test prüfen, dass jede Route als HTML + `spa.html` + `sitemap.xml` erzeugt wurde.

---

## 8. Referenz-Dateien in diesem Repo

Falls eine KI konkrete Implementierungsbeispiele nachschlagen kann, sind dies die kleinsten, saubersten Vorlagen in diesem Repository:

- **Vercel & Vite-Bridge:** `vercel.json`, `vite.config.js`, `scripts/prerender.mjs`, `src/prerender.jsx`, `src/main.jsx`
- **CMA & Rate-Limit:** `api/_lib/cma.js`, `api/_lib/eintraege.js`, `api/_lib/crud.js`
- **Auth & Sicherheit:** `api/auth.js`, `api/_lib/sitzung.js`, `api/_lib/redakteure.js`, `api/_lib/route.js`
- **Medien-Upload:** `api/datei.js`, `api/_lib/assets.js`, `src/pages/admin/bild.js`, `src/pages/admin/adminApi.js`
- **Audit & Limits:** `api/_lib/protokoll.js`, `api/_lib/funktionen.test.mjs`
- **Public Read:** `src/services/contentful.js`, `src/services/contentfulMapper.js`

---

## 9. Copy-Paste-Prompt für ein neues Projekt

> Baue eine Website mit eigenem `/admin`-Bereich exakt nach dem Architektur-Konzept in `KONZEPT-VERCEL-CONTENTFUL.md` (React + Vite SPA, Contentful CDA zum Lesen, Vercel Functions unter `api/` + Contentful CMA zum Schreiben, Google-Login mit HttpOnly-JWT-Cookie, Zero-Database-Rollen über `ADMIN_EMAILS` + Content-Type `redakteur`, Prerendering + `vercel.json` mit `cleanUrls` und `/spa`-Fallback).
>
> Halte alle genannten Plattform-Grenzen strikt ein (max. 12 Dateien direkt unter `api/`, Client-Bildverkleinerung + Server-Limit 4,4 MB + `maxDuration: 60`, 429-Retry, Optimistic Locking, Soft-Delete via Unpublish+Archive, lokale Vite-Middleware für `/api/*`, Node-Selbsttests für Auth, CMA, Limits und Prerender).
>
> **Projektspezifische Vorgaben:**
> - Domain: `<https://beispiel.at>`
> - Contentful Default-Locale: `<en-US oder de>`
> - Fachliche Content-Types & Felder: `<hier auflisten>`
> - Statische Routen: `<hier auflisten>`
