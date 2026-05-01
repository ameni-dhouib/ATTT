"use client";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-inner">
        {/* Left: Text content */}
        <div className="hero-content">
          <h1 className="hero-title">Bienvenue sur l'ATTT</h1>
          <p className="hero-subtitle">
            N'attendez pas la dernière minute pour renouveler votre visite technique.
            Prenez rendez-vous en ligne dès aujourd'hui en quelques minutes seulement.
          </p>
          <Link href="/rdv/centre" className="cta-btn">
            Passer un RDV
          </Link>
        </div>

        {/* Right: Building image */}
        <div className="hero-image-wrapper">
          <div className="hero-image-frame">
            {/* Replace src with your actual image */}
            <img
              src="/building.jpg"
              alt="Centre de visite technique ATTT"
              className="hero-img"
              onError={(e) => {
                // Fallback placeholder if image not found
                (e.target as HTMLImageElement).style.display = "none";
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
              }}
            />
            {/* Placeholder shown if image missing */}
            <div className="img-placeholder hidden">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21"/>
              </svg>
              <p>Ajoutez building.jpg dans /public</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: calc(100vh - 68px);
          display: flex;
          align-items: center;
          padding: 3rem 2rem;
          background: #ffffff;
        }
        .hero-inner {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .hero-title {
          font-size: clamp(2.2rem, 4vw, 3.25rem);
          font-weight: 800;
          color: #5b21b6;
          line-height: 1.15;
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }
        .hero-subtitle {
          font-size: 1.05rem;
          font-weight: 600;
          color: #1e293b;
          line-height: 1.65;
          max-width: 520px;
          margin: 0;
        }
        .cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #7c3aed;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          text-decoration: none;
          width: fit-content;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(124,58,237,0.35);
        }
        .cta-btn:hover {
          background: #6d28d9;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(124,58,237,0.45);
        }
        .cta-btn:active {
          transform: translateY(0);
        }
        .hero-image-wrapper {
          display: flex;
          justify-content: center;
        }
        .hero-image-frame {
          border-radius: 16px;
          overflow: hidden;
          width: 100%;
          max-width: 580px;
          aspect-ratio: 4/3;
          background: #f1f5f9;
          position: relative;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }
        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .img-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          color: #94a3b8;
          font-size: 0.85rem;
          text-align: center;
          padding: 1rem;
        }
        .hidden { display: none; }
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .hero {
            min-height: auto;
            padding: 2.5rem 1.25rem;
          }
          .hero-image-wrapper {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
