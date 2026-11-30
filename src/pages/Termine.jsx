import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import KalenderKnopf from '../components/KalenderKnopf';
import { useTermine } from '../hooks/useTermine';
import { useImBrowser } from '../hooks/useImBrowser';
import { formatTerminDatum, istHeute } from '../data/termine';
import { KONTAKT } from '../data/kontakt';
import './Termine.css';

const heute = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna' }).format(new Date());

function Liste() {
  const termine = useTermine();
  // Welche Termine noch kommen, hängt vom heutigen Datum ab: erst im Browser bestimmen
  if (!useImBrowser()) return <p>Termine werden geladen …</p>;
  const kommende = termine.filter((t) => t.datum >= heute());

  if (!kommende.length) {
    return (
      <p className="hinweis">
        Gerade sind keine Termine eingetragen. Rufen Sie uns an, wir vereinbaren gerne einen individuellen Termin:{' '}
        <a href={KONTAKT.telHref}>{KONTAKT.telefon}</a>.
      </p>
    );
  }

  return (
    <ul className="termine-liste">
      {kommende.map((t) => (
        <li key={`${t.datum}-${t.titel}`}>
          <p className="termine-datum">{istHeute(t.datum) ? 'Heute' : formatTerminDatum(t.datum)}</p>
          <h2 className="termine-titel">{t.titel}</h2>
          <p className="termine-meta">{[t.zeit, t.ort].filter(Boolean).join(' · ')}</p>
          <div className="termine-knoepfe">
            <KalenderKnopf termin={t} />
            <Link to="/kontakt" className="pfeil-link">Teilnahme anfragen</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Termine() {
  return (
    <PageLayout
      title="Termine"
      lead="Info-Abende und Tage der offenen Tür zum Kennenlernen unserer Schule."
      description="Kommende Kennenlern-Termine der Astrid Lindgren Schule in Wien-Liesing: Info-Abende und Tage der offenen Tür."
    >
      <Liste />
    </PageLayout>
  );
}

export default Termine;
