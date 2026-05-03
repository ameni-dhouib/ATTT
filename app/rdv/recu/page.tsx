"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";

export default function RecuReservationPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [showConfirmationBadge, setShowConfirmationBadge] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => setShowConfirmationBadge(false), 5000);

    return () => clearTimeout(timeoutId);
  }, []);

  // The receipt reflects the values submitted in the reservation form.
  const nom = params.get("nom") || "";
  const prenom = params.get("prenom") || "";
  const phone = params.get("phone") || "";
  const centre = params.get("centre") || "";
  const marque = params.get("marque") || "";
  const immatricule = params.get("immatricule") || "";
  const slot = params.get("slot") || "";
  const encodedCentre = encodeURIComponent(centre);
  const encodedSlot = encodeURIComponent(slot);

  const breadcrumbStepHrefs = [
    "/",
    "/rdv/centre",
    `/rdv/date?centre=${encodedCentre}`,
    `/rdv/formulaire?centre=${encodedCentre}&slot=${encodedSlot}`,
    "/rdv/recu",
  ];

  // Parse date and time from slot id (format: YYYY-MM-DD-N)
  const slotParts = slot.split("-");
  const date = slotParts.length >= 3
    ? `${slotParts[2]}/${slotParts[1]}/${slotParts[0]}`
    : "19/05/2026";
  const timeMap: Record<string, string> = {
    "0": "10:30", "1": "12:30", "2": "14:15", "3": "16:00",
  };
  const horraire = timeMap[slotParts[slotParts.length - 1]] || "08:15";

  const rows = [
    { label: "Nom", value: nom },
    { label: "Prénom", value: prenom },
    { label: "Numéro de téléphone", value: phone },
    { label: "Centre", value: centre },
    { label: "Marque / Modèle", value: marque },
    { label: "Matricule de véhicule", value: immatricule },
    { label: "Date", value: date },
    { label: "Horraire", value: horraire },
  ];

  const handlePrint = () => window.print();

  const handleCalendar = () => {
    // Generate .ics content
    const dateStr = slotParts.length >= 3
      ? `${slotParts[0]}${slotParts[1]}${slotParts[2]}`
      : "20260519";
    const timeStr = horraire.replace(":", "") + "00";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `DTSTART:${dateStr}T${timeStr}`,
      `SUMMARY:Visite technique ATTT - ${centre}`,
      `DESCRIPTION:Matricule: ${immatricule}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "rdv-attt.ics"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main>
      <Navbar />
      <Breadcrumb
        currentStep={4}
        stepHrefs={breadcrumbStepHrefs}
        backHref={`/rdv/formulaire?centre=${encodedCentre}&slot=${encodedSlot}`}
        allowBackNavigation={false}
        allowPreviousStepLinks={false}
      />

      <div className="page-body">

        {/* Green confirmation badge */}
        {showConfirmationBadge && (
          <div className="badge-wrap">
            <div className="confirm-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Réservation Confirmée
            </div>
          </div>
        )}

        {/* Receipt card */}
        <div className="receipt-card">
          <div className="receipt-header">
            <h2 className="receipt-title">Reçu de réservation</h2>
            <div className="receipt-actions">
              <button className="btn-outline" onClick={handlePrint}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                  <rect x="6" y="14" width="12" height="8"/>
                </svg>
                Imprimer
              </button>
              <button className="btn-outline accent" onClick={handleCalendar}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Ajouter au calendrier
              </button>
            </div>
          </div>

          <div className="receipt-table">
            {rows.map((row, i) => (
              <div key={row.label} className={`receipt-row ${i % 2 === 0 ? "even" : "odd"}`}>
                <span className="row-label">{row.label}</span>
                <span className="row-value">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Return button */}
        <div className="return-wrap">
          <button className="btn-return" onClick={() => router.push("/")}>
            Retour à l'accueil
          </button>
        </div>
      </div>

      <style jsx>{`
        .page-body {
          max-width: 780px;
          margin: 0 auto;
          padding: 2rem 1.5rem 4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.75rem;
        }

        /* Confirmation badge */
        .badge-wrap { width: 100%; display: flex; justify-content: center; }
        .confirm-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #dcfce7;
          color: #15803d;
          border: 1.5px solid #86efac;
          border-radius: 50px;
          padding: 0.6rem 1.5rem;
          font-size: 0.95rem;
          font-weight: 600;
        }

        /* Receipt card */
        .receipt-card {
          width: 100%;
          background: #fff;
          border: 1px solid #e2e5f0;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 16px rgba(0,0,0,0.06);
        }
        .receipt-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding: 1.5rem 1.75rem 1.25rem;
          border-bottom: 1px solid #f0f2f8;
        }
        .receipt-title {
          font-size: 1.45rem;
          font-weight: 800;
          color: #1a2a6c;
          margin: 0;
        }
        .receipt-actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1.1rem;
          border-radius: 8px;
          border: 1.5px solid #c4c9e8;
          background: #fff;
          color: #334155;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
        }
        .btn-outline:hover { border-color: #1a2a6c; color: #1a2a6c; background: #f0f4ff; }
        .btn-outline.accent {
          border-color: #1a2a6c;
          color: #1a2a6c;
          background: #eef1fb;
        }
        .btn-outline.accent:hover { background: #dde3f6; }

        /* Table */
        .receipt-table { width: 100%; }
        .receipt-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.9rem 1.75rem;
          gap: 1rem;
        }
        .receipt-row.even { background: #fff; }
        .receipt-row.odd { background: #f8f9fd; }
        .row-label {
          font-size: 0.93rem;
          color: #475569;
          font-weight: 500;
          flex-shrink: 0;
          min-width: 180px;
        }
        .row-value {
          font-size: 0.95rem;
          color: #1e293b;
          font-weight: 700;
          text-align: right;
        }

        /* Return button */
        .return-wrap { width: 100%; display: flex; justify-content: center; }
        .btn-return {
          padding: 0.85rem 2.5rem;
          border-radius: 18px;
          border: none;
          background: #4347ea;
          color: #fff;
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.15s, filter 0.15s, box-shadow 0.15s;
          box-shadow: 0 10px 24px rgba(67,71,234,0.35);
          font-family: inherit;
          min-width: 320px;
        }
        .btn-return:hover { filter: brightness(0.98); transform: translateY(-2px); box-shadow: 0 12px 28px rgba(67,71,234,0.42); }
        .btn-return:active { transform: translateY(0); }

        /* Print styles */
        @media print {
          .btn-outline, .btn-return, .badge-wrap { display: none; }
          .receipt-card { box-shadow: none; border: 1px solid #ccc; }
        }

        @media (max-width: 600px) {
          .receipt-header { flex-direction: column; align-items: flex-start; }
          .row-label { min-width: 140px; }
          .btn-return { min-width: 100%; padding: 0.9rem 1.25rem; }
        }
      `}</style>
    </main>
  );
}
