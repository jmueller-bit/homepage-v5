import { useLocation } from 'react-router-dom';

// React 19 hebt <title>, <meta> und <link> automatisch in den <head>
const SITE = 'Astrid Lindgren Zentrum';
// Öffentliche Adresse für Canonical, og:url und Vorschaubild (beim Domain-Umzug hier ändern)
export const SITE_URL = 'https://alz5.thesolution.at';
const VORSCHAUBILD = `${SITE_URL}/images/opt/og-alz.jpg`;

function PageMeta({ title, description }) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} – ${SITE}` : `Astrid Lindgren Schule – Zentrum für ganzheitliches Lernen, Wien`;
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={VORSCHAUBILD} />
    </>
  );
}

export default PageMeta;
