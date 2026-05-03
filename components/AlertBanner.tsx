"use client";
import { useEffect, useState } from "react";

interface AlertBannerProps {
  message: string;
  daysLeft?: number;
}

export default function AlertBanner({ message, daysLeft }: AlertBannerProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => setVisible(false), 5000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="alert-wrapper" aria-hidden={!visible}>
      <div className={`alert-banner ${visible ? "is-visible" : "is-hidden"}`}>
        <span className="alert-icon">⚠️</span>
        <span className="alert-text">{message}</span>
        <button className="alert-close" onClick={() => setVisible(false)} aria-label="Fermer">✕</button>
      </div>

      <style jsx>{`
        .alert-wrapper {
          min-height: 64px;
          display: flex;
          justify-content: center;
          padding: 1rem 1rem 0.35rem;
        }
        .alert-banner {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: #fffbeb;
          border: 1.5px solid #f59e0b;
          border-radius: 12px;
          padding: 0.72rem 1rem;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 2px 8px rgba(245,158,11,0.15);
          transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
        }
        .alert-banner.is-visible {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .alert-banner.is-hidden {
          opacity: 0;
          visibility: hidden;
          transform: translateY(-4px);
          pointer-events: none;
        }
        .alert-icon {
          font-size: 0.95rem;
          flex-shrink: 0;
        }
        .alert-text {
          color: #92400e;
          font-size: 0.84rem;
          font-weight: 500;
          flex: 1;
        }
        .alert-close {
          background: none;
          border: none;
          color: #b45309;
          cursor: pointer;
          font-size: 0.75rem;
          padding: 2px 4px;
          border-radius: 4px;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .alert-close:hover { opacity: 1; }
      `}</style>
    </div>
  );
}
