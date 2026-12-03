import { Outlet } from 'react-router-dom';
import Menu from './Menu.jsx';

export default function Elrendezes() {
  return (
    <div className="container">
      <Menu />
      <Outlet />
    </div>
  );
}
