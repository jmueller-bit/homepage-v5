import AdminRahmen from './AdminRahmen';
import { KURSE } from '../../data/lernmaterial';

// Vite nimmt die Dateien beim Build direkt aus docs/ mit, ohne Kopie in public/
const DATEIEN = import.meta.glob(['/docs/*-kurs/*.pdf', '/docs/*-kurs/*.py'], { query: '?url&no-inline', import: 'default', eager: true });

function Datei({ ordner, name, art, thema, haupt }) {
  const programm = name.endsWith('.py');
  return (
    <a
      className={haupt ? 'btn btn-primary' : 'btn btn-secondary'}
      href={DATEIEN[`/docs/${ordner}/${name}`]}
      {...(programm ? { download: name } : { target: '_blank', rel: 'noopener' })}
    >
      {art}<span className="sr-only"> {thema} ({programm ? 'Datei' : 'PDF, neues Fenster'})</span>
    </a>
  );
}

function Kurs({ kurs }) {
  const { ordner, titel } = kurs;
  return (
    <section className="admin-kurs">
      <h2>{titel}</h2>
      <p className="admin-hinweis">{kurs.text}</p>
      <div className="admin-aktionen">
        <Datei ordner={ordner} name={kurs.komplett} art="Alles in einem PDF" thema={titel} haupt />
        <Datei ordner={ordner} name={kurs.liste} art="Materialliste" thema={titel} />
      </div>
      <ul className="admin-zeilen">
        {kurs.einheiten.map((e) => (
          <li key={e.stunden}>
            <div>
              <strong>{e.thema}</strong>
              <span>Stunde {e.stunden}</span>
            </div>
            <div className="admin-zeile-knoepfe">
              <Datei ordner={ordner} name={e.lehrerblatt} art="Lehrerblatt" thema={e.thema} />
              <Datei ordner={ordner} name={e.bildkarten} art="Bildkarten" thema={e.thema} />
              {e.programm && <Datei ordner={ordner} name={e.programm} art="Startprogramm" thema={e.thema} />}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Lernmaterial() {
  return (
    <AdminRahmen titel="Lernmaterial" zurueck="/admin">
      {() => KURSE.map((k) => <Kurs key={k.ordner} kurs={k} />)}
    </AdminRahmen>
  );
}

export default Lernmaterial;
