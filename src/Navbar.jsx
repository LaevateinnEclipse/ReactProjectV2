// src/components/Navbar.jsx
import { NavLink } from 'react-router-dom';
import { useTheme } from './ThemeContext';

const Navbar = () => {
  const { toggleTheme, theme } = useTheme();

  return (
    <nav className="navbar">
      
      <NavLink to="/products" className="nav-link">Товары</NavLink>
      <NavLink to="/cart" className="nav-link">Корзина</NavLink>
      <button className="nav-link" onClick={toggleTheme}>
        Сменить тему ({theme})
      </button>
    </nav>
  );
};

export default Navbar;
