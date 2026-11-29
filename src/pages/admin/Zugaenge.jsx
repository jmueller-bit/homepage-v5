import { useState } from 'react';
import AdminRahmen from './AdminRahmen';
import { useListe } from './useListe';

function ZugangsVerwaltung() {
  const { daten, fehler, arbeitet, speichern, entfernen } = useListe('zugaenge');
  const [form, setForm] = useState({ name: '', email: '' });
  const setze = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const absenden = async (e) => {
    e.preventDefault();
    if (await speichern(form)) setForm({ name: '', email: '' });
  };

  return (
    <>
      <form className="admin-editor" onSubmit={absenden}>
        <h2 className="admin-unterkopf">Lehrer:in freigeben</h2>
        <label htmlFor="z-name">Name</label>
        <input id="z-name" value={form.name} onChange={setze('name')} minLength={2} maxLength={120} required />
        <label htmlFor="z-mail">Google-E-Mail der Schule</label>
        <input id="z-mail" type="email" value={form.email} onChange={setze('email')} required placeholder="vorname.nachname@astrid-lindgren-zentrum.at" />
        {fehler && <p className="admin-fehler" role="alert">{fehler}</p>}
        <div className="admin-aktionen">
          <button type="submit" className="btn btn-primary" disabled={arbeitet}>{arbeitet ? 'Wird freigegeben …' : 'Freigeben'}</button>
        </div>
      </form>

      <h2 className="admin-unterkopf">Lehrer:innen</h2>
      {!daten && !fehler && <p>Zugänge werden geladen …</p>}
      {daten?.lehrer.length === 0 && <p>Noch niemand freigegeben.</p>}
      {daten?.lehrer.length > 0 && (
        <ul className="admin-zeilen">
          {daten.lehrer.map((z) => (
            <li key={z.id}>
              <div><strong>{z.name}</strong><span>{z.email}{z.veroeffentlicht ? '' : ' · nicht aktiv (Entwurf)'}</span></div>
              <div className="admin-zeile-knoepfe">
                <button type="button" className="admin-entfernen" disabled={arbeitet}
                  onClick={() => entfernen(z.id, `Zugang für ${z.name} entziehen? Die Person kann sich danach nicht mehr anmelden.`)}>Zugang entziehen</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {daten && (
        <>
          <h2 className="admin-unterkopf">Admins</h2>
          <p className="admin-hinweis">Admins stehen aus Sicherheitsgründen in den Vercel-Einstellungen (ADMIN_EMAILS), nicht hier.</p>
          <ul className="admin-zeilen">{daten.admins.map((a) => <li key={a}><div><span>{a}</span></div></li>)}</ul>
        </>
      )}
    </>
  );
}

function Zugaenge() {
  return <AdminRahmen titel="Zugänge" zurueck="/admin">{() => <ZugangsVerwaltung />}</AdminRahmen>;
}

export default Zugaenge;
