import { useEffect, useState } from 'react';
import AdminRahmen from './AdminRahmen';
import { ladeStatistik } from './adminApi';

const zahl = (n) => new Intl.NumberFormat('de-AT').format(n || 0);
const kurzDatum = (iso) => new Intl.DateTimeFormat('de-AT', { day: 'numeric', month: 'short' }).format(new Date(`${iso}T12:00:00`));

function Verlauf({ tage }) {
  if (!tage.length) return <p className="admin-hinweis">Für diesen Zeitraum liegen noch keine Tageswerte vor.</p>;
  const max = Math.max(...tage.map((t) => t.aufrufe), 1);
  const breite = 640;
  const hoehe = 150;
  const schritt = breite / tage.length;
  const balken = Math.max(4, schritt - 4);

  return (
    <div className="admin-verlauf">
      <svg viewBox={`0 0 ${breite} ${hoehe}`} className="admin-diagramm" role="img" aria-label="Seitenaufrufe pro Tag">
        {tage.map((t, i) => {
          const h = Math.max(2, Math.round((t.aufrufe / max) * (hoehe - 16)));
          const x = i * schritt + (schritt - balken) / 2;
          return (
            <rect key={t.tag} x={x} y={hoehe - h} width={balken} height={h} rx="2" className="admin-balken">
              <title>{`${kurzDatum(t.tag)}: ${zahl(t.aufrufe)} Aufrufe · ${zahl(t.besucher)} Besucher:innen`}</title>
            </rect>
          );
        })}
      </svg>
      <div className="admin-verlauf-achse">
        <span>{kurzDatum(tage[0].tag)}</span>
        <span>Spitze: {zahl(max)} Aufrufe/Tag</span>
        <span>{kurzDatum(tage.at(-1).tag)}</span>
      </div>
    </div>
  );
}

function Rangliste({ titel, zeilen, leer }) {
  return (
    <section className="admin-stat-block">
      <h2 className="admin-unterkopf">{titel}</h2>
      {zeilen.length === 0 ? (
        <p className="admin-hinweis">{leer}</p>
      ) : (
        <ul className="admin-zeilen admin-stat-liste">
          {zeilen.map((z) => (
            <li key={z.name}>
              <strong>{z.name}</strong>
              <span>{zahl(z.aufrufe)} Aufrufe · {zahl(z.besucher)} Besucher:innen</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function StatistikAnsicht() {
  const [tage, setTage] = useState(30);
  const [daten, setDaten] = useState(null);
  const [fehler, setFehler] = useState('');
  const [laedt, setLaedt] = useState(true);

  useEffect(() => {
    let aktiv = true;
    ladeStatistik(tage)
      .then((d) => { if (aktiv) { setDaten(d); setFehler(''); } })
      .catch((e) => { if (aktiv) setFehler(e.message); })
      .finally(() => { if (aktiv) setLaedt(false); });
    return () => { aktiv = false; };
  }, [tage]);

  const waehleTage = (neu) => {
    if (neu === tage) return;
    setLaedt(true);
    setFehler('');
    setTage(neu);
  };

  if (daten && !daten.eingerichtet) {
    return (
      <section className="admin-stat-hinweis">
        <h2 className="admin-unterkopf">Vercel-Zugang noch nicht hinterlegt</h2>
        <p>
          Die Website sammelt bereits anonyme Besuchsdaten über Vercel Web Analytics (ohne Cookies).
          Damit die Zahlen hier erscheinen, braucht Vercel einmalig ein persönliches Zugriffs-Token:
        </p>
        <ol className="admin-einrichten">
          <li>In Vercel unter <strong>Account Settings → Tokens</strong> ein Token erstellen (Scope auf euer Team begrenzen).</li>
          <li>Im Projekt <code>homepage-v5</code> unter <strong>Settings → Environment Variables</strong> die Variable <code>VERCEL_API_TOKEN</code> anlegen (Projekt-ID <code>{daten.projectId}</code> ist schon voreingestellt).</li>
          <li>Einmal neu deployen – danach erscheinen hier Besucherzahlen, beliebteste Seiten, Herkunft und Geräte.</li>
        </ol>
        <p>
          <a href="https://vercel.com/jurgens-projects-0d1e7c0f/homepage-v5/analytics" target="_blank" rel="noopener noreferrer">
            Bis dahin direkt im Vercel-Dashboard ansehen →
          </a>
        </p>
      </section>
    );
  }

  return (
    <>
      <div className="admin-zeile admin-zeitraum" role="group" aria-label="Zeitraum">
        {[7, 30].map((t) => (
          <button
            key={t}
            type="button"
            className={`btn ${tage === t ? 'btn-primary' : 'btn-secondary'}`}
            aria-pressed={tage === t}
            onClick={() => waehleTage(t)}
          >
            Letzte {t} Tage
          </button>
        ))}
      </div>

      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {laedt && <p>Statistik wird geladen …</p>}

      {daten && !laedt && (
        <>
          <ul className="admin-kennzahlen">
            <li>
              <span>Besucher:innen</span>
              <strong>{zahl(daten.besucher)}</strong>
            </li>
            <li>
              <span>Seitenaufrufe</span>
              <strong>{zahl(daten.aufrufe)}</strong>
            </li>
          </ul>

          <h2 className="admin-unterkopf">Aufrufe pro Tag</h2>
          <Verlauf tage={daten.verlauf} />

          <Rangliste titel="Beliebteste Seiten" zeilen={daten.seiten} leer="Noch keine Seitenaufrufe." />
          <Rangliste titel="Woher Besucher:innen kommen" zeilen={daten.herkunft} leer="Noch keine Herkunftsdaten." />
          <Rangliste titel="Geräte" zeilen={daten.geraete} leer="Noch keine Gerätedaten." />

          <p className="admin-hinweis">
            Anonyme Zahlen aus Vercel Web Analytics (ohne Cookies; im Hobby-Tarif maximal 30 Tage Rückblick).{' '}
            <a href="https://vercel.com/jurgens-projects-0d1e7c0f/homepage-v5/analytics" target="_blank" rel="noopener noreferrer">
              Im Vercel-Dashboard öffnen →
            </a>
          </p>
        </>
      )}
    </>
  );
}

function Statistik() {
  return <AdminRahmen titel="Statistik" zurueck="/admin">{() => <StatistikAnsicht />}</AdminRahmen>;
}

export default Statistik;
