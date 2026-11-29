import { useCallback, useEffect, useState } from 'react';
import { ladeListe, speichere, entferne } from './adminApi';

// Laden, Speichern und Entfernen für eine einfache Eintragsart, mit Fehler- und Arbeitszustand
export function useListe(art) {
  const [daten, setDaten] = useState(null);
  const [fehler, setFehler] = useState('');
  const [arbeitet, setArbeitet] = useState(false);

  const laden = useCallback(() => ladeListe(art).then(setDaten).catch((e) => setFehler(e.message)), [art]);
  useEffect(() => { laden(); }, [laden]);

  const ausfuehren = async (aktion) => {
    setFehler('');
    setArbeitet(true);
    try {
      await aktion();
      await laden();
      return true;
    } catch (e) {
      setFehler(e.message);
      return false;
    } finally {
      setArbeitet(false);
    }
  };

  return {
    daten, fehler, arbeitet,
    speichern: (eintrag) => ausfuehren(() => speichere(art, eintrag)),
    entfernen: (id, frage) => window.confirm(frage) && ausfuehren(() => entferne(art, id)),
  };
}
