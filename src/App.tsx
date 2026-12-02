import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { DecouvrirPage } from './pages/DecouvrirPage';
import { PratiquerPage } from './pages/PratiquerPage';
import { VivrePage } from './pages/VivrePage';
import { TemoignagesPage } from './pages/TemoignagesPage';
import { EtudierPage } from './pages/EtudierPage';
import { RencontrerPage } from './pages/RencontrerPage';
import { AProposPage } from './pages/AProposPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/decouvrir" element={<DecouvrirPage />} />
          <Route path="/pratiquer" element={<PratiquerPage />} />
          <Route path="/vivre" element={<VivrePage />} />
          <Route path="/temoignages" element={<TemoignagesPage />} />
          <Route path="/etudier" element={<EtudierPage />} />
          <Route path="/rencontrer" element={<RencontrerPage />} />
          <Route path="/a-propos" element={<AProposPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
