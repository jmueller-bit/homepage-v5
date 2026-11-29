import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppInhalt } from './App.jsx';

// Rendert eine Adresse zu HTML; wartet auf per React.lazy geladene Seiten (Suspense)
export async function render(url) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <AppInhalt />
      </StaticRouter>
    </StrictMode>
  );
  return new Response(prelude).text();
}
