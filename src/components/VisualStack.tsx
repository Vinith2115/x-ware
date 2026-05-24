"use client";

import React from "react";
import { Cloud, Shield, Layout, Settings, Database, Share2, Sparkles } from "lucide-react";
import { ScanResult } from "../app/api/scan/route";

interface VisualStackProps {
  data: ScanResult;
}

export function VisualStack({ data }: VisualStackProps) {
  const { frontend, backend, database, cdn, apis, security } = data;

  const stackLayers = [
    {
      id: "cdn",
      title: "CDN / Edge Delivery",
      icon: <Cloud size={18} style={{ color: "var(--neon-cyan)" }} />,
      value: cdn.detected ? cdn.provider : "No CDN detected",
      subtext: cdn.detected ? "Direct DNS resolution handles traffic." : "Resolves directly to host IP address.",
      classType: "layer-cdn",
      badgeText: cdn.detected ? "Optimized" : "Direct Routing"
    },
    {
      id: "waf",
      title: "WAF & Security Layer",
      icon: <Shield size={18} style={{ color: "var(--neon-ruby)" }} />,
      value: `Security Grade: ${security.grade} (${security.score}/100)`,
      subtext: security.sslEnabled ? "SSL Encrypted. Checked security headers." : "Non-SSL connection or minimal security headers.",
      classType: "layer-waf",
      badgeText: security.score >= 80 ? "Secure" : "Vulnerable"
    },
    {
      id: "frontend",
      title: "Frontend Framework",
      icon: <Layout size={18} style={{ color: "var(--neon-purple)" }} />,
      value: `${frontend.framework} ${frontend.frameworkVersion ? `v${frontend.frameworkVersion}` : ""}`,
      subtext: `Styling: ${frontend.uiLibrary || "Vanilla CSS"} | Build Tool: ${frontend.buildTool || "Browser Native"}`,
      classType: "layer-frontend",
      badgeText: frontend.rendering
    },
    {
      id: "integration",
      title: "API & Integrations",
      icon: <Share2 size={18} style={{ color: "var(--neon-orange)" }} />,
      value: apis.length > 0 ? apis.slice(0, 3).join(", ") + (apis.length > 3 ? ` (+${apis.length - 3} more)` : "") : "None detected",
      subtext: `Identified external APIs, payment pathways and headless services.`,
      classType: "layer-integration",
      badgeText: `${apis.length} integrations`
    },
    {
      id: "backend",
      title: "Backend Server Stack",
      icon: <Settings size={18} style={{ color: "var(--neon-cyan)" }} />,
      value: backend.stack || "Serverless Edge Functions",
      subtext: `Server Engine: ${backend.webServer || "Node Runtime Gateway"} | Confidence: ${backend.stackConfidence}%`,
      classType: "layer-backend",
      badgeText: "Gateway"
    },
    {
      id: "database",
      title: "Database / Data Store",
      icon: <Database size={18} style={{ color: "var(--neon-emerald)" }} />,
      value: database.estimatedType,
      subtext: database.reasoning,
      classType: "layer-database",
      badgeText: `${database.confidence}% confidence`
    }
  ];

  return (
    <div className="visual-stack-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ 
          fontSize: "1rem", 
          fontFamily: "var(--font-mono)", 
          textTransform: "uppercase", 
          letterSpacing: "1px", 
          color: "var(--text-secondary)",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          <Sparkles size={14} style={{ color: "var(--neon-cyan)" }} />
          Estimated System Architecture
        </h3>
        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
          Estimated from client signatures
        </span>
      </div>

      <div className="stack-flow-diagram">
        {stackLayers.map((layer, index) => (
          <div key={layer.id} className={`stack-layer ${layer.classType}`}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {layer.icon}
              <div className="layer-title">{layer.title}</div>
            </div>
            <div className="layer-content">
              <div>
                <div className="layer-value">{layer.value}</div>
                <div className="layer-subtext">{layer.subtext}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center" }}>
                <span className="history-mini-badge" style={{ borderColor: "rgba(255, 255, 255, 0.1)", background: "rgba(255, 255, 255, 0.02)" }}>
                  {layer.badgeText}
                </span>
              </div>
            </div>

            {/* Render connector line between layers */}
            {index < stackLayers.length - 1 && (
              <div 
                className="layer-connector"
                style={{ 
                  height: "22px", 
                  bottom: "-20px", 
                  left: "28px",
                  borderLeft: "2px dashed rgba(255, 255, 255, 0.15)",
                  position: "absolute",
                  zIndex: 1
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
