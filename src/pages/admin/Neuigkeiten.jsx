import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import { ladeBeitraege } from './adminApi';

const datum = (iso) => new Intl.DateTimeFormat('de-AT', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

function Liste() {
  const [beitraege, setBeitraege] = useState(null);
  const [fehler, setFehler] = useState('');

  useEffect(() => {
    ladeBeitraege().then(setBeitraege).catch((e) => setFehler(e.message));
  }, []);

  return (
    <>
      <Link to="/admin/neuigkeiten/neu" className="btn btn-primary admin-neu">Neuen Beitrag schreiben</Link>
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {!beitraege && !fehler && <p>Beiträge werden geladen …</p>}
      {beitraege?.length === 0 && <p>Noch keine Beiträge.</p>}
      {beitraege?.length > 0 && (
        <ul className="admin-beitraege">
          {beitraege.map((b) => (
            <li key={b.id}>
              <Link to={`/admin/neuigkeiten/${b.id}`}>
                <strong>{b.titel}</strong>
                <span>{datum(b.datum)}{{ entwurf: ' · Entwurf', online: '', geaendert: ' · Änderungen noch nicht veröffentlicht' }[b.status]}{b.einfach ? '' : ' · nur in Contentful bearbeitbar'}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Neuigkeiten() {
  return <AdminRahmen titel="Neuigkeiten" zurueck="/admin">{() => <Liste />}</AdminRahmen>;
}

export default Neuigkeiten;
