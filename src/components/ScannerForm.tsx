"use client";

import React, { useState } from "react";
import { Search, Loader2 } from "lucide-react";

interface ScannerFormProps {
  onScan: (url: string, simulate: boolean) => void;
  isLoading: boolean;
}

export function ScannerForm({ onScan, isLoading }: ScannerFormProps) {
  const [urlInput, setUrlInput] = useState("");
  const [simulate, setSimulate] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    onScan(urlInput.trim(), simulate);
  };

  return (
    <div className="scanner-box">
      <form onSubmit={handleSubmit}>
        <div className="scanner-input-container">
          <div className="scanner-icon">
            <Search size={22} />
          </div>
          <input
            type="text"
            className="scanner-input"
            placeholder="Enter app/website URL (e.g. stripe.com or localhost:3000)..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            disabled={isLoading}
          />
          <button type="submit" className="scanner-button" disabled={isLoading || !urlInput.trim()}>
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" style={{ animation: "spin 1s linear infinite" }} />
                <span>Scanning...</span>
              </>
            ) : (
              <span>X-Ray App</span>
            )}
          </button>
        </div>

        {/* Simulation toggle */}
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "12px" }}>
          <label style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "8px", 
            color: "var(--text-secondary)", 
            fontSize: "0.85rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer" 
          }}>
            <input
              type="checkbox"
              checked={simulate}
              onChange={(e) => setSimulate(e.target.checked)}
              style={{
                accentColor: "var(--neon-cyan)",
                width: "14px",
                height: "14px"
              }}
            />
            Force Simulated Profile (Bypasses scraper blockages)
          </label>
        </div>
      </form>
    </div>
  );
}
