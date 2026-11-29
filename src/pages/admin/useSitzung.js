import { useCallback, useEffect, useState } from 'react';
import { holeSitzung, anmelden, abmelden } from './adminApi';

// undefined = lädt, null = nicht angemeldet, sonst { email, name, rolle }
export function useSitzung() {
  const [sitzung, setSitzung] = useState(undefined);
  const [fehler, setFehler] = useState('');

  useEffect(() => {
    holeSitzung().then(setSitzung).catch((e) => { setSitzung(null); setFehler(e.message); });
  }, []);

  const beiToken = useCallback(async (credential) => {
    setFehler('');
    try {
      setSitzung(await anmelden(credential));
    } catch (e) {
      setFehler(e.message);
    }
  }, []);

  const raus = useCallback(async () => {
    try {
      await abmelden();
      setSitzung(null);
    } catch (e) {
      setFehler(e.message);
    }
  }, []);

  return { sitzung, fehler, setFehler, beiToken, raus };
}
