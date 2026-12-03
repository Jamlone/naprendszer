import { NavLink } from 'react-router-dom';

const MENU = [
  { to: '/', felirat: 'Kezdőoldal' },
  { to: '/bolygok', felirat: 'Égitestek' },
  { to: '/hozzaadas', felirat: 'Új égitest feltöltése' },
  { to: '/bolygotorles', felirat: 'Égitest törlése' }
];

export default function Menu() {
  return (
    <nav className="navbar navbar-expand navbar-light">
      <div className="container-fluid">
        <ul className="navbar-nav mx-auto flex-wrap justify-content-center">
          {MENU.map((m) => (
            <li className="nav-item" key={m.to}>
              {/* a NavLink az aktuális oldalnál automatikusan "active" osztályt ad */}
              <NavLink className="nav-link" to={m.to} end>
                {m.felirat}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
