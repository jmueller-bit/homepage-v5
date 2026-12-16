# Programmierumgebungen für ESP32, Didaktik bei Legasthenie und KI-Hilfe (Stand 15. Dezember 2026)

Lesehilfe: **[belegt]** = Originalquelle gelesen. **[Suchauszug]** = nur aus der Zusammenfassung einer Websuche, Seite nicht selbst gelesen. **[nicht belegt]** = keine Quelle gefunden. Keine Umgebung wurde auf einem Gerät ausprobiert.

## 1. Welche Block-Umgebungen unterstützen ESP32 wirklich?

### Takeaway
Für einen M5Stick kommen nur zwei Umgebungen ernsthaft in Frage: **UiFlow2** (offiziell für das Gerät, Blöcke und MicroPython nebeneinander, aber Oberfläche nur Englisch, Chinesisch, Japanisch) und **MicroBlocks** (deutsche Übersetzung, Live-Ausführung, offline, kein Konto erwähnt, aber M5Sticks gehören nicht zu den voll getesteten Schulboards). Wer eine deutsche Umgebung mit eigener Schulhardware will, findet sie in Blockly for senseBox. Open Roberta führt keine allgemeinen ESP32-Boards.

### Cited Findings

**Übersichtstabelle** (Quellen stehen in den Punkten darunter; „?“ = nicht belegt)

| Umgebung | ESP32-Boards | Deutsch | Browser / Installation | Firmware flashen | Konto | Offline | Live | Blöcke + Code | Pflegestand | Kosten |
|---|---|---|---|---|---|---|---|---|---|---|
| UiFlow2 | M5Stack-Geräte, u. a. StickC Plus2, StickS3 | nein | Browser; M5Burner zum Flashen | ja | für Cloud-Abgleich; Pflicht ? | ? | „Run Once“ | ja, MicroPython | Firmware 2.5.5, 18.11.2026 | ? |
| MicroBlocks | ESP32 allgemein, M5Stick-C/-C Plus u. a. | ja | Chrome/Edge oder Programm | ja, aus dem Editor | nicht erwähnt | ja | ja | reine Textansicht ? | Entwicklung am 15.12.2026 aktiv | frei (MPL 2.0) |
| Blockly for senseBox | senseBox MCU-S2 (ESP32-S2), senseBox:eye | ja | Browser | ? | ? | Übersetzen läuft online | nein ? | Arduino-Code | v2.5, 08.12.2026 | ? |
| Open Roberta Lab | keine allgemeinen; nur Fertigroboter | ja ? | Browser | je Gerät | ? | eigener Server möglich ? | ? | ? | 5.2.32, 22.04.2026 | ? |
| BIPES | MicroPython-Boards | ja (Sprachdatei) | Browser | MicroPython nötig ? | ? | Offline-Datei | Konsole | ja, Python | letzter Release 2021, letzte Änderung 21.08.2026 | quelloffen |
| mBlock 5 | Makeblock-Geräte; andere ESP32 ? | ? | beides | ? | ? | PC-Programm | ja (Live/Upload) | ? | V5.5.7, 31.12.2024 (letzter gefundener Stand) | ? |
| Oxocard | nur Oxocard-Geräte | Website ja | Browser, WLAN | vorinstalliert | laut Handbuch nein | ? | Skript per Klick | Blockly-Set getrennt | ? | NanoPy kostenlos |
| KidsBlock | Keyestudio-ESP32-Boards | ? | Windows/macOS | ? | ? | Programm | ? | ? | ? | ? |
| TUNIOT | ESP32, ESP8266 | ? | Browser; Offline-Version genannt | ? | ? | ? | ? | ? | ? | ? |
| Ardublockly | ESP32 nur über Abspaltungen | ? | Programm + Arduino IDE | nein | ? | ja | nein | ja, Arduino | letzter Release 2016 | quelloffen |
| ArduBlock | nicht belegt | ? | Zusatz zur Arduino IDE ? | ? | ? | ? | ? | ? | letzte Änderung 2022 | quelloffen |
| MakeCode Maker | ESP32 DevKit-C, Jacdac-Board (S2); experimentell | ? | Browser | ? | ? | ? | ? | ? | Repo aktiv (11.12.2026) | ? |

**UiFlow2**
- Offizielle Anleitung für den StickC Plus2: CH9102-Treiber und M5Burner installieren, UiFlow2-Firmware flashen, dann im Web-Editor verbinden; per WLAN mit Access Code oder per USB über das WebTerminal. „Run Once“ startet einmal, „Run Always“ speichert auf dem Gerät. [belegt] — [M5Stack Docs StickC Plus2](https://docs.m5stack.com/en/uiflow2/m5stickcplus2/program)
- Auch für den StickS3 gibt es eine UiFlow2-Anleitung mit WLAN- und USB-Weg. Wichtig für geteilte Laptops: anderer Browser, privates Fenster oder geleerter Cache heben die WLAN-Kopplung auf. [belegt] — [M5Stack Docs StickS3](https://docs.m5stack.com/en/uiflow2/sticks3/program)
- **Keine deutsche Oberfläche:** Die Sprachliste im ausgelieferten Programmcode enthält nur English, 简体中文 und 日本語 (geprüft am 15.12.2026). [belegt] — [UiFlow2 Web IDE](https://uiflow2.m5stack.com/)
- Der Arbeitsbereich erzeugt beim Bauen in Echtzeit bearbeitbaren MicroPython-Code. [belegt] — [UiFlow2 Layout](https://docs.m5stack.com/en/uiflow2/uiflow2_layout). Der Programmcode kennt die Ansichten „blocks“, „split“ und „python“. [belegt] — [UiFlow2 Web IDE](https://uiflow2.m5stack.com/)
- Speichern geht lokal und in der Cloud; der Cloud-Abgleich hängt an der Anmeldung. [Suchauszug] — [UiFlow2 Layout](https://docs.m5stack.com/en/uiflow2/uiflow2_layout)
- Firmware 2.5.5 vom 18.11.2026, davor 2.5.4 (30.10.) und 2.5.3 (11.09.). [belegt] — [GitHub uiflow-micropython](https://github.com/m5stack/uiflow-micropython/releases)

**MicroBlocks**
- Verbindung zum Board nur in Chrome oder Edge am Computer; offline als installierte Web-App oder als Programm für Windows, macOS, Linux, mit denselben Bibliotheken und Firmwares. ESP32-Firmware wird direkt aus dem Editor eingespielt (dauert einige Minuten). Skripte laufen beim Bauen schon auf dem Board. Ein Konto wird nicht erwähnt. [belegt] — [Get Started](https://microblocks.fun/get-started)
- Freie Software (MPL 2.0). [belegt] — [microblocks.fun](https://microblocks.fun/)
- Die Boardliste nennt „M5 Stick-C Plus“, „M5Stick-C“, „M5Stack Grey“, „M5 Atom Matrix“ und „Generic ESP32“. **Plus2 und StickS3 stehen nicht darin.** [belegt] — [Full Board List](https://wiki.microblocks.fun/boards/full_board_list)
- Im Quellcode gibt es Bauziele für `m5stick-plus` und `m5stick-s3`, für Plus2 keines. Ein Bauziel ist noch keine zugesagte Unterstützung. [belegt] — [platformio.ini auf Codeberg](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/platformio.ini)
- Drei Stufen: eingebaute Schulboards („fully supported and regularly tested“), Boards mit fertiger Firmware, und Boards für Fortgeschrittene, die selbst kompilieren. [belegt] — [Board Guide](https://wiki.microblocks.fun/boards/supported)
- Deutsche Übersetzung vorhanden (`de.po`) [belegt] — [Übersetzungen auf Codeberg](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/translations)
- Das Projekt ist von Bitbucket zu Codeberg gewechselt; letzte Änderung am 15.12.2026. Die alte Versionsdatei nennt IDE 2.5.1. [belegt] — [Codeberg](https://codeberg.org/MicroBlocks/smallvm), [Bitbucket](https://bitbucket.org/john_maloney/smallvm/raw/dev/gp/runtime/versions)

**Blockly for senseBox**
- Version 2.5 vom 08.12.2026. [belegt] — [GitHub Releases](https://github.com/sensebox/React-Ardublockly/releases). Sprachdateien Deutsch und Englisch. [belegt] — [Sprachordner](https://github.com/sensebox/React-Ardublockly/tree/master/src/components/Blockly/msg)
- Läuft ohne Installation im Browser; der Code wird online übersetzt und wie auf einen USB-Stick kopiert (ältere Projektseite, beschrieben für die senseBox MCU). [belegt] — [senseBox Blockly](https://sensebox.github.io/en/blockly)
- Die MCU-S2 ist ein ESP32-Board. [Suchauszug] — [GitHub React-Ardublockly](https://github.com/sensebox/React-Ardublockly)

**Open Roberta Lab**
- Die Geräteliste in der Server-Konfiguration nennt u. a. sensebox, mbot2, bob3, calliope, microbit, uno, nano, mega, aber keinen Eintrag für ESP32-DevKits oder M5Stack. [belegt] — [openRoberta.properties](https://github.com/OpenRoberta/openroberta-lab/blob/develop/OpenRobertaServer/src/main/resources/openRoberta.properties)
- Letzter Release 5.2.32 vom 22.04.2026; am Code wurde am 15.12.2026 gearbeitet. [belegt] — [GitHub](https://github.com/OpenRoberta/openroberta-lab/releases)

**BIPES**
- Block- und Textprogrammierung für MicroPython, CircuitPython u. a., im Browser ohne Installation, Verbindung über Netzwerk, USB oder Bluetooth; eine Offline-Datei lässt sich erzeugen. Letzter Release v0.2.3-beta (29.09.2021), letzte Änderung 21.08.2026. Deutsche Sprachdatei vorhanden. [belegt] — [GitHub BIPES](https://github.com/BIPES/BIPES)

**mBlock**
- HaloCode von Makeblock hat einen ESP32-Prozessor. [Suchauszug] — [Makezine](https://makezine.com/products/boards/makeblock-halocode-standard-kit)
- Jüngster gefundener Eintrag im Verlauf: V5.5.7 vom 31.12.2024. [Suchauszug, Seite verweigerte den Abruf] — [mBlock Update History](https://support.makeblock.com/hc/en-us/articles/14778939402135)
- Ein (altes) Forumsthema beschreibt fremde ESP32-Boards als nicht ohne Weiteres einbindbar. [Suchauszug] — [Makeblock Forum](https://forum.makeblock.com/t/how-to-add-a-new-board-using-esp32/16634)

**Oxocard**
- NanoPy kann laut Handbuch kostenlos und ohne Anmeldung genutzt werden. [Suchauszug] — [ELV-Handbuch](https://media.elv.com/file/253843_handbuch.pdf)
- nanopy.io gibt es auf Deutsch, Englisch und Französisch. [belegt] — [nanopy.io](https://nanopy.io/)
- Das Oxocard Blockly Set wird im Browser programmiert und braucht WLAN ohne Anmeldeseite. [Suchauszug, Händler] — [Bastelgarage](https://www.bastelgarage.ch/oxon-developer-board-oxocard-blockly-set)

**KidsBlock, TUNIOT, Ardublockly, ArduBlock**
- KidsBlock baut auf Scratch 3 auf; Keyestudio beschreibt es für sein „ESP32 Easy Coding Board“, mit Windows- und macOS-Programm. [Suchauszug] — [Keyestudio Docs](https://docs.keyestudio.com/projects/KS0801/en/latest/docs/ESP32/ESP32.html)
- TUNIOT: Die Projektseite hat ein Menü „ESP32 Code“ und nennt eine Offline-Version. [belegt] — [easycoding.tn](http://easycoding.tn/)
- Eine Arbeit von 2020 verglich Edublocks, TUNIOT, Blocklyduino und Ardublockly für ESP32 und wählte Ardublockly als Basis für eine eigene ESP32-Erweiterung. [Suchauszug] — [Lamprecht 2020](https://iis.uibk.ac.at/public/papers/Lamprecht-2020-RIE.pdf)
- Ardublockly: letzter Release v0.1.2 vom 16.10.2016, braucht zusätzlich die Arduino IDE, nennt nur Arduino-Boards. [belegt] — [GitHub Ardublockly](https://github.com/carlosperate/ardublockly)
- ArduBlock: letzte Änderung 28.06.2022; deutsche Variante ArduBlock2 von letsgoING 11.04.2022. [belegt] — [ArduBlock](https://github.com/taweili/ardublock), [ArduBlock2](https://github.com/letsgoING/ArduBlock2)

**MakeCode**
- Die Maker-Boardseite listet „Espressif ESP32 DevKit-C“ und ein Jacdac-Board mit ESP32-S2, nennt im Einleitungstext aber nur SAMD21, SAMD51 und NRF52. [belegt] — [maker.makecode.com/boards](https://maker.makecode.com/boards)
- Im Forum hieß es 2020, Unterstützung sei nicht geplant; 2021 kam Code für ESP32 und ESP32-S2 dazu, ein Nutzer sah danach am DevKit-C keine Wirkung. [belegt] — [MakeCode Forum](https://forum.makecode.com/t/makecode-support-for-esp32/1739)

### Inferences
- **Empfehlung Einstieg, wenn M5StickC Plus2 oder StickS3 vorhanden sind: UiFlow2.** Es ist der einzige hier offiziell für beide Geräte dokumentierte Weg. Die fehlende deutsche Oberfläche ist für leseschwache Kinder ein echter Nachteil. Ausgleich: Bildkarten mit Blockbild und deutschem Wort, wenige Blöcke je Stunde, vorbereitete Startprojekte.
- **Empfehlung Einstieg, wenn die Hardware noch frei wählbar ist: MicroBlocks** mit einem eingebauten Schulboard oder nach eigenem Test mit M5StickC Plus. Deutsch, sofortige Reaktion und Offline-Betrieb passen besser zur Zielgruppe.
- MicroBlocks auf Plus2 oder StickS3 nicht einplanen, bevor es am echten Gerät geprüft ist.
- Flashen, Treiber und WLAN gehören in die Vorbereitung der Lehrkraft, nicht in die 50 Minuten. USB als Ersatzweg vorsehen.
- Ardublockly und ArduBlock wegen des Pflegestands nicht verwenden; MakeCode nicht für ESP32 einplanen.

### Gaps
- UiFlow2: Ob man ohne Anmeldung voll arbeiten kann, ob es einen Offline-Betrieb gibt und was es kostet, ist nicht belegt.
- MicroBlocks: Versionsnummer und Datum der aktuellen Ausgabe ließen sich nicht auslesen. Ob es eine Textcode-Ansicht gibt, ist nicht belegt.
- mBlock: deutsche Oberfläche, Konto und Stand 2026 nicht belegt. KidsBlock: Version, Sprache, vollständige Boardliste nicht belegt. TUNIOT: Sprachen, Codeausgabe, Pflegestand nicht belegt.
- Alle „?“ in der Tabelle sind offene Punkte, keine Verneinungen.

## 2. Textwege: Thonny/MicroPython, Arduino IDE, Wokwi

### Takeaway
Für den Umstieg passt **MicroPython**, weil UiFlow2 denselben Code schon neben den Blöcken zeigt. Thonny ist dafür der ruhigste Editor mit deutscher Sprachdatei. Arduino IDE ist aktuell und deutsch, führt aber in eine zweite Sprache (C++). Wokwi hilft ohne Gerät, kostenlose Projekte sind aber öffentlich.

### Cited Findings
- Thonny („Python IDE for beginners“) 5.0.1 vom 28.10.2026; Version 5 ist laut Projekt eine Zwischenversion mit Fehlerbehebungen, die Installationsdatei bringt Python 3.14 mit. Vor der Installation Thonny 4 entfernen. [belegt] — [Thonny Releases](https://github.com/thonny/thonny/releases). Deutsche Sprachdatei `de_DE`. [belegt] — [Thonny locale](https://github.com/thonny/thonny/tree/master/thonny/locale)
- MicroPython 1.29.0 vom 24.08.2026. [belegt] — [MicroPython Releases](https://github.com/micropython/micropython/releases). Offizielle Anleitung und Kurzreferenz für ESP32 (Englisch). [belegt] — [MicroPython ESP32](https://docs.micropython.org/en/latest/esp32/quickref.html)
- Arduino IDE 2.3.11 vom 12.11.2026 [belegt] — [Releases](https://github.com/arduino/arduino-ide/releases); deutsche Sprachdatei `de.json` [belegt] — [i18n](https://github.com/arduino/arduino-ide/tree/main/i18n)
- ESP32-Paket für Arduino: 4.0.0 vom 19.11.2026. [belegt] — [arduino-esp32](https://github.com/espressif/arduino-esp32/releases)
- Wokwi simuliert ESP32, S2, S3, C3, C6 u. a. [belegt] — [Wokwi ESP32](https://docs.wokwi.com/guides/esp32)
- Wokwi Community: 0 €, unbegrenzte Simulationen, Projekte öffentlich sichtbar. Nicht gelistete Projekte ab Hobby (7 €/Monat bei Jahreszahlung), Offline-Zusatz nur bei Pro (25 €/Platz/Monat). Klassenlizenz nur auf Anfrage. [belegt] — [Wokwi Pricing](https://wokwi.com/pricing)

### Inferences
- **Empfehlung Umstieg in drei Stufen:** (1) nur Blöcke; (2) in UiFlow2 die geteilte Ansicht öffnen und genau eine Zahl oder einen Text im Python-Code ändern; (3) kurze fertige Programme in Thonny ändern statt leere Seiten füllen. Stufe 3 nur für Kinder, die es wollen.
- ESP32-Paket 4.0.0 ist eine neue Hauptversion und erst vier Wochen alt; ältere Anleitungen können nicht mehr passen. Für den Kurs kein Grund zum Wechsel auf Arduino.
- Bei Wokwi keine Namen in Projekte schreiben, weil sie öffentlich sind.

### Gaps
- Ob Thonny mit der UiFlow2-Firmware auf dem Stick zusammenarbeitet, wurde nicht geprüft.
- Deutsche Oberfläche von Wokwi und Simulation eines M5Stick: nicht belegt.
- Wie vollständig die deutschen Übersetzungen von Thonny und Arduino IDE sind, wurde nicht geprüft.

## 3. Programmieren lernen bei Legasthenie

### Takeaway
Es gibt **keinen gefundenen direkten Vergleich „Blöcke gegen Text“ mit legasthenen Kindern**. Für Blöcke spricht Evidenz aus der Allgemeinheit plus Plausibilität. Gut abgesichert ist, dass Vorlesen moderat hilft und dass Spezialschriften nichts bringen. Für die Gestaltung gibt es klare Vorgaben aus der österreichischen Handreichung.

### Cited Findings

**Blöcke und Text**
- Quasi-Experiment an einer High School (nicht legastheniespezifisch): Nach fünf Wochen schnitt die Blockgruppe besser ab und war interessierter; nach zehn Wochen Java war kein Unterschied mehr da. Evidenz: mittel. [Suchauszug] — [Weintrop & Wilensky 2017](https://terpconnect.umd.edu/~weintrop/papers/Weintrop_Wilensky_TOCE_2017.pdf), [2019](https://www.terpconnect.umd.edu/~weintrop/papers/Weintrop&Wilensky_2019_C&E.pdf)
- Ein Konzeptartikel von 2026 begründet, dass dichter Text und Syntax genau die schwachen Fähigkeiten belasten, und nennt Blöcke, Vorlesefunktion und einstellbare Darstellung. Er sagt selbst, dass der Nutzen für Legasthenie ungeprüft und die Evidenz vorläufig ist. Evidenz: schwach. [belegt] — [Frontiers in Education 2026](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1902352/full)
- 14 Kinder (9–12 Jahre) mit anhaltender Legasthenie: 12 zweistündige Einheiten mit Schreibübungen, Geschichten und Blockprogrammieren. Mehrere Lese- und Schreibmaße verbesserten sich, das Textverständnis nicht. Keine Kontrollgruppe, daher kein Nachweis für das Programmieren. 7 von 11 Antwortenden nannten Programmieren als Lieblingsteil. Evidenz: schwach. [belegt] — [PMC5921925](https://pmc.ncbi.nlm.nih.gov/articles/PMC5921925/)
- Blickmessung mit 28 Programmierenden, davon 14 mit Legasthenie, beim Lesen von drei Java-Programmen: Das Codeverständnis war laut Sekundärangaben nicht signifikant schlechter. Erwachsene, kleine Stichprobe. Evidenz: schwach. [Suchauszug] — [McChesney & Bond, Ulster University](https://pure.ulster.ac.uk/en/publications/eye-tracking-analysis-of-computer-program-comprehension-in-progra/)

**Vorlesen**
- Metaanalyse: Vorlesen/Text-to-Speech verbessert das Leseverständnis bei Leseschwäche moderat (d ≈ 0,35; 95 %-KI ca. 0,14–0,56). Evidenz: gut, aber für Lesetexte, nicht für Programmieren. [Suchauszug] — [Wood et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5494021)
- Österreichische Handreichung: Angaben vorlesen, Audioaufnahmen anbieten, ein Kind nicht laut vorlesen lassen, wenn es nicht selbst will. Fachempfehlung. [belegt] — [LRS-Handreichung 2022](https://www.schulpsychologie.at/fileadmin/user_upload/lrs_2022.pdf)

**Material**
- Handreichung: Schrift 14 pt oder größer und/oder größerer Zeilenabstand (z. B. 1,5), serifenlose Schrift, übersichtliche Seiten, klare und gut verständliche Aufgaben, Silbenschrift oder Silbenbögen, Leselineal. [belegt] — [LRS-Handreichung 2022](https://www.schulpsychologie.at/fileadmin/user_upload/lrs_2022.pdf)
- British Dyslexia Association, nach Sekundärquellen: serifenlos, mindestens 12 bzw. 12–14 pt. Die Originaldatei war nicht abrufbar. [Suchauszug] — [JALT-Artikel](https://jalt-publications.org/sites/default/files/pdf-article/49.2tlt-wired1.pdf)
- Spezialschriften für Legasthenie: Metaanalyse 2026 mit 15 Studien und 688 legasthenen Lesenden, Effekt praktisch null (g = −0,04; 95 %-KI −0,15 bis 0,07). Evidenz: gut. [belegt] — [Azzarello et al. 2026](https://strathprints.strath.ac.uk/97732/)

**Zu zweit programmieren**
- 320 Kinder der Mittelstufe, allein oder zu zweit an einer Spielaufgabe: Vorteile bei informatischem Denken und Programmierwissen, am stärksten bei wenig Erfahrung. Nicht legastheniespezifisch. Evidenz: mittel. [Suchauszug aus dem Abstract] — [Denner et al. 2014](https://informahealthcare.com/doi/full/10.1080/15391523.2014.888272)

### Inferences
- Zwei Zweierteams mit festen Rollen („Maus“ und „Karte“), Wechsel etwa alle 8 bis 10 Minuten. Zwei leseschwache Kinder möglichst nicht zusammensetzen. Takt und Zusammensetzung sind Erfahrungsvorschläge, **nicht belegt**.
- Material: eine Aufgabe je Karte, Bild des Blocks plus ein kurzer Satz, mindestens 14 pt, jede Aufgabe mündlich vorstellen. Geld für Spezialschriften sparen.
- Vorschlag für 50 Minuten (nicht belegt): 5 Zeigen, 10 gemeinsam nachbauen, 25 zu zweit verändern, 10 vorführen und sichern.
- Niemanden vor der Gruppe laut lesen lassen. Textcode bleibt freiwillig und ist kein Maß für Erfolg.

### Gaps
- Kein gefundener kontrollierter Vergleich Blöcke/Text und keine Studie zu Pair Programming speziell bei Legasthenie.
- Für das Vorlesen von Programmcode wurde nicht eigens gesucht.
- Deutsche Fachstellen (z. B. BVL) und Originaltext der British Dyslexia Association nicht ausgewertet.

## 4. KI-Hilfe: Nutzen, Risiken, Alter, Vorgaben

### Takeaway
KI kann Anfängern helfen, wenn sie Hinweise gibt statt fertiger Lösungen; frei benutzt kann sie dem Lernen schaden. Für eine Gruppe von 12 bis 15 Jahren sind **eigene Konten der Kinder keine tragfähige Lösung**: Das Ministerium schließt private Konten unter 14 aus. Sauberster Weg: Die Lehrkraft bedient die KI sichtbar für alle, ohne personenbezogene Daten.

### Cited Findings

**Nutzen und Risiken**
- Kontrollierter Versuch, 69 Anfänger von 10 bis 17 Jahren, Python, zehn Sitzungen: Mit KI-Codegenerator waren Schreibaufgaben besser gelöst (80,1 % gegen 44,4 %) und schneller fertig (210 gegen 361 Sekunden). Eine Woche später ohne KI gab es keinen signifikanten Unterschied bei der Richtigkeit, aber mehr Fehler je Aufgabe beim freien Schreiben (1,58 gegen 0,99; p = ,042). Kinder mit besseren Scratch-Vorkenntnissen profitierten stärker. Evidenz: mittel, genau passende Altersgruppe, aber älteres Werkzeug und nicht legastheniespezifisch. [belegt] — [Kazemitabaar et al. 2023](https://www.terpconnect.umd.edu/~weintrop/papers/Kazemitabaar_et_al_CHI_2023.pdf)
- Feldversuch mit fast 1000 Jugendlichen in Mathematik (Türkei): Freier GPT-4-Zugang hob die Übungsleistung um 48 %, die Prüfung danach ohne KI fiel um 17 % schlechter aus. Eine Variante mit Hinweisen statt Lösungen vermied den Schaden weitgehend. Evidenz: gut, aber anderes Fach und eine Schule. [Suchauszug] — [Bastani et al. 2025](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html)
- Vierwöchige Entwurfsstudie mit nur zwei Lernenden: Kurze Fragen, kleine Hinweise und Pausen kamen besser an als lange Erklärungen; menschliche Hilfe blieb nötig. Evidenz: sehr schwach. [belegt] — [SocratiCode 2026](https://arxiv.org/abs/2605.17857)

**Mindestalter und Bedingungen**

| Dienst | Regel | Quelle |
|---|---|---|
| ChatGPT (privat, EU) | mindestens 13 oder höheres Landesalter; unter 18 Erlaubnis der Eltern (Stand 16.01.2026) [belegt] | [OpenAI EU Terms](https://openai.com/policies/eu-terms-of-use/) |
| ChatGPT Edu | ab 13 bzw. Landesalter; unter 18 Zustimmung der Eltern [belegt über Jisc] | [Jisc, 08.09.2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/09/08/age-restrictions-and-consent-to-use-generative-ai/) |
| Gemini (privat) | 13 oder Landesalter; nicht mit Family-Link-Konto [belegt] | [Gemini-Hilfe](https://support.google.com/gemini/answer/13278668?hl=de) |
| Google-Konto in Österreich | selbst verwaltet ab 14 [belegt] | [Google-Konto-Hilfe](https://support.google.com/accounts/answer/1350409?hl=de) |
| Gemini im Schulkonto | alle Altersgruppen; die Schule verantwortet die Einwilligung, Elternzustimmung empfohlen [belegt über Jisc]; unter 18 standardmäßig aus, Freischaltung durch Administration [Suchauszug] | [Jisc](https://nationalcentreforai.jiscinvolve.org/wp/2026/09/08/age-restrictions-and-consent-to-use-generative-ai/), [Google for Education FAQ](https://edu.google.com/intl/ALL_us/our-values/privacy-security/frequently-asked-questions/) |
| Microsoft Copilot Chat im Schulkonto | ab 13 [belegt] | [Microsoft Learn, 03.11.2026](https://learn.microsoft.com/en-us/copilot/manage) |
| Claude (privat) | ab 18 [belegt] | [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms) |
| Claude for Education | ab 18 [belegt über Jisc] | [Jisc](https://nationalcentreforai.jiscinvolve.org/wp/2026/09/08/age-restrictions-and-consent-to-use-generative-ai/) |

- Google-Quellen widersprechen sich teilweise: Eine Hilfeseite nennt Gemini für Workspace erst ab 18, andere erlauben es jüngeren Lernenden nach Freischaltung. [Suchauszug] — [Workspace-Hilfe](https://support.google.com/a/answer/14571493?co=DASHER._Family%3DEducation&hl=de-CH)

**Vorgaben des Bildungsministeriums (BMB)**
- „Keine privaten Konten für Lernende unter 14 Jahren“; freigegebene oder lizenzierte Anwendungen bevorzugen; freie Apps wie ChatGPT im Unterricht nur unter Aufsicht und ohne schutzbedürftige Angaben; wo möglich Pseudonyme. [belegt] — [BMB FAQ](https://www.bmb.gv.at/Themen/schule/zrp/ki/faq.html)
- Nicht eingeben: Namen, Fotos, Noten, Gesundheitsangaben, **Förderbedarf**, auch keine Kombination harmloser Angaben, die ein Kind erkennbar macht. Niemand darf benachteiligt werden, der KI nicht nutzt. Die Schulleitung legt den Umfang am Standort fest. [belegt] — [BMB FAQ](https://www.bmb.gv.at/Themen/schule/zrp/ki/faq.html)
- KI-Strategie 2026: DSGVO gilt uneingeschränkt; Grundkompetenzen ohne KI aufbauen; KI-freie und KI-gestützte Phasen klar trennen; KI-Einsatz didaktisch begründen. Geplant: KI-Sandbox (Pilot 1. Quartal 2027), KI-Servicestelle beim OeAD und geprüfte KI-Werkzeuge im Marktplatz Lernapps (Sommersemester 2027). [belegt] — [BMB KI](https://www.bmb.gv.at/ki)
- Rechtsblatt zu dienstlich lizenzierten Systemen: Eingaben dürfen nicht zum Training dienen, Auftragsverarbeitervereinbarung nötig; KI-Notenvorschläge sind potenziell Hochrisiko. Unterrichtsmaterial mit KI zu erstellen, hat typischerweise geringe rechtliche Relevanz, wenn die Lehrkraft prüft. [belegt] — [BMB Rechtliche Rahmenbedingungen](https://www.bmb.gv.at/dam/jcr:395d6f54-74b9-4d6e-863d-33bee2e4d2ee/ki_strategie_schulen_eb_b.pdf)

### Inferences
- **Empfehlung:** Ein Lehrkraft-Konto am gemeinsamen Bildschirm. Die Kinder formulieren die Frage mündlich, die Lehrkraft tippt. Davor mit der Schulleitung abklären.
- Claude nicht für Kinder vorsehen. ChatGPT mit eigenen Konten scheidet für die Gruppe aus, weil die Jüngsten unter 14 sind.
- Erst ab Mitte des Kurses einsetzen: zuerst selbst versuchen, dann um einen Hinweis bitten, dann ausprobieren und erklären.
- Anweisung für die KI, Vorschlag: „Gib nur einen kurzen Hinweis in einfacher Sprache, höchstens zwei Sätze, keine fertige Lösung.“
- Für leseschwache Kinder Antworten vorlesen lassen oder selbst vorlesen. Nie erwähnen, dass ein Kind Legasthenie hat.

### Gaps
- Keine Studie zu KI-Chats beim Programmieren mit legasthenen Kindern gefunden.
- Mindestalter von Copilot mit Privatkonto nicht aus Originalquelle belegt.
- Nicht geprüft: welche Schullösung am Standort lizenziert ist und ob für eine Privatschule oder einen Verein dieselben Vorgaben gelten.
- Wie zuverlässig KI-Dienste UiFlow2-Blöcke erklären, ist nicht belegt und sollte vorab getestet werden.
- eEducation Austria und der Lehrplan Digitale Grundbildung wurden nicht ausgewertet.
