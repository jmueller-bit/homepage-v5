import { useState } from 'react';
import AdminRahmen from './AdminRahmen';
import TextFeld from './TextFeld';
import FotoUpload from './FotoUpload';
import { useListe } from './useListe';
import { fotoFuerTeam } from './adminApi';

const LEER = { name: '', funktion: '', beschreibung: '', foto: null, fotoUrl: null, reihenfolge: '', einfach: true };

function TeamVerwaltung() {
  const { daten, fehler, arbeitet, speichern, entfernen } = useListe('team');
  const [form, setForm] = useState(null);
  const setze = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const absenden = async (e) => {
    e.preventDefault();
    const { id, name, funktion, foto, reihenfolge } = form;
    const beschreibung = form.einfach ? form.beschreibung : ''; // formatierte Beschreibung ändert der Server nicht
    if (await speichern({ id, name, funktion, beschreibung, foto, reihenfolge: reihenfolge ?? '' })) setForm(null);
  };

  if (form) {
    return (
      <form className="admin-editor" onSubmit={absenden}>
        <h2 className="admin-unterkopf">{form.id ? form.name : 'Neue Person'}</h2>
        <label htmlFor="p-name">Name</label>
        <input id="p-name" value={form.name} onChange={setze('name')} minLength={2} maxLength={120} required />
        <label htmlFor="p-funktion">Funktion</label>
        <input id="p-funktion" value={form.funktion} onChange={setze('funktion')} minLength={2} maxLength={200} required placeholder="z. B. Lehrerin Primaria I" />
        <label htmlFor="p-text">Beschreibung (freiwillig)</label>
        {form.einfach
          ? <TextFeld id="p-text" value={form.beschreibung} onChange={setze('beschreibung')} rows={6} maxLength={5000} />
          : <p id="p-text" className="admin-hinweis">Die Beschreibung hat Formatierungen und bleibt unverändert. Ändern bitte in Contentful.</p>}
        <label htmlFor="p-reihe">Reihenfolge (kleinere Zahl steht weiter oben)</label>
        <input id="p-reihe" type="number" min="0" max="999" step="1" value={form.reihenfolge ?? ''} onChange={setze('reihenfolge')} />

        <h3 className="admin-unterkopf">Porträt</h3>
        {form.fotoUrl && <img className="admin-portraet" src={`${form.fotoUrl}?w=300&h=300&fit=thumb&fm=webp`} alt={`Porträt ${form.name}`} />}
        <FotoUpload senden={fotoFuerTeam} beiFoto={(f) => setForm((alt) => ({ ...alt, foto: f.id, fotoUrl: f.url }))} />
        {form.foto && <button type="button" className="admin-entfernen" onClick={() => setForm((f) => ({ ...f, foto: null, fotoUrl: null }))}>Porträt entfernen</button>}

        {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
        <div className="admin-aktionen">
          <button type="submit" className="btn btn-primary" disabled={arbeitet}>{arbeitet ? 'Wird gespeichert …' : 'Speichern und veröffentlichen'}</button>
          <button type="button" className="btn btn-secondary" onClick={() => setForm(null)}>Abbrechen</button>
        </div>
      </form>
    );
  }

  return (
    <>
      <button type="button" className="btn btn-primary admin-neu" onClick={() => setForm(LEER)}>Person hinzufügen</button>
      {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
      {!daten && !fehler && <p>Team wird geladen …</p>}
      {daten?.length > 0 && (
        <ul className="admin-zeilen">
          {daten.map((p) => (
            <li key={p.id}>
              {p.fotoUrl ? <img className="admin-mini" src={`${p.fotoUrl}?w=96&h=96&fit=thumb&fm=webp`} alt="" /> : <span className="admin-mini admin-leer" />}
              <div>
                <strong>{p.name}</strong>
                <span>{p.funktion}{p.veroeffentlicht ? '' : ' · nicht auf der Website'}</span>
              </div>
              <div className="admin-zeile-knoepfe">
                <button type="button" className="btn btn-secondary" onClick={() => setForm(p)}>Ändern</button>
                <button type="button" className="admin-entfernen" disabled={arbeitet}
                  onClick={() => entfernen(p.id, `${p.name} von der Website nehmen? Der Eintrag wird archiviert.`)}>Entfernen</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="admin-hinweis">Personen, die nur auf der alten Website stehen, zeigt die Teamseite weiterhin, bis sie hier eingetragen sind.</p>
    </>
  );
}

function Team() {
  return <AdminRahmen titel="Team" zurueck="/admin">{() => <TeamVerwaltung />}</AdminRahmen>;
}

export default Team;
