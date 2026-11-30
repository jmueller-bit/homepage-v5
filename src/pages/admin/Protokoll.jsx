import { useEffect, useState } from 'react';
import AdminRahmen from './AdminRahmen';
import { ladeProtokoll } from './adminApi';

const zeit = (iso) => new Intl.DateTimeFormat('de-AT', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Vienna' }).format(new Date(iso));

function Liste() {
  const [eintraege, setEintraege] = useState(null);
  const [fehler, setFehler] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    ladeProtokoll().then(setEintraege).catch((e) => setFehler(e.message));
  }, []);

  const sichtbar = (eintraege || []).filter((e) => !filter || `${e.wer} ${e.aktion}`.toLowerCase().includes(filter.toLowerCase()));

  return (
    <>
      <p className="admin-hinweis">Die letzten 200 Änderungen. Gespeichert werden höchstens 500, ältere werden automatisch gelöscht.</p>
      <label htmlFor="p-filter" className="sr-only">Filtern</label>
      <input id="p-filter" className="admin-filter" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filtern nach Person oder Aktion" />
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {!eintraege && !fehler && <p>Protokoll wird geladen …</p>}
      {eintraege?.length === 0 && <p>Noch keine Einträge. Ab jetzt wird jede Änderung festgehalten.</p>}
      {sichtbar.length > 0 && (
        <ul className="admin-zeilen admin-protokoll">
          {sichtbar.map((e) => (
            <li key={e.id}>
              <div>
                <strong>{e.aktion}</strong>
                <span>{zeit(e.wann)} · {e.wer}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Protokoll() {
  return <AdminRahmen titel="Protokoll" zurueck="/admin">{() => <Liste />}</AdminRahmen>;
}

export default Protokoll;
