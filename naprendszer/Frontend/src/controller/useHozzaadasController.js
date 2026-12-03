import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bolygoFelvesz, tipusokLekerdez } from '../model/api.js';

const URES = {
  tipus_id: '0',
  neve: '',
  tomeg: '',
  egyenlitori_sugar: '',
  holdak_szama: '',
  nap_tavolsag: '',
  fold_tavolsag: '',
  leiras: '',
  url: ''
};

// "0,0021" és "0.0021" is elfogadott
const szam = (s) => (String(s).trim() === '' ? NaN : Number(String(s).trim().replace(',', '.')));

export default function useHozzaadasController() {
  const navigate = useNavigate();
  const [urlap, setUrlap] = useState(URES);
  const [tipusok, setTipusok] = useState([]);
  const [hiba, setHiba] = useState('');
  const [kuldes, setKuldes] = useState(false);

  useEffect(() => {
    tipusokLekerdez()
      .then(setTipusok)
      .catch((e) => setHiba(e.message));
  }, []);

  const valtozas = (e) => setUrlap((u) => ({ ...u, [e.target.name]: e.target.value }));

  const feltolt = async (e) => {
    e.preventDefault();
    setHiba('');

    if (!urlap.neve.trim()) return setHiba('A név megadása kötelező!');
    if (urlap.tipus_id === '0') return setHiba('Kérem válasszon égitest típust!');

    const tomeg = szam(urlap.tomeg);
    const sugar = szam(urlap.egyenlitori_sugar);
    const hold = szam(urlap.holdak_szama);
    const nap = szam(urlap.nap_tavolsag);
    const fold = szam(urlap.fold_tavolsag);
    if ([tomeg, sugar, hold, nap, fold].some(Number.isNaN)) {
      return setHiba('A tömeg, sugár, holdak száma és a távolságok megadása számként kötelező!');
    }
    if (!Number.isInteger(hold) || hold < 0) {
      return setHiba('A holdak száma nemnegatív egész szám legyen!');
    }

    setKuldes(true);
    try {
      await bolygoFelvesz({
        neve: urlap.neve.trim(),
        tipus_id: Number(urlap.tipus_id),
        tomeg,
        egyenlitori_sugar: sugar,
        holdak_szama: hold,
        nap_tavolsag: nap,
        fold_tavolsag: fold,
        leiras: urlap.leiras.trim(),
        url: urlap.url.trim()
      });
      navigate('/bolygok');
    } catch (err) {
      setHiba(err.message);
    } finally {
      setKuldes(false);
    }
  };

  return { urlap, tipusok, hiba, kuldes, valtozas, feltolt };
}
