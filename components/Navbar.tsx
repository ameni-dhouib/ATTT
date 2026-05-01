"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo + Brand */}
        <div className="navbar-brand">
          <div className="logo-box">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" />
              <circle cx="20" cy="20" r="10" stroke="white" strokeWidth="1.5" />
              <circle cx="20" cy="20" r="4" fill="white" />
            </svg>
          </div>
          <span className="brand-name">Agence Technique des Transport Terrestre</span>
        </div>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#" className="nav-link active">Accueil</a></li>
          <li><a href="#" className="nav-link">Actualités</a></li>
          <li><a href="#" className="nav-link">Services publique</a></li>
          <li><a href="#" className="nav-link">À propos</a></li>
          <li>
            <button className="user-btn" aria-label="Compte utilisateur">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="#">Accueil</a>
          <a href="#">Actualités</a>
          <a href="#">Services publique</a>
          <a href="#">À propos</a>
        </div>
      )}

      <style jsx>{`
        .navbar {
          background: #1a2a6c;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }
        .navbar-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }
        .logo-box {
          background: rgba(255,255,255,0.12);
          border: 1.5px solid rgba(255,255,255,0.3);
          border-radius: 8px;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .brand-name {
          color: white;
          font-size: 1rem;
          font-weight: 600;
          max-width: 260px;
          line-height: 1.3;
          font-family: 'Segoe UI', sans-serif;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-link {
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          padding: 0.5rem 0.9rem;
          border-radius: 6px;
          font-size: 0.95rem;
          font-weight: 500;
          transition: background 0.2s, color 0.2s;
        }
        .nav-link:hover, .nav-link.active {
          color: white;
          background: rgba(255,255,255,0.12);
        }
        .user-btn {
          background: rgba(255,255,255,0.1);
          border: 1.5px solid rgba(255,255,255,0.25);
          color: white;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 0.5rem;
          transition: background 0.2s;
        }
        .user-btn:hover { background: rgba(255,255,255,0.2); }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: white;
          border-radius: 2px;
        }
        .mobile-menu {
          background: #1a2a6c;
          padding: 0.75rem 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .mobile-menu a {
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          padding: 0.5rem 0;
          font-size: 1rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .brand-name { font-size: 0.82rem; max-width: 180px; }
        }
      `}</style>
    </nav>
  );
}
