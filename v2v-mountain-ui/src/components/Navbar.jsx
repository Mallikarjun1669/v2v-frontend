import { NavLink } from "react-router-dom";
import StatusPill from "./StatusPill";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbarInner">
        <div className="brand">
          <div className="brandName">V2V Communication</div>
          <div className="brandSub">Mountain terrains • SUMO • ML • V2V demo</div>
        </div>

        <div className="row">
          <StatusPill />
          <nav className="navLinks">
            <NavLink to="/" end className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              Home
            </NavLink>
            <NavLink to="/simulation" className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              Simulation
            </NavLink>
            <NavLink to="/prediction" className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              Prediction
            </NavLink>
            <NavLink to="/v2v" className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              V2V
            </NavLink>
            <NavLink to="/architecture" className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              Architecture
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}>
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}