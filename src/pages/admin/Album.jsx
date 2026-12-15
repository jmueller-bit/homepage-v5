import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import FotoUpload from './FotoUpload';
import TeilenKnopf from './TeilenKnopf';
import { MAX_TEILEN } from './teilen';
import { ladeAlbum, beschreibeFoto, entferneFoto, fotoInsAlbum, ordneFotos } from './adminApi';

function Foto({ albumId, foto, nr, anzahl, beiVerschieben, beiEntfernt, beiFehler, teilenErlaubt }) {
  const [text, setText] = useState(foto.beschreibung);
  const [gespeichert, setGespeichert] = useState(foto.beschreibung);
  const [status, setStatus] = useState('');
  const laeuft = useRef(false); // Tippen auf „Speichern“ löst auch Verlassen des Feldes aus: nur einmal senden

  const geaendert = text.trim() !== gespeichert;

  // Ein eigener Knopf und die Eingabetaste speichern: auf manchen Handys feuert das Verlassen des Feldes nicht
  const speichern = async (e) => {
    e?.preventDefault();
    if (!geaendert || laeuft.current) return;
    laeuft.current = true;
    setStatus('speichert …');
    try {
      await beschreibeFoto(albumId, foto.id, text);
      setGespeichert(text.trim());
      setStatus('gespeichert');
    } catch (err) {
      setStatus('');
      beiFehler(err.message);
    } finally {
      laeuft.current = false;
    }
  };

  const entfernen = async () => {
    if (!window.confirm('Dieses Foto aus dem Album nehmen? Es wird archiviert und kann in Contentful wiederhergestellt werden.')) return;
    setStatus('wird entfernt …');
    try {
      await entferneFoto(albumId, foto.id);
      beiEntfernt(foto.id);
    } catch (e) {
      setStatus('');
      beiFehler(e.message);
    }
  };

  return (
    <li className="admin-foto">
      <div className="admin-foto-bild">
        <img src={`${foto.url}?w=500&fm=webp`} alt={gespeichert} loading="lazy" />
        {nr === 0 && <span className="admin-titelbild">Titelbild</span>}
      </div>
      <div className="admin-ordnen" role="group" aria-label={`Foto ${nr + 1} von ${anzahl} verschieben`}>
        <button type="button" onClick={() => beiVerschieben(foto.id, nr - 1)} disabled={nr === 0} aria-label="Eine Stelle nach vorne">←</button>
        <button type="button" onClick={() => beiVerschieben(foto.id, nr + 1)} disabled={nr === anzahl - 1} aria-label="Eine Stelle nach hinten">→</button>
        {nr > 0 && <button type="button" onClick={() => beiVerschieben(foto.id, 0)}>Als Titelbild</button>}
      </div>
      <form className="admin-beschreibung" onSubmit={speichern}>
        <label htmlFor={`beschreibung-${foto.id}`}>Was ist zu sehen?</label>
        <input id={`beschreibung-${foto.id}`} value={text} onChange={(e) => { setText(e.target.value); setStatus(''); }}
          onBlur={() => speichern()} maxLength={300} enterKeyHint="done" placeholder="z. B. Kinder bauen ein Insektenhotel" />
        {geaendert && <button type="submit" className="btn btn-primary admin-speichern">Beschreibung speichern</button>}
      </form>
      {teilenErlaubt && (
        <>
          <TeilenKnopf fotos={[foto]} />
          <p className="admin-hinweis admin-teilen-hinweis">Nur teilen, wenn die Eltern auch Instagram zugestimmt haben (Häkchen oben im Album).</p>
        </>
      )}
      <div className="admin-foto-fuss">
        <span className="admin-status" aria-live="polite">{status}</span>
        <button type="button" className="admin-entfernen" onClick={entfernen}>Entfernen</button>
      </div>
    </li>
  );
}

function AlbumInhalt() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [fehler, setFehler] = useState('');

  useEffect(() => {
    ladeAlbum(id).then(setAlbum).catch((e) => setFehler(e.message));
  }, [id]);

  const neuesFoto = useCallback((foto) => setAlbum((a) => ({ ...a, veroeffentlicht: true, fotos: [...a.fotos, foto] })), []);
  const entfernt = (fotoId) => setAlbum((a) => ({ ...a, fotos: a.fotos.filter((f) => f.id !== fotoId) }));
  const [ordnet, setOrdnet] = useState(false);
  const [instagram, setInstagram] = useState(false);

  // Sofort umstellen, dann speichern; bei einem Fehler zurück zur alten Reihenfolge
  const verschieben = async (fotoId, ziel) => {
    if (ordnet) return;
    const vorher = album.fotos;
    const ohne = vorher.filter((f) => f.id !== fotoId);
    const neu = [...ohne.slice(0, ziel), vorher.find((f) => f.id === fotoId), ...ohne.slice(ziel)];
    setAlbum((a) => ({ ...a, fotos: neu }));
    setOrdnet(true);
    setFehler('');
    try {
      await ordneFotos(album.id, neu.map((f) => f.id));
    } catch (e) {
      setAlbum((a) => ({ ...a, fotos: vorher }));
      setFehler(e.message);
    } finally {
      setOrdnet(false);
    }
  };

  if (!album) return fehler ? <p className="admin-fehler" role="alert">{fehler}</p> : <p>Album wird geladen …</p>;

  return (
    <>
      <h2 className="admin-album-titel">{album.titel}</h2>
      <p className="admin-hinweis">
        {album.veroeffentlicht ? 'Dieses Album ist auf der Website unter Galerie zu sehen.' : 'Sobald das erste Foto drin ist, erscheint das Album auf der Website.'}
      </p>
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}

      <FotoUpload senden={fotoInsAlbum(album.id)} beiFoto={neuesFoto} />
      {album.fotos.length > 1 && <p className="admin-hinweis" aria-live="polite">{ordnet ? 'Reihenfolge wird gespeichert …' : 'Mit ← und → ordnen. Das erste Foto ist das Titelbild in der Galerie.'}</p>}

      {album.fotos.length > 0 && (
        <section className="admin-instagram" aria-label="Auf Instagram teilen">
          <label className="admin-einwilligung">
            <input type="checkbox" checked={instagram} onChange={(e) => setInstagram(e.target.checked)} />
            <span>Die Eltern der erkennbaren Kinder haben <strong>auch der Veröffentlichung auf Instagram</strong> zugestimmt.</span>
          </label>
          {instagram && (
            <p>
              <TeilenKnopf fotos={album.fotos} beschriftung={album.fotos.length > MAX_TEILEN ? `Erste ${MAX_TEILEN} Fotos teilen` : 'Alle Fotos teilen'} />
            </p>
          )}
          <p className="admin-hinweis">Am Handy öffnet „Jetzt teilen“ das Teilen-Menü; dort Instagram wählen. Reihenfolge wie im Album.</p>
        </section>
      )}
      {album.fotos.length > 0 && (
        <ul className="admin-fotos">
          {album.fotos.map((f, nr) => (
            <Foto key={f.id} albumId={album.id} foto={f} nr={nr} anzahl={album.fotos.length}
              beiVerschieben={verschieben} beiEntfernt={entfernt} beiFehler={setFehler} teilenErlaubt={instagram} />
          ))}
        </ul>
      )}
    </>
  );
}

function Album() {
  return <AdminRahmen titel="Album bearbeiten" zurueck="/admin/alben">{() => <AlbumInhalt />}</AdminRahmen>;
}

export default Album;
