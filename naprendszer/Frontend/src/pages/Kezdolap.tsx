import { useNavigate } from 'react-router-dom';

export default function Kezdolap() {
  const navigate = useNavigate();

  return (
    <div className="start w-100">
      <h1 className="pt-2 pt-lg-5">A naprendszer bolygói</h1>
      <div className="row">
        <div className="col-12 col-sm-6 text-center">
          <button className="btn btn-secondary" onClick={() => navigate('/bolygotorles')}>
            Égitest törlése
          </button>
        </div>
        <div className="col-12 col-sm-6 text-center">
          <button className="btn btn-secondary" onClick={() => navigate('/hozzaadas')}>
            Új égitest rögzítése
          </button>
        </div>
      </div>
    </div>
  );
}
