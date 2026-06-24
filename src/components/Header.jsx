import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/portfolio/nuzhat-logo-clean.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans">
      <header className="bg-[#1e1b3a] border-b border-[#7c3aed]/35 px-6 md:px-10 h-20 flex items-center justify-between gap-2">
        
        {/* Logo */}
        <Link to="/" aria-label="Nuzhat Rasheed home" className="min-w-[130px] pl-3">
          <LogoMark />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 items-center justify-center gap-5 lg:gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-[#8b3bd1] to-[#e040fb] text-white"
                  : "hover:text-white"
              }`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden min-w-[130px] justify-end pr-3 md:flex">
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full border border-transparent bg-[#cf3bea] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#e8e0ff]/85"
          >
            Connect
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1 focus:outline-none"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#9d8ec0] rounded transition-transform duration-300
              ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#9d8ec0] rounded transition-opacity duration-300
              ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#9d8ec0] rounded transition-transform duration-300
              ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1e1b3a] border-t border-[#7c3aed]/35 flex flex-col gap-5 px-6 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `rounded-full px-4 py-2 text-left text-base font-semibold transition-all duration-200 ${
                  isActive
                  ? "bg-gradient-to-r from-[#8b3bd1] to-[#e040fb] text-white"
                  : "text-[#9d8ec0] hover:bg-gradient-to-r hover:from-[#8b3bd1] hover:to-[#e040fb] hover:text-white"
              }`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-transparent bg-[#cf3bea] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#e8e0ff]/85"
          >
            Connect
          </Link>
        </div>
      )}
    </div>
  );
}

function LogoMark() {
  return (
    <span className="inline-flex h-[72px] w-[72px] items-center justify-start">
      <img src={logo} alt="Nuzhat Qureshi" className="h-[72px] w-[72px] object-contain" />
    </span>
  );
}
