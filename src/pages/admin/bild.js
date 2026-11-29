// Verkleinert ein Handyfoto im Browser auf höchstens 2400 px (lange Seite) als JPEG.
// Spart Datenvolumen und bleibt unter Vercels Grenze von 4,5 MB je Anfrage.
const MAX_SEITE = 2400;
const QUALITAET = 0.85;

export async function verkleinere(datei) {
  let bild;
  try {
    bild = await createImageBitmap(datei, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`„${datei.name}“ kann dieser Browser nicht öffnen. Bitte als JPEG speichern oder am Handy hochladen.`);
  }
  const faktor = Math.min(1, MAX_SEITE / Math.max(bild.width, bild.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bild.width * faktor);
  canvas.height = Math.round(bild.height * faktor);
  canvas.getContext('2d').drawImage(bild, 0, 0, canvas.width, canvas.height);
  bild.close();
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/jpeg', QUALITAET));
  if (!blob) throw new Error(`„${datei.name}“ konnte nicht verkleinert werden.`);
  return blob;
}

export const dateiname = (datei) => datei.name.replace(/\.[^.]+$/, '') || 'foto';
