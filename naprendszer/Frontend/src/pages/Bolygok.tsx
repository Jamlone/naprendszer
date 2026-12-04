import { useEffect, useState } from 'react';
import { Bolygo, Tipus } from '../types';

const API = 'http://localhost:3000/api';

export default function Bolygok() {
  const [bolygok, setBolygok] = useState<Bolygo[]>([]);
  const [tipusok, setTipusok] = useState<Tipus[]>([]);

  useEffect(() => {
    fetch(`${API}/bolygok`).then((r) => r.json()).then(setBolygok);
    fetch(`${API}/tipusok`).then((r) => r.json()).then(setTipusok);
  }, []);

  const tipusNeve = (id: number) => {
    const t = tipusok.find((x) => x.tipus_id === id);
    return t ? t.tipus_neve : '';
  };

  // TODO: a gomb megnyomására alert-ben jelenjen meg az utazási idő:
  // fold_tavolsag < 1  ->  "Kevesebb mint 1 nap"
  // egyébként          ->  "Több mint X nap kellene" (X = fold_tavolsag egész része)
  const utazas = (b: Bolygo) => {};

  return (
    <>
      <h2 className="mb-4 text-center">Égitestek listája</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4">
        {bolygok.map((b) => (
          <div className="col" key={b.bolygo_id}>
            <div className="card border-light mb-3">
              <div className="card-header bg-secondary">
                <span className="fw-bold">{b.neve}</span>
                <span className="float-end">{tipusNeve(b.tipus_id)}</span>
              </div>
              <div className="card-body">
                <p>Tömege: {b.tomeg}</p>
                <p>Egyenlítőnél sugara: {b.egyenlitori_sugar}</p>
                <p>Átlagtávolsága a naptól: {b.nap_tavolsag}</p>
                <p>Holdak száma: {b.holdak_szama}</p>
                <p>Távolsága a Földtől: {b.fold_tavolsag}</p>
                <p className="card-text">Legfontosabbak róla: {b.leiras}</p>
              </div>
              <img className="card-img-bottom p-2" alt={b.neve} src={b.url} />
              <div className="card-footer text-center">
                <button className="btn btn-outline-secondary" onClick={() => utazas(b)}>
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
