import { Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu.tsx';
import Kezdolap from './pages/Kezdolap.tsx';
import Bolygok from './pages/Bolygok.tsx';
import Hozzaadas from './pages/Hozzaadas.tsx';
import Torles from './pages/Torles.tsx';

export default function App() {
  return (
    <div className="container">
      <Menu />
      <Routes>
        <Route path="/" element={<Kezdolap />} />
        <Route path="/bolygok" element={<Bolygok />} />
        <Route path="/hozzaadas" element={<Hozzaadas />} />
        <Route path="/bolygotorles" element={<Torles />} />
      </Routes>
    </div>
  );
}
