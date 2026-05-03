"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const steps = [
  { label: "Accueil", href: "/" },
  { label: "Choix du centre", href: "/rdv/centre" },
  { label: "Choix du date", href: "/rdv/date" },
  { label: "Formulaire de réservation", href: "/rdv/formulaire" },
  { label: "Reçu de réservation", href: "/rdv/recu" },
];

interface BreadcrumbProps {
  currentStep: number; // 0-based index
  stepHrefs?: string[];
  backHref?: string;
  allowBackNavigation?: boolean;
  allowPreviousStepLinks?: boolean;
}

export default function Breadcrumb({
  currentStep,
  stepHrefs,
  backHref,
  allowBackNavigation = true,
  allowPreviousStepLinks = true,
}: BreadcrumbProps) {
  const router = useRouter();
  const resolvedHrefs = steps.map((step, i) => stepHrefs?.[i] ?? step.href);

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    router.push(backHref ?? resolvedHrefs[Math.max(0, currentStep - 1)]);
  };

  return (
    <nav className="breadcrumb-nav">
      <div className="breadcrumb-inner">
        <button className="back-btn" onClick={handleBack} disabled={!allowBackNavigation}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <ol className="crumbs">
          {steps.map((step, i) => (
            <li key={step.label} className="crumb-item">
              {i > 0 && <span className="separator">/</span>}
              {allowPreviousStepLinks && i < currentStep ? (
                <Link href={resolvedHrefs[i]} className={`crumb crumb-link done`}>
                  {step.label}
                </Link>
              ) : (
                <span className={`crumb ${i === currentStep ? "active" : "future"}`}>
                  {step.label}
                </span>
              )}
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
        .back-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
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
        .crumb-link {
          text-decoration: none;
          transition: color 0.15s;
        }
        .crumb-link:hover {
          color: #1a2a6c;
          text-decoration: underline;
          text-underline-offset: 2px;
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
