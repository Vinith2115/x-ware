"use client";

import React from "react";
import { ShieldCheck, ShieldAlert, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { ScanResult } from "../app/api/scan/route";

interface SecurityAuditProps {
  data: ScanResult;
}

export function SecurityAudit({ data }: SecurityAuditProps) {
  const { score, grade, sslEnabled, headersChecked } = data.security;

  const getStatusIcon = (status: "pass" | "fail" | "warning") => {
    switch (status) {
      case "pass":
        return <CheckCircle2 size={16} style={{ color: "var(--neon-emerald)", verticalAlign: "middle" }} />;
      case "warning":
        return <AlertTriangle size={16} style={{ color: "var(--neon-orange)", verticalAlign: "middle" }} />;
      case "fail":
      default:
        return <XCircle size={16} style={{ color: "var(--neon-ruby)", verticalAlign: "middle" }} />;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Top Banner Overview */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(255, 43, 86, 0.05)",
        border: "1px solid rgba(255, 43, 86, 0.2)",
        borderRadius: "8px",
        padding: "16px 20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {score >= 80 ? (
            <ShieldCheck size={28} style={{ color: "var(--neon-emerald)" }} />
          ) : (
            <ShieldAlert size={28} style={{ color: "var(--neon-ruby)" }} />
          )}
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
              Security Hardening Grade: {grade}
            </div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              Analysis calculated using SSL configuration and presence of core security HTTP headers.
            </div>
          </div>
        </div>
        <div style={{
          fontSize: "2rem",
          fontWeight: 800,
          fontFamily: "var(--font-mono)",
          color: score >= 80 ? "var(--neon-emerald)" : score >= 60 ? "var(--neon-orange)" : "var(--neon-ruby)"
        }}>
          {score}/100
        </div>
      </div>

      {/* SSL Status */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 16px",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid var(--border-muted)",
        borderRadius: "8px",
        fontSize: "0.95rem"
      }}>
        <span style={{ fontWeight: 600 }}>SSL/TLS Encryption</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, color: sslEnabled ? "var(--neon-emerald)" : "var(--neon-ruby)" }}>
          {sslEnabled ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          {sslEnabled ? "HTTPS Active (TLS Handshake Valid)" : "HTTP Only (Unencrypted Connection)"}
        </span>
      </div>

      {/* Table of Checked Headers */}
      <div style={{ overflowX: "auto" }}>
        <table className="security-audit-table">
          <thead>
            <tr>
              <th style={{ width: "35%" }}>Security Header</th>
              <th style={{ width: "15%" }}>Status</th>
              <th style={{ width: "50%" }}>Inspected Value / Diagnostic</th>
            </tr>
          </thead>
          <tbody>
            {headersChecked.map((header) => (
              <tr key={header.name}>
                <td>
                  <div className="security-header-name">{header.name}</div>
                  <div className="security-header-desc">{header.description}</div>
                </td>
                <td>
                  <span className={`security-badge-status ${header.status}`}>
                    {header.status}
                  </span>
                </td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", wordBreak: "break-all" }}>
                  {header.present ? (
                    <span style={{ color: "var(--text-primary)" }}>{header.value}</span>
                  ) : (
                    <span style={{ color: "var(--neon-ruby)" }}>[Header Not Sent by Web Server]</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
