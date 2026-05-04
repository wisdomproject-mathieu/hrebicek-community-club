import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Workshops from './pages/Workshops';
import Calendar from './pages/Calendar';
import PastEvents from './pages/PastEvents';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workshopy" element={<Workshops />} />
          <Route path="/kalendar-akci" element={<Calendar />} />
          <Route path="/probehle-akce" element={<PastEvents />} />
          <Route path="/o-klubu" element={<About />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
