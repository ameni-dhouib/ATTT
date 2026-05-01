"use client";

const steps = [
  { label: "Accueil", href: "/" },
  { label: "Choix du centre", href: "/rdv/centre" },
  { label: "Choix du date", href: "/rdv/date" },
  { label: "Formulaire de réservation", href: "/rdv/formulaire" },
  { label: "Reçu de réservation", href: "/rdv/recu" },
];

interface BreadcrumbProps {
  currentStep: number; // 0-based index
}

export default function Breadcrumb({ currentStep }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb-nav">
      <div className="breadcrumb-inner">
        <button className="back-btn" onClick={() => window.history.back()}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <ol className="crumbs">
          {steps.map((step, i) => (
            <li key={step.label} className="crumb-item">
              {i > 0 && <span className="separator">/</span>}
              <span className={`crumb ${i === currentStep ? "active" : i < currentStep ? "done" : "future"}`}>
                {step.label}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <style jsx>{`
        .breadcrumb-nav {
          border-bottom: 1px solid #e8eaf0;
          background: #fff;
          padding: 0.75rem 2rem;
        }
        .breadcrumb-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .back-btn {
          background: none;
          border: none;
          color: #475569;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          border-radius: 4px;
          transition: color 0.15s;
          flex-shrink: 0;
        }
        .back-btn:hover { color: #1a2a6c; }
        .crumbs {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .crumb-item {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .separator {
          color: #94a3b8;
          font-size: 0.85rem;
          margin: 0 0.15rem;
        }
        .crumb {
          font-size: 0.88rem;
        }
        .crumb.active {
          font-weight: 700;
          color: #1e293b;
        }
        .crumb.done {
          color: #64748b;
        }
        .crumb.future {
          color: #94a3b8;
        }
      `}</style>
    </nav>
  );
}
