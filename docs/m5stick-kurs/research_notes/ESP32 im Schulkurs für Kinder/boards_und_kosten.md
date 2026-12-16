# ESP32-Boards und Bausätze für einen kleinen Schulkurs: Optionen und Kosten

Abrufdatum aller Seiten: 15.12.2026. Preise inkl. MwSt., ohne Versand, wenn nicht anders angegeben. Belegarten:
- **[S]** = Produkt- oder Preisvergleichsseite am 15.12.2026 direkt gelesen.
- **[T]** = nur aus dem Text eines Suchtreffers, Datum des Seitenstands unbekannt. Vor einer Bestellung prüfen.

## Welche Optionen gibt es, und in welcher Reihenfolge passen sie?

### Takeaway
Für 4 Anfänger:innen mit teils Leseschwäche passen Geräte mit eingebautem Display, Tasten und Akku am besten. Vorschlag: M5StickS3 zuerst, M5Stack Basic V2.7 als Alternative mit größerem Bildschirm. Steckbrett-Boards sind billiger, bringen aber mehr Fehlerquellen. Die Reihung ist eine Ableitung aus Ausstattung, Preis und Lieferbarkeit; ein Vergleichstest mit Kindern wurde nicht gefunden.

### Cited Findings

| Option | Eingebaut | Löten / Steckbrett | Stärke | Schwäche |
|---|---|---|---|---|
| 1. M5StickS3 | Display 1,14" (135x240), 2 Tasten, IMU, Mikrofon, Lautsprecher, IR, 250-mAh-Akku, Grove ([M5Stack](https://docs.m5stack.com/en/core/StickS3)) | nein / nein | sehr viel ohne Verkabelung | kleines Display, kleiner Akku |
| 2. M5Stack Basic V2.7 | Display 2,0" (320x240), 3 Tasten, Lautsprecher, 110-mAh-Akku, Grove; USB-Kabel und 10 Steckkabel dabei ([M5Stack](https://docs.m5stack.com/en/core/basic_v2.7)) | nein / nein | größerer Bildschirm, 3 Tasten | Seite nennt keinen Bewegungssensor; sehr kleiner Akku; Treiber CH9102 nötig |
| 3. M5StickC Plus SE | Display 1,14" (135x240), 2 Tasten, 120-mAh-Akku ([M5Stack](https://docs.m5stack.com/en/core/StickC-Plus_SE)) [T] | nein / nein | große Stückzahl lagernd | **kein** Bewegungssensor: Schüttel-Projekte gehen nicht |
| 4. Nano-Format: Arduino Nano ESP32 oder Waveshare ESP32-S3-Nano | Nano ESP32: ESP32-S3, USB-C, MicroPython, CE gelistet ([Arduino](https://docs.arduino.cc/hardware/nano-esp32/)); Waveshare: laut Händler kompatibel dazu, Stiftleiste vormontiert ([BerryBase](https://www.berrybase.at/en/waveshare-esp32-s3-nano-development-board-wifi-bluetooth-8mb-psram-16mb-flash-with-header)) | nein (Version „with headers“) / ja | echte Elektronik, offizielle Doku (Arduino) | Display, Tasten, Sensoren extra |
| 5. Lernkit mit ESP32 (SunFounder, Freenove, Elegoo, Keyestudio) | viele Einzelteile; SunFounder: deutsche Anleitung, Arduino, MicroPython und Scratch (PictoBlox) ([SunFounder](https://docs.sunfounder.com/projects/esp32-starter-kit/de/latest/)) | meist nein / ja | viele Projekte | viele Kleinteile, viel Text |
| 6. Cheap Yellow Display (ESP32-2432S028R) | Touchdisplay 2,8" (240x320), SD-Slot, RGB-LED, Lichtsensor ([atomic14](https://www.atomic14.com/esp32/boards/esp32-2432s028r/)) | nein / nein | großes Touchdisplay | kein Akku, nur etwa 4 freie Pins, Varianten verschieden (gleiche Quelle) |
| 7. ESP32-DevKit/NodeMCU (WROOM-32) | nur Chip und USB; Variante WROOM32/CP2102 mit losen Stiftleisten ([BerryBase](https://www.berrybase.at/berrybase-nodemcu-esp32-dev-board-wroom32-240-mhz-dual-core-cp2102-34-gpio-5v-ungeloetet)) | je nach Version ja / ja | am billigsten | alles andere extra |
| 8. Bildungssysteme: Oxocard Connect Innovator Kit, senseBox:edu S2 | Oxocard: Steckbrett-Einsatz und 96 Bauteile, Editoren NanoPy und Blockly ([Oxocard](https://oxocard.ch/en/)); senseBox: Koffer mit Sensoren und Display ([senseBox](https://sensebox.de/en/products-edus2)) | nein / ja | für Unterricht gedacht, Blockly | teuer, EU-Bezug der Oxocard unklar |

- LilyGO T-Display S3 (1,9"-Display): bei Elektor zuletzt „Out of stock“ [T] — [Elektor](https://www.elektor.com/20299)
- Billige kleine S3/C3-Boards gibt es lagernd, z. B. Seeed XIAO ESP32-C3 ab 8,50 EUR oder Waveshare ESP32-S3 mit 1,47"-Display 13,90 EUR [S] — [BerryBase AT](https://www.berrybase.at/en/development-boards/esp8266-esp32-d1-mini/)
- Das micro:bit und das Calliope mini 3 sind keine ESP32-Boards und dienen hier nur dem Preisvergleich.
- Eine Händleranleitung rät bei mehreren Geräten (Klasse, Workshop): ein USB-Kabel, ein Grove-Kabel und ein sicher funktionierendes Board als Reserve — [OpenELab](https://openelab.io/blogs/learn/m5stack-essentials-the-top-4-beginner-pitfalls-fixes) (Händlerquelle)

### Inferences
Begründete Reihung für diese Gruppe:
1. **M5StickS3**: Display, Ton, Bewegung und Tasten ohne Kabel. In 50 Minuten bleibt mehr Zeit zum Programmieren, und das Steckbrett als Fehlerquelle fällt weg.
2. **M5Stack Basic V2.7**: mehr Platz für Text und Symbole, was bei Leseschwäche hilft. Kostet rund 11 bis 14 EUR mehr je Stück, ohne belegten Bewegungssensor.
3. **M5StickC Plus SE**: nur Ersatz, wenn das StickS3 nicht lieferbar ist. Aufgaben mit Bewegung, Mikrofon und Ton vorher am Gerät prüfen.
4. **Nano-Format plus Steckbrett**: gut als zweiter Schritt, wenn Kinder Schaltungen bauen wollen.
5. **Lernkit**: eher 1 bis 2 Kits gemeinsam nutzen als eines pro Kind.
6. **Cheap Yellow Display**: reizvoll für Touch-Spiele, aber Variantenproblem und kein Akku.
7. **DevKit**: billigstes Board, größter Aufbau- und Fehleraufwand.
8. **Oxocard / senseBox**: fachlich passend, für 5 Plätze teuer. Ein senseBox-Koffer als Gruppenstation wäre denkbar.

### Gaps
- Kein Erfahrungsbericht aus erster Hand zu diesen Boards mit 12- bis 15-Jährigen oder mit Leseschwäche gefunden.
- Display und Tasten des Oxocard Connect nicht an einer Quelle bestätigt. Make Your School wurde gesucht, ohne Treffer.

## Was kosten 4 Plätze plus 1 Reserve, und was ist lieferbar?

### Takeaway
Das M5StickS3 kostet für 5 Stück 129,50 bis 142,05 EUR ohne Versand. Am 15.12.2026 war es bei Reichelt lagernd, bei BerryBase AT nicht. Das Basic V2.7 kostet 199,50 EUR. Nackte Boards beginnen bei 34,00 EUR, dazu kommen aber nicht bepreiste Bauteile.

### Cited Findings

| Produkt | Stückpreis und Händler | Lieferbarkeit | 5 Stück (berechnet) |
|---|---|---|---|
| **M5StickS3** | 28,41 EUR, [Reichelt](https://www.reichelt.com/de/en/shop/product/sticks3_esp32-s3_iot_development_kit-441238) [S], mit 19 % MwSt. (DE-Ansicht) | lagernd, 1 bis 2 Werktage; Versand ab 5,95 EUR | 142,05 EUR |
| M5StickS3 | 25,90 EUR, [BerryBase AT](https://www.berrybase.at/dev.-boards/m5stack/m5stick/) [S] | „aktuell nicht lieferbar“ | 129,50 EUR |
| M5StickS3 | 23,90 EUR, [Botland](https://botland.store/stick-series/27815-m5sticks3-iot-development-module-esp32-s3-pico-1-m5stack-k150.html) [S], nur aus den Seitendaten; Steuer unklar | widersprüchlich (lagernd / Nachbestellung); laut Seite nur für Firmen mit UID | nicht berechnet |
| M5Stack Basic V2.7 | 39,90 EUR, [BerryBase AT](https://www.berrybase.at/en/development-boards/m5stack/stack/) [S] | 17 Stück | 199,50 EUR |
| M5Stack CoreS3 Lite / Core2 v1.3 | je 59,90 EUR, gleiche Seite [S] | 100+ / 34 Stück | 299,50 EUR |
| M5StickC Plus SE | 24,90 EUR, [BerryBase AT](https://www.berrybase.at/dev.-boards/m5stack/m5stick/) [S] | 100+ Stück | 124,50 EUR |
| Waveshare ESP32-S3-Nano (mit Stiftleiste) | 11,90 EUR, [BerryBase AT](https://www.berrybase.at/en/waveshare-esp32-s3-nano-development-board-wifi-bluetooth-8mb-psram-16mb-flash-with-header) [S] | 100+ Stück, 1 bis 3 Tage | 59,50 EUR ohne Bauteile |
| Arduino Nano ESP32 (mit Stiftleiste) | ab 19,55 EUR (getgoods.com), [Geizhals AT](https://geizhals.at/?fs=Arduino+Nano+ESP32) [S] | nicht angegeben | 97,75 EUR ohne Bauteile |
| ESP32 NodeMCU 38-polig | 6,80 EUR, [BerryBase AT](https://www.berrybase.at/en/esp32-nodemcu-development-board) [S] | ab Hersteller, 5 bis 10 Tage | 34,00 EUR ohne Bauteile |
| AZ-Delivery DevKit C V4 USB-C, ungelötet | 10,99 EUR, [AZ-Delivery](https://www.az-delivery.de/en/products/esp32-board-dev-kit-c-v4-nodemcu-wlan-wifi-development-board-unverlotet-mit-usb-c-anschluss-kompatibel-mit-arduino) [T] | „17 units left“, Datum unklar | 54,95 EUR ohne Bauteile |
| Cheap Yellow Display | 24,95 EUR, [Elektor](https://elektor.com/products/esp32-development-board-cheap-yellow-display) [T] | nicht gefunden | 124,75 EUR |
| SunFounder ESP32 Ultimate Starter Kit | 59,99 EUR, [Amazon.de](https://www.amazon.de/-/en/SunFounder-Compatible-ESP32-CAM-Compliant-ESP32-WROOM-32E/dp/B0CLDJ2DL7) [T] | nicht gefunden | 299,95 EUR |
| Freenove Basic Kit (WROVER) | 22,55 EUR, [eBay.at Freenove](https://www.ebay.at/str/freenove) [T] | nicht gefunden | 112,75 EUR |
| Keyestudio Smart Home Kit | 79,29 EUR, [Voelkner](https://www.voelkner.de/products/8353121/Keyestudio-IoT-Smart-Home-Kit-ESP32-Starter-Kit-for-Electronic-DIY-STEM.html) [S] | lagernd, 4 bis 6 Tage; Versand nach AT nicht genannt | 396,45 EUR |
| Oxocard Connect Innovator Kit | 81,23 EUR, [eBay](https://ebay.com/itm/126932415923) [T] | Galaxus AT zuletzt nicht lagernd [T] | 406,15 EUR |
| senseBox:edu S2 | 329,99 EUR, [senseBox](https://sensebox.de/en/products-edus2) [S] | Shop nicht abrufbar | 1.649,95 EUR |
| Vergleich: micro:bit V2 Go Bundle | 18,90 EUR (BerryBase AT), 17,61 EUR (getgoods.com), [Geizhals AT](https://geizhals.at/bbc-micro-bit-v2-a2404112.html) [S] | BerryBase: ab Lager; getgoods: 2 bis 3 Werktage | 94,50 / 88,05 EUR |
| Vergleich: Calliope mini 3 | 38,90 EUR (BerryBase AT), [Geizhals AT](https://geizhals.at/calliope-mini-3-0-a3685960.html) [S] | ab Lager | 194,50 EUR |

- BerryBase AT verrechnet laut Geizhals 5,95 EUR Versand nach Österreich, gratis ab 200 EUR — [Geizhals AT](https://geizhals.at/calliope-mini-3-0-a3685960.html)
- Weitere StickS3-Preise [T]: 24,62 EUR bei [OpenELab](https://openelab.de/products/m5sticks3-esp32s3-mini-iot-entwicklungskit); 31,50 EUR bei [Informaticait](https://www.informaticait.it/en/15651-sticks3-development-board-esp32-s3-wi-fi-8-mb-flash-8-mb-psram-114-lcd-audio-ir-250-mah-battery-m5stack-k150.html), auf Bestellung.

### Inferences
- M5StickS3 bei Reichelt mit Mindestversand: 142,05 + 5,95 = 148,00 EUR. Der Preis für Österreich kann wegen 20 % MwSt. und anderer Versandkosten leicht abweichen.
- Basic V2.7 mit Versand: 199,50 + 5,95 = 205,45 EUR. Mit einem kleinen Zusatzartikel über 200 EUR entfällt der Versand.
- Das StickS3 wird laut Hersteller ohne Kabel geliefert (Packungsinhalt: nur das Gerät). USB-C-Datenkabel also extra einplanen.
- Bei Optionen 4 und 7 sind die Summen nicht mit den M5-Geräten vergleichbar: Steckbrett, Kabel, Display, Taster und Sensoren fehlen.

### Gaps
- Preise für Steckbretter, Bauteilsätze und USB-Kabel: nicht gefunden.
- Elegoo-Kit, LilyGO T-Display S3: kein bestätigter aktueller EUR-Preis mit Lagerstand.
- Die Shops von Elektor, Elegoo, Arduino, senseBox, OpenELab und Funduino lehnten den automatischen Abruf ab (HTTP 429); Galaxus antwortete nicht, Amazon meldete Fehler 503.
- StickS3 bei Mouser, Conrad und Eckstein: kein Angebot gefunden, das sich bestätigen ließ. Mouser.de erschien in einem Suchtreffer mit 18,49 EUR und 0 auf Lager, vermutlich veraltet.

## Welche Probleme haben Anfänger:innen typischerweise?

### Takeaway
Die meisten Hürden sind USB-Verbindung und Flash-Modus, bei Steckbrett-Boards zusätzlich Pins und Baubreite. Vorab getestete Kabel, installierte Treiber und einheitliche Geräte vermeiden viel davon.

### Cited Findings
- **Kabel und Anschluss**: Das häufigste Problem ist, dass der USB-Port nicht erscheint, meist wegen eines reinen Ladekabels, eines falschen Board-Profils oder des USB-Verhaltens des S3 — [OpenELab](https://openelab.io/blogs/learn/m5stack-essentials-the-top-4-beginner-pitfalls-fixes)
- **Treiber**: Espressif nennt CP210x und FTDI. Oft installiert das Betriebssystem sie selbst; unter Linux braucht der Benutzer die Gruppe `dialout` — [Espressif](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/establish-serial-connection.html)
- **ESP32-S3**: nutzt meist eingebautes USB statt eines USB-Wandlers und meldet sich daher anders — [OpenELab](https://openelab.io/blogs/learn/m5stack-essentials-the-top-4-beginner-pitfalls-fixes)
- **Flash-Modus am StickS3**: mit USB verbinden, Einschalttaste halten, bis die grüne LED blinkt, dann loslassen — [M5Stack](https://docs.m5stack.com/en/core/StickS3)
- **Boot-Taste am klassischen ESP32**: GPIO0 muss beim Reset auf Low liegen. Fremdboards lassen oft den Kondensator am EN-Pin weg, dann klappt der automatische Reset nicht zuverlässig — [Espressif](https://docs.espressif.com/projects/esptool/en/latest/esp32/advanced-topics/boot-mode-selection.html)
- **Strapping-Pins (klassischer ESP32)**: GPIO0, 2, 12 und 15 beeinflussen den Start. Liegt GPIO12 beim Start auf High, kann das Board nicht booten oder flashen — [Espressif](https://docs.espressif.com/projects/esptool/en/latest/esp32/advanced-topics/boot-mode-selection.html)
- **Spannung**: Die Pins vertragen höchstens 3,6 V; für 5-V-Signale empfiehlt Espressif einen Spannungsteiler [T] — [Espressif FAQ](https://docs.espressif.com/projects/esp-faq/en/latest/hardware-related/hardware-design.html)
- **Grove am StickS3**: Der Anschluss liefert 5 V als Versorgung — [M5Stack](https://docs.m5stack.com/en/core/StickS3)
- **Breite**: Ein Nutzer berichtet, dass sein 38-poliges Board am Steckbrett nur eine freie Lochreihe lässt und beim Hochladen die BOOT-Taste gehalten werden muss — [DroneBot Forum](https://forum.dronebotworkshop.com/esp32-esp8266/38-pin-esp32-development-board-my-experience/) (Einzelbericht)
- **Varianten**: Beim Cheap Yellow Display unterscheiden sich Displaychip und Teile je Charge. Beim Modell mit zwei USB-Buchsen versorgen manche C-auf-C-Kabel das Board nicht — [atomic14](https://www.atomic14.com/esp32/boards/esp32-2432s028r/)
- **Akku am StickS3**: Im Akkubetrieb Lautstärke unter 75 % halten, sonst drohen Neustarts — [M5Stack](https://docs.m5stack.com/en/core/StickS3)
- **CE und Funkrecht**: Funkprodukte, die seit 1.8.2025 neu auf den EU-Markt kommen, müssen auch Cybersicherheitsregeln (RED DA) erfüllen. Verantwortlich ist der Hersteller des Endprodukts; ein zertifiziertes Modul allein genügt nicht — [Espressif](https://developer.espressif.com/blog/2025/04/esp32-red-da-en18031-compliance-guide/)
- Reichelt nennt sich beim StickS3 als verantwortliche Stelle in der EU; eine CE-Angabe steht nicht ausdrücklich auf der Seite — [Reichelt](https://www.reichelt.com/de/en/shop/product/sticks3_esp32-s3_iot_development_kit-441238)
- Der Arduino Nano ESP32 ist mit CE gelistet — [Arduino](https://docs.arduino.cc/hardware/nano-esp32/)

### Inferences
- Für eine Schule ist der Kauf bei einem EU-Händler mit Rechnung und benannter verantwortlicher Stelle sicherer als ein Direktimport.
- Für Steckbrett-Kurse schmale Nano-Boards mit fertiger Stiftleiste bevorzugen. Das passt von der Bauform her, die genaue Breite wurde nicht geprüft.
- Vor Stunde 1: jedes Kabel mit Datenübertragung testen, Treiber installieren, alle Geräte einmal flashen, Flash-Modus als Bildkarte zeigen.

### Gaps
- CH340-Treiber: keine Primärquelle gelesen. CE-Erklärung für StickS3 und Billigklone: nicht gefunden; beim Händler anfragen.
- Keine belastbaren Ausfallraten von Klonen gefunden.
