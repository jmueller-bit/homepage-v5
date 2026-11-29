import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import FotoUpload from './FotoUpload';
import { ladeAlbum, beschreibeFoto, entferneFoto, fotoInsAlbum } from './adminApi';

function Foto({ albumId, foto, beiEntfernt, beiFehler }) {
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
      <img src={`${foto.url}?w=500&fm=webp`} alt={gespeichert} loading="lazy" />
      <form className="admin-beschreibung" onSubmit={speichern}>
        <label htmlFor={`beschreibung-${foto.id}`}>Was ist zu sehen?</label>
        <input id={`beschreibung-${foto.id}`} value={text} onChange={(e) => { setText(e.target.value); setStatus(''); }}
          onBlur={() => speichern()} maxLength={300} enterKeyHint="done" placeholder="z. B. Kinder bauen ein Insektenhotel" />
        {geaendert && <button type="submit" className="btn btn-primary admin-speichern">Beschreibung speichern</button>}
      </form>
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

  if (!album) return fehler ? <p className="admin-fehler" role="alert">{fehler}</p> : <p>Album wird geladen …</p>;

  return (
    <>
      <h2 className="admin-album-titel">{album.titel}</h2>
      <p className="admin-hinweis">
        {album.veroeffentlicht ? 'Dieses Album ist auf der Website unter Galerie zu sehen.' : 'Sobald das erste Foto drin ist, erscheint das Album auf der Website.'}
      </p>
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}

      <FotoUpload senden={fotoInsAlbum(album.id)} beiFoto={neuesFoto} />

      {album.fotos.length > 0 && (
        <ul className="admin-fotos">
          {album.fotos.map((f) => (
            <Foto key={f.id} albumId={album.id} foto={f} beiEntfernt={entfernt} beiFehler={setFehler} />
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
