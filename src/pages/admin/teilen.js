// Fotos über das Teilen-Menü des Handys weitergeben (z. B. an Instagram), ohne Server und ohne Meta-Zugang.

export const MAX_TEILEN = 10 // Instagram nimmt höchstens 10 Fotos pro Beitrag

// JPEG in Instagram-tauglicher Größe von Contentful holen
export async function ladeDateien(fotos) {
  return Promise.all(
    fotos.slice(0, MAX_TEILEN).map(async (f, i) => {
      const antwort = await fetch(`${f.url}?w=1440&fm=jpg&q=85`);
      if (!antwort.ok) throw new Error('Ein Foto konnte nicht geladen werden.');
      return new File([await antwort.blob()], `alz-foto-${i + 1}.jpg`, { type: 'image/jpeg' });
    })
  );
}

export const kannDateienTeilen = (dateien) => typeof navigator !== 'undefined' && !!navigator.canShare?.({ files: dateien });

// Muss direkt aus einem Tipp heraus laufen (sonst blockt der Browser das Teilen-Menü)
export async function teile(dateien) {
  try {
    await navigator.share({ files: dateien });
    return true;
  } catch (e) {
    if (e.name === 'AbortError') return false; // Menü geschlossen – kein Fehler
    throw new Error('Teilen hat nicht geklappt. Bitte noch einmal versuchen.');
  }
}

// Rückfall ohne Teilen-Menü (meist am Computer): Fotos herunterladen
export function herunterladen(dateien) {
  for (const datei of dateien) {
    const url = URL.createObjectURL(datei);
    const a = Object.assign(document.createElement('a'), { href: url, download: datei.name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
