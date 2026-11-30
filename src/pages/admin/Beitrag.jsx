import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';
import TextFeld from './TextFeld';
import FotoUpload from './FotoUpload';
import { ladeBeitrag, speichereBeitrag, entferneBeitrag, fotoFuerBeitrag } from './adminApi';

// Heutiges Datum in Wien als JJJJ-MM-TT
const heute = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna' }).format(new Date());
const LEER = { titel: '', datum: heute(), text: '', fotos: [], einfach: true, veroeffentlicht: false, status: 'entwurf' };

const STATUS = {
  entwurf: 'Entwurf – noch nicht auf der Website.',
  online: 'Auf der Website.',
  geaendert: 'Auf der Website steht noch die vorige Fassung. Ihre gespeicherten Änderungen sind noch nicht veröffentlicht.',
};

function Editor() {
  const { id } = useParams();
  const neu = id === 'neu';
  const navigate = useNavigate();
  const [beitrag, setBeitrag] = useState(neu ? LEER : null);
  const [fehler, setFehler] = useState('');
  const [arbeitet, setArbeitet] = useState('');

  useEffect(() => {
    if (!neu) ladeBeitrag(id).then(setBeitrag).catch((e) => setFehler(e.message));
  }, [id, neu]);

  if (!beitrag) return fehler ? <p className="admin-fehler" role="alert">{fehler}</p> : <p>Beitrag wird geladen …</p>;

  const setze = (feld) => (e) => setBeitrag((b) => ({ ...b, [feld]: e.target.value }));
  const fotoDazu = (foto) => setBeitrag((b) => ({ ...b, fotos: [...b.fotos, foto] }));
  const fotoWeg = (fotoId) => setBeitrag((b) => ({ ...b, fotos: b.fotos.filter((f) => f.id !== fotoId) }));

  // Absenden über Enter = veröffentlichen; der Entwurf-Knopf setzt veroeffentlichen: false
  const speichern = async (e) => {
    e.preventDefault();
    const veroeffentlichen = e.nativeEvent.submitter?.value !== 'entwurf';
    setFehler('');
    setArbeitet(veroeffentlichen ? 'speichert' : 'entwurf');
    try {
      await speichereBeitrag({ id: neu ? undefined : id, titel: beitrag.titel, datum: beitrag.datum, text: beitrag.text, fotos: beitrag.fotos.map((f) => f.id), veroeffentlichen });
      navigate('/admin/neuigkeiten');
    } catch (err) {
      setFehler(err.message);
      setArbeitet('');
    }
  };

  const entfernen = async () => {
    if (!window.confirm('Diesen Beitrag von der Website nehmen? Er wird archiviert und kann in Contentful wiederhergestellt werden.')) return;
    setArbeitet('entfernt');
    try {
      await entferneBeitrag(id);
      navigate('/admin/neuigkeiten');
    } catch (err) {
      setFehler(err.message);
      setArbeitet('');
    }
  };

  if (!beitrag.einfach) {
    return (
      <>
        <h2>{beitrag.titel}</h2>
        <p className={`admin-beitrag-status ist-${beitrag.status}`}>{STATUS[beitrag.status]}</p>
        <p className="admin-hinweis">Dieser Beitrag enthält Formatierungen (z. B. Fett, Listen oder Links), die hier verloren gingen. Bitte in Contentful bearbeiten.</p>
        {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
        <button type="button" className="admin-entfernen" onClick={entfernen} disabled={!!arbeitet}>Von der Website nehmen</button>
      </>
    );
  }

  return (
    <form className="admin-editor" onSubmit={speichern}>
      <p className={`admin-beitrag-status ist-${beitrag.status}`}>{STATUS[beitrag.status]}</p>
      <label htmlFor="b-titel">Titel</label>
      <input id="b-titel" value={beitrag.titel} onChange={setze('titel')} minLength={2} maxLength={150} required
        placeholder="z. B. Herbstwanderung an der Liesing" />

      <label htmlFor="b-datum">Datum</label>
      <input id="b-datum" type="date" value={beitrag.datum} onChange={setze('datum')} required />

      <label htmlFor="b-text">Text</label>
      <TextFeld id="b-text" value={beitrag.text} onChange={setze('text')} rows={12} maxLength={20000} required
        placeholder="Jede neue Zeile wird ein eigener Absatz. Die ersten zwei Sätze erscheinen als Vorschau." />

      <h2 className="admin-unterkopf">Fotos</h2>
      <p className="admin-hinweis">Das erste Foto wird das Titelbild. Fotos erscheinen erst mit dem Veröffentlichen auf der Website.</p>
      <FotoUpload senden={fotoFuerBeitrag} beiFoto={fotoDazu} />
      {beitrag.fotos.length > 0 && (
        <ul className="admin-fotos">
          {beitrag.fotos.map((f) => (
            <li key={f.id} className="admin-foto">
              {f.url ? <img src={`${f.url}?w=500&fm=webp`} alt={f.beschreibung} loading="lazy" /> : <span className="admin-leer">Foto</span>}
              <button type="button" className="admin-entfernen" onClick={() => fotoWeg(f.id)}>Aus dem Beitrag nehmen</button>
            </li>
          ))}
        </ul>
      )}

      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      <div className="admin-aktionen">
        <button type="submit" value="veroeffentlichen" className="btn btn-primary" disabled={!!arbeitet}>
          {arbeitet === 'speichert' ? 'Wird veröffentlicht …' : beitrag.status === 'entwurf' ? 'Veröffentlichen' : 'Änderungen veröffentlichen'}
        </button>
        <button type="submit" value="entwurf" className="btn btn-secondary" disabled={!!arbeitet}>
          {arbeitet === 'entwurf' ? 'Wird gespeichert …' : 'Als Entwurf speichern'}
        </button>
        {!neu && <button type="button" className="admin-entfernen" onClick={entfernen} disabled={!!arbeitet}>{beitrag.status === 'entwurf' ? 'Entwurf entfernen' : 'Von der Website nehmen'}</button>}
      </div>
    </form>
  );
}

function Beitrag() {
  const { id } = useParams();
  return <AdminRahmen titel={id === 'neu' ? 'Neuer Beitrag' : 'Beitrag bearbeiten'} zurueck="/admin/neuigkeiten">{() => <Editor />}</AdminRahmen>;
}

export default Beitrag;
