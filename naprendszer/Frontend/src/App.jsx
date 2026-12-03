import { Routes, Route, Navigate } from 'react-router-dom';
import Elrendezes from './view/Elrendezes.jsx';
import Kezdolap from './view/Kezdolap.jsx';
import Bolygok from './view/Bolygok.jsx';
import Hozzaadas from './view/Hozzaadas.jsx';
import BolygoTorles from './view/BolygoTorles.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Elrendezes />}>
        <Route path="/" element={<Kezdolap />} />
        <Route path="/bolygok" element={<Bolygok />} />
        <Route path="/hozzaadas" element={<Hozzaadas />} />
        <Route path="/bolygotorles" element={<BolygoTorles />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
