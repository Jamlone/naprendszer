import { useEffect } from 'react';
import useTorlesController from '../controller/useTorlesController.js';

export default function BolygoTorles() {
  const { id, setId, hiba, folyamatban, torles } = useTorlesController();

  useEffect(() => {
    document.title = 'Égitest törlése';
  }, []);

  return (
    <>
      <h2 className="mb-4 text-center">Égitest törlése</h2>
      <div className="row">
        <form className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12" onSubmit={torles}>
          {hiba && <div className="alert alert-danger">{hiba}</div>}
          <div className="mb-3">
            <label htmlFor="id" className="form-label">Az égitest ID</label>
            <textarea
              className="form-control"
              id="id"
              rows={1}
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>
          <div className="mb-3 text-center">
            <button type="submit" id="torol" className="btn btn-secondary px-5" disabled={folyamatban}>
              {folyamatban ? 'Törlés...' : 'Törlés'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
