import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from './planet.png';

const NavBar = () => {
  const { pathname } = useLocation();
  const isRocketsActive = pathname === '/' || pathname === '/rockets';

  return (
    <nav className="navBar">
      <Link to="/">
        <img src={logo} className="App-logo" alt="logo" />
      </Link>
      <h1>Space Travelers&apos; Hub</h1>
      <ul className="navMenu">
        <li>
          <NavLink
            to="/rockets"
            className={({ isActive }) => (isActive || isRocketsActive ? 'navItem active' : 'navItem')}
          >
            Rockets
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/missions"
            className={({ isActive }) => (isActive ? 'navItem active' : 'navItem')}
          >
            Missions
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/myprofile"
            className={({ isActive }) => (isActive
              ? 'navItem navItemMyProfile active'
              : 'navItem navItemMyProfile')}
          >
            My Profile
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
