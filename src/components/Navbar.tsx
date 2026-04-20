import { NavLink } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active-nav' : ''}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active-nav' : ''}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-nav' : ''}>Contact</NavLink>
      <ThemeSwitcher />
    </nav>
  );
}

export default Navbar;
