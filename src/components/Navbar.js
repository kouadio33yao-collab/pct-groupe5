"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ["accueil", "presentation", "equipe", "blog", "resultats"];
      for (const id of sections.slice().reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#accueil", label: "Accueil", id: "accueil" },
    { href: "#presentation", label: "Projet", id: "presentation" },
    { href: "#equipe", label: "Équipe", id: "equipe" },
    { href: "#blog", label: "Blog", id: "blog" },
    { href: "#resultats", label: "Résultats", id: "resultats" },
  ];

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.5)" : "none" }}>
      <div className="container navbar-inner">
        <a href="#accueil" className="navbar-logo">
          <div className="logo-icon">G5</div>
          <div className="logo-text">
            <span className="logo-title">PCT Groupe 5</span>
            <span className="logo-sub">UVCI · 2025–2026</span>
          </div>
        </a>
        <ul className="navbar-links">
          {links.map((l) => (
            <li key={l.id}>
              <a href={l.href} className={active === l.id ? "active" : ""}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#resultats" className="navbar-cta" id="nav-cta">
              📄 Livrables
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
