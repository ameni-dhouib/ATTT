"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";

export default function FormulaireReservationPage() {
  const router = useRouter();
  const params = useSearchParams();
  const centre = params.get("centre") ?? "";
  const slot = params.get("slot") ?? "";

  const [form, setForm] = useState({
    nom: "", prenom: "", phone: "",
    marque: "", immatricule: "",
    carte: "", porteur: "", expiration: "", cvv: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const formatCarte = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExp = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const isFormReady =
    form.nom.trim() !== "" &&
    form.prenom.trim() !== "" &&
    form.phone.trim().length === 8 &&
    form.marque.trim() !== "" &&
    form.immatricule.trim() !== "" &&
    form.carte.replace(/\s/g, "").length === 16 &&
    form.porteur.trim() !== "" &&
    form.expiration.length === 5 &&
    form.cvv.trim().length >= 3;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nom.trim()) e.nom = "Champ requis";
    if (!form.prenom.trim()) e.prenom = "Champ requis";
    if (!form.phone.trim()) e.phone = "Champ requis";
    if (!form.marque.trim()) e.marque = "Champ requis";
    if (!form.immatricule.trim()) e.immatricule = "Champ requis";
    if (form.carte.replace(/\s/g, "").length < 16) e.carte = "Numéro invalide";
    if (!form.porteur.trim()) e.porteur = "Champ requis";
    if (form.expiration.length < 5) e.expiration = "Date invalide";
    if (form.cvv.length < 3) e.cvv = "CVV invalide";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleValider = () => {
    if (validate()) {
      const query = new URLSearchParams({
        centre,
        slot,
        nom: form.nom,
        prenom: form.prenom,
        phone: form.phone,
        marque: form.marque,
        immatricule: form.immatricule,
      });

      router.push(`/rdv/recu?${query.toString()}`);
    }
  };

  return (
    <main>
      <Navbar />
      <Breadcrumb currentStep={3} />

      <div className="page-body">
        <div className="split-grid">

          {/* ── Left: Personal + Vehicle ── */}
          <div className="left-panel">
            <section className="form-section">
              <h2 className="section-title">Informations personnelles</h2>

              <div className="two-col">
                <div className="field">
                  <label className="label">Nom</label>
                  <input className={`input ${errors.nom ? "err" : ""}`} placeholder="Entrez votre nom"
                    value={form.nom} onChange={e => set("nom", e.target.value)}/>
                  {errors.nom && <span className="error-msg">{errors.nom}</span>}
                </div>

                <div className="field">
                  <label className="label">Prénom</label>
                  <input className={`input ${errors.prenom ? "err" : ""}`} placeholder="Entrez votre prénom"
                    value={form.prenom} onChange={e => set("prenom", e.target.value)}/>
                  {errors.prenom && <span className="error-msg">{errors.prenom}</span>}
                </div>
              </div>

              <div className="field">
                <label className="label">Numéro de téléphone</label>
                <div className={`phone-row ${errors.phone ? "err" : ""}`}>
                  <div className="phone-prefix">
                    <span className="flag">🇹🇳</span>
                    <span>+216</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                  <input className="phone-input" placeholder="Numéro de téléphone" type="tel"
                    value={form.phone} onChange={e => set("phone", e.target.value.replace(/\D/g, "").slice(0, 8))}/>
                </div>
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>
            </section>

            <section className="form-section">
              <h2 className="section-title">Informations sur le véhicule</h2>
              <div className="two-col">
                <div className="field">
                  <label className="label">Marque / Modèle</label>
                  <input className={`input ${errors.marque ? "err" : ""}`} placeholder="Marque du véhicule"
                    value={form.marque} onChange={e => set("marque", e.target.value)}/>
                  {errors.marque && <span className="error-msg">{errors.marque}</span>}
                </div>
                <div className="field">
                  <label className="label">Immatricule</label>
                  <input className={`input ${errors.immatricule ? "err" : ""}`} placeholder="Ex: 123 TU 4567"
                    value={form.immatricule} onChange={e => set("immatricule", e.target.value.toUpperCase())}/>
                  {errors.immatricule && <span className="error-msg">{errors.immatricule}</span>}
                </div>
              </div>
            </section>
          </div>

          {/* ── Right: Payment ── */}
          <div className="right-panel">
            <section className="form-section payment-card">
              <h2 className="section-title">Informations sur la carte</h2>

              <div className="field">
                <label className="label">Numéro de carte</label>
                <div className={`input-icon ${errors.carte ? "err" : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                    <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
                  </svg>
                  <input placeholder="0000 0000 0000 0000" value={form.carte}
                    onChange={e => set("carte", formatCarte(e.target.value))}/>
                </div>
                {errors.carte && <span className="error-msg">{errors.carte}</span>}
              </div>

              <div className="field">
                <label className="label">Nom du porteur de carte</label>
                <input className={`input ${errors.porteur ? "err" : ""}`} placeholder="Nom complet"
                  value={form.porteur} onChange={e => set("porteur", e.target.value)}/>
                {errors.porteur && <span className="error-msg">{errors.porteur}</span>}
              </div>

              <div className="two-col">
                <div className="field">
                  <label className="label">Date d'expiration</label>
                  <div className={`input-icon ${errors.expiration ? "err" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    <input placeholder="MM / YY" value={form.expiration}
                      onChange={e => set("expiration", formatExp(e.target.value))}/>
                  </div>
                  {errors.expiration && <span className="error-msg">{errors.expiration}</span>}
                </div>
                <div className="field">
                  <label className="label">Code de sécurité</label>
                  <div className={`input-icon ${errors.cvv ? "err" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                      <rect x="5" y="11" width="14" height="10" rx="2"/>
                      <path d="M12 7a4 4 0 0 1 4 4" strokeLinecap="round"/>
                      <path d="M8 11a4 4 0 0 1 8 0"/>
                    </svg>
                    <input placeholder="CVV" maxLength={4} value={form.cvv}
                      onChange={e => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}/>
                  </div>
                  {errors.cvv && <span className="error-msg">{errors.cvv}</span>}
                </div>
              </div>

              {/* Security badge */}
              <div className="secure-badge">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Your transaction is secured with SSL encryption
              </div>
            </section>

          </div>
        </div>

        {/* Actions */}
        <div className="actions">
          <button className="btn-annuler" onClick={() => router.push(`/rdv/date?centre=${centre}`)}>Annuler</button>
          <button className="btn-valider" disabled={!isFormReady} onClick={handleValider}>Valider</button>
        </div>
      </div>

      <style jsx>{`
        .page-body { max-width: 1280px; margin: 0 auto; padding: 2rem 2rem 7rem; }

        .split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .form-section { margin-bottom: 2rem; }

        .section-title {
          font-size: 1.45rem;
          font-weight: 800;
          color: #1a2a6c;
          margin-bottom: 1.25rem;
        }

        .field { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1rem; }

        .label { font-size: 0.82rem; font-weight: 600; color: #475569; }

        .input {
          padding: 0.7rem 1rem;
          border: 1.5px solid #e2e5f0;
          border-radius: 8px;
          font-size: 0.95rem;
          color: #1e293b;
          outline: none;
          transition: border-color 0.15s;
          font-family: inherit;
          background: #fff;
          width: 100%;
        }
        .input:focus { border-color: #7c3aed; }
        .input.err { border-color: #ef4444; }

        .input-icon {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.7rem 1rem;
          border: 1.5px solid #e2e5f0;
          border-radius: 8px;
          background: #fff;
          transition: border-color 0.15s;
        }
        .input-icon:focus-within { border-color: #7c3aed; }
        .input-icon.err { border-color: #ef4444; }
        .input-icon input {
          border: none; outline: none; font-size: 0.95rem;
          color: #1e293b; width: 100%; font-family: inherit; background: transparent;
        }

        /* Phone */
        .phone-row {
          display: flex;
          border: 1.5px solid #e2e5f0;
          border-radius: 8px;
          overflow: hidden;
          background: #fff;
          transition: border-color 0.15s;
        }
        .phone-row:focus-within { border-color: #7c3aed; }
        .phone-row.err { border-color: #ef4444; }
        .phone-prefix {
          display: flex; align-items: center; gap: 0.4rem;
          padding: 0.7rem 0.85rem; border-right: 1.5px solid #e2e5f0;
          background: #f8fafc; font-size: 0.9rem; font-weight: 600;
          color: #334155; white-space: nowrap; flex-shrink: 0;
        }
        .flag { font-size: 1rem; }
        .phone-input {
          flex: 1; border: none; outline: none; padding: 0.7rem 1rem;
          font-size: 0.95rem; color: #1e293b; font-family: inherit; background: transparent;
        }

        /* Two col */
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        /* Payment card */
        .payment-card {
          background: #f8f8fc;
          border: 1px solid #e2e5f0;
          border-radius: 16px;
          padding: 1.75rem;
        }

        .secure-badge {
          display: flex; align-items: center; gap: 0.4rem;
          font-size: 0.78rem; color: #64748b; margin-top: 1.25rem;
          justify-content: center;
        }

        /* Summary */
        .summary-box {
          background: #fff;
          border: 1.5px solid #e2e5f0;
          border-radius: 12px;
          padding: 1.25rem;
          margin-top: 1rem;
        }
        .summary-title {
          font-size: 0.9rem; font-weight: 700; color: #1a2a6c;
          margin-bottom: 0.75rem; padding-bottom: 0.5rem;
          border-bottom: 1px solid #f0f2f8;
        }
        .summary-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem; color: #475569; padding: 0.3rem 0;
        }
        .summary-row span:last-child { font-weight: 600; color: #1e293b; }

        /* Error */
        .error-msg { font-size: 0.78rem; color: #ef4444; }

        /* Actions */
        .actions {
          position: fixed;
          left: 50%;
          bottom: 2rem;
          transform: translateX(-50%);
          z-index: 20;
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 0;
          padding-top: 0;
        }
        .btn-annuler {
          padding: 0.72rem 1.8rem; border-radius: 9999px; border: 3px solid #3f4fdf;
          background: #fff; color: #3f4fdf; font-size: 0.92rem; font-weight: 500;
          cursor: pointer; transition: transform 0.15s, box-shadow 0.15s, background 0.15s, color 0.15s;
          box-shadow: none;
        }
        .btn-annuler:hover { background: #f6f7ff; transform: translateY(-1px); }
        .btn-valider {
          padding: 0.72rem 1.9rem; border-radius: 9999px; border: 3px solid #3f4fdf;
          background: #4b4ce6; color: #fff; font-size: 0.92rem; font-weight: 500;
          cursor: pointer; transition: transform 0.15s, box-shadow 0.15s, filter 0.15s, opacity 0.15s;
          box-shadow: 0 8px 20px rgba(68, 74, 220, 0.35);
        }
        .btn-valider:hover { filter: brightness(0.97); transform: translateY(-1px); }
        .btn-valider:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          box-shadow: none;
          transform: none;
          filter: none;
        }

        @media (max-width: 900px) {
          .split-grid { grid-template-columns: 1fr; }
          .two-col { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
