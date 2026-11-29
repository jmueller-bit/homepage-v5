import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

const ORDNER = '1nhQtCRS9mCaVTaD9kg6zXjoBv3UlllpH';

// Kein eingebetteter Drive-Ordner: der würde schon beim Seitenaufruf Daten an Google senden.
// Erst der Klick auf den Link öffnet Google Drive in einem neuen Tab.
function ElternServices() {
  return (
    <PageLayout
      title="Dokumente"
      metaTitle="Eltern-Services"
      lead="Formulare, Informationsblätter und wichtige Dokumente zum Ansehen und Herunterladen."
      description="Dokumente und Formulare für Eltern der Astrid Lindgren Schule."
    >
      <p>
        Alle Formulare und Informationsblätter liegen in einem gemeinsamen Ordner auf Google Drive.
        Dort können Sie sie ansehen und herunterladen.
      </p>
      <p>
        <a className="btn btn-primary" href={`https://drive.google.com/drive/folders/${ORDNER}?usp=sharing`} target="_blank" rel="noopener noreferrer">
          Dokumente auf Google Drive öffnen
        </a>
      </p>
      <p className="hinweis">
        Der Link führt zu Google Drive, einem Dienst der Google Ireland Limited. Erst beim Öffnen werden Daten
        (z. B. Ihre IP-Adresse) an Google übertragen. Mehr dazu in der <Link to="/datenschutz">Datenschutzerklärung</Link>.
      </p>
    </PageLayout>
  );
}

export default ElternServices;
