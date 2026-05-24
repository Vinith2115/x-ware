"use client";

import React from "react";
import { Terminal, Shield, Award, Trash2, Calendar } from "lucide-react";
import { ScanResult } from "../app/api/scan/route";

interface HistoryListProps {
  history: ScanResult[];
  onSelect: (data: ScanResult) => void;
  onRemove: (domain: string) => void;
  onClear: () => void;
}

export function HistoryList({ history, onSelect, onRemove, onClear }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="cyber-card" style={{ textAlign: "center", padding: "30px 10px", borderStyle: "dashed" }}>
        <Calendar size={32} style={{ color: "var(--text-muted)", marginBottom: 12 }} />
        <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-secondary)" }}>
          No Scan History Found
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 4 }}>
          Inspected sites will be recorded in your browser local cache.
        </p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
      {/* Header operations */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "0.85rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
          LOCAL STORAGE AUDIT LOG ({history.length} RECORDS)
        </div>
        <button
          onClick={onClear}
          style={{
            background: "transparent",
            border: "1px solid rgba(255, 43, 86, 0.3)",
            color: "var(--neon-ruby)",
            padding: "4px 10px",
            borderRadius: "4px",
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
            transition: "var(--transition-fast)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 43, 86, 0.1)";
            e.currentTarget.style.borderColor = "var(--neon-ruby)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(255, 43, 86, 0.3)";
          }}
        >
          CLEAR ARCHIVES
        </button>
      </div>

      {/* History Items */}
      <div className="history-list">
        {history.map((item) => (
          <div
            key={`${item.domain}-${item.scanTime}`}
            className="history-item"
            onClick={() => onSelect(item)}
          >
            <div className="history-domain-info">
              <div className="history-domain">{item.domain}</div>
              <div className="history-framework">
                <span>{item.frontend.framework}</span>
                <span style={{ color: "var(--text-muted)" }}>•</span>
                <span>{formatDate(item.scanTime)}</span>
              </div>
            </div>
            
            <div className="history-badge-grid" onClick={(e) => e.stopPropagation()}>
              <span className="history-mini-badge" style={{ 
                color: item.security.score >= 80 ? "var(--neon-emerald)" : "var(--neon-orange)", 
                borderColor: item.security.score >= 80 ? "rgba(0, 255, 136, 0.2)" : "rgba(255, 140, 0, 0.2)" 
              }}>
                {item.security.grade}
              </span>
              <span className="history-mini-badge">
                {item.architecture.complexityTier}
              </span>
              <button
                onClick={() => onRemove(item.domain)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 4px",
                  transition: "var(--transition-fast)"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "var(--neon-ruby)"}
                onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
