import { terminAlsIcs, icsDateiname } from '../lib/kalender';

// Lädt den Termin als .ics-Datei herunter; Handy und Computer öffnen sie im Kalender
function KalenderKnopf({ termin, className = 'btn btn-secondary' }) {
  const herunterladen = () => {
    const url = URL.createObjectURL(new Blob([terminAlsIcs(termin)], { type: 'text/calendar;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: icsDateiname(termin) });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button type="button" className={className} onClick={herunterladen}>
      In meinen Kalender
    </button>
  );
}

export default KalenderKnopf;
