import { Link } from 'react-router-dom';
import GoogleKnopf from './GoogleKnopf';
import { useSitzung } from './useSitzung';
import './Admin.css';

const ROLLE = { admin: 'Admin', lehrer: 'Lehrer:in' };

// Gemeinsamer Rahmen aller Verwaltungsseiten: Anmeldung, Kopfzeile, Fehler; Inhalt erst nach Anmeldung
function AdminRahmen({ titel, zurueck, children }) {
  const { sitzung, fehler, setFehler, beiToken, raus } = useSitzung();

  return (
    <main className="admin container">
      <title>{`${titel} – Verwaltung – Astrid Lindgren Zentrum`}</title>
      <meta name="robots" content="noindex, nofollow" />
      {/* „Zum Home-Bildschirm“: startet direkt in der Verwaltung, ohne Browserleiste */}
      <link rel="manifest" href="/admin.webmanifest" />
      <link rel="apple-touch-icon" href="/images/app/icon-180.png" />
      <meta name="apple-mobile-web-app-title" content="ALZ Verwaltung" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="mobile-web-app-capable" content="yes" />
      {zurueck && sitzung && <Link to={zurueck} className="admin-zurueck">← Zurück</Link>}
      <h1>{titel}</h1>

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
          {children(sitzung)}
        </>
      )}
    </main>
  );
}

export default AdminRahmen;
