# Lärmampel: Startprogramm für Stunde 5 (M5StickS3, UiFlow2)
# Misst nur die Lautstärke. Der Ton wird nicht gespeichert.
import struct
import time
import M5
from M5 import *

RATE = 8000        # Messwerte pro Sekunde
ANZAHL = 800       # 800 Werte = 0,1 Sekunden
FAKTOR = 20        # am Gerät einstellen: kleiner = empfindlicher

puffer = bytearray(ANZAHL * 2)
label0 = None


def lautstaerke(daten):
    # Annahme: 16-Bit-Werte mit Vorzeichen. Ergebnis: 0 bis 100, keine Dezibel.
    werte = struct.unpack("<%dh" % (len(daten) // 2), daten)
    mitte = sum(werte) / len(werte)
    abstand = sum(abs(w - mitte) for w in werte) / len(werte)
    return min(100, int(abstand / FAKTOR))


def messen():
    Mic.record(puffer, RATE, False)
    while Mic.isRecording():
        time.sleep_ms(10)
    return lautstaerke(puffer)


def setup():
    global label0
    M5.begin()
    Speaker.end()  # Lautsprecher aus, bevor das Mikrofon startet
    Mic.begin()
    Widgets.fillScreen(0x222222)
    label0 = Widgets.Label("0", 30, 90, 3.0, 0xFFFFFF, 0x222222,
                           Widgets.FONTS.DejaVu18)


def loop():
    M5.update()
    laut = messen()
    label0.setText("%3d" % laut)
    time.sleep_ms(300)


if __name__ == "__main__":
    setup()
    while True:
        loop()
