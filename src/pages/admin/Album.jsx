import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import FotoUpload from './FotoUpload';
import { ladeAlbum, beschreibeFoto, entferneFoto } from './adminApi';

function Foto({ albumId, foto, beiEntfernt, beiFehler }) {
  const [text, setText] = useState(foto.beschreibung);
  const [gespeichert, setGespeichert] = useState(foto.beschreibung);
  const [status, setStatus] = useState('');

  const speichern = async () => {
    if (text.trim() === gespeichert) return;
    setStatus('speichert …');
    try {
      await beschreibeFoto(albumId, foto.id, text);
      setGespeichert(text.trim());
      setStatus('gespeichert');
    } catch (e) {
      setStatus('');
      beiFehler(e.message);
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
      <label>
        <span>Was ist zu sehen?</span>
        <input value={text} onChange={(e) => setText(e.target.value)} onBlur={speichern} maxLength={300}
          placeholder="z. B. Kinder bauen ein Insektenhotel" />
      </label>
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

      <FotoUpload albumId={album.id} beiFoto={neuesFoto} />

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
