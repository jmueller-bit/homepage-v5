import { useState } from 'react';
import { verkleinere, dateiname } from './bild';
import { ladeFotoHoch } from './adminApi';

const STATUS = { wartet: 'wartet', verkleinert: 'wird vorbereitet …', laedt: 'wird hochgeladen …', fertig: 'fertig', fehler: 'Fehler' };

// Fotos nacheinander hochladen: so bleibt das Handy reaktionsfähig und ein Fehler betrifft nur ein Foto
function FotoUpload({ albumId, beiFoto }) {
  const [einwilligung, setEinwilligung] = useState(false);
  const [liste, setListe] = useState([]);
  const [laeuft, setLaeuft] = useState(false);

  const setze = (nr, aenderung) => setListe((l) => l.map((x) => (x.nr === nr ? { ...x, ...aenderung } : x)));

  const hochladen = async (dateien) => {
    const start = Date.now();
    const neu = dateien.map((datei, i) => ({ nr: start + i, datei, name: datei.name, status: 'wartet', anteil: 0, meldung: '' }));
    // Fertige und erneut versuchte Zeilen verschwinden, damit nichts doppelt steht
    setListe((l) => [...l.filter((x) => x.status !== 'fertig' && !dateien.includes(x.datei)), ...neu]);
    setLaeuft(true);
    for (const eintrag of neu) {
      try {
        setze(eintrag.nr, { status: 'verkleinert' });
        const blob = await verkleinere(eintrag.datei);
        setze(eintrag.nr, { status: 'laedt' });
        const foto = await ladeFotoHoch(albumId, blob, { name: dateiname(eintrag.datei), beschreibung: '' },
          (anteil) => setze(eintrag.nr, { anteil }));
        setze(eintrag.nr, { status: 'fertig', anteil: 1, datei: null });
        beiFoto(foto);
      } catch (e) {
        setze(eintrag.nr, { status: 'fehler', meldung: e.message });
      }
    }
    setLaeuft(false);
  };

  const gewaehlt = (e) => {
    const dateien = [...e.target.files];
    e.target.value = '';
    if (dateien.length) hochladen(dateien);
  };

  const nochmal = () => hochladen(liste.filter((x) => x.status === 'fehler' && x.datei).map((x) => x.datei));

  return (
    <section className="admin-upload" aria-label="Fotos hinzufügen">
      <label className="admin-einwilligung">
        <input type="checkbox" checked={einwilligung} onChange={(e) => setEinwilligung(e.target.checked)} />
        <span>Für alle erkennbaren Kinder auf diesen Fotos haben die Eltern zugestimmt.</span>
      </label>

      <label className={`btn btn-primary admin-waehlen ${!einwilligung || laeuft ? 'ist-gesperrt' : ''}`}>
        {laeuft ? 'Fotos werden hochgeladen …' : 'Fotos hinzufügen'}
        <input type="file" accept="image/*" multiple onChange={gewaehlt} disabled={!einwilligung || laeuft} className="sr-only" />
      </label>

      {liste.length > 0 && (
        <ul className="admin-warteschlange" aria-live="polite">
          {liste.map((x) => (
            <li key={x.nr} className={`ist-${x.status}`}>
              <span className="admin-dateiname">{x.name}</span>
              <progress max="1" value={x.status === 'laedt' ? x.anteil : x.status === 'fertig' ? 1 : 0} aria-label={`Fortschritt ${x.name}`} />
              <span>{x.status === 'fehler' ? x.meldung : STATUS[x.status]}</span>
            </li>
          ))}
        </ul>
      )}
      {!laeuft && liste.some((x) => x.status === 'fehler' && x.datei) && (
        <button type="button" className="btn btn-secondary" onClick={nochmal}>Fehlgeschlagene noch einmal versuchen</button>
      )}
    </section>
  );
}

export default FotoUpload;
