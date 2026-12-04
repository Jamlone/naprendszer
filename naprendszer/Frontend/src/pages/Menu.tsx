import { NavLink } from 'react-router-dom';

export default function Menu() {
  return (
    <nav className="navbar navbar-expand navbar-light">
      <ul className="navbar-nav mx-auto">
        <li className="nav-item"><NavLink className="nav-link" to="/">Kezdőoldal</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/bolygok">Égitestek</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/hozzaadas">Új égitest feltöltése</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/bolygotorles">Égitest törlése</NavLink></li>
      </ul>
    </nav>
  );
}
