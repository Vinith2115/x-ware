"use client";

import React, { useState } from "react";
import { ArrowRightLeft, Shield, Cpu, HelpCircle, Award, CheckCircle } from "lucide-react";
import { ScanResult } from "../app/api/scan/route";

interface ComparePanelProps {
  history: ScanResult[];
}

export function ComparePanel({ history }: ComparePanelProps) {
  const [site1Idx, setSite1Idx] = useState<number>(0);
  const [site2Idx, setSite2Idx] = useState<number>(history.length > 1 ? 1 : 0);

  if (history.length < 2) {
    return (
      <div className="cyber-card" style={{ textAlign: "center", padding: "40px 20px" }}>
        <ArrowRightLeft size={48} style={{ color: "var(--neon-purple)", marginBottom: 16 }} />
        <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: 8 }}>Architectural Comparison Locked</h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", maxWidth: "450px", margin: "0 auto 20px auto" }}>
          You need at least 2 websites scanned in your history to compare their technical stack and security ratings side-by-side.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <span className="history-mini-badge">Currently Scanned: {history.length} / 2 required</span>
        </div>
      </div>
    );
  }

  const s1 = history[site1Idx];
  const s2 = history[site2Idx];

  const metrics = [
    { label: "Frontend Framework", val1: s1.frontend.framework, val2: s2.frontend.framework },
    { label: "UI Styling", val1: s1.frontend.uiLibrary || "Custom CSS", val2: s2.frontend.uiLibrary || "Custom CSS" },
    { label: "Rendering Mode", val1: s1.frontend.rendering, val2: s2.frontend.rendering },
    { label: "Backend Server Stack", val1: s1.backend.stack, val2: s2.backend.stack },
    { label: "Web Server / Gateway", val1: s1.backend.webServer || "Unknown", val2: s2.backend.webServer || "Unknown" },
    { label: "Estimated Database", val1: s1.database.estimatedType, val2: s2.database.estimatedType },
    { label: "CDN Provider", val1: s1.cdn.detected ? s1.cdn.provider : "Direct DNS", val2: s2.cdn.detected ? s2.cdn.provider : "Direct DNS" },
    { label: "Security Hardening", val1: `${s1.security.grade} (${s1.security.score}/100)`, val2: `${s2.security.grade} (${s2.security.score}/100)`, highlight: true },
    { label: "Arch Complexity Score", val1: `${s1.architecture.complexityScore}% (${s1.architecture.complexityTier})`, val2: `${s2.architecture.complexityScore}% (${s2.architecture.complexityTier})`, highlight: true },
    { label: "Scripts Loaded", val1: `${s1.architecture.scriptsCount} assets`, val2: `${s2.architecture.scriptsCount} assets` },
    { label: "Payload Weight", val1: `${s1.architecture.totalPageWeightKB} KB`, val2: `${s2.architecture.totalPageWeightKB} KB` }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Target Selectors */}
      <div className="compare-selector-container">
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: "0.8rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>TARGET A</label>
          <select
            className="compare-select"
            value={site1Idx}
            onChange={(e) => setSite1Idx(Number(e.target.value))}
          >
            {history.map((item, idx) => (
              <option key={`a-${idx}`} value={idx} style={{ background: "var(--bg-secondary)", color: "#fff" }}>
                {item.domain} ({item.frontend.framework.split(" ")[0]})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: "10px" }}>
          <ArrowRightLeft size={20} style={{ color: "var(--neon-cyan)" }} />
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: "0.8rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>TARGET B</label>
          <select
            className="compare-select"
            value={site2Idx}
            onChange={(e) => setSite2Idx(Number(e.target.value))}
          >
            {history.map((item, idx) => (
              <option key={`b-${idx}`} value={idx} style={{ background: "var(--bg-secondary)", color: "#fff" }}>
                {item.domain} ({item.frontend.framework.split(" ")[0]})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="compare-container">
        {/* Site A */}
        <div className="compare-card" style={{ borderColor: "rgba(0, 240, 255, 0.2)" }}>
          <div className="compare-header">
            <div className="compare-name">{s1.domain}</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 4 }}>
              {s1.frontend.framework} SSR stack
            </div>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {metrics.map((m) => (
              <div key={`m1-${m.label}`} className="compare-metric-row">
                <div className="compare-metric-label">{m.label}</div>
                <div 
                  className="compare-metric-value"
                  style={{ color: m.highlight ? "var(--neon-cyan)" : "#fff" }}
                >
                  {m.val1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Site B */}
        <div className="compare-card" style={{ borderColor: "rgba(189, 0, 255, 0.2)" }}>
          <div className="compare-header">
            <div className="compare-name col-2">{s2.domain}</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: 4 }}>
              {s2.frontend.framework} SSR stack
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {metrics.map((m) => (
              <div key={`m2-${m.label}`} className="compare-metric-row">
                <div className="compare-metric-label">{m.label}</div>
                <div 
                  className="compare-metric-value"
                  style={{ color: m.highlight ? "var(--neon-purple)" : "#fff" }}
                >
                  {m.val2}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
