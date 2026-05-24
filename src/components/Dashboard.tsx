"use client";

import React, { useState } from "react";
import { Terminal, Globe, Award, Sparkles, Cpu, Layers, ShieldCheck, Database, HelpCircle, HardDrive, Play, ArrowRightLeft } from "lucide-react";
import { ScanResult } from "../app/api/scan/route";
import { VisualStack } from "./VisualStack";
import { SecurityAudit } from "./SecurityAudit";

interface DashboardProps {
  data: ScanResult;
  onSelectTab: (tab: string) => void;
  activeTab: string;
}

export function Dashboard({ data, onSelectTab, activeTab }: DashboardProps) {
  const { url, domain, status, scanTime, frontend, backend, database, cdn, apis, analytics, security, architecture } = data;

  // Modernity Score estimation
  let modernityScore = 40;
  if (frontend.framework.includes("Next.js") || frontend.framework.includes("Nuxt.js") || frontend.framework.includes("Svelte")) modernityScore += 35;
  else if (frontend.framework.includes("React") || frontend.framework.includes("Vue")) modernityScore += 25;
  if (frontend.uiLibrary === "Tailwind CSS") modernityScore += 15;
  if (cdn.detected) modernityScore += 10;
  modernityScore = Math.min(modernityScore, 100);

  // Performance Score estimation
  let performanceScore = 95;
  performanceScore -= Math.min(architecture.scriptsCount * 1.5, 30);
  performanceScore -= Math.min(architecture.stylesheetsCount * 2, 10);
  performanceScore -= Math.min(architecture.totalPageWeightKB / 100, 25);
  performanceScore = Math.max(Math.min(Math.round(performanceScore), 100), 30);

  const dials = [
    { label: "Security Quality", value: security.score, color: "var(--neon-ruby)" },
    { label: "Arch Complexity", value: architecture.complexityScore, color: "var(--neon-purple)" },
    { label: "Modernity Index", value: modernityScore, color: "var(--neon-cyan)" },
    { label: "Performance Est", value: performanceScore, color: "var(--neon-emerald)" }
  ];

  // Helper for Circular Progress
  const renderDial = (value: number, color: string) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius; // ~226
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
      <svg width="90" height="90" viewBox="0 0 90 90" className="dial-svg">
        <circle
          cx="45"
          cy="45"
          r={radius}
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx="45"
          cy="45"
          r={radius}
          stroke={color}
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
            transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)"
          }}
          filter={`drop-shadow(0 0 4px ${color})`}
        />
      </svg>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
      {/* Site Header Summary */}
      <div className="cyber-card site-details-card">
        <div className="site-title-container">
          <div className="site-domain">{domain}</div>
          <a href={url} target="_blank" rel="noopener noreferrer" className="site-url">
            {url}
          </a>
        </div>
        <div className="site-meta-badges">
          <span className="site-badge">
            {status === "success" ? "LIVE SCAN" : status === "partial" ? "PARTIAL SCAN" : "SIMULATED"}
          </span>
          <span className="site-badge purple-badge">
            {frontend.framework.split(" ")[0]}
          </span>
          <span className="site-badge emerald-badge">
            {security.grade} Grade
          </span>
        </div>
      </div>

      {/* Dials Container */}
      <div className="scores-container">
        {dials.map((dial) => (
          <div key={dial.label} className="score-dial-card">
            <div className="dial-svg-container">
              {renderDial(dial.value, dial.color)}
              <span className="dial-score-text">{dial.value}%</span>
            </div>
            <span className="dial-label">{dial.label}</span>
          </div>
        ))}
      </div>

      {/* Main Grid: Sidebar (Tech summary) + Content (Tabs) */}
      <div className="dashboard-grid">
        {/* Sidebar details */}
        <div className="dashboard-sidebar">
          {/* Tech Breakdown Summary */}
          <div className="cyber-card">
            <h4 className="cyber-card-title">
              <Cpu size={16} /> Stack Highlights
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div className="tech-info-row">
                <span className="tech-info-label">Frontend Framework</span>
                <span className="tech-info-value">{frontend.framework}</span>
              </div>
              <div className="tech-info-row">
                <span className="tech-info-label">CSS UI System</span>
                <span className="tech-info-value">{frontend.uiLibrary || "Not detected"}</span>
              </div>
              <div className="tech-info-row">
                <span className="tech-info-label">Server Host / Runtime</span>
                <span className="tech-info-value">{backend.stack}</span>
              </div>
              <div className="tech-info-row">
                <span className="tech-info-label">Database Model</span>
                <span className="tech-info-value">{database.estimatedType}</span>
              </div>
              <div className="tech-info-row">
                <span className="tech-info-label">CDN Cache Edge</span>
                <span className="tech-info-value">{cdn.detected ? cdn.provider : "Disabled / Direct"}</span>
              </div>
            </div>
          </div>

          {/* Third-Party Services */}
          <div className="cyber-card">
            <h4 className="cyber-card-title">
              <Layers size={16} style={{ color: "var(--neon-purple)" }} /> Integrations
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 6 }}>
                  APIs & Microservices ({apis.length})
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {apis.length > 0 ? apis.map(api => (
                    <span key={api} className="history-mini-badge" style={{ borderColor: "rgba(255, 140, 0, 0.2)", color: "var(--neon-orange)" }}>{api}</span>
                  )) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>No third-party APIs parsed in client bundles.</span>
                  )}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 6 }}>
                  Analytics & Tracking ({analytics.length})
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {analytics.length > 0 ? analytics.map(an => (
                    <span key={an} className="history-mini-badge" style={{ borderColor: "rgba(0, 255, 136, 0.2)", color: "var(--neon-emerald)" }}>{an}</span>
                  )) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>No analytics tools detected.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area with tabs */}
        <div className="dashboard-main">
          <div className="cyber-card" style={{ padding: "30px 24px" }}>
            <div className="tabs-navigation">
              <button
                className={`tab-btn ${activeTab === "stack" ? "active" : ""}`}
                onClick={() => onSelectTab("stack")}
              >
                X-Ray Layers
              </button>
              <button
                className={`tab-btn ${activeTab === "security" ? "active" : ""}`}
                onClick={() => onSelectTab("security")}
              >
                Security Audit
              </button>
              <button
                className={`tab-btn ${activeTab === "metrics" ? "active" : ""}`}
                onClick={() => onSelectTab("metrics")}
              >
                Performance Metrics
              </button>
            </div>

            {/* Tab: Stack Diagram */}
            {activeTab === "stack" && (
              <VisualStack data={data} />
            )}

            {/* Tab: Security Audit */}
            {activeTab === "security" && (
              <SecurityAudit data={data} />
            )}

            {/* Tab: Metrics */}
            {activeTab === "metrics" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 4 }}>Complexity Tier: {architecture.complexityTier}</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                    Estimated size and script dependency structure score.
                  </p>
                  <div className="complexity-bar-container">
                    <div 
                      className="complexity-bar-fill"
                      style={{ width: `${architecture.complexityScore}%` }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
                  <div className="cyber-card" style={{ background: "rgba(255,255,255,0.01)", padding: 16 }}>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>DOM Complexity</div>
                    <div style={{ fontSize: "1.8rem", fontWeight: 800, marginTop: 4 }}>~{architecture.domDepthEstimate} <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>layers</span></div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 6 }}>Estimated recursive tree node depth.</div>
                  </div>
                  
                  <div className="cyber-card" style={{ background: "rgba(255,255,255,0.01)", padding: 16 }}>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>Client Scripts Loaded</div>
                    <div style={{ fontSize: "1.8rem", fontWeight: 800, marginTop: 4 }}>{architecture.scriptsCount} <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>JS assets</span></div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 6 }}>Script bundles downloaded during parsing.</div>
                  </div>

                  <div className="cyber-card" style={{ background: "rgba(255,255,255,0.01)", padding: 16 }}>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>HTML & Script Weights</div>
                    <div style={{ fontSize: "1.8rem", fontWeight: 800, marginTop: 4 }}>{architecture.totalPageWeightKB} <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>KB</span></div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 6 }}>Raw text size of default HTML payload.</div>
                  </div>

                  <div className="cyber-card" style={{ background: "rgba(255,255,255,0.01)", padding: 16 }}>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>External Host Connections</div>
                    <div style={{ fontSize: "1.8rem", fontWeight: 800, marginTop: 4 }}>{architecture.externalHostsCount} <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>origins</span></div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 6 }}>Distinct remote third-party asset hosts.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
