import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  ["Home", "home"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Experience & Education", "experience"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toSection = (id) => (pathname === "/" ? `#${id}` : `/#${id}`);
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link className="wordmark" to="/" onClick={() => setOpen(false)}>
          Vansh Mehta
          <span className="wordmark-dot">.</span>
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([label, id]) => (
            <a key={id} href={toSection(id)} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href={toSection("contact")}>
          Let's talk <span>↗</span>
        </a>
      </nav>
    </header>
  );
}
