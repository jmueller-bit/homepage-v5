import { useState } from 'react';
import AdminRahmen from './AdminRahmen';
import { useListe } from './useListe';

const LEER = { titel: '', datum: '', uhrzeit: '', ort: '' };
const heute = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna' }).format(new Date());
const datum = (iso) => new Intl.DateTimeFormat('de-AT', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

function TerminVerwaltung() {
  const { daten, fehler, arbeitet, speichern, entfernen } = useListe('termine');
  const [form, setForm] = useState(LEER);
  const setze = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const absenden = async (e) => {
    e.preventDefault();
    if (await speichern(form)) setForm(LEER);
  };

  return (
    <>
      <form className="admin-editor" onSubmit={absenden}>
        <h2 className="admin-unterkopf">{form.id ? 'Termin ändern' : 'Neuer Termin'}</h2>
        <label htmlFor="t-titel">Titel</label>
        <input id="t-titel" value={form.titel} onChange={setze('titel')} minLength={2} maxLength={120} required placeholder="z. B. Kleiner Tag der offenen Tür" />
        <label htmlFor="t-datum">Datum</label>
        <input id="t-datum" type="date" value={form.datum} onChange={setze('datum')} required />
        <label htmlFor="t-zeit">Uhrzeit (freiwillig)</label>
        <input id="t-zeit" value={form.uhrzeit} onChange={setze('uhrzeit')} maxLength={40} placeholder="z. B. 14:30–17:00" />
        <label htmlFor="t-ort">Ort (leer = im Zentrum)</label>
        <input id="t-ort" value={form.ort} onChange={setze('ort')} maxLength={80} placeholder="z. B. Online" />
        {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
        <div className="admin-aktionen">
          <button type="submit" className="btn btn-primary" disabled={arbeitet}>{arbeitet ? 'Wird gespeichert …' : form.id ? 'Änderung speichern' : 'Termin eintragen'}</button>
          {form.id && <button type="button" className="btn btn-secondary" onClick={() => setForm(LEER)}>Abbrechen</button>}
        </div>
      </form>

      <h2 className="admin-unterkopf">Eingetragene Termine</h2>
      {!daten && !fehler && <p>Termine werden geladen …</p>}
      {daten?.length === 0 && <p>Noch keine Termine.</p>}
      {daten?.length > 0 && (
        <ul className="admin-zeilen">
          {daten.map((t) => (
            <li key={t.id} className={t.datum < heute() ? 'ist-vergangen' : ''}>
              <div>
                <strong>{t.titel}</strong>
                <span>{datum(t.datum)}{t.uhrzeit && `, ${t.uhrzeit}`}{t.ort && ` · ${t.ort}`}{t.datum < heute() && ' · vorbei'}</span>
              </div>
              <div className="admin-zeile-knoepfe">
                <button type="button" className="btn btn-secondary" onClick={() => setForm(t)}>Ändern</button>
                <button type="button" className="admin-entfernen" disabled={arbeitet}
                  onClick={() => entfernen(t.id, `„${t.titel}“ entfernen? Der Termin wird archiviert.`)}>Entfernen</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Termine() {
  return <AdminRahmen titel="Termine" zurueck="/admin">{() => <TerminVerwaltung />}</AdminRahmen>;
}

export default Termine;
