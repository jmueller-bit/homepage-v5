import { Link } from 'react-router-dom';
import AdminRahmen from './AdminRahmen';

const BEREICHE = [
  { titel: 'Fotoalben', text: 'Fotos vom Handy hochladen, Alben anlegen und ergänzen', rollen: ['lehrer', 'admin'], pfad: '/admin/alben' },
  { titel: 'Neuigkeiten', text: 'Beiträge schreiben, ändern, von der Seite nehmen', rollen: ['lehrer', 'admin'], pfad: '/admin/neuigkeiten' },
  { titel: 'Termine', text: 'Termine für die Startseite eintragen', rollen: ['lehrer', 'admin'], pfad: '/admin/termine' },
  { titel: 'Lernmaterial', text: 'Lehrerblätter, Bildkarten und Materiallisten für die Technik-Kurse', rollen: ['lehrer', 'admin'], pfad: '/admin/lernmaterial' },
  { titel: 'Team', text: 'Personen und Porträts pflegen', rollen: ['admin'], pfad: '/admin/team' },
  { titel: 'Stellen', text: 'Stellenanzeigen mit PDF veröffentlichen und entfernen', rollen: ['admin'], pfad: '/admin/stellen' },
  { titel: 'Protokoll', text: 'Wer hat wann was veröffentlicht, geändert oder entfernt', rollen: ['admin'], pfad: '/admin/protokoll' },
  { titel: 'Statistik', text: 'Besucherzahlen, beliebteste Seiten und Geräte der letzten 30 Tage', rollen: ['admin'], pfad: '/admin/statistik' },
  { titel: 'Zugänge', text: 'Lehrer:innen freigeben oder Zugang entziehen', rollen: ['admin'], pfad: '/admin/zugaenge' },
];

function Admin() {
  return (
    <AdminRahmen titel="Verwaltung">
      {(sitzung) => (
        <ul className="admin-bereiche">
          {BEREICHE.filter((b) => b.rollen.includes(sitzung.rolle)).map((b) => (
            <li key={b.titel}>
              <h2>{b.pfad ? <Link to={b.pfad} className="admin-kachel-link">{b.titel}</Link> : b.titel}</h2>
              <p>{b.text}</p>
              {!b.pfad && <p className="admin-bald">Kommt bald</p>}
            </li>
          ))}
        </ul>
      )}
    </AdminRahmen>
  );
}

export default Admin;
