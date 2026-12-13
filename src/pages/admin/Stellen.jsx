import { useState } from 'react';
import AdminRahmen from './AdminRahmen';
import TextFeld from './TextFeld';
import { useListe } from './useListe';
import { pdfFuerStelle } from './adminApi';

const LEER = { position: '', kurz: '', text: '', anhang: null, anhangName: null, anhangUrl: null, einfach: true };

// PDF ohne Verkleinerung direkt hochladen, mit Fortschritt
function PdfWahl({ beiDatei }) {
  const [status, setStatus] = useState('');
  const gewaehlt = async (e) => {
    const datei = e.target.files[0];
    e.target.value = '';
    if (!datei) return;
    setStatus('wird hochgeladen …');
    try {
      const name = datei.name.replace(/\.pdf$/i, '');
      const neu = await pdfFuerStelle(datei, name, (anteil) => setStatus(`wird hochgeladen … ${Math.round(anteil * 100)} %`));
      beiDatei(neu);
      setStatus('');
    } catch (err) {
      setStatus(err.message);
    }
  };
  return (
    <div className="admin-zeile">
      <label className="btn btn-secondary admin-waehlen">
        PDF wählen
        <input type="file" accept="application/pdf" onChange={gewaehlt} className="sr-only" />
      </label>
      <span className="admin-status" aria-live="polite">{status}</span>
    </div>
  );
}

function StellenVerwaltung() {
  const { daten, fehler, arbeitet, speichern, entfernen } = useListe('stellen');
  const [form, setForm] = useState(null);
  const setze = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const absenden = async (e) => {
    e.preventDefault();
    const { id, position, kurz, anhang } = form;
    if (await speichern({ id, position, kurz, text: form.einfach ? form.text : '', anhang })) setForm(null);
  };

  if (form) {
    return (
      <form className="admin-editor" onSubmit={absenden}>
        <h2 className="admin-unterkopf">{form.id ? form.position : 'Neue Stellenanzeige'}</h2>
        <label htmlFor="s-pos">Position</label>
        <input id="s-pos" value={form.position} onChange={setze('position')} minLength={2} maxLength={120} required placeholder="z. B. Lehrer:in für Mathematik" />
        <label htmlFor="s-kurz">Kurzbeschreibung (erscheint in der Übersicht)</label>
        <input id="s-kurz" value={form.kurz} onChange={setze('kurz')} minLength={2} maxLength={300} required placeholder="z. B. Teilzeit, ab September" />
        <label htmlFor="s-text">Beschreibung</label>
        {form.einfach
          ? <TextFeld id="s-text" value={form.text} onChange={setze('text')} rows={10} maxLength={20000} required placeholder="Aufgaben, Anforderungen, was wir bieten … Jede neue Zeile wird ein Absatz." />
          : <p id="s-text" className="admin-hinweis">Die Beschreibung hat Formatierungen und bleibt unverändert. Ändern bitte in Contentful.</p>}

        <h3 className="admin-unterkopf">Ausschreibung als PDF (freiwillig)</h3>
        {form.anhang && (
          <p>
            {form.anhangUrl ? <a href={form.anhangUrl} target="_blank" rel="noopener noreferrer">{form.anhangName}</a> : form.anhangName}{' '}
            <button type="button" className="admin-entfernen" onClick={() => setForm((f) => ({ ...f, anhang: null, anhangName: null, anhangUrl: null }))}>Entfernen</button>
          </p>
        )}
        <PdfWahl beiDatei={(d) => setForm((f) => ({ ...f, anhang: d.id, anhangName: d.name, anhangUrl: d.url }))} />

        {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
        <div className="admin-aktionen">
          <button type="submit" className="btn btn-primary" disabled={arbeitet}>
            {arbeitet ? 'Wird gespeichert …' : form.id && !form.veroeffentlicht ? 'Als Entwurf speichern' : 'Speichern und veröffentlichen'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setForm(null)}>Abbrechen</button>
        </div>
      </form>
    );
  }

  return (
    <>
      <button type="button" className="btn btn-primary admin-neu" onClick={() => setForm(LEER)}>Stellenanzeige hinzufügen</button>
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {!daten && !fehler && <p>Stellen werden geladen …</p>}
      {daten?.length === 0 && <p>Keine Stellenanzeigen.</p>}
      {daten?.length > 0 && (
        <ul className="admin-zeilen">
          {daten.map((s) => (
            <li key={s.id}>
              <div>
                <strong>{s.position}</strong>
                <span>{s.kurz}{s.anhang ? ' · mit PDF' : ''}{s.veroeffentlicht ? '' : ' · nicht auf der Website'}</span>
              </div>
              <div className="admin-zeile-knoepfe">
                <button type="button" className="btn btn-secondary" onClick={() => setForm(s)}>Ändern</button>
                <button type="button" className="admin-entfernen" disabled={arbeitet}
                  onClick={() => entfernen(s.id, `„${s.position}“ von der Website nehmen? Die Anzeige wird archiviert.`)}>Entfernen</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Stellen() {
  return <AdminRahmen titel="Stellen" zurueck="/admin">{() => <StellenVerwaltung />}</AdminRahmen>;
}

export default Stellen;
