"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import { regions, type Ville } from "@/data/centres";

export default function ChoixCentrePage() {
  const router = useRouter();
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [expandedVille, setExpandedVille] = useState<string | null>(null);
  const [selectedCentre, setSelectedCentre] = useState<string | null>(null);

  // Filter villes based on selected regions (show all if none selected)
  const filteredVilles: { ville: Ville; regionNom: string }[] = regions
    .filter((r) => selectedRegions.length === 0 || selectedRegions.includes(r.id))
    .flatMap((r) => r.villes.map((v) => ({ ville: v, regionNom: r.nom })));

  const toggleRegion = (id: string) => {
    setSelectedRegions((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
    setExpandedVille(null);
    setSelectedCentre(null);
  };

  const toggleVille = (id: string) => {
    setExpandedVille((prev) => (prev === id ? null : id));
    setSelectedCentre(null);
  };

  const handleSelectCentre = (centreId: string) => {
    setSelectedCentre(centreId);
  };

  const handleContinue = () => {
    if (selectedCentre) {
      router.push(`/rdv/date?centre=${selectedCentre}`);
    }
  };

  return (
    <main>
      <Navbar />
      <Breadcrumb currentStep={1} />

      <div className="page-body">
        <div className="panel-grid">

          {/* Left: Region selector */}
          <section className="panel">
            <h2 className="panel-title">Sélectionner une région</h2>
            <ul className="region-list">
              {regions.map((region) => (
                <li key={region.id} className="region-item">
                  <div className="region-avatar">{region.lettre}</div>
                  <span className="region-name">{region.nom}</span>
                  <input
                    type="checkbox"
                    className="region-checkbox"
                    checked={selectedRegions.includes(region.id)}
                    onChange={() => toggleRegion(region.id)}
                    aria-label={`Sélectionner ${region.nom}`}
                  />
                </li>
              ))}
            </ul>
          </section>

          {/* Right: Centre selector */}
          <section className="panel">
            <h2 className="panel-title">Choisir un centre</h2>
            <div className="centre-card">
              {filteredVilles.length === 0 ? (
                <p className="empty-msg">Aucune ville disponible.</p>
              ) : (
                <ul className="ville-list">
                  {filteredVilles.map(({ ville }) => (
                    <li key={ville.id} className="ville-item">
                      <button
                        className={`ville-btn ${expandedVille === ville.id ? "expanded" : ""}`}
                        onClick={() => toggleVille(ville.id)}
                      >
                        <span className="ville-icon">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 8v4l3 3" strokeLinecap="round"/>
                          </svg>
                        </span>
                        <span className="ville-name">{ville.nom}</span>
                        <svg className={`chevron ${expandedVille === ville.id ? "open" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>

                      {/* Sub-centres */}
                      {expandedVille === ville.id && ville.sous && (
                        <ul className="sous-list">
                          {ville.sous.map((s) => (
                            <li key={s.id}>
                              <button
                                className={`sous-btn ${selectedCentre === s.id ? "selected" : ""}`}
                                onClick={() => handleSelectCentre(s.id)}
                              >
                                {s.nom}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        {/* Continue button */}
        {selectedCentre && (
          <div className="continue-bar">
            <button className="continue-btn" onClick={handleContinue}>
              Continuer →
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .page-body {
          max-width: 1280px;
          margin: 0 auto;
          padding: 2.5rem 2rem;
        }
        .panel-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        .panel-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #1a2a6c;
          margin-bottom: 2rem;
        }

        /* Region list */
        .region-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .region-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .region-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #6b80c4;
          color: white;
          font-weight: 700;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .region-name {
          flex: 1;
          font-size: 1rem;
          color: #1e293b;
          font-weight: 500;
        }
        .region-checkbox {
          width: 20px;
          height: 20px;
          accent-color: #1a2a6c;
          cursor: pointer;
          border-radius: 4px;
        }

        /* Centre card */
        .centre-card {
          background: #f4f5fb;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .empty-msg {
          padding: 2rem;
          text-align: center;
          color: #94a3b8;
          font-size: 0.9rem;
        }
        .ville-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .ville-item {
          border-bottom: 1px solid #e2e5f0;
        }
        .ville-item:last-child {
          border-bottom: none;
        }
        .ville-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.9rem 1.25rem;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          color: #1e293b;
          font-size: 0.97rem;
          font-weight: 500;
          transition: background 0.15s;
        }
        .ville-btn:hover { background: #eaecf7; }
        .ville-btn.expanded { background: #eaecf7; }
        .ville-icon { color: #6b80c4; flex-shrink: 0; }
        .ville-name { flex: 1; }
        .chevron {
          color: #94a3b8;
          transition: transform 0.2s;
          flex-shrink: 0;
        }
        .chevron.open { transform: rotate(90deg); }

        /* Sub-centres */
        .sous-list {
          list-style: none;
          margin: 0;
          padding: 0;
          background: #fff;
          border-top: 1px solid #e2e5f0;
        }
        .sous-btn {
          width: 100%;
          padding: 0.75rem 1.25rem 0.75rem 3rem;
          background: none;
          border: none;
          border-bottom: 1px solid #f0f2f8;
          cursor: pointer;
          text-align: left;
          font-size: 0.93rem;
          color: #334155;
          transition: background 0.15s, color 0.15s;
          font-weight: 400;
        }
        .sous-btn:last-child { border-bottom: none; }
        .sous-btn:hover { background: #f0f2ff; color: #1a2a6c; }
        .sous-btn.selected {
          background: #1a2a6c;
          color: white;
          font-weight: 600;
        }

        /* Continue */
        .continue-bar {
          margin-top: 2.5rem;
          display: flex;
          justify-content: flex-end;
        }
        .continue-btn {
          background: #7c3aed;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          padding: 0.85rem 2.5rem;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(124,58,237,0.35);
          transition: background 0.2s, transform 0.15s;
        }
        .continue-btn:hover {
          background: #6d28d9;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .panel-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </main>
  );
}
