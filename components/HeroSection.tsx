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
          <div className="cta-wrapper">
            <Link href="/rdv/centre">
              <button className="cta-btn">Passer un RDV</button>
            </Link>
          </div>
        </div>

        {/* Right: Building image */}
        <div className="hero-image-wrapper">
          <div className="hero-image-frame">
            <Image
              src="/images/image.png"
              alt="Centre de visite technique ATTT"
              fill
              className="hero-img"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: auto;
          display: flex;
          align-items: center;
          padding: 1.5rem 2rem 2rem;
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
          gap: 1.2rem;
          align-self: center;
          text-align: center;
        }
        .hero-title {
          font-size: clamp(1.85rem, 3.2vw, 2.7rem);
          font-weight: 800;
          background: linear-gradient(90deg, #4158ff 0%, #8a3df5 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          line-height: 1.15;
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }
        .hero-subtitle {
          font-size: 0.92rem;
          font-weight: 500;
          color: #1e293b;
          line-height: 1.55;
          max-width: 520px;
          margin: 0;
          align-self: center;
        }
        .cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(90deg, #3f62ff 0%, #9a3df4 100%);
          color: white;
          font-size: 0.92rem;
          font-weight: 600;
          padding: 0.72rem 1.5rem;
          border-radius: 50px;
          text-decoration: none;
          width: fit-content;
          transition: filter 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 5px 16px rgba(86, 68, 244, 0.35);
          border: none;
          cursor: pointer;
        }
        .cta-btn:hover {
          filter: brightness(0.96);
          transform: translateY(-2px);
          box-shadow: 0 7px 22px rgba(86, 68, 244, 0.45);
        }
        .cta-btn:active {
          transform: translateY(0);
        }
        .cta-wrapper {
          display: flex;
          justify-content: center;
          width: 100%;
        }
        .hero-image-wrapper {
          display: flex;
          justify-content: center;
          align-self: center;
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
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hero-logo-wrap { margin-bottom: 0.75rem; }
        .hero-logo { border-radius: 8px; display: block; }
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
