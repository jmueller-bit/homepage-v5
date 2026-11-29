// Reine Hilfen für scripts/prerender.mjs (getestet in prerender-lib.test.mjs)

// Seiten mit eigener Route, die nicht in der Navigation stehen
export const SEITEN_OHNE_NAV = ['/sitemap']

// React stellt <title>/<meta>/<link> aus PageMeta an den Anfang des gerenderten HTML: in den <head> verschieben
const KOPF = /^(?:<(?:title|meta|link)\b[^>]*>(?:[^<]*<\/title>)?)+/

export function seiteEinsetzen(vorlage, gerendert) {
  const kopf = gerendert.match(KOPF)?.[0] ?? ''
  const koerper = gerendert.slice(kopf.length)
  // Nur diese Seite darf Titel und Beschreibung setzen; Vorgaben der Vorlage gehen dann raus
  let html = vorlage
  if (/<title>/.test(kopf)) html = html.replace(/<title>[^<]*<\/title>\s*/, '')
  return html
    .replace('</head>', `${kopf}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${koerper}</div>`)
}

export function sitemapXml(basis, routen) {
  const eintraege = routen.map((r) => `  <url><loc>${basis}${r === '/' ? '/' : r}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${eintraege}\n</urlset>\n`
}
