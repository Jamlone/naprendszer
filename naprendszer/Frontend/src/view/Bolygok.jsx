import { useEffect } from 'react';
import useBolygokController, { szamKiir } from '../controller/useBolygokController.js';

export default function Bolygok() {
  const { bolygok, betolt, hiba, tipusNeve, utazas } = useBolygokController();

  useEffect(() => {
    document.title = 'Égitestek a naprendszerben';
  }, []);

  return (
    <>
      <h2 className="mb-4 text-center">Égitestek listája</h2>

      {betolt && <div className="alert alert-info text-center">Adatok betöltése...</div>}
      {hiba && <div className="alert alert-danger text-center">Hiba: {hiba}</div>}
      {!betolt && !hiba && bolygok.length === 0 && (
        <div className="alert alert-warning text-center">Nincs megjeleníthető égitest.</div>
      )}

      {/* sm alatt 1, md-nél 2, egyébként 4 hasáb */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4">
        {bolygok.map((b) => (
          <div className="col" key={b.bolygo_id}>
            <div className="card border-light mb-3">
              <div className="card-header bg-secondary">
                <span className="fw-bold">{b.neve}</span>
                <span className="float-end">{tipusNeve(b.tipus_id)}</span>
              </div>
              <div className="card-body">
                <p>Tömege: {szamKiir(b.tomeg)}</p>
                <p>Egyenlítőnél sugara: {szamKiir(b.egyenlitori_sugar)}</p>
                <p>Átlagtávolsága a naptól: {szamKiir(b.nap_tavolsag)}</p>
                <p>Holdak száma: {b.holdak_szama}</p>
                <p>Távolsága a Földtől: {szamKiir(b.fold_tavolsag)}</p>
                <p className="card-text">Legfontosabbak róla: {b.leiras}</p>
              </div>
              {b.url && <img className="card-img-bottom p-2" alt={b.neve} src={b.url} />}
              <div className="card-footer text-center">
                <button className="btn btn-outline-secondary px-4" onClick={() => utazas(b)}>
                  Az odautazáshoz szükséges idő
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
