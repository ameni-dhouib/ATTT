"use client";
import { useState } from "react";

interface AlertBannerProps {
  message: string;
  daysLeft?: number;
}

export default function AlertBanner({ message, daysLeft }: AlertBannerProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="alert-wrapper">
      <div className="alert-banner">
        <span className="alert-icon">⚠️</span>
        <span className="alert-text">{message}</span>
        <button className="alert-close" onClick={() => setVisible(false)} aria-label="Fermer">✕</button>
      </div>

      <style jsx>{`
        .alert-wrapper {
          display: flex;
          justify-content: center;
          padding: 1.25rem 1rem 0.5rem;
        }
        .alert-banner {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: #fffbeb;
          border: 1.5px solid #f59e0b;
          border-radius: 12px;
          padding: 0.85rem 1.25rem;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 2px 8px rgba(245,158,11,0.15);
        }
        .alert-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
        }
        .alert-text {
          color: #92400e;
          font-size: 0.95rem;
          font-weight: 500;
          flex: 1;
        }
        .alert-close {
          background: none;
          border: none;
          color: #b45309;
          cursor: pointer;
          font-size: 0.85rem;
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
