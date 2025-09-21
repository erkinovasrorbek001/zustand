import React from 'react';
import { NavLink } from "react-router-dom";
import './Header.css'; // 👈 optional CSS agar styling qilmoqchi bo‘lsangiz

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/favorite"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Favorite
        </NavLink>
        <NavLink
          to="/card"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Card
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
