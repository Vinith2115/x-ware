"use client";

import React from "react";
import { Terminal, Globe, Award, Sparkles } from "lucide-react";

interface PopularSitesProps {
  onSelect: (url: string) => void;
  disabled?: boolean;
}

export function PopularSites({ onSelect, disabled }: PopularSitesProps) {
  const sites = [
    { name: "Stripe", url: "stripe.com", theme: "cyan" },
    { name: "Airbnb", url: "airbnb.com", theme: "purple" },
    { name: "GitHub", url: "github.com", theme: "emerald" },
    { name: "Vercel", url: "vercel.com", theme: "cyan" },
    { name: "Wikipedia", url: "wikipedia.org", theme: "purple" }
  ];

  return (
    <div className="popular-container">
      <div className="popular-label">
        <Sparkles size={12} style={{ marginRight: 6, color: "var(--neon-cyan)", display: "inline-block", verticalAlign: "middle" }} />
        Select a popular target for instant inspection
      </div>
      <div className="popular-tags">
        {sites.map((site) => (
          <button
            key={site.name}
            type="button"
            className="popular-tag"
            onClick={() => onSelect(site.url)}
            disabled={disabled}
            style={{
              borderColor: site.theme === "purple" ? "var(--border-purple)" : "var(--border-cyan)"
            }}
          >
            <Globe size={13} style={{ color: site.theme === "purple" ? "var(--neon-purple)" : "var(--neon-cyan)" }} />
            <span>{site.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
