import { useEffect } from 'react';
import useHozzaadasController from '../controller/useHozzaadasController.js';

export default function Hozzaadas() {
  const { urlap, tipusok, hiba, kuldes, valtozas, feltolt } = useHozzaadasController();

  useEffect(() => {
    document.title = 'Új égitest rögzítése';
  }, []);

  const szoveg = (nev, felirat, sorok = 1, extra = {}) => (
    <div className="mb-3">
      <label htmlFor={nev} className="form-label">{felirat}</label>
      <textarea
        className="form-control"
        id={nev}
        name={nev}
        rows={sorok}
        value={urlap[nev]}
        onChange={valtozas}
        {...extra}
      />
    </div>
  );

  return (
    <>
      <h2 className="mb-4 text-center">Új égitest rögzítése</h2>
      <div className="row">
        <form
          className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12"
          onSubmit={feltolt}
          noValidate
        >
          {hiba && <div className="alert alert-danger">{hiba}</div>}

          <div className="mb-3">
            <label htmlFor="tipus_id" className="form-label">Égitest típusa</label>
            <select
              className="form-select"
              id="tipus_id"
              name="tipus_id"
              value={urlap.tipus_id}
              onChange={valtozas}
            >
              <option value="0">Kérem válasszon</option>
              {tipusok.map((t) => (
                <option key={t.tipus_id} value={t.tipus_id}>{t.tipus_neve}</option>
              ))}
            </select>
          </div>

          {szoveg('neve', 'Az égitest neve:')}
          {szoveg('tomeg', 'Tömege:')}
          {szoveg('egyenlitori_sugar', 'Sugara az egyenlítőnél')}
          {szoveg('holdak_szama', 'Holdak száma', 1, { placeholder: '0' })}
          {szoveg('nap_tavolsag', 'Távolság a Naptól')}
          {szoveg('fold_tavolsag', 'Távolság a földtől')}
          {szoveg('leiras', 'Főbb tudnivaló az égitestről', 3)}

          <div className="mb-3">
            <label htmlFor="url" className="form-label">A bolygóról készült fénykép linkje</label>
            <input
              type="url"
              className="form-control"
              id="url"
              name="url"
              value={urlap.url}
              onChange={valtozas}
              placeholder="https://..."
            />
          </div>

          <div className="mb-3 text-center">
            <button type="submit" className="btn btn-secondary px-5" disabled={kuldes}>
              {kuldes ? 'Küldés...' : 'Feltöltés'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
