import { Routes, Route } from 'react-router-dom';
import { CountryProvider, useCountryHub } from './context/CountryContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HubHome from './pages/HubHome.jsx';
import ExploreCountries from './pages/ExploreCountries.jsx';
import CountryDetails from './pages/CountryDetails.jsx';
import CountryQuiz from './pages/CountryQuiz.jsx';
import TravelGuide from './pages/TravelGuide.jsx';
import SavedCountries from './pages/SavedCountries.jsx';
import NotFound from './pages/NotFound.jsx';
import './App.css';

function Shell() {
  const { toast } = useCountryHub();

  return (
    <div className="app-shell">
      <Navbar />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}

      <main className="main-container">
        <Routes>
          <Route path="/" element={<HubHome />} />
          <Route path="/explore" element={<ExploreCountries />} />
          <Route path="/country/:code" element={<CountryDetails />} />
          <Route path="/quiz" element={<CountryQuiz />} />
          <Route path="/travel-guide" element={<TravelGuide />} />
          <Route path="/saved" element={<SavedCountries />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CountryProvider>
      <Shell />
    </CountryProvider>
  );
}