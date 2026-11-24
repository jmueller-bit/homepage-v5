import { useCallback, useEffect, useState } from 'react';
import GoogleKnopf from './GoogleKnopf';
import { holeSitzung, anmelden, abmelden } from './adminApi';
import './Admin.css';

const BEREICHE = [
  { titel: 'Fotoalben', text: 'Fotos vom Handy hochladen, Alben anlegen und ergänzen', rollen: ['lehrer', 'admin'] },
  { titel: 'Neuigkeiten', text: 'Beiträge schreiben, ändern, von der Seite nehmen', rollen: ['lehrer', 'admin'] },
  { titel: 'Termine', text: 'Termine für die Startseite eintragen', rollen: ['lehrer', 'admin'] },
  { titel: 'Team', text: 'Personen und Porträts pflegen', rollen: ['admin'] },
  { titel: 'Zugänge', text: 'Lehrer:innen freigeben oder Zugang entziehen', rollen: ['admin'] },
];

const ROLLE = { admin: 'Admin', lehrer: 'Lehrer:in' };

function Admin() {
  const [sitzung, setSitzung] = useState(undefined); // undefined = lädt, null = nicht angemeldet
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

  const raus = async () => {
    try {
      await abmelden();
      setSitzung(null);
    } catch (e) {
      setFehler(e.message);
    }
  };

  return (
    <main className="admin container">
      <title>Verwaltung – Astrid Lindgren Zentrum</title>
      <meta name="robots" content="noindex, nofollow" />
      <h1>Verwaltung</h1>

      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}

      {sitzung === undefined && <p>Einen Moment …</p>}

      {sitzung === null && (
        <section className="admin-anmeldung">
          <p>Für Lehrer:innen des Astrid Lindgren Zentrums. Bitte mit dem Google-Konto anmelden, das die Schulleitung freigegeben hat.</p>
          <GoogleKnopf beiToken={beiToken} beiFehler={setFehler} />
        </section>
      )}

      {sitzung && (
        <>
          <div className="admin-kopf">
            <p>Angemeldet als <strong>{sitzung.name}</strong> ({ROLLE[sitzung.rolle]})</p>
            <button type="button" className="btn btn-secondary" onClick={raus}>Abmelden</button>
          </div>
          <ul className="admin-bereiche">
            {BEREICHE.filter((b) => b.rollen.includes(sitzung.rolle)).map((b) => (
              <li key={b.titel}>
                <h2>{b.titel}</h2>
                <p>{b.text}</p>
                <p className="admin-bald">Kommt bald</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

export default Admin;
