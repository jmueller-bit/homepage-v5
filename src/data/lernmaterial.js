// Kursunterlagen für /admin/lernmaterial; Dateien liegen unter docs/<ordner>/ (Test prüft, dass es sie gibt)
export const KURSE = [
  {
    ordner: 'm5stick-kurs',
    titel: 'M5StickS3 – Einstieg',
    text: '10 Stunden zu 50 Minuten für 4 Kinder von 12 bis 15 Jahren, ohne Vorkenntnisse.',
    komplett: 'm5stick-kurs-komplett.pdf',
    liste: 'hardware-software-liste.pdf',
    einheiten: [
      { stunden: '1 und 2', thema: 'Name am Display, Taste, Farbe und Ton', lehrerblatt: 'lehrerblatt.pdf', bildkarten: 'bildkarten.pdf' },
      { stunden: '3 und 4', thema: 'Würfel zum Drücken und Schütteln', lehrerblatt: 'lehrerblatt-stunde-3-4.pdf', bildkarten: 'bildkarten-stunde-3-4.pdf' },
      { stunden: '5 und 6', thema: 'Lärmampel', lehrerblatt: 'lehrerblatt-stunde-5-6.pdf', bildkarten: 'bildkarten-stunde-5-6.pdf', programm: 'laermampel-start.py' },
      { stunden: '7 und 8', thema: 'Pflanzenwächter', lehrerblatt: 'lehrerblatt-stunde-7-8.pdf', bildkarten: 'bildkarten-stunde-7-8.pdf' },
      { stunden: '9 und 10', thema: 'Eigenes Projekt und Vorführung', lehrerblatt: 'lehrerblatt-stunde-9-10.pdf', bildkarten: 'bildkarten-stunde-9-10.pdf' },
    ],
  },
  {
    ordner: 'esp32-kurs',
    titel: 'ESP32 – Aufbaukurs',
    text: '10 Stunden zu 50 Minuten, nach dem M5StickS3-Kurs. Noch nicht mit echten Geräten erprobt: bitte zuerst das Testset aus der Materialliste ausprobieren.',
    komplett: 'esp32-kurs-komplett.pdf',
    liste: 'hardware-software-liste.pdf',
    einheiten: [
      { stunden: '1 und 2', thema: 'Erstes Licht und Ampel', lehrerblatt: 'lehrerblatt-1-2.pdf', bildkarten: 'bildkarten-1-2.pdf' },
      { stunden: '3 und 4', thema: 'Lichtstreifen und Berührung', lehrerblatt: 'lehrerblatt-3-4.pdf', bildkarten: 'bildkarten-3-4.pdf' },
      { stunden: '5 und 6', thema: 'Zeiger mit Servomotor', lehrerblatt: 'lehrerblatt-5-6.pdf', bildkarten: 'bildkarten-5-6.pdf' },
      { stunden: '7 und 8', thema: 'Funk zwischen zwei Boards', lehrerblatt: 'lehrerblatt-7-8.pdf', bildkarten: 'bildkarten-7-8.pdf' },
      { stunden: '9 und 10', thema: 'Eigenes Projekt und Vorführung', lehrerblatt: 'lehrerblatt-9-10.pdf', bildkarten: 'bildkarten-9-10.pdf' },
    ],
  },
];
