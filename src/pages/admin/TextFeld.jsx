import { useRef } from 'react';

// Textfeld mit zwei Knöpfen: **fett** und [Link](https://…). Mehr Formatierung gibt es bewusst nicht.
function TextFeld({ id, value, onChange, ...rest }) {
  const feld = useRef(null);

  const einsetzen = (vorher, nachher, platzhalter) => {
    const el = feld.current;
    const { selectionStart: a, selectionEnd: b } = el;
    const markiert = value.slice(a, b) || platzhalter;
    const neu = value.slice(0, a) + vorher + markiert + nachher + value.slice(b);
    onChange({ target: { value: neu } });
    // Markierung auf den eingesetzten Text legen, damit man direkt weiterschreiben kann
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + vorher.length, a + vorher.length + markiert.length);
    });
  };

  const fett = () => einsetzen('**', '**', 'fetter Text');
  const link = () => {
    const adresse = window.prompt('Adresse des Links (beginnt mit https://):', 'https://');
    if (!adresse) return;
    if (!/^(https?:\/\/|mailto:)\S+$/.test(adresse.trim())) {
      window.alert('Bitte eine vollständige Adresse eingeben, z. B. https://www.beispiel.at');
      return;
    }
    einsetzen('[', `](${adresse.trim()})`, 'Linktext');
  };

  return (
    <div className="admin-textfeld">
      <div className="admin-werkzeuge" role="toolbar" aria-label="Formatierung" aria-controls={id}>
        <button type="button" onClick={fett}><strong>F</strong> Fett</button>
        <button type="button" onClick={link}>Link</button>
      </div>
      <textarea id={id} ref={feld} value={value} onChange={onChange} {...rest} />
      <p className="admin-hinweis">Text markieren und „Fett“ oder „Link“ wählen. Im Text erscheint das als **fett** und [Linktext](Adresse).</p>
    </div>
  );
}

export default TextFeld;
