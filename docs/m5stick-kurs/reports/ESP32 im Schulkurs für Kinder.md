# Vom M5Stick zum Steckbrett: ESP32 wagen

**Empfehlung: Die geplante Umsetzung ist machbar, aber nur nach einem Probelauf am echten Gerät.** Nehmt den klassischen ESP32 mit Platinenantenne (WROOM-32E, ersatzweise WROOM-32), fertig angelötete Stiftleisten und MicroBlocks auf Deutsch. In 10 Einheiten zu 50 Minuten passen vier kleine Bausteine (Ampel, Lichtstreifen, Servo-Zeiger, eigene Webseite) und ein kurzes Abschlussprojekt; ein Roboterauto passt nicht hinein. **Der WROOM-32U ist für diesen Kurs nicht besser**: Er braucht eine zusätzliche Antenne und bringt auf kurze Distanz keinen Nutzen, der hier zählt. Für die belegbaren Teile plus fünf Boards ergeben sich rund 74 bis 118 EUR, dazu kommen Kleinteile ohne gefundenen Preis. Das stärkste Gegenargument kommt von MicroBlocks selbst: Nackte ESP32-Boards haben für Anfänger eine steilere Lernkurve. Wer weniger Risiko will, bleibt beim M5StickS3 und steckt Zusatzmodule an. Ein Erfahrungsbericht, der ESP32, Steckbrett, dieses Alter und gemessene Zeiten verbindet, wurde nicht gefunden. Die Zeitangaben sind deshalb Schätzungen.

*Stand: 15.12.2026. **[T]** = Preis nur aus einem Suchtreffer, ungeprüft. **[Schätzung]** = eigene Annahme, nicht erprobt. 1 Einheit = 50 Minuten.*

## Der klassische ESP32 passt, wenn die Kinder Schaltungen bauen sollen

Der M5StickS3 hat Display, Tasten, Bewegungssensor, Mikrofon und Lautsprecher schon eingebaut ([M5Stack](https://docs.m5stack.com/en/core/StickS3)). Das war für den Einstieg richtig, verbirgt aber die Elektronik. Der nächste Schritt lohnt sich, wenn er etwas Neues bringt: **eigene Stromkreise, Licht, Bewegung und ein eigenes Funknetz.**

Nach Einsteigerfreundlichkeit allein läge das nackte DevKit weit hinten, denn alles außer Chip und USB kommt extra. Als zweite Stufe ist es trotzdem sinnvoll: Es ist billig, und MicroBlocks führt „Generic ESP32 (original)“ in seiner Boardliste ([MicroBlocks](https://wiki.microblocks.fun/boards/full_board_list)).

| Option | Dafür | Dagegen | Urteil |
|---|---|---|---|
| **ESP32-DevKit, WROOM-32E/32** | billig, Firmware im MicroBlocks-Editor eingebaut | alle Bauteile extra, viele Fehlerquellen | **Empfohlen, wenn Schaltungen das Ziel sind** |
| M5StickS3 behalten, Module anstecken | Gerät und Umgebung bekannt, kein Steckbrett | wenig eigener Schaltungsbau, Oberfläche nicht deutsch | **Sicherer Ersatzplan** |
| [Waveshare ESP32-S3-Nano](https://www.berrybase.at/en/waveshare-esp32-s3-nano-development-board-wifi-bluetooth-8mb-psram-16mb-flash-with-header), 11,90 EUR | Stiftleiste fertig montiert, lagernd | anderer Chip; MicroBlocks darauf nicht belegt | Nur nach eigenem Test |
| [SunFounder-Kit](https://docs.sunfounder.com/projects/esp32-starter-kit/de/latest/), 59,99 EUR [[T]](https://www.amazon.de/-/en/SunFounder-Compatible-ESP32-CAM-Compliant-ESP32-WROOM-32E/dp/B0CLDJ2DL7) | viele Teile, deutsche Anleitung | viel Text, viele Kleinteile | Höchstens eines als Teilelager |
| [senseBox:edu S2](https://sensebox.de/en/products-edus2), 329,99 EUR | für Schulen gemacht, deutsche Blöcke | teuer | Nur als Gruppenstation |

### Der WROOM-32U löst ein Problem, das der Kurs nicht hat

Der Unterschied liegt bei der Antenne. Der WROOM-32D hat sie auf der Platine, der **WROOM-32U hat nur einen Anschluss für eine externe Antenne** ([Espressif, Datenblatt 32D/32U](https://documentation.espressif.com/esp32-wroom-32d_esp32-wroom-32u_datasheet_en.pdf)). Auch der ältere WROOM-32 hat eine Platinenantenne ([Espressif](https://documentation.espressif.com/esp32-wroom-32_datasheet_en.pdf)).

Beim Nachfolgepaar 32E/32UE sagt Espressif ausdrücklich: **Das Modul wird ohne externe Antenne geliefert.** Empfohlen sind 2,4 GHz, 50 Ω und höchstens 2,33 dBi Gewinn. Bei anderem Typ oder Gewinn können weitere Prüfungen nötig werden ([Espressif, Datenblatt 32E/32UE](https://documentation.espressif.com/esp32-wroom-32e_esp32-wroom-32ue_datasheet_en.pdf)). Ein Händler bietet ein 32U-Board mit 3-dBi-Antenne an [T] ([Kaufland](https://www.kaufland.at/product/621271584/)). Das läge über diesem Wert.

Für den Unterricht heißt das: ein Teil mehr, das fehlen, abgehen oder brechen kann. Programme und Blöcke werden dadurch nicht anders, denn 32E und 32UE haben dieselbe Pinbelegung. Sinnvoll ist das U-Modell, wenn das Board in einem Metallgehäuse sitzt oder die Antenne woanders liegen soll. Das ist eine technische Ableitung; einen Reichweitenvergleich habe ich nicht gefunden.

**Liegen schon 32U-Boards bereit, sind sie brauchbar**, wenn eine passende Antenne fest montiert ist. Für Ampel, Lichtstreifen und Servo am USB-Kabel wird Funk nicht gebraucht. Beim Neukauf ist 32E die bessere Wahl: Espressif kennzeichnet WROOM-32 und 32D/32U als „Not Recommended For New Designs“. Das betrifft neue Produktentwicklungen. Für einen Kurs mit vorhandenen Boards ist es kein Hindernis.

## MicroBlocks spricht Deutsch, verlangt aber einen Umstieg

MicroBlocks löst einen echten Nachteil des bisherigen Kurses: UiFlow2 bietet als Oberflächensprachen nur Englisch, Chinesisch und Japanisch ([UiFlow2](https://uiflow2.m5stack.com/)). MicroBlocks hat eine deutsche Übersetzung, und Servo-, NeoPixel- und Hotspot-Blöcke sind darin enthalten ([Sprachdatei](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/translations/de.po)). Programme laufen schon beim Bauen auf dem Board, und die Umgebung arbeitet auch offline ([MicroBlocks](https://microblocks.fun/get-started)). **Sofort sehen, was ein Block tut, erspart Lesen.**

Ganz deutsch ist sie nicht. Für „Web Panel“, die Bibliothek für Webseiten mit Knöpfen und Reglern, fand ich in der Sprachdatei keine Einträge. Diese Blöcke brauchen eine Bildkarte.

| Baustein | Stand in MicroBlocks | Folge für den Kurs |
|---|---|---|
| Lichtstreifen, Servo | Bibliotheken vorhanden ([NeoPixel](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/NeoPixel.ubl), [Servo](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/Servo.ubl)) | gut geeignet |
| Eigenes WLAN | Hotspot-Block, Adresse 192.168.4.1 ([WiFi](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/Network/WiFi.ubl)) | kein Schulnetz nötig |
| Webseite mit Knöpfen | [WebPanel](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/Network/WebPanel.ubl) vorhanden | Startprojekt vorbereiten |
| Berührung mit Alufolie | Bibliothek verlangt einen externen 1-MΩ-Widerstand ([TouchPin](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/Sensing/TouchPin.ubl)) | nicht fest einplanen, Taster nehmen |
| Funk zwischen Boards | [WiFi Radio](https://codeberg.org/MicroBlocks/smallvm/src/branch/dev/Libraries/Network/WiFi%20Radio.ubl), alle im selben Netz; keine ESP-NOW-Bibliothek gefunden | nur als Zusatz |

Andere Wege sind für diese Gruppe schwächer. Open Roberta führt keine allgemeinen ESP32-Boards ([Serverliste](https://github.com/OpenRoberta/openroberta-lab/blob/develop/OpenRobertaServer/src/main/resources/openRoberta.properties)), und Ardublockly hatte seinen letzten Release 2016 ([GitHub](https://github.com/carlosperate/ardublockly)). MicroPython mit Thonny bleibt eine freiwillige Fortsetzung. Ein Nachteil von MicroBlocks ist offen: Ob es eine Textansicht als Brücke zu Python gibt, ist nicht belegt.

### Lesehilfe und KI brauchen klare Grenzen

Ein direkter Vergleich von Blöcken und Text bei legasthenen Kindern wurde nicht gefunden. Besser belegt ist die Gestaltung: Die österreichische Handreichung empfiehlt **mindestens 14 Punkt, serifenlose Schrift, größeren Zeilenabstand und Vorlesen**; kein Kind soll unfreiwillig laut lesen ([LRS-Handreichung](https://www.schulpsychologie.at/fileadmin/user_upload/lrs_2022.pdf)). Spezialschriften zeigen in einer Metaanalyse mit 688 Lesenden praktisch keinen Effekt ([Azzarello et al.](https://strathprints.strath.ac.uk/97732/)). Daraus folgt: eine Karte je Schritt, Foto statt Schaltplan, feste Kabelfarben, immer dieselben Pins.

Bei der KI setzt das Ministerium die Grenze: **keine privaten Konten unter 14 Jahren**, und weder Namen noch Förderbedarf eingeben ([BMB](https://www.bmb.gv.at/Themen/schule/zrp/ki/faq.html)). Am einfachsten bedient die Lehrkraft ein Konto am gemeinsamen Bildschirm, abgestimmt mit der Schulleitung. In einem Versuch mit 69 Anfängern von 10 bis 17 Jahren lösten die mit KI 80,1 statt 44,4 Prozent der Schreibaufgaben. Eine Woche später ohne KI war die Richtigkeit nicht signifikant verschieden, beim freien Schreiben machten sie aber mehr Fehler ([Kazemitabaar et al.](https://www.terpconnect.umd.edu/~weintrop/papers/Kazemitabaar_et_al_CHI_2023.pdf)). Also: erst selbst probieren, dann einen kurzen Hinweis holen. Wie gut KI-Dienste MicroBlocks-Blöcke kennen, ist ungeprüft.

## Zehn Einheiten reichen für vier Bausteine, nicht für ein Auto

Vergleichswerte mahnen zur Vorsicht. In einem Arduino-Kurs für die Oberstufe schaffen die meisten in 4 bis 5 Stunden nach dem Einstieg nur **ein bis zwei Stationen** ([BTU](https://www.b-tu.de/scienceontour/kurse/informatik/informatik-enlightened-was-blumen-autos-und-solarzellen-verbindet)). Ein Workshop reserviert für das Roboterauto einen ganzen Projekttag ([STEM-Ed](https://stem-ed-workshop.web.app/robo-car)). Gut übertragbar ist ein Muster aus Bamberg: ein Bauteil anschließen, sofort programmieren, sofort testen. Dort liefen am Ende alle zehn Geräte ([Uni Bamberg](https://www.uni-bamberg.de/fileadmin/wiai.schnupperstudium/TAO_SFZ/Nachbericht_CO2_Ampel.pdf)).

| Einheit | Inhalt [Schätzung] | Neues Lernziel | Pins |
|---|---|---|---|
| 1–2 | Eine LED, dann Ampel; Zusatz: Taster | Stromkreis, Reihenfolge | 25, 26, 27; Taster 4 |
| 3–4 | Lichtstreifen mit 8 LEDs | Schleife, Farbe | 14 |
| 5–6 | Papp-Zeiger mit Servo | Winkel, Werte umrechnen | 13 |
| 7–8 | Eigenes WLAN, Webseite steuert Licht oder Zeiger | Netz ohne Internet | wie zuvor |
| 9–10 | Kleines eigenes Projekt und Vorführung | Teile verbinden | wie zuvor |

**Dieser Plan hat keinen Puffer.** Für das eigene WLAN allein lag die Schätzung bei 3 Einheiten; zwei genügen nur mit einem fertigen Startprojekt. Bei Verzug entfällt zuerst die Webseite, nicht das Abschlussprojekt. Wetterstation (4 bis 5 Einheiten) und Auto (5 bis 7) gehören in einen Folgekurs. Ein Abstandswarner passt in Einheit 9 nur mit einem für 3,3 V geeigneten Sensor.

Die Pins sind bewusst gewählt. GPIO 6 bis 11 gehören dem Flash-Speicher, 0, 2, 5, 12 und 15 beeinflussen den Start ([Espressif](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html)). GPIO 34 bis 39 sind nur Eingänge ([Espressif](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/gpio.html)). Das ist keine Theorie: Schulmaterial der TU Dresden schließt LEDs an 34 und 35 an ([Station 4](https://bildungsportal.sachsen.de/opal/oer/7K0qgKq4b3Rs)), was so nicht funktionieren kann.

## Die Boards sind billig, der Rest des Budgets ist offen

Gerechnet ist mit vier Plätzen und einer Reserve. Zwei Zweierteams kämen mit weniger aus, dann baut aber nicht jedes Kind selbst.

| Posten | Einzelpreis | Für 5 Plätze |
|---|---|---|
| 30-Pin-Board WROOM-32 | 5,99 EUR [[T, eBay]](https://www.ebay.de/itm/167890580265) bis 14,95 EUR [[T, Fruugo]](https://www.fruugo.at/esp32-nodemcu-entwicklungsboard-wroom-32-30-pinsdual-core-wlan-wifi-bluetooth/p-406125371-860988422) | 29,95 bis 74,75 EUR, **ungeprüft** |
| Breites Steckbrett für ESP32, lagernd | 5,50 EUR ([BerryBase](https://www.berrybase.at/en/esp32-nodemcu-development-board)) | 27,50 EUR |
| Streifen mit 8 LEDs | 2,60 EUR ([BerryBase](https://www.berrybase.at/neopixel-stick-mit-8-ws2812-5050-rgb-leds)) | 13,00 EUR |
| 40 Steckkabel, zwei Packungen | 1,60 EUR ([BerryBase](https://www.berrybase.at/en/breadboard-with-830-contacts)) | 3,20 EUR |
| **Zwischensumme ohne Versand** | | **73,65 bis 118,45 EUR** |
| LEDs, Widerstände, Taster, Servos, USB-Datenkabel, AA-Batterien | kein geprüfter Preis | offen; Planwert 40 bis 70 EUR [Schätzung] |

Mit Versand und Kleinteilen ist ein Rahmen von **etwa 120 bis 200 EUR** realistisch [Schätzung]. Das billigste geprüfte Board, 6,80 EUR bei BerryBase, hat 38 Pins und wird mit losen Stiftleisten verkauft ([BerryBase](https://www.berrybase.at/berrybase-nodemcu-esp32-dev-board-wroom32-240-mhz-dual-core-cp2102-34-gpio-5v-ungeloetet)). Es müsste gelötet werden und fällt deshalb weg. Bei den 30-Pin-Angeboten ist nicht geprüft, ob die Stifte angelötet sind und ob ein 32E oder der ältere WROOM-32 verbaut ist. Auch den eBay-Preis vor dem Kauf am Angebot selbst nachsehen. Für eine Schule ist ein EU-Händler mit Rechnung der sicherere Weg; nach CE-Erklärung fragen.

## Batterie statt Netzteil: Diese Regeln sind nicht verhandelbar

**Nie mit Netzspannung arbeiten, auch nicht über ein Relais.** Die AUVA nennt bis 60 V Gleichspannung als nicht berührungsgefährlich und Batterien als geeignete Quelle. Handy- und Laptop-Ladegeräte erfüllen ihre Anforderungen zum Experimentieren ausdrücklich nicht ([AUVA M 450](https://auva.at/media/trqk1gnb/m_450_sicher_experimentieren_mit_elektrischer_energie_bf_202.pdf)). Daraus leite ich ab: Strom kommt über USB vom Laptop im Akkubetrieb, das Ladegerät ist abgesteckt. Diesen Fall behandelt die Broschüre nicht, soweit sie durchsucht wurde. Vorab mit der Sicherheitsvertrauensperson klären.

**Vor jedem Umstecken USB ab.** Danach schaut eine zweite Person auf Plus, Minus und Kurzschluss. Wird etwas heiß oder riecht es, sofort abstecken und melden. Lose Lithium-Akkus bleiben draußen, denn Sturz oder Quetschung kann noch lange danach zum Brand führen ([AUVA M 480](https://auva.at/media/pcajpwjk/m_480_sicherer_umgang_mit-lithium-batterien_2021_bf.pdf)). Im Kurs wird nicht gelötet.

**Kein Pin bekommt mehr als 3,6 V** ([ESP32-Datenblatt](https://documentation.espressif.com/esp32_datasheet_en.pdf)). Der verbreitete Abstandssensor HC-SR04 gibt 5 V zurück und braucht einen Spannungsteiler ([Adafruit](https://www.adafruit.com/product/3942)); ein 3,3-V-tauglicher Sensor vermeidet das. LEDs bekommen immer einen Widerstand. Ein Servo wird an VIN versorgt, nie an einem GPIO. Eine Streifen-LED zieht bis 60 mA ([Adafruit](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels)), acht also bis 480 mA. Darum bleibt es bei acht LEDs und etwa 20 Prozent Helligkeit.

**Das Schulnetz bleibt außen vor.** Das eigene WLAN bekommt ein Passwort und wird nach der Stunde ausgesteckt. Keine Kamera, keine Tonaufnahme, keine Namen in Messdaten.

## Vor dem Kauf aller Teile entscheidet ein Probelauf

Gegen den Plan sprechen vier Punkte. Erstens warnt MicroBlocks selbst, solche Boards seien wegen der Verkabelung für jüngere Kinder und Anfänger weniger geeignet ([ESP32 Notes](http://www.microblocks.fun/en/boards/ESP32)). Zweitens kostet der Wechsel von UiFlow2 Zeit, obwohl die Gruppe gerade erst 10 Stunden Erfahrung hat. Drittens verlagern sich Fehler vom Bildschirm auf lose Kabel, und eine einzelne Betreuungsperson sucht sie an vier Plätzen. Viertens hat das Board kein Display: Das schnelle Erfolgserlebnis muss aus Licht und Bewegung kommen.

Deshalb zuerst **ein Board, ein Steckbrett, einen Streifen und einen Servo** kaufen und auf einem Kurs-Laptop prüfen:

| Test am Gerät | Bestanden, wenn | Sonst |
|---|---|---|
| Steckbrett-Breite | auf beiden Seiten mindestens eine Lochreihe frei bleibt | breiteres Steckbrett |
| Verbindung: Treiber CP210x oder CH340, Kabel, Laptop-Rechte | der Laptop das Board dreimal hintereinander erkennt | anderes Kabel, IT fragen |
| MicroBlocks-Firmware und deutsche Oberfläche | die LED blinkt, auch offline | Thonny oder M5Stick |
| Streifen an 5 V mit 3,3-V-Datensignal | er 10 Minuten ohne Flackern läuft | Versorgung mit 3 × AA |
| Servo und Streifen gemeinsam am USB | kein Neustart auftritt | nacheinander betreiben |
| Hotspot und Web Panel mit dem Handy | die Seite nach Neustart wieder lädt und das Handy verbunden bleibt | Webseite streichen |
| Nur bei 32U: Funk mit montierter Antenne | die Seite aus 5 m Entfernung lädt | 32E verwenden |

Der Streifen ist ein echter Grenzfall: An 5 V erwartet er mindestens 70 Prozent davon als Signal ([Adafruit](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels)), also 3,5 V. Der ESP32 liefert höchstens 3,3 V. Oft klappt es trotzdem, garantiert ist es nicht. Die Testgrenzen in der Tabelle sind eigene Vorschläge.

## Fazit

Die Entscheidung hängt weniger am Chip als am Ziel. Sollen die Kinder verstehen, wie Strom, Sensor und Programm zusammenhängen, ist der Wechsel zum Steckbrett den Aufwand wert. Sollen sie vor allem programmieren, bringt der M5StickS3 pro Stunde mehr. Eine Probestunde mit der Ampel klärt das besser als jede weitere Recherche: Schaffen beide Teams sie in zwei Einheiten, trägt der Plan. Brauchen sie drei, fällt die Webseite weg.

Die größte Einsparung liegt in der Vorbereitung, nicht beim Einkauf. Geflashte Boards, getestete Kabel und ein Foto pro Schritt nehmen genau jene Hürden weg, die mit Programmieren nichts zu tun haben und leseschwache Kinder am stärksten bremsen.
