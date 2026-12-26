import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
const Schule = lazy(() => import('./pages/Schule'));
const FuersEltern = lazy(() => import('./pages/FuersEltern'));
const ElternServices = lazy(() => import('./pages/ElternServices'));
const ElternOrganisatorisches = lazy(() => import('./pages/ElternOrganisatorisches'));
const ElternAnmeldung = lazy(() => import('./pages/ElternAnmeldung'));
const Schulleben = lazy(() => import('./pages/Schulleben'));
const UeberUns = lazy(() => import('./pages/UeberUns'));
const Team = lazy(() => import('./pages/Team'));
const Unterstuetzen = lazy(() => import('./pages/Unterstuetzen'));
const Karriere = lazy(() => import('./pages/Karriere'));
const Stellen = lazy(() => import('./pages/Stellen'));
const Initiativbewerbung = lazy(() =>
  import('./pages/Stellen').then((m) => ({ default: m.Initiativbewerbung }))
);
const Kontakt = lazy(() => import('./pages/Kontakt'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Termine = lazy(() => import('./pages/Termine'));
const Impressum = lazy(() => import('./pages/Impressum'));
const Datenschutz = lazy(() => import('./pages/Datenschutz'));
const Admin = lazy(() => import('./pages/admin/Admin'));
const AdminAlben = lazy(() => import('./pages/admin/Alben'));
const AdminAlbum = lazy(() => import('./pages/admin/Album'));
const AdminNeuigkeiten = lazy(() => import('./pages/admin/Neuigkeiten'));
const AdminBeitrag = lazy(() => import('./pages/admin/Beitrag'));
const AdminTermine = lazy(() => import('./pages/admin/Termine'));
const AdminLernmaterial = lazy(() => import('./pages/admin/Lernmaterial'));
const AdminTeam = lazy(() => import('./pages/admin/Team'));
const AdminZugaenge = lazy(() => import('./pages/admin/Zugaenge'));
const AdminStellen = lazy(() => import('./pages/admin/Stellen'));
const AdminProtokoll = lazy(() => import('./pages/admin/Protokoll'));
const AdminStatistik = lazy(() => import('./pages/admin/Statistik'));
const NichtGefunden = lazy(() => import('./pages/NichtGefunden'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const Philosophie = lazy(() => import('./pages/Philosophie'));
const Netzwerke = lazy(() => import('./pages/Netzwerke'));
const Verein = lazy(() => import('./pages/Verein'));
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

// Ohne Router: im Browser mit BrowserRouter (App), beim Vorrendern mit StaticRouter (src/prerender.jsx)
export function AppInhalt() {
  return (
      <div className="app">
        <Header />
        <main>
          <Suspense fallback={<div className="page-loading" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schule" element={<Schule />} />
            <Route path="/eltern/anmeldung" element={<ElternAnmeldung />} />
            <Route path="/eltern/services" element={<ElternServices />} />
            <Route path="/eltern/organisatorisches" element={<ElternOrganisatorisches />} />
            <Route path="/eltern" element={<FuersEltern />} />
            <Route path="/schulleben/*" element={<Schulleben />} />
            <Route path="/schulleben/galerie" element={<Navigate to="/galerie" replace />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/ueber-uns/team" element={<Team />} />
            <Route path="/ueber-uns/philosophie" element={<Philosophie />} />
            <Route path="/ueber-uns/netzwerke" element={<Netzwerke />} />
            <Route path="/ueber-uns/verein" element={<Verein />} />
            <Route path="/unterstuetzen" element={<Unterstuetzen />} />
            <Route path="/karriere/stellen" element={<Stellen />} />
            <Route path="/karriere/initiativ" element={<Initiativbewerbung />} />
            <Route path="/karriere" element={<Karriere />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/galerie" element={<Gallery />} />
            <Route path="/termine" element={<Termine />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/sitemap" element={<Sitemap />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/alben" element={<AdminAlben />} />
            <Route path="/admin/alben/:id" element={<AdminAlbum />} />
            <Route path="/admin/neuigkeiten" element={<AdminNeuigkeiten />} />
            <Route path="/admin/neuigkeiten/:id" element={<AdminBeitrag />} />
            <Route path="/admin/termine" element={<AdminTermine />} />
            <Route path="/admin/lernmaterial" element={<AdminLernmaterial />} />
            <Route path="/admin/team" element={<AdminTeam />} />
            <Route path="/admin/zugaenge" element={<AdminZugaenge />} />
            <Route path="/admin/stellen" element={<AdminStellen />} />
            <Route path="/admin/protokoll" element={<AdminProtokoll />} />
            <Route path="/admin/statistik" element={<AdminStatistik />} />
            <Route path="*" element={<NichtGefunden />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <MobileActionBar />
        <Analytics />
      </div>
  );
}

function App() {
  return (
    <Router>
      <AppInhalt />
    </Router>
  );
}

export default App;
