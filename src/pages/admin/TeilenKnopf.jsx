import { useState } from 'react';
import { ladeDateien, kannDateienTeilen, teile, herunterladen } from './teilen';

// Zwei Schritte, weil Handys das Teilen-Menü nur direkt nach einem Tipp öffnen:
// 1. Fotos vorbereiten (laden), 2. „Jetzt teilen“ öffnet das Menü mit Instagram & Co.
function TeilenKnopf({ fotos, beschriftung = 'Teilen', gesperrt }) {
  const [dateien, setDateien] = useState(null);
  const [status, setStatus] = useState('');

  const vorbereiten = async () => {
    setStatus('Wird vorbereitet …');
    try {
      setDateien(await ladeDateien(fotos));
      setStatus('');
    } catch (e) {
      setStatus(e.message);
    }
  };

  const jetzt = async () => {
    if (!kannDateienTeilen(dateien)) {
      herunterladen(dateien);
      setStatus('Dieses Gerät kann nicht direkt teilen. Die Fotos wurden heruntergeladen.');
      setDateien(null);
      return;
    }
    try {
      if (await teile(dateien)) setStatus('Geteilt.');
      setDateien(null);
    } catch (e) {
      setStatus(e.message);
    }
  };

  return (
    <span className="admin-teilen">
      {dateien
        ? <button type="button" className="btn btn-primary" onClick={jetzt}>Jetzt teilen</button>
        : <button type="button" className="btn btn-secondary" onClick={vorbereiten} disabled={gesperrt || status === 'Wird vorbereitet …'}>{beschriftung}</button>}
      {status && <span className="admin-status" aria-live="polite">{status}</span>}
    </span>
  );
}

export default TeilenKnopf;
