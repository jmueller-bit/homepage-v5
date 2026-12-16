# ESP32-Projekte für 12- bis 15-Jährige: Projekte, Bauteile, Zeitbedarf, Sicherheit

Stand: 15.12.2026. 1 Einheit (E) = 50 Minuten.
Kennzeichnung: **[Quelle]** = steht so in der Quelle. **[Schätzung]** = eigene Schätzung, nicht erprobt. **[Rechnung]** = aus Quellenwerten berechnet.
„ESP32“ meint das klassische Board mit ESP32-WROOM-32 (DevKit), nicht S3 oder C3, wenn nichts anderes dabeisteht.

## Welche ESP32-Projekte wurden mit Schülerinnen und Schülern wirklich durchgeführt, und welche Zeiten nennen die Quellen?

### Takeaway
Einen Erfahrungsbericht, der ESP32-Steckbrett, 12 bis 15 Jahre und gemessene Zeiten zusammen enthält, habe ich nicht gefunden. Es gibt ESP32-Schulmaterial ohne Zeiten sowie Berichte und Pläne mit Zeiten für verwandte Boards. Daraus folgt: pro Projekt eher 2 bis 4 Einheiten planen, nicht eine.

### Cited Findings

Wirklich durchgeführt (Bericht liegt vor):
- CO2-Ampel, Schülerforschungszentrum Oberfranken, März 2021: 10 Jugendliche, online, an zwei Tagen (9:00–16:30 und 9:00–13:30). Nach jedem neuen Bauteil wurde sofort mit Blöcken (ArduBlock) programmiert und getestet. Am Ende liefen alle zehn Ampeln; Schnellere halfen Langsameren. Das genaue Board und das Alter nennt der Bericht nicht, er beruht auf der Anleitung der IoT-Werkstatt Trier. — [Nachbericht Uni Bamberg](https://www.uni-bamberg.de/fileadmin/wiai.schnupperstudium/TAO_SFZ/Nachbericht_CO2_Ampel.pdf)

Laufendes Kursangebot (kein Ergebnisbericht):
- Arduino-Stationen aus dem InfoSphere (Sonnenblume, Einparkhilfe, Geschwindigkeit, Farbthermometer): 4 bis 5 Stunden, Zweiergruppen. Nach dem Einstiegsprojekt schaffen die meisten nur **ein bis zwei Stationen**. Zielgruppe ist Sekundarstufe II mit ersten Programmiererfahrungen. — [BTU Science on Tour](https://www.b-tu.de/scienceontour/kurse/informatik/informatik-enlightened-was-blumen-autos-und-solarzellen-verbindet)
- 7-Tage-Workshop, Klasse 7 bis 12, zwei Sitzungen pro Tag. Reihenfolge: LED-Stromkreis, Sensoren, ESP32 mit Blink-Programm und Webserver, Motor und Servo, BLE/WLAN. Das **Bluetooth-Auto ist ein eigener ganzer Projekttag** am Tag 6. — [STEM-Ed Workshop](https://stem-ed-workshop.web.app/robo-car)

Unterrichtsmaterial und Planungen (Durchführung nicht belegt):
- ESP32 + MicroPython, deutschsprachig, TU Dresden auf Basis InfoSphere: Einstieg „Blinkende Lichter“ (16 Seiten, mit Bildern). Keine Zeitangabe gefunden. — [Bildungsportal Sachsen, Einstieg](https://bildungsportal.sachsen.de/opal/oer/7v1ikxqQgVqM)
- Dazu Station 4 „Farbthermometer“ (14 Seiten): RGB-LED, 3 Widerstände, Temperatursensor. Keine Zeitangabe gefunden. — [Bildungsportal Sachsen, Station 4](https://bildungsportal.sachsen.de/opal/oer/7K0qgKq4b3Rs)
  - **Fehler im Material:** Es schließt die LED an die Pins 32, 34 und 35 an. Laut Espressif sind GPIO34 bis 39 nur Eingänge. Vor dem Einsatz auf andere Pins ändern, z. B. 25, 26, 27. — [Espressif GPIO](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/gpio.html)
- Schüler-Workshop mit Arduino Uno (Planung, 11 Stationen plus Einstieg, u. a. Ampel, Reaktionsspiel, Lärmanzeige mit Servo-Zeiger, Einparkhilfe, Wetter): 90-Minuten-Module mit mindestens zwei Stationen; Theorie 30 bis 40 Minuten; nach etwa 15 Minuten sollen die Kinder erstmals selbst etwas tun. — [Binkert, Bildungsportal Sachsen](https://bildungsportal.sachsen.de/opal/oer/3S9Tob6bgVMM)
- senseBox-Karte „Umweltmessstation“ (MCU-S2 = ESP32-S2, Blockly, Stecksystem): 20 Minuten. Enthält eine bebilderte Fehlerliste. — [senseBox Placemat](https://sensebox.de/docs/material/05_Placemat-Umweltmessstation_s2_DE.pdf)
- SmartRain-Umweltmessstation, ab Klasse 7, 10 bis 15 Kinder: Installation ca. 60 Minuten, Datenexport ca. 45, Diagramme ca. 45. — [TU Dresden](https://sensor.geo.tu-dresden.de/images/material/Modul_Umweltmessstation/SmartRain_Modulzusammenfassung.pdf)
- Rover mit micro:bit (fertiges Fahrgestell): 95 bis 105 Minuten bei einer Betreuung je 3 bis 4 Personen. — [MIT K12 Maker](https://k12maker.mit.edu/custom/micro-bit-rover-exploration)
- Universität Innsbruck, 2020: Ardublockly-Erweiterung für den ESP32 (27 neue Blöcke, u. a. WLAN, eigener Access Point, MQTT), gedacht für Schulen. Das Beispiel (Roboterschwarm auf einer Wippe) ist ein Konzept; von einer Durchführung mit Kindern berichtet der Text nicht. — [Lamprecht u. a.](https://iis.uibk.ac.at/public/papers/Lamprecht-2020-RIE.pdf)
- „School Coding Lab“: ESP32-Aufgaben mit MicroPython (Ampelkreuzung, Rennbahn mit Lichtschranke, Wetter, „An Internet of Our Own“ mit Access Point und Webserver). Keine Zeiten, als „Work in Progress“ markiert. — [School Coding Lab](https://davescodemusings.github.io/school-coding-lab/micropython)

### Inferences
- Die Planung „zwei Stationen in 90 Minuten“ (Binkert) und der Kurs „ein bis zwei Stationen in 4 bis 5 Stunden“ (BTU) widersprechen sich deutlich. Für Anfänger mit Leseschwäche ist der zweite Wert der vorsichtigere Maßstab.
- Die 20 Minuten der senseBox gelten für Stecksysteme ohne Steckbrett. Auf Steckbrett-Projekte nicht übertragbar.
- Das Muster aus Bamberg (ein Bauteil anschließen, sofort programmieren, sofort testen) passt gut zur Zielgruppe.
- Bei 4 Kindern reicht eine Betreuungsperson (MIT-Schlüssel 1 zu 3–4), beim Auto ist das knapp.

### Gaps
- Keine gemessenen Zeiten für ESP32-Steckbrettprojekte mit 12- bis 15-Jährigen gefunden.
- Nicht abrufbar (HTTP 403), daher nicht ausgewertet: der Fachartikel zum ESP32 im MINT-Unterricht (PhyDid B) und „ESP32 robot car school edition“ (Hackster). Beide wären vermutlich einschlägig und könnten im Browser gelesen werden.
- CoderDojo-Berichte mit ESP32 habe ich nicht gefunden.

## Was kann ein Steckbrett-ESP32 besser als der M5StickS3? Projektliste in drei Stufen

### Takeaway
Zwölf Projekte, davon vier leicht, fünf mittel, drei komplex. Am besten starten LED, Touch und LED-Streifen: Sie brauchen wenig Text, zeigen sofort Wirkung und kommen mit USB-Strom aus. Das Auto ist der Höhepunkt, braucht aber die meiste Zeit und Vorbereitung.

### Cited Findings

Alle Zeiten in dieser Tabelle sind **[Schätzung]** in Einheiten zu 50 Minuten, inklusive Aufbau, Programmieren und Fehlersuche. Die Anleitungen selbst nennen keine Unterrichtszeiten. „Block“ = Eignung für Blockprogrammierung, „Lese“ = Eignung bei Leseschwäche; beides ist eigene Einschätzung.

| Nr. | Projekt | Lernziel | Zeit | Block | Lese |
|---|---|---|---|---|---|
| **Leicht** | | | | | |
| 1 | Ampel am Steckbrett | Stromkreis, Ausgang, Reihenfolge | 2 E | sehr gut | sehr gut |
| 2 | Berührungslampe aus Alufolie | Messwert und Schwelle | 1–2 E | gut | sehr gut |
| 3 | Farbthermometer (RGB-LED) | analoger Sensor, wenn/dann | 2–3 E | gut | gut |
| 4 | Lichtstreifen (8 LEDs) | Schleife, Farbe als Zahl | 2 E | sehr gut | sehr gut |
| **Mittel** | | | | | |
| 5 | Zeiger mit Servo | Winkel, Messwert umrechnen | 2 E | sehr gut | sehr gut |
| 6 | Abstandswarner / Einparkhilfe | Messen, Bereiche, Spannungsteiler | 2–3 E | gut | gut |
| 7 | Eigenes WLAN mit Schalter-Webseite | Server, Adresse, Netz ohne Internet | 3 E | mittel | mittel |
| 8 | Funk-Klingel mit ESP-NOW (2 Boards) | Sender, Empfänger, Nachricht | 2–3 E | mittel | gut |
| 9 | Relais schaltet Batterielampe | kleiner Strom steuert großen Kreis | 1–2 E | sehr gut | gut |
| **Komplex** | | | | | |
| 10 | Wetterstation mit Webseite | Daten sammeln, anzeigen, deuten | 4–5 E | mittel | mittel |
| 11 | Roboterauto, per Handy gesteuert | Motor, getrennte Stromkreise, System | 5–7 E | mittel | sehr gut beim Bau |
| 12 | Stimmungslampe mit Gehäuse (Streifen + Touch + Webseite) | Teile verbinden, Produkt gestalten | 4–6 E | mittel | sehr gut |

Einzelheiten:

**1. Ampel am Steckbrett**
- Bauteile: ESP32, Steckbrett, 3 LEDs (rot, gelb, grün), 3 Widerstände 330 Ω, Kabel. Strom: USB. Als Aufgabe mit Zusatz „Fußgängertaster“ in der Workshop-Planung enthalten. — [Binkert](https://bildungsportal.sachsen.de/opal/oer/3S9Tob6bgVMM); 330 Ω und GPIO 26/27 im Beispiel von [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-access-point-ap-web-server/)
- Häufige Fehler: LED verkehrt herum (langes Beinchen zu Plus); Widerstand vergessen. — [TU Dresden, Einstieg](https://bildungsportal.sachsen.de/opal/oer/7v1ikxqQgVqM)

**2. Berührungslampe**
- Bauteile: ESP32, LED, 330 Ω, Alufolie, Kabel. Beispielwerte: unberührt über 70, berührt unter 10, Schwelle 20. Touch an GPIO 4. Der ESP32 hat 10 Touch-Pins. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-touch-pins-arduino-ide/)
- Häufiger Fehler: falsche Richtung. Beim klassischen ESP32 löst Touch aus, wenn der Wert **unter** die Schwelle fällt, bei S2/S3, wenn er **darüber** steigt. KI-Code für das falsche Modell reagiert also verkehrt. — [Espressif Arduino Touch](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/touch.html)

**3. Farbthermometer**
- Bauteile: ESP32, RGB-LED (gemeinsamer Minuspol), 3 Widerstände, analoger Temperatursensor. Strom: USB. — [TU Dresden, Station 4](https://bildungsportal.sachsen.de/opal/oer/7K0qgKq4b3Rs)
- Häufige Fehler: Pins 34/35 als Ausgang (siehe oben). Sensor an ADC2-Pin, während WLAN läuft: geht nicht, ADC1 nehmen (z. B. GPIO 32, 33). — [Espressif Hardware Guidelines](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html)

**4. Lichtstreifen WS2812 („NeoPixel“)**
- Bauteile: ESP32, Leiste mit 8 LEDs, Kabel; Datenpin im Beispiel GPIO 14. — [SunFounder, MicroPython](https://docs.sunfounder.com/projects/esp32-starter-kit/de/latest/micropython/basic_projects/py_rgb_strip.html)
- Dazu 300–500 Ω in die Datenleitung nahe am ersten Pixel und 500–1000 µF (mindestens 6,3 V) an größeren Netzteilen oder Batterien. — [Adafruit Best Practices](https://learn.adafruit.com/adafruit-neopixel-uberguide/best-practices)
- Häufige Fehler: Kondensator verpolt (Streifen = Minus) — [Adafruit Powering](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels). Datenkabel am falschen Ende (Pfeile auf dem Streifen) ist Erfahrungswissen, hier nicht belegt.

**5. Zeiger mit Servo**
- Idee „Lärmometer mit Emoji-Halbkreis und Servo-Zeiger“ steht in der Workshop-Planung. — [Binkert](https://bildungsportal.sachsen.de/opal/oer/3S9Tob6bgVMM)
- Bauteile: ESP32, Micro-Servo (SG90-Klasse), Karton. Rot an VIN (5 V), Braun/Schwarz an GND, Signal an GPIO 13. Ein kleiner Servo geht laut Anleitung am Board; bei mehreren oder größeren ist eine eigene Versorgung wahrscheinlich nötig. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-servo-motor-web-server-arduino-ide/)
- Guter Umstieg: Die Lärmampel aus dem M5Stick-Kurs bekommt einen sichtbaren, beweglichen Zeiger.

**6. Abstandswarner**
- Bauteile: Ultraschallsensor, LEDs oder Summer. Entweder HC-SR04 mit Spannungsteiler oder einfacher ein 3,3-V-tauglicher Ersatz (RCWL-1601 oder US-100). — [Adafruit HC-SR04](https://www.adafruit.com/product/3942)
- Werte zum Pegel siehe Sicherheitsteil.

**7. Eigenes WLAN mit Schalter-Webseite**
- Bauteile: ESP32, 2 LEDs, 2 × 330 Ω. Der ESP32 macht selbst ein WLAN auf, ohne Router und ohne Internet. Adresse 192.168.4.1, Passwort mindestens 8 Zeichen. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-access-point-ap-web-server/)
- Häufiger Fehler: Das Handy hat in diesem WLAN kein Internet (Quelle wie oben). Manche Handys wechseln dann von selbst zurück (Erfahrungswissen).
- Lesehilfe: QR-Code mit WLAN und Adresse, große Farbknöpfe statt Text [eigener Vorschlag].

**8. Funk-Klingel mit ESP-NOW**
- Bauteile: 2 ESP32, Taster, LED oder Summer. Kein Router nötig; die MAC-Adresse des Empfängers muss in den Sender. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp-now-esp32-arduino-ide/)
- Häufige Fehler: Kanal der Boards verschieden, dann schlägt das Senden fehl. Ohne gesetzten Schlüssel werden Daten **unverschlüsselt** gesendet. — [Espressif ESP-NOW](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/network/esp_now.html)
- MAC-Adressen sind bei Leseschwäche heikel: vorher auf das Board kleben und per Kopieren einfügen [eigener Vorschlag].

**9. Relais, nur Batterielampe**
- Bauteile: Relaismodul, Batteriefach 2–3 AA, Lämpchen oder LED mit Widerstand. Viele Module schalten bei LOW ein, also „verkehrt herum“. 5-V-Module werden über VIN versorgt und reagieren meist auf 3,3 V; in einem Leserkommentar tat das ein Modul nicht. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-relay-module-ac-web-server/)
- Achtung: Diese Anleitung behandelt Netzspannung. **Den Kindern nicht geben.**

**10. Wetterstation**
- Bauteile [eigener Vorschlag]: ESP32, I2C-Sensor für Temperatur/Feuchte/Druck (BME280, 3,3 V), eventuell OLED. Ohne Schulnetz: Webseite wie Projekt 7.
- Zeitlicher Vergleich [Quelle]: Aufbau 60, Export 45, Diagramme 45 Minuten, zusammen 150 Minuten = 3 E, mit fertigem Bausatzkonzept. — [SmartRain](https://sensor.geo.tu-dresden.de/images/material/Modul_Umweltmessstation/SmartRain_Modulzusammenfassung.pdf)

**11. Roboterauto**
- Bauteile: ESP32, Fahrgestell mit 2 Motoren, Motortreiber L298N, Schalter, Powerbank **nur für den ESP32**, 4 × AA **nur für die Motoren**, 2 Kondensatoren 100 nF an den Motoren. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-wi-fi-car-robot-arduino/)
- Häufige Fehler: Bei zu kleinem Tempowert brummen die Motoren nur (gleiche Quelle). Gemeinsame Masse zwischen Motor- und ESP32-Kreis vergessen (Erfahrungswissen).
- Die Anleitung lötet Kondensatoren und Schalter. Besser Fahrgestell mit fertig verdrahteten Motoren und Batteriefach mit Schalter kaufen oder vorab löten [eigener Vorschlag].
- Die Anleitung bindet das Auto in ein vorhandenes WLAN ein. Im Kurs stattdessen eigenes WLAN wie bei Projekt 7 [eigener Vorschlag].
- Bluetooth-Variante: Der ESP32-S3 kann nur Bluetooth LE, kein klassisches Bluetooth. Anleitungen mit „Bluetooth Serial“ laufen auf dem S3 also nicht. — [Espressif S3 Bluetooth](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/bt-architecture/overview.html)

**12. Stimmungslampe**
- Verbindet 2, 4 und 7. Papier- oder Holzgehäuse, USB-Strom. Eigener Vorschlag, keine Schulquelle.

### Inferences
- Was der M5StickS3 schon abdeckt (Taste, Ton, Bildschirm, Lärm, Pflanze), wiederholt die Liste nicht, sondern erweitert es: Licht, Bewegung, Funk, eigenes Netz, selbst gebaute Schaltung.
- Reihenfolge für den Umstieg: 1 → 2 → 4 → 5 → 8 oder 7 → eigenes Projekt aus 10, 11, 12. Das sind bis einschließlich 5 etwa 7 bis 8 E, mit Abschlussprojekt rund 13 bis 18 E [Schätzung].
- Wenn wenig Zeit ist: 2, 4 und 5 (5 bis 6 E) liefern am meisten sichtbare Wirkung.
- Für Leseschwäche: eine Karte je Bauteil mit Foto, feste Kabelfarben (rot = Plus, schwarz = Minus), immer dieselben Pins, vorbereitete Startdatei statt Abtippen.
- Für die KI-Nutzung: den genauen Boardnamen und die Pinliste vorgeben. S3- und ESP32-Code unterscheiden sich gerade bei Touch und Bluetooth.

### Gaps
- Block-Eignung ist nicht getestet. Ob die Innsbrucker Ardublockly-Erweiterung von 2020 heute noch gepflegt wird, habe ich nicht geprüft. Welche Blockumgebung für das gewählte Board passt, muss vor dem Kurs ausprobiert werden.
- Preise und Lieferbarkeit nicht recherchiert.
- Keine Studie zu ESP32-Unterricht bei Legasthenie gefunden; die Einschätzung ist pädagogische Ableitung.

## Elektrische Sicherheit: Pegel, Strom, Akkus, Löten, Netzspannung

### Takeaway
Nur Batterien (AA) oder geeignete Netzgeräte, nie Netzspannung, keine losen LiPo-Akkus. Die AUVA erlaubt Handy- und Laptop-Ladegeräte ausdrücklich **nicht** zum Experimentieren. Kein Pin darf mehr als 3,6 V bekommen; Motoren und Streifen nie aus einem GPIO versorgen.

### Cited Findings

Spannung und Stromquelle in der Schule (Österreich):
- Nicht berührungsgefährlich: bis 25 V Wechsel- oder 60 V Gleichspannung. Batterien sind als Quelle genannt, ebenso Netzgeräte mit Sicherheitstrenntransformator. — [AUVA M 450, Abschnitt 2.1](https://auva.at/media/trqk1gnb/m_450_sicher_experimentieren_mit_elektrischer_energie_bf_202.pdf)
- „Kleinspannungsnetzteile oder Ladegeräte“ für Handy oder Laptop erfüllen die Anforderungen laut AUVA nicht und sind zum Experimentieren nicht zugelassen. — [AUVA M 450](https://auva.at/media/trqk1gnb/m_450_sicher_experimentieren_mit_elektrischer_energie_bf_202.pdf)

Pegel (ESP32-Datenblatt v5.3):
- Versorgung 3,3 V, absolutes Maximum 3,6 V. High am Eingang: mindestens 0,75 × VDD, höchstens VDD + 0,3 V, also rund 2,5 bis 3,6 V. — [ESP32-Datenblatt, Tab. 5-1 und 5-3](https://documentation.espressif.com/esp32_datasheet_en.pdf)
- Espressif empfiehlt bei mehr als 3,6 V am GPIO einen Spannungsteiler. — [Espressif FAQ](https://docs.espressif.com/projects/esp-faq/en/latest/hardware-related/hardware-design.html)
- HC-SR04: Versorgung 5 V, Echo-Ausgang 5 V. Trig darf direkt an 3,3 V. Adafruit verwendet einen Teiler aus 2 × 10 kΩ (ergibt ca. 2,5 V). — [Adafruit](https://www.adafruit.com/product/3942)
- **Widerspruch:** Random Nerd Tutorials schließt Echo direkt an und nennt den Teiler in den Kommentaren optional. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-hc-sr04-ultrasonic-arduino/). Das Datenblatt deckt das nicht; hier gilt der Hersteller.
- **[Rechnung]** 2 × 10 kΩ ergibt 2,50 V, die Schwelle liegt bei 2,48 V: sehr knapp. 1 kΩ (zum Sensor) und 2 kΩ (zu GND) ergibt 3,33 V und liegt sicher im Bereich. Noch einfacher: 3,3-V-tauglicher Sensor, kein Teiler.

Strom:
- GPIO: typisch 40 mA (Quelle) bzw. 28 mA (Senke) bei höchster Treiberstärke. Das sind Kennwerte, keine empfohlene Dauerlast. — [ESP32-Datenblatt, Tab. 5-3](https://documentation.espressif.com/esp32_datasheet_en.pdf)
- Der Chip braucht eine Versorgung mit mindestens 500 mA. — [Espressif Hardware Guidelines](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html). Beim Senden über WLAN bis 240 mA. — [ESP32-Datenblatt](https://documentation.espressif.com/esp32_datasheet_en.pdf)
- WS2812: bis 60 mA je LED bei vollem Weiß, Faustwert 20 mA. — [Adafruit Powering](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels)
- **[Rechnung]** 8 LEDs: höchstens 480 mA, üblich 160 mA. 30 LEDs: höchstens 1,8 A, üblich 0,6 A.
- WS2812 an 5 V erwarten mindestens 70 % der Versorgung als Datensignal. — [Adafruit Powering](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels). **[Rechnung]** An 5 V sind das 3,5 V, mehr als der ESP32 liefert; oft klappt es trotzdem, aber nicht garantiert. An 3 × AA (4,5 V) sind es 3,15 V, das passt. Saubere Lösung an 5 V: Pegelwandler 74AHCT125. — [Adafruit Best Practices](https://learn.adafruit.com/adafruit-neopixel-uberguide/best-practices)

Batterien und Akkus:
- Geeignet für Streifen: 3 × AA Alkaline (4,5 V) oder 4 × NiMH (4,8 V). **Nicht** 4 × Alkaline (6 V). USB-Powerbanks können sich bei kleinem Strom abschalten, vorher testen. — [Adafruit Powering](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels)
- Lithium-Akkus: Sturz oder Quetschung kann auch lange danach zu innerem Kurzschluss, Bersten oder Brand führen. Nur zugelassene Ladegeräte, auf nicht brennbarer Unterlage laden. Verformte, gefallene, riechende oder heiße Akkus nicht mehr verwenden. — [AUVA M 480](https://auva.at/media/pcajpwjk/m_480_sicherer_umgang_mit-lithium-batterien_2021_bf.pdf)

Löten:
- Löten und Lötkolben stehen in der niederösterreichischen Unterlage zu Technik und Design, Sekundarstufe I, in der Liste der Verfahren und Werkzeuge. Es ist also nicht grundsätzlich ausgeschlossen. — [Bildungsdirektion NÖ](https://www.bildung-noe.gv.at/dam/jcr:c1b64f3a-4ce3-49f3-bd27-4479fc3763ce/TETEW%20Werkstoffe,%20Werkzeuge,%20Machinen,%20Verfahren%20&%20Sicherheit%20SEK%20I.pdf)

Pins, die Ärger machen:
- Nicht verwenden: GPIO 6–11 (Flash). Vorsicht bei 0, 2, 5, 12, 15 (beeinflussen den Start). 34–39 nur Eingang, ohne internen Pull-up. — [Espressif Hardware Guidelines](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html), [Espressif GPIO](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/gpio.html)

### Inferences
Regeln für den Kurs (Vorschlag):
1. Nie Netzspannung. Kein Relais an 230 V, auch nicht als Vorführung. Kein Öffnen von Netzgeräten.
2. Strom kommt aus AA-Batterien oder vom Laptop über USB. Laptop dabei im Akkubetrieb, Ladegerät abgesteckt. Das ist die vorsichtige Auslegung der AUVA-Regel; USB am Laptop behandelt die Broschüre, soweit durchsucht, nicht.
3. Vor jedem Umstecken: USB ab, Batterie aus. Eine Person schaut vor dem Einschalten auf Plus, Minus und Kurzschluss.
4. Keine losen LiPo- oder 18650-Zellen. AA zuerst; Powerbank nur unbeschädigt, vom Erwachsenen geladen.
5. Streifen im Kurs auf 8 LEDs und geringe Helligkeit (z. B. 20 %) begrenzen.
6. Motoren nur über Treiber und eigene Batterie. Servo nie aus dem 3,3-V-Pin oder einem GPIO.
7. Wird etwas heiß oder riecht: sofort abstecken, nicht anfassen, melden.
8. Nicht löten; Boards mit fertig angelöteten Stiftleisten kaufen. Löten spart kein Kursziel und kostet Zeit. Falls doch, als eigene Einheit im Werkraum mit Schutzbrille und Absaugung oder guter Lüftung.

### Gaps
- Keine AUVA-Aussage zu Powerbanks oder zum USB-Anschluss am Laptop gefunden. Bei der Sicherheitsvertrauensperson der Schule oder der AUVA klären.
- Keine österreichische Altersgrenze fürs Löten gefunden.
- Anlaufströme von Servo und Motoren nicht am Datenblatt belegt.

## WLAN im Schulnetz, Datenschutz bei Messwerten, ESP32-CAM

### Takeaway
Das Schulnetz nicht verwenden. ESP-NOW und ein eigenes WLAN des ESP32 decken alle zwölf Projekte ab. Keine Kamera, keine Tonaufnahmen, keine Namen in Messdaten.

### Cited Findings
- Der ESP32 beherrscht 802.11 b/g/n (2,4 GHz); 5 GHz erwähnt die Dokumentation nicht. WPA2-Enterprise wird technisch unterstützt. — [Espressif Wi-Fi Overview](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/wifi-driver/overview.html)
- Eigenes WLAN des ESP32 braucht keinen Router. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp32-access-point-ap-web-server/). ESP-NOW ebenso. — [Random Nerd Tutorials](https://randomnerdtutorials.com/esp-now-esp32-arduino-ide/)
- § 4 Abs. 4 DSG: Bei Diensten der Informationsgesellschaft, die sich direkt an Kinder richten, ist die eigene Einwilligung ab dem vollendeten 14. Lebensjahr wirksam. — [RIS, DSG](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001597)
- § 12 DSG: Eine Bildaufnahme umfasst auch Ton. Zulässig u. a. mit Einwilligung oder bei überwiegendem berechtigtem Interesse. § 13 verlangt Datensicherheit, Kennzeichnung und Löschung; über 72 Stunden Speicherung ist zu begründen. — [RIS, DSG](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001597)

### Inferences
- WPA2-Enterprise verlangt persönliche Zugangsdaten. Sie stünden im Programmcode und könnten beim KI-Helfer oder in geteilten Dateien landen. Deshalb nicht verwenden.
- Captive Portal: Der ESP32 hat keinen Browser, der die Anmeldeseite bestätigt. In der Praxis scheitert die Verbindung.
- Falls Internet nötig ist: eigener Router oder Gast-WLAN mit 2,4 GHz und einfachem Passwort, mit der Schul-IT abgesprochen.
- Temperatur oder Feuchte im Raum sind ohne Personenbezug unkritisch. Heikel wird es mit Namen, Anwesenheit, Geräteadressen fremder Handys oder wenn sich auf einzelne Personen schließen lässt.
- Lärm nur als Zahl messen, keinen Ton speichern. Keine Anwesenheits- oder Handy-Scanner bauen.
- Messwerte lokal speichern, keine Cloud-Konten für Kinder.
- **ESP32-CAM weglassen.** Vier Kinder von 12 bis 15 liegen teils unter der 14-Jahre-Grenze, dazu kämen Zweckbindung, Information und Löschung. Der Lerngewinn ist für dieses Niveau klein.
- Eigenes WLAN immer mit Passwort (nicht „12345678“), nach der Stunde ausstecken.

### Gaps
- § 4 Abs. 4 DSG gilt dem Wortlaut nach für Online-Dienste. Ob 14 Jahre auch für Fotos in der Schule reicht, ist damit nicht beantwortet. Eine einschlägige Seite der Datenschutzbehörde habe ich nicht gefunden. Vorsichtig: Eltern und Kind fragen.
- Keine amtliche österreichische Aussage speziell zu Mikrocontroller-Messdaten im Unterricht gefunden.
- WLAN-Regeln der konkreten Schule unbekannt; bei der Schul-IT erfragen.
- Das ist eine Recherche, keine Rechtsauskunft.
