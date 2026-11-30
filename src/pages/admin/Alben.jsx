import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import { ladeAlben, neuesAlbum, ordneAlben } from './adminApi';

function AlbenListe() {
  const [alben, setAlben] = useState(null);
  const [fehler, setFehler] = useState('');
  const [titel, setTitel] = useState('');
  const [legtAn, setLegtAn] = useState(false);
  const [ordnet, setOrdnet] = useState(false);

  // Album eine Stelle hoch/runter: sofort anzeigen, dann speichern; bei Fehler zurück
  const verschieben = async (nr, ziel) => {
    const vorher = alben;
    const neu = [...vorher];
    [neu[nr], neu[ziel]] = [neu[ziel], neu[nr]];
    setAlben(neu);
    setOrdnet(true);
    setFehler('');
    try {
      await ordneAlben(neu.map((a) => a.id));
    } catch (e) {
      setAlben(vorher);
      setFehler(e.message);
    } finally {
      setOrdnet(false);
    }
  };
  const navigate = useNavigate();

  useEffect(() => {
    ladeAlben().then(setAlben).catch((e) => setFehler(e.message));
  }, []);

  const anlegen = async (e) => {
    e.preventDefault();
    setFehler('');
    setLegtAn(true);
    try {
      const album = await neuesAlbum(titel);
      navigate(`/admin/alben/${album.id}`);
    } catch (err) {
      setFehler(err.message);
      setLegtAn(false);
    }
  };

  return (
    <>
      <form className="admin-formular" onSubmit={anlegen}>
        <label htmlFor="album-titel">Neues Album</label>
        <div className="admin-zeile">
          <input id="album-titel" value={titel} onChange={(e) => setTitel(e.target.value)}
            placeholder="z. B. Herbstwanderung Oktober 2026" minLength={2} maxLength={120} required />
          <button type="submit" className="btn btn-primary" disabled={legtAn}>{legtAn ? 'Wird angelegt …' : 'Anlegen'}</button>
        </div>
      </form>

      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {!alben && !fehler && <p>Alben werden geladen …</p>}

      {alben?.length > 1 && <p className="admin-hinweis" aria-live="polite">{ordnet ? 'Reihenfolge wird gespeichert …' : 'Mit ↑ und ↓ bestimmen Sie, in welcher Reihenfolge die Alben in der Galerie stehen.'}</p>}
      {alben && (
        <ul className="admin-alben">
          {alben.map((a, nr) => (
            <li key={a.id}>
              <Link to={`/admin/alben/${a.id}`}>
                {a.fotos[0] ? <img src={`${a.fotos[0].url}?w=400&h=300&fit=fill&fm=webp`} alt="" loading="lazy" /> : <span className="admin-leer">Noch keine Fotos</span>}
                <strong>{a.titel}</strong>
                <span>{a.fotos.length} {a.fotos.length === 1 ? 'Foto' : 'Fotos'}{a.veroeffentlicht ? '' : ' · noch nicht auf der Website'}</span>
              </Link>
              {alben.length > 1 && (
                <div className="admin-ordnen" role="group" aria-label={`Album ${a.titel} verschieben`}>
                  <button type="button" onClick={() => verschieben(nr, nr - 1)} disabled={nr === 0 || ordnet} aria-label="Weiter nach oben">↑</button>
                  <button type="button" onClick={() => verschieben(nr, nr + 1)} disabled={nr === alben.length - 1 || ordnet} aria-label="Weiter nach unten">↓</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Alben() {
  return <AdminRahmen titel="Fotoalben" zurueck="/admin">{() => <AlbenListe />}</AdminRahmen>;
}

export default Alben;
