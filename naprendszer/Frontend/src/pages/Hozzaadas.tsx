import { useEffect, useState, FormEvent } from 'react';
import { Tipus } from '../types';

const API = 'http://localhost:3000/api';

export default function Hozzaadas() {
  const [tipusok, setTipusok] = useState<Tipus[]>([]);

  // TODO: állapot az űrlap mezőinek (tipus_id, neve, tomeg, egyenlitori_sugar,
  //       holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url)

  useEffect(() => {
    fetch(`${API}/tipusok`).then((r) => r.json()).then(setTipusok);
  }, []);

  // TODO: ellenőrzés (név kötelező, típus kiválasztva, számok számok)
  // TODO: POST /api/ujbolygo, siker után navigálás a /bolygok oldalra
  const feltolt = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <h2 className="mb-4 text-center">Új égitest rögzítése</h2>
      <div className="row">
        <form className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12" onSubmit={feltolt}>
          <div className="mb-3">
            <label htmlFor="tipus_id" className="form-label">Égitest típusa</label>
            <select className="form-select" id="tipus_id">
              <option value="0">Kérem válasszon</option>
              {tipusok.map((t) => (
                <option key={t.tipus_id} value={t.tipus_id}>{t.tipus_neve}</option>
              ))}
            </select>
          </div>

          {/* TODO: a többi mező (név, tömeg, sugár, holdak száma, távolságok, leírás, kép url) */}

          <div className="mb-3 text-center">
            <button type="submit" className="btn btn-secondary px-5">Feltöltés</button>
          </div>
        </form>
      </div>
    </>
  );
}
