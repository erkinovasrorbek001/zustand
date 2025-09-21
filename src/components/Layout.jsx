// src/components/Layout.jsx
import { Outlet, NavLink } from "react-router-dom";
import './Layoute.css'; // 👈 CSS faylni chaqirish

const Layout = () => {
  return (
    <div className="layout">
      <nav className="navbar">
        <NavLink
          to="/"
          end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Home
        </NavLink>
        <NavLink
          to="/Card"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Card
        </NavLink>
        <NavLink
          to="/Favorite"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Favorite
        </NavLink>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
