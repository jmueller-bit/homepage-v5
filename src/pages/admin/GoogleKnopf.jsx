import { useEffect, useRef } from 'react';

const SKRIPT = 'https://accounts.google.com/gsi/client';
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function ladeSkript() {
  const vorhanden = document.querySelector(`script[src="${SKRIPT}"]`);
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((ok, fehler) => {
    const s = vorhanden || Object.assign(document.createElement('script'), { src: SKRIPT, async: true });
    s.addEventListener('load', () => ok());
    s.addEventListener('error', () => fehler(new Error('Google-Anmeldung konnte nicht geladen werden.')));
    if (!vorhanden) document.head.appendChild(s);
  });
}

// „Mit Google anmelden“ – Google lädt erst, wenn jemand /admin öffnet
function GoogleKnopf({ beiToken, beiFehler }) {
  const ziel = useRef(null);

  useEffect(() => {
    if (!CLIENT_ID) {
      beiFehler('Google-Anmeldung ist noch nicht eingerichtet (VITE_GOOGLE_CLIENT_ID fehlt).');
      return;
    }
    let aktiv = true;
    ladeSkript()
      .then(() => {
        if (!aktiv || !ziel.current) return;
        window.google.accounts.id.initialize({ client_id: CLIENT_ID, callback: (r) => beiToken(r.credential) });
        window.google.accounts.id.renderButton(ziel.current, { theme: 'outline', size: 'large', text: 'signin_with', locale: 'de' });
      })
      .catch((e) => aktiv && beiFehler(e.message));
    return () => { aktiv = false; };
  }, [beiToken, beiFehler]);

  return <div ref={ziel} className="admin-google" />;
}

export default GoogleKnopf;
