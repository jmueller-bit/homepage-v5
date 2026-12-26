# Backlog

Stand: 29. November 2026. Reihenfolge = Priorität. Jeder Punkt endet in einem eigenen Commit und wird vor dem Push freigegeben.

| # | Punkt | Für wen | Aufwand |
|---|---|---|---|
| 1 | ~~Pre-Rendering~~ ✔ erledigt 29.11.2026 | Eltern | mittel |
| 2 | Umzug auf die endgültige Domain | alle | klein bis mittel |
| 3 | ~~Termine: Kalender-Datei (.ics) und Terminliste~~ ✔ erledigt 30.11.2026 | Eltern | klein |
| 4 | ~~Stellenanzeigen in der Verwaltung~~ ✔ erledigt 30.11.2026 | Schulleitung | klein |
| 5 | ~~Anfrage für ein Kennenlerngespräch~~ ✔ gebaut 30.11.2026 (live nach Resend-Domain und Variablen) | Eltern | mittel |
| 6 | ~~Fotos im Album ordnen, Titelbild wählen~~ ✔ erledigt 30.11.2026 (auch Alben-Reihenfolge) | Lehrer:innen | klein |
| 7 | ~~Beiträge als Entwurf speichern~~ ✔ erledigt 30.11.2026 | Lehrer:innen | klein |
| 8 | ~~Fett und Links im Beitrags-Editor~~ ✔ erledigt 30.11.2026 (auch Team, Stellen) | Lehrer:innen | mittel |
| 9 | ~~Protokoll: wer hat was veröffentlicht oder entfernt~~ ✔ erledigt 30.11.2026 | Schulleitung | klein |

Offene Aufgaben außerhalb des Codes: Datenschutzerklärung rechtlich gegenlesen lassen; alte Contentful-Tokens widerrufen; Projekterstellung für die Einheit „Eltern“ in der Google-Admin-Konsole wieder abschalten; gehackte WordPress-Seite nach dem Domain-Umzug abschalten.

Bewusst nicht geplant: Newsletter, Chat-Widget, eingebettete Karten oder Social-Media-Feeds (brächten Cookie-Banner und Datenschutzaufwand zurück).

---

## 1 · Pre-Rendering

**Problem:** Die Seite ist eine reine Browser-App. Das ausgelieferte HTML ist für jede Adresse fast leer und hat immer denselben Titel. Google sieht wenig Text, und WhatsApp, Facebook, Signal oder Teams zeigen beim Teilen keine passende Vorschau. Das Vorschaubild ist außerdem ein relativer Pfad (`/images/opt/og-alz.jpg`), den viele Dienste nicht auflösen.

**Ziel:** Für jede feste Seite liegt beim Bauen eine fertige HTML-Datei mit Text, eigenem Titel, Beschreibung und Vorschaubild auf Vercel. Im Browser übernimmt React die Seite wie bisher (Hydration). Für Besucher:innen ändert sich nichts außer der Geschwindigkeit.

**Umfang**
- Alle 26 Seiten aus `src/data/navigation.js` plus Startseite, Impressum, Datenschutz, Sitemap und 404.
- Pro Seite: `<title>`, `description`, `og:title`, `og:description`, `og:url`, absolutes `og:image`, `canonical`.
- `sitemap.xml` und Verweis in `robots.txt`.
- `/admin` wird **nicht** vorgerendert und bleibt `noindex`.

**Nicht im Umfang (eigener späterer Schritt)**
- Inhalte aus Contentful (einzelne Neuigkeiten, Alben, Team) im vorgerenderten HTML. Diese Seiten bekommen zunächst nur Titel und Beschreibung; der Inhalt lädt wie bisher im Browser. Später möglich: beim Bauen aus Contentful laden und bei jeder Veröffentlichung in der Verwaltung einen Vercel-Neubau auslösen (Deploy Hook).

**Vorgehen**
1. Einstieg für den Server-Render (`src/prerender.jsx`): `prerender()` aus `react-dom/static` mit `StaticRouter`. Er wartet auf die per `React.lazy` geladenen Seiten, deshalb muss das Code-Splitting nicht umgebaut werden.
2. Build-Schritt: Vite baut wie bisher die App und zusätzlich den Server-Einstieg (`vite build --ssr`). Ein kleines Node-Skript rendert jede Route und schreibt `dist/<pfad>/index.html` mit dem Inhalt und den Meta-Tags.
3. Browser-Einstieg `src/main.jsx` von `createRoot` auf `hydrateRoot` umstellen, wenn vorgerendertes HTML vorhanden ist.
4. Stellen absichern, die im Server-Render nicht laufen dürfen: `window`, `localStorage`, `matchMedia` nur in Effekten (Lightbox, Header, BildBand, Termin-Hook prüfen).
5. `PageMeta` um `og:url`, `canonical` und absolutes `og:image` erweitern; die Basis-Adresse kommt aus einer Konstante (für den Domain-Umzug, Punkt 2).
6. `vercel.json`: Vercel liefert vorhandene Dateien vor dem SPA-Fallback aus. Die Umleitung auf `index.html` bleibt für Adressen ohne eigene Datei (z. B. einzelne Neuigkeiten).
7. `sitemap.xml` aus der Navigation erzeugen.

**Prüfung (Definition of Done)**
- Test: Jede Route aus der Navigation hat nach dem Build eine eigene HTML-Datei mit passendem `<title>` und sichtbarem Text (Erweiterung von `navigation.test.mjs` oder eigener Build-Test).
- `curl` auf die Live-Adressen zeigt Text und Meta-Tags ohne JavaScript.
- Keine Hydration-Warnungen in der Browser-Konsole auf Startseite, einer Unterseite und der Galerie.
- Vorschau-Prüfung mit einem geteilten Link (z. B. WhatsApp oder ein Open-Graph-Prüfwerkzeug).
- Lighthouse mobil auf der Startseite mindestens so gut wie bisher (~89).

**Risiken**
- Hydration-Fehler, wenn der Server-Render anders aussieht als der erste Browser-Render (z. B. „nächster Termin“ hängt vom heutigen Datum ab). Gegenmittel: solche Teile erst im Browser einsetzen.
- Längerer Build (Sekunden, nicht Minuten).
- Das absolute Vorschaubild zeigt bis zum Domain-Umzug auf `alz5.thesolution.at`.

---

## 2 · Umzug auf die endgültige Domain

Domain in Vercel verbinden, Basis-Adresse aus Punkt 1 umstellen, Domain beim Google-OAuth-Client als JavaScript-Quelle ergänzen, Anleitung für Lehrer:innen anpassen. ✔ Weiterleitungen von alten WordPress-Adressen stehen in `vercel.json` (26.12.2026). Konzept und Kostenübersicht liegen jetzt in `public/dokumente/`. Alte Blogbeiträge leiten nur vorübergehend (307) auf „Aktuelles“, weil sie nicht übernommen sind. Danach die alte WordPress-Installation abschalten.

## 3 · Termine zum Mitnehmen

Knopf „In meinen Kalender“ je Termin (.ics, im Browser erzeugt, ohne Server) und eine Seite mit allen kommenden Terminen; Startseite zeigt weiterhin den nächsten.

## 4 · Stellenanzeigen in der Verwaltung

Typ `stellen` (Position, Kurzbeschreibung, Beschreibung, Anhang) über `crud()` wie Termine, nur für Admins; Anhang als PDF-Upload.

## 5 · Anfrage für ein Kennenlerngespräch

Formular (Name, E-Mail oder Telefon, Alter des Kindes, Nachricht) → Vercel Function → E-Mail ans Office. Mit Prüfung der Eingaben, Spam-Schutz ohne Drittanbieter (Honeypot und Zeitprüfung), Rate-Limit und Ergänzung der Datenschutzerklärung. Mail-Versand braucht einen Dienst (Entscheidung offen).

## 6 – 9 · Verwaltung ausbauen

- **Fotos ordnen:** Reihenfolge im Album per Ziehen oder Pfeilen, Titelbild festlegen.
- **Entwürfe:** Beitrag speichern ohne zu veröffentlichen; Liste zeigt „Entwurf“.
- **Fett und Links:** kleiner Editor, der genau diese Formatierung in Rich Text übersetzt; danach sind auch formatierte Beiträge in der Verwaltung bearbeitbar.
- **Protokoll:** jede schreibende Aktion mit Person, Zeit und Eintrag festhalten (eigener Contentful-Typ oder Vercel-Log); Ansicht für Admins.
