
import PageLayout from '../components/PageLayout';
import './Rechtliches.css';

function Datenschutz() {
  return (
    <PageLayout
      title="Datenschutzerklärung"
      lead="Informationen zum Datenschutz nach DSGVO."
      description="Datenschutzerklärung des Astrid Lindgren Zentrums."
    >
      <div className="legal-content">
                <h2>Einleitung und Überblick</h2>
                <p>Wir haben diese Datenschutzerklärung verfasst, um Ihnen gemäß der Vorgaben der Datenschutz-Grundverordnung (EU) 2016/679 und anwendbaren nationalen Gesetzen zu erklären, welche personenbezogenen Daten wir als Verantwortliche verarbeiten, zukünftig verarbeiten werden und welche rechtmäßigen Möglichkeiten Sie haben.</p>

                <div className="legal-section">
                  <h3>Anwendungsbereich</h3>
                  <p>Diese Datenschutzerklärung gilt für alle von uns im Unternehmen verarbeiteten personenbezogenen Daten und für alle personenbezogenen Daten, die von uns beauftragte Firmen (Auftragsverarbeiter) verarbeiten. Der Anwendungsbereich umfasst:</p>
                  <ul>
                    <li>Alle Onlineauftritte (Websites), die wir betreiben</li>
                    <li>Social Media Auftritte und E-Mail-Kommunikation</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Kontaktdaten des Verantwortlichen</h3>
                  <p><strong>Astrid Lindgren Zentrum</strong><br />
                  Breitenfurter Straße 401-413/1, R02<br />
                  1230 Wien<br />
                  Österreich<br />
                  E-Mail: <a href="mailto:office@astrid-lindgren-zentrum.at">office@astrid-lindgren-zentrum.at</a></p>
                </div>

                <div className="legal-section">
                  <h3>Rechtsgrundlagen</h3>
                  <p>Wir verarbeiten Ihre Daten nur, wenn mindestens eine der folgenden Bedingungen zutrifft:</p>
                  <ul>
                    <li><strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO): Sie haben uns Ihre Einwilligung gegeben, Daten zu einem bestimmten Zweck zu verarbeiten.</li>
                    <li><strong>Vertrag</strong> (Art. 6 Abs. 1 lit. b DSGVO): Um einen Vertrag oder vorvertragliche Verpflichtungen mit Ihnen zu erfüllen.</li>
                    <li><strong>Rechtliche Verpflichtung</strong> (Art. 6 Abs. 1 lit. c DSGVO): Wenn wir einer rechtlichen Verpflichtung unterliegen.</li>
                    <li><strong>Berechtigte Interessen</strong> (Art. 6 Abs. 1 lit. f DSGVO): Im Falle berechtigter Interessen, die Ihre Grundrechte nicht einschränken.</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Ihre Rechte laut DSGVO</h3>
                  <p>Laut Artikel 13-22 DSGVO stehen Ihnen folgende Rechte zu:</p>
                  <ul>
                    <li><strong>Auskunftsrecht</strong> (Art. 15 DSGVO): Information über gespeicherte Daten</li>
                    <li><strong>Recht auf Berichtigung</strong> (Art. 16 DSGVO): Korrektur falscher Daten</li>
                    <li><strong>Recht auf Löschung</strong> (Art. 17 DSGVO): "Recht auf Vergessenwerden"</li>
                    <li><strong>Recht auf Einschränkung</strong> (Art. 18 DSGVO): Einschränkung der Verarbeitung</li>
                    <li><strong>Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO): Daten in maschinenlesbarem Format</li>
                    <li><strong>Widerspruchsrecht</strong> (Art. 21 DSGVO): Widerspruch gegen Datenverarbeitung</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Kommunikation</h3>
                  <p>Wenn Sie mit uns Kontakt aufnehmen (Telefon, E-Mail oder das Formular „Kennenlerngespräch anfragen“ auf der Kontaktseite), verarbeiten wir folgende Daten:</p>
                  <ul>
                    <li>Name, E-Mail-Adresse, Telefonnummer (freiwillig)</li>
                    <li>Alter oder Schulstufe Ihres Kindes (freiwillig)</li>
                    <li>Inhalt Ihrer Anfrage</li>
                  </ul>
                  <p>Die Angaben aus dem Formular werden nicht auf der Website gespeichert, sondern als E-Mail an unser Office geschickt. Für den Versand nutzen wir den E-Mail-Dienst Resend (Resend, Inc., USA). Resend verarbeitet die Angaben nur, um die E-Mail zuzustellen. Zum Schutz vor Missbrauch wird Ihre IP-Adresse kurzzeitig im Arbeitsspeicher des Servers gezählt und nicht dauerhaft gespeichert.</p>
                  <p><strong>Zweck:</strong> Abwicklung der Kommunikation mit Kunden und Interessenten</p>
                  <p><strong>Speicherdauer:</strong> Dauer des Geschäftsfalls und der gesetzlichen Vorschriften</p>
                  <p><strong>Rechtsgrundlagen:</strong> Art. 6 Abs. 1 lit. a, b und f DSGVO</p>
                </div>

                <div className="legal-section">
                  <h3>Cookies</h3>
                  <p>Die öffentliche Website setzt <strong>keine Cookies</strong> und verwendet kein Google Analytics und keine Werbe- oder Tracking-Dienste. Deshalb gibt es auch kein Cookie-Banner.</p>
                  <p>Nur im Verwaltungsbereich für Mitarbeiter:innen (siehe unten) wird nach der Anmeldung ein technisch notwendiges Cookie gesetzt.</p>
                </div>

                <div className="legal-section">
                  <h3>Besuchsstatistik (Vercel Web Analytics)</h3>
                  <p>Um zu sehen, welche Seiten wie oft aufgerufen werden, verwenden wir Vercel Web Analytics. Der Dienst arbeitet ohne Cookies und speichert keine IP-Adressen. Erfasst werden zusammengefasst aufgerufene Seite, verweisende Seite, Gerätetyp, Browser, Betriebssystem und Land. Besucher:innen werden nur über einen täglich wechselnden, anonymen Wert gezählt; ein Wiedererkennen über Tage hinweg ist nicht möglich.</p>
                  <ul>
                    <li><strong>Anbieter:</strong> Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA</li>
                    <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer bedarfsgerechten Website)</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Inhalte und Bilder (Contentful)</h3>
                  <p>Neuigkeiten, Fotoalben, Termine und Teaminformationen verwalten wir im Content-Management-System Contentful. Beim Aufruf dieser Seiten lädt Ihr Browser die Inhalte und Bilder direkt von den Servern von Contentful; dabei wird technisch bedingt Ihre IP-Adresse übertragen.</p>
                  <ul>
                    <li><strong>Anbieter:</strong> Contentful GmbH, Max-Urich-Straße 3, 13355 Berlin, Deutschland</li>
                    <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer zuverlässigen Darstellung der Inhalte)</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Schriften</h3>
                  <p>Die verwendeten Schriften liegen auf unserem eigenen Server. Es werden keine Schriften von Google oder anderen Anbietern nachgeladen.</p>
                </div>

                <div className="legal-section">
                  <h3>Links zu Google Drive, YouTube und Instagram</h3>
                  <p>Wir binden keine Inhalte dieser Dienste in unsere Seiten ein. Es gibt nur Links. Erst wenn Sie einen solchen Link anklicken, öffnet sich die Seite des Anbieters und es gelten dessen Datenschutzbestimmungen:</p>
                  <ul>
                    <li>Google Drive und YouTube: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland – <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a></li>
                    <li>Instagram: Meta Platforms Ireland Limited, Merrion Road, Dublin 4, Irland – <a href="https://privacycenter.instagram.com/policy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Instagram</a></li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>Verwaltungsbereich für Mitarbeiter:innen</h3>
                  <p>Unter <code>/admin</code> pflegen freigegebene Mitarbeiter:innen die Inhalte der Website. Die Anmeldung erfolgt mit dem Google-Konto der Schule („Mit Google anmelden“, Google Ireland Limited). Dabei erhalten wir Name und E-Mail-Adresse, um zu prüfen, ob die Person freigegeben ist. Nach der Anmeldung wird ein technisch notwendiges Cookie gesetzt, das nach 8 Stunden abläuft. Jede Änderung (z. B. Beitrag veröffentlicht, Foto entfernt) wird mit E-Mail-Adresse und Zeitpunkt protokolliert, damit Rückfragen geklärt werden können; gespeichert werden höchstens die letzten 500 Einträge, nur für Admins einsehbar. Der Bereich ist für Besucher:innen der Website nicht vorgesehen.</p>
                  <ul>
                    <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b und f DSGVO</li>
                  </ul>
                </div>

                <div className="legal-section">
                  <h3>TLS-Verschlüsselung mit https</h3>
                  <p>Wir verwenden HTTPS (Hypertext Transfer Protocol Secure), um Daten abhörsicher im Internet zu übertragen. Die komplette Übertragung aller Daten von Ihrem Browser zu unserem Webserver ist abgesichert.</p>
                  <p>Sie erkennen die verschlüsselte Verbindung am Schloss-Symbol in der Adresszeile Ihres Browsers.</p>
                </div>

                <div className="legal-section">
                  <h3>Webhosting</h3>
                  <p>Unsere Website wird bei Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA) gehostet. Damit die Seiten ausgeliefert werden können, verarbeitet Vercel beim Aufruf technisch notwendige Daten, insbesondere:</p>
                  <ul>
                    <li>IP-Adresse</li>
                    <li>Datum und Uhrzeit des Zugriffs</li>
                    <li>aufgerufene Seite</li>
                    <li>Browsertyp und -version, Betriebssystem</li>
                    <li>Referrer URL</li>
                  </ul>
                  <p>Vercel ist nach dem EU-US Data Privacy Framework zertifiziert; die Datenübermittlung in die USA stützt sich auf diesen Angemessenheitsbeschluss der EU-Kommission.</p>
                  <p><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Betrieb der Website)</p>
                </div>

                <div className="legal-section">
                  <h3>Datenschutzbehörde</h3>
                  <p>Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der Datenschutzbehörde beschweren:</p>
                  <p><strong>Österreichische Datenschutzbehörde</strong><br />
                  Barichgasse 40-42<br />
                  1030 Wien<br />
                  Telefon: +43 1 52 152-0<br />
                  E-Mail: dsb@dsb.gv.at<br />
                  Web: <a href="https://www.dsb.gv.at/" target="_blank" rel="noopener noreferrer">www.dsb.gv.at</a></p>
                </div>
      </div>
    </PageLayout>
  );
}

export default Datenschutz;
