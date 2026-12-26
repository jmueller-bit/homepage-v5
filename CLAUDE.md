# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Homepage des Astrid Lindgren Zentrums (ALZ): React 19 + Vite 7 SPA, plain JavaScript (kein TypeScript), React Router 7, Inhalte teils aus Contentful (Headless CMS), Deployment auf Vercel. UI-Texte und Routen sind auf Deutsch.

## Befehle

```bash
npm run dev       # Vite-Dev-Server
npm run build     # Produktions-Build nach dist/, danach Vorrendern (scripts/prerender.mjs)
npm run lint      # ESLint (flat config, eslint.config.js)
npm run preview   # Build lokal ansehen
npm run deploy    # vercel --prod
```

Kein Test-Framework; kleine Selbsttests per Node:

```bash
node src/data/termine.test.mjs      # Logik „nächster Termin“
node src/data/navigation.test.mjs   # jeder Navigationslink hat eine Route in App.jsx
node src/data/lernmaterial.test.mjs # Kursunterlagen: jede verlinkte Datei liegt in docs/
node src/services/contentfulMapper.test.mjs  # News: fehlende Felder automatisch ergänzen
node src/lib/feder.test.mjs         # Feder-Animation, Schwung-Projektion, Gummiband
node src/lib/kalender.test.mjs      # Termin als .ics-Datei
node api/_lib/sitzung.test.mjs      # Admin: Sitzungs-Cookie, Herkunft, Rollenprüfung
node api/_lib/redakteure.test.mjs   # Admin: wer bekommt welche Rolle
node api/_lib/alben.test.mjs        # Admin: Fotoalben – Eingaben prüfen, Fotoliste ändern
node api/_lib/cma.test.mjs          # Admin: bei Contentful-Limit (429) warten und wiederholen
node api/_lib/neuigkeiten.test.mjs  # Admin: Rich Text <-> Absätze, Beitrag prüfen
node api/_lib/stufe4.test.mjs       # Admin: Termine, Team, Zugänge prüfen
node api/_lib/stellen.test.mjs      # Admin: Stellen, PDF-Prüfung
node api/_lib/anfrage.test.mjs      # Kennenlern-Formular: Prüfung, Spam-Schutz, Rate-Limit
node api/_lib/funktionen.test.mjs   # höchstens 12 Vercel Functions (Hobby-Tarif)
node api/_lib/protokoll.test.mjs    # Admin: Text für das Änderungsprotokoll
node scripts/prerender-lib.test.mjs # Vorrendern: Kopf-Tags verschieben, Sitemap
node scripts/weiterleitungen.test.mjs # alte WordPress-Adressen: Ziel existiert, keine neue Seite betroffen
node scripts/prerender-dist.test.mjs # nach npm run build: jede Seite als HTML mit Titel, Text, Canonical
```

## Umgebungsvariablen

Contentful braucht `VITE_CONTENTFUL_SPACE_ID` und `VITE_CONTENTFUL_ACCESS_TOKEN` (optional `VITE_CONTENTFUL_ENVIRONMENT`, Default `master`) in einer lokalen `.env`. Ohne sie läuft die App weiter; nur die CMS-Abfragen schlagen fehl und die Seiten zeigen ihren Fehlerzustand (Stellen zeigt dann die statische Anzeige aus `src/data/inhalte.js`).

Verwaltung (`/admin`) braucht zusätzlich, nur am Server (ohne `VITE_`, nie ins Bundle): `CONTENTFUL_MANAGEMENT_TOKEN` (Personal Access Token; muss in Contentful unter „CMA-Token“ per „Zugriff autorisieren“ für den Space freigegeben sein), `SESSION_SECRET` (≥ 32 Zeichen, z. B. `openssl rand -base64 48`), `ADMIN_EMAILS` (kommagetrennt). Kennenlern-Formular (`api/anfrage.js`, Versand über die Resend-REST-API): `RESEND_API_KEY`, `KONTAKT_EMPFAENGER` (z. B. office@…), `KONTAKT_ABSENDER` (Adresse auf einer bei Resend bestätigten Domain, z. B. `ALZ Website <website@astrid-lindgren-zentrum.at>`). Öffentlich: `VITE_GOOGLE_CLIENT_ID` (OAuth-Client „Webanwendung“, erlaubte JavaScript-Quellen: Produktionsdomain und `http://localhost:5173`).

## Architektur

- **Inhaltsregel**: Keine erfundenen Inhalte. Quelle sind die gesicherten Texte der Live-Seite in `docs/analyse/inhalte/`; offene Widersprüche stehen in `docs/analyse/ANALYSE.md` (nur lokal, nicht im öffentlichen Repo). Design-Regeln in `DESIGN.md`.
- **Navigation**: `src/data/navigation.js` ist die einzige Quelle für Header, Footer, Sitemap und die Bereichsnavigation der Unterseiten. Nur Seiten eintragen, die eine eigene `<Route>` in `src/App.jsx` haben (der Navigationstest prüft das). Bereichsrouten sind exakt (`/eltern`, nicht `/eltern/*`); unbekannte Pfade landen auf `NichtGefunden`. Unterseiten außer der Startseite werden per `React.lazy` geladen.
- **Seiten**: Unterseiten nutzen `src/components/PageLayout.jsx` (Titel, Lead, Lesespalte, Bereichsnavigation, Kontaktbox) mit den Bausteinen `.weg-liste`, `.daten`, `.hinweis` aus `PageLayout.css`. Titel/Beschreibung setzt `PageMeta` (React 19 hebt `<title>`/`<meta>` in den Head). Wiederverwendete Inhalte (Aufnahmeverfahren, Netzwerke, Bankdaten, Downloads …) liegen in `src/data/inhalte.js`, Kontaktdaten in `src/data/kontakt.js`, Termine in `src/data/termine.js` (Seite `/termine`, Kalender-Datei aus `src/lib/kalender.js` über `KalenderKnopf`).
- **Bewegung**: Gesten (Bildansicht in `Lightbox.jsx`) laufen über `src/lib/feder.js`: Federn nach Apples Parametern (response, Dämpfung), jederzeit unterbrechbar, Wurf-Projektion, Gummiband an Rändern. Bei `prefers-reduced-motion` springen sie ohne Animation.
- **Styles**: Design-Tokens in `src/index.css` (`--paper`, `--ink`, `--accent` …); alte Variablennamen (`--primary-green` …) sind nur noch Aliase. Keine Inline-Styles, keine Emojis als Icons.
- **Contentful**: `src/services/contentful.js` enthält den Client und je Content-Type eine Fetch-Funktion (`newsArtikel`, `teamMitglied`, `galleryImage`, `stellenangebot`). Feldnamen im CMS sind deutsch (`titel`, `slug`, `datum`, `inhalt`, `titelbild` …). `contentfulMapper.js` mappt Einträge auf englische Frontend-Objekte. Rich Text wird mit `@contentful/rich-text-react-renderer` gerendert.
- **Contentful-Modell (Space alz-home)**: Neuigkeit (`newsArtikel`, Pflicht nur Titel + Inhalt), Fotoalbum (`galleryImage`), Teammitglied (`teamMitglied`), Stellenanzeige (`stellen`), Termin (`termin`), Redakteur:in (`redakteur`: name, email – Freigabe für `/admin`). Feld-IDs sind deutsch und klein. `schuleEvent` ist ein Altbestand und wird nicht abgefragt. Anleitung für Lehrer:innen (Verwaltung unter `/admin`): `docs/ANLEITUNG-LEHRER.md`.
- **Datenfluss News**: `useNewsArticles` / `useNewsArticle` (in `src/hooks/`) → Service → Mapper; Lade-/Fehlerzustände über `NewsSkeleton` und `NewsError`. Team, Gallery und Stellen rufen den Service direkt in der Seite auf. Die Teamseite zeigt nur Contentful (keine feste Liste mehr).
- **Verwaltung**: `/admin` (lazy, `noindex`, eigenes Manifest `public/admin.webmanifest` für „Zum Home-Bildschirm“) meldet mit Google an. `api/` sind Vercel Functions als Web-Handler (Hobby-Tarif: höchstens 12 Dateien direkt unter `api/`, Hilfen gehören nach `api/_lib/`; Anmeldung in `api/auth.js`) (`export function GET/POST(request)`); lokal führt sie ein Plugin in `vite.config.js` aus. `api/_lib/sitzung.js`: Google-ID-Token prüfen (jose), Sitzung als HS256-JWT im HttpOnly-Cookie, Origin-Prüfung für POST, `verlangeSitzung(request, rollen)` für jede Admin-Route (schlägt die Rolle jedes Mal neu nach). Rollen: `admin` nur aus `ADMIN_EMAILS`, `lehrer` aus veröffentlichten Contentful-Einträgen vom Typ `redakteur` (Feld `email`). Löschen heißt in der Verwaltung immer: Veröffentlichung aufheben und archivieren. Schreibende Routen nutzen `geschuetzt()` aus `api/_lib/route.js` und die Management API über `api/_lib/cma.js` (Standardsprache `en-US`). Fotoalben: `api/alben.js` (GET Liste/`?id=`, POST anlegen), `api/foto.js` (POST Upload als Rohdaten mit `?album=&name=&einwilligung=ja`, PUT Beschreibung oder `reihenfolge` (erstes Foto = Titelbild), DELETE entfernen), `api/alben.js` PUT `reihenfolge` setzt das Feld `reihenfolge` der Alben; der Browser verkleinert Fotos vorher auf 2400 px JPEG (`src/pages/admin/bild.js`), weil Vercel höchstens 4,5 MB je Anfrage annimmt. Neue Alben bleiben Entwurf bis zum ersten Foto (`bild` ist Pflichtfeld). Teilen an Instagram & Co. läuft nur im Browser über die Web Share API (`src/pages/admin/teilen.js`, `TeilenKnopf.jsx`; zweistufig, weil Handys `navigator.share` nur direkt nach einem Tipp erlauben; ohne Teilen-Menü werden die Fotos heruntergeladen), erst nach der eigenen Instagram-Einwilligung. Foto-Upload, Veröffentlichen und Archivieren gemeinsam in `api/_lib/assets.js`, Eingabeprüfung in `api/_lib/eingabe.js`. Neuigkeiten: `api/neuigkeiten.js` (GET/POST/PUT/DELETE; `veroeffentlichen: false` speichert als Entwurf, die Website zeigt dann weiter die veröffentlichte Fassung; Status `entwurf`/`online`/`geaendert`) und `api/datei.js?zweck=neuigkeit` (Foto bleibt Entwurf, bis der Beitrag gespeichert wird). Der Editor (`TextFeld.jsx`) kennt Absätze, `**fett**`, `[Link](https://…)` und Fotos; `zuRichText`/`vonRichText` in `api/_lib/neuigkeiten.js` übersetzen das (auch für Team und Stellen). Einträge mit anderer Formatierung (Überschriften, Listen, Kursiv …) sind in `/admin` nur lesbar bzw. entfernbar, damit nichts verloren geht. Termine (`api/termine.js`, alle), Team, Stellen und Zugänge (`api/team.js`, `api/stellen.js`, `api/zugaenge.js`, nur Admin; PDF-Anhang über `api/datei.js?zweck=stelle`, Präfix `stelle-`) laufen über `crud()` aus `api/_lib/crud.js` und `api/_lib/eintraege.js`; Speichern veröffentlicht nur, was schon online war. Jede erfolgreiche schreibende Anfrage protokolliert `geschuetzt()` als Entwurf-Eintrag vom Typ `protokoll` (wer, wann, Aktion; `api/_lib/protokoll.js`, höchstens 500); Admins lesen es über `GET /api/zugaenge?ansicht=protokoll` auf `/admin/protokoll`. Team-Porträts und News-Fotos kommen über `api/datei.js?zweck=team|neuigkeit`; nur Fotos mit dem vom Server gesetzten Dateinamen-Präfix (`team-`, `neuigkeit-`) werden veröffentlicht oder archiviert.
- **Lernmaterial**: `/admin/lernmaterial` (Lehrer:innen und Admins) zeigt die Kurse aus `src/data/lernmaterial.js`. Die Dateien liegen in `docs/<kurs>/` und kommen per `import.meta.glob` als Assets in den Build. Nur die Seite braucht eine Anmeldung, die Datei-Adressen selbst sind nicht geschützt: nichts Vertrauliches dort ablegen.
- **Vorrendern**: `npm run build` baut zusätzlich `src/prerender.jsx` (SSR, `prerender()` aus `react-dom/static` mit `StaticRouter`) und schreibt jede Seite aus `navigation.js` als `dist/<pfad>.html` samt `sitemap.xml`. `main.jsx` hydriert vorgerenderte Seiten, sonst `createRoot`. Was vom heutigen Datum oder vom Browser abhängt, erst nach dem ersten Render zeigen (`useImBrowser`), sonst passt das HTML nicht. Basis-Adresse für Canonical/og: `SITE_URL` in `PageMeta.jsx` und `scripts/prerender.mjs`.
- **Vercel**: `vercel.json` mit `cleanUrls` (liefert `/eltern/anmeldung` aus `eltern/anmeldung.html`) und schreibt alle übrigen Pfade außer `/api/` auf die leere Hülle `spa.html` um (SPA-Fallback; Ziel `/spa`, weil `cleanUrls` die Endung entfernt). Deployment über die Vercel-Git-Integration (Repo `jmueller-bit/homepage-v5`): jeder Push auf `main` geht in Produktion, andere Branches bekommen Vorschau-Links. Die Contentful-Variablen stehen in den Vercel-Projekteinstellungen.

## Weitere Doku

`docs/analyse/` enthält Analyse, Mobil-Test, Lighthouse-Messung und Design-Kritik. `HOMEPAGE-STRUKTUR.md` ist veraltet (alte, geplante Struktur).
