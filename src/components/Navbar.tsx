import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active-nav' : ''}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active-nav' : ''}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-nav' : ''}>Contact</NavLink>
    </nav>
  );
}

export default Navbar;
