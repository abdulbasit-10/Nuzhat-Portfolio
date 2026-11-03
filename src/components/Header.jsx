import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import logo from "../assets/portfolio/nuzhat-logo-clean.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
];

const whatsappHref = "https://wa.me/971555832686";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans fixed top-0 left-0 z-50 w-full bg-[#140730] backdrop-blur-md">
 <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#6c2bff1a] to-[#ff2e9f1a]" />
  <header className="relative mx-auto flex h-[88px] w-full max-w-[1430px] items-center justify-between gap-[10px] px-6 py-[10px] md:px-10 xl:px-[120px] ">
  {/* Logo */}
  <Link to="/" aria-label="Nuzhat Rasheed home">
    <LogoMark />
  </Link>

  {/* Desktop Nav (large screens only) */}
  <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex lg:gap-4">
    {navLinks.map((link) => (
      <NavLink
        key={link.path}
        to={link.path}
        className={({ isActive }) =>
          `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            isActive ? "btn from-[#8b3bd1] to-[#e040fb] text-white" : "hover:text-white"
          }`
        }
      >
        {link.label}
      </NavLink>
    ))}
  </nav>

  {/* WhatsApp (large screens only) */}
  <div className="hidden min-w-[130px] justify-end pr-3 lg:flex">
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact on WhatsApp"
      className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-[#6C2BFFB2] to-[#FF2E9FCC] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#e8e0ff]/85"
    >
      WhatsApp{" "}
      <span className="ml-2">
        <WhatsAppIcon />
      </span>
    </a>
  </div>

  {/* Hamburger Button (mobile + tablet) */}
  <button
    className="flex cursor-pointer flex-col gap-1.5 p-1 focus:outline-none lg:hidden"
    onClick={() => setMenuOpen((o) => !o)}
    aria-label="Toggle menu"
    aria-expanded={menuOpen}
  >
    <span
      className={`block h-0.5 w-6 rounded bg-brand-gradient transition-transform duration-300 ${
        menuOpen ? "translate-y-2 rotate-45" : ""
      }`}
    />
    <span
      className={`block h-0.5 w-6 rounded bg-brand-gradient transition-opacity duration-300 ${
        menuOpen ? "opacity-0" : ""
      }`}
    />
    <span
      className={`block h-0.5 w-6 rounded bg-brand-gradient transition-transform duration-300 ${
        menuOpen ? "-translate-y-2 -rotate-45" : ""
      }`}
    />
  </button>
</header>

      {/* Mobile Menu */}
      <AnimatePresence>
      {menuOpen && (
        <Motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          className="lg:hidden overflow-hidden bg-[#1e1b3a] border-t border-[#7c3aed]/35 flex flex-col gap-5 px-6 py-4"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `rounded-full px-4 py-2 text-left text-base font-semibold transition-all duration-200 ${
                  isActive
                  ? "inline-flex w-fit items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#8b3bd1] to-[#e040fb] px-6 py-2 text-white"
                  : "text-[#9d8ec0] hover:bg-gradient-to-r hover:from-[#8b3bd1] hover:to-[#e040fb] hover:text-white"
              }`}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            aria-label="Contact on WhatsApp"
            className="inline-flex h-11 w-40 items-center justify-center gap-2 rounded-full border border-transparent bg-[#cf3bea] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#e8e0ff]/85"
          >
            WhatsApp <span><WhatsAppIcon /></span>
          </a>
        </Motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.5 0 .16 5.34.16 11.92c0 2.1.55 4.16 1.6 5.97L.06 24l6.25-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.48-8.42Zm-8.44 18.34h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.71.98.99-3.62-.24-.37a9.88 9.88 0 0 1-1.52-5.3c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c-.01 5.46-4.45 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47a8.94 8.94 0 0 1-1.65-2.05c-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function LogoMark() {
  return (
    <span className="inline-flex h-[72px] w-[72px] items-center justify-start">
      <img src={logo} alt="Nuzhat Qureshi" className="h-[72px] w-[72px] object-contain" />
    </span>
  );
}
