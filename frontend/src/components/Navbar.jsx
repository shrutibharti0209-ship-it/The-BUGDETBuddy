import React from 'react';
import './Navbar.css';
import logo from '../assets/logo-icon.png';
import search_icon_light from '../assets/search-w.png';
import search_icon_dark from '../assets/search-b.png';
import toggle_light from '../assets/night.png';
import toggle_dark from '../assets/day.png';
import logout_button from '../assets/logout-icon.png';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ theme, setTheme }) => {
  const navigate = useNavigate();

  const toggle_mode = () => {
    theme === 'light' ? setTheme('dark') : setTheme('light');
  };

  const handleLogout = () => {
    toast("You've logged out");
    setTimeout(() => {
      // Optional: clear auth/session data
      // localStorage.clear();
      navigate('/');
    }, 1000); // 1 sec delay to let toast show
  };

  return (
    <>
      <div className="navbar">
        <img src={logo} alt="Logo" className="logo" />
        <h3 style={{ fontFamily: 'cursive' }}>TBB</h3>

        <ul className="nav-links">
          <li>
            <Link to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
              Dashboard
              <h6>track of your expenses</h6>
            </Link>
          </li>
        </ul>

        <div className="search-box">
          <input type="text" placeholder="Search" />
          <img src={theme === 'light' ? search_icon_light : search_icon_dark} alt="Search Icon" />
        </div>

        <img
          onClick={toggle_mode}
          src={theme === 'light' ? toggle_light : toggle_dark}
          alt="Toggle Theme"
          className="toggle-icon"
        />

        <div className="logouts">
          <div>
            <img
              src={logout_button}
              alt="Logout"
              className="logout"
              onClick={handleLogout}
              style={{ cursor: 'pointer' }}
            />
          </div>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
