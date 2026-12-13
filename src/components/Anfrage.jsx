import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { KONTAKT } from '../data/kontakt';
import './Anfrage.css';

const LEER = { name: '', email: '', telefon: '', kind: '', nachricht: '', website: '' };

// Formular „Kennenlerngespräch anfragen“ → /api/anfrage → E-Mail ans Office
function Anfrage() {
  const [form, setForm] = useState(LEER);
  const [status, setStatus] = useState('bereit'); // bereit | sendet | gesendet | fehler
  const [fehler, setFehler] = useState('');
  const gestartet = useRef(0);
  useEffect(() => { gestartet.current = Date.now(); }, []); // Spam-Schutz: Zeit seit dem Öffnen

  const setze = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const absenden = async (e) => {
    e.preventDefault();
    setStatus('sendet');
    setFehler('');
    try {
      const antwort = await fetch('/api/anfrage', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, verstrichen: gestartet.current ? Date.now() - gestartet.current : 0 }),
      });
      const daten = await antwort.json().catch(() => null);
      if (!antwort.ok || !daten?.success) throw new Error(daten?.error || 'Die Anfrage konnte nicht gesendet werden.');
      setStatus('gesendet');
      setForm(LEER);
    } catch (err) {
      setFehler(err.message === 'Failed to fetch' ? 'Keine Verbindung. Bitte später noch einmal versuchen.' : err.message);
      setStatus('fehler');
    }
  };

  if (status === 'gesendet') {
    return (
      <div className="anfrage-danke" role="status">
        <h2>Danke für Ihre Anfrage!</h2>
        <p>Wir melden uns in den nächsten Tagen bei Ihnen. Wenn es eilt, rufen Sie uns an: <a href={KONTAKT.telHref}>{KONTAKT.telefon}</a>.</p>
      </div>
    );
  }

  return (
    <form className="anfrage" onSubmit={absenden} noValidate={false}>
      <h2>Kennenlerngespräch anfragen</h2>
      <p>Hinterlassen Sie uns Ihre Kontaktdaten, wir melden uns für einen Termin.</p>

      <label htmlFor="a-name">Ihr Name *</label>
      <input id="a-name" value={form.name} onChange={setze('name')} autoComplete="name" minLength={2} maxLength={120} required />

      <label htmlFor="a-email">E-Mail *</label>
      <input id="a-email" type="email" value={form.email} onChange={setze('email')} autoComplete="email" maxLength={200} required />

      <label htmlFor="a-tel">Telefon (freiwillig)</label>
      <input id="a-tel" type="tel" value={form.telefon} onChange={setze('telefon')} autoComplete="tel" maxLength={40} />

      <label htmlFor="a-kind">Alter oder Schulstufe Ihres Kindes (freiwillig)</label>
      <input id="a-kind" value={form.kind} onChange={setze('kind')} maxLength={120} placeholder="z. B. 6 Jahre, Schuleintritt Herbst 2027" />

      <label htmlFor="a-text">Nachricht (freiwillig)</label>
      <textarea id="a-text" value={form.nachricht} onChange={setze('nachricht')} rows={4} maxLength={2000} />

      {/* Für Menschen unsichtbar; Programme füllen es oft aus */}
      <div className="anfrage-falle" aria-hidden="true">
        <label htmlFor="a-website">Website</label>
        <input id="a-website" value={form.website} onChange={setze('website')} tabIndex={-1} autoComplete="off" />
      </div>

      <p className="anfrage-hinweis">
        Wir verwenden Ihre Angaben nur, um Ihre Anfrage zu beantworten. Mehr in der <Link to="/datenschutz">Datenschutzerklärung</Link>.
      </p>
      {status === 'fehler' && <p className="anfrage-fehler" role="alert">{fehler}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === 'sendet'}>
        {status === 'sendet' ? 'Wird gesendet …' : 'Anfrage senden'}
      </button>
    </form>
  );
}

export default Anfrage;
