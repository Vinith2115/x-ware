"use client";

import React, { useEffect, useState, useRef } from "react";
import { ShieldAlert, Cpu } from "lucide-react";

interface ScanningOverlayProps {
  targetUrl: string;
  onComplete: () => void;
}

export function ScanningOverlay({ targetUrl, onComplete }: ScanningOverlayProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const logDatabase = [
    `[INFO] Target acquired: ${targetUrl}`,
    "[INFO] Initializing server-side inspection socket...",
    "[INFO] Querying DNS servers for MX, A, and TXT records...",
    "[SUCCESS] DNS mapping resolved to cloud provider gateway.",
    "[INFO] Establishing secure TLS v1.3 handshake...",
    "[SUCCESS] HTTPS socket created successfully. Cipher: ECDHE-RSA-AES128-GCM-SHA256",
    "[INFO] Dispatching HEAD & GET requests with browser-emulated User-Agent...",
    "[INFO] Processing response headers: extracting Server, Content-Type, cookies...",
    "[SUCCESS] HTTP Response: 200 OK received.",
    "[INFO] Analyzing Security policy: HSTS, CSP, X-Frame, CORS...",
    "[WARN] Missing Content-Security-Policy! Vulnerability to script injections high.",
    "[INFO] Injecting virtual DOM parser into HTML text stream...",
    "[INFO] Querying script references: matching React/Webpack/Nuxt/Vite signatures...",
    "[INFO] Scanning stylesheet targets: evaluating Tailwind/Bootstrap definitions...",
    "[INFO] Compiling analytics tracker nodes: checking GA, Plausible, Mixpanel...",
    "[INFO] Interrogating database connections: comparing confidence matrix signatures...",
    "[SUCCESS] Extrapolating infrastructure architecture map...",
    "[SUCCESS] Analysis finalized. Syncing data nodes to dashboard..."
  ];

  // Increment progress and show logs sequentially
  useEffect(() => {
    let currentLogIndex = 0;
    setLogs([logDatabase[0]]);

    const logInterval = setInterval(() => {
      currentLogIndex++;
      if (currentLogIndex < logDatabase.length) {
        setLogs((prev) => [...prev, logDatabase[currentLogIndex]]);
      } else {
        clearInterval(logInterval);
      }
    }, 280);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 1;
      });
    }, 45);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, []);

  // Auto-scroll terminal logs
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const getLogClass = (line: string) => {
    if (line.includes("[SUCCESS]")) return "terminal-line success";
    if (line.includes("[WARN]")) return "terminal-line warn";
    if (line.includes("[ERROR]")) return "terminal-line error";
    return "terminal-line info";
  };

  return (
    <div className="scan-overlay-container">
      <div style={{ position: "absolute", top: 15, right: 20, fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
        X-RAY PROCESS ID: {Math.floor(100000 + Math.random() * 900000)}
      </div>
      
      <div className="scan-overlay-grid">
        {/* Radar/Scan effect */}
        <div className="scan-visualizer">
          <div className="xray-target">
            <div className="xray-core">
              <div className="xray-beam"></div>
              <Cpu size={55} className="xray-icon-center" />
            </div>
          </div>
          <div className="xray-progress-circle">
            SCANNING: {progress}%
          </div>
          <div style={{ 
            fontFamily: "var(--font-mono)", 
            fontSize: "0.8rem", 
            color: "var(--text-secondary)", 
            marginTop: 10,
            letterSpacing: "1px",
            textTransform: "uppercase"
          }}>
            {progress < 30 && "Negotiating connections..."}
            {progress >= 30 && progress < 60 && "Parsing HTML bundles..."}
            {progress >= 60 && progress < 90 && "Correlating stacks..."}
            {progress >= 90 && "Finalizing output..."}
          </div>
        </div>

        {/* Terminal logs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ 
            fontFamily: "var(--font-mono)", 
            fontSize: "0.85rem", 
            textTransform: "uppercase", 
            letterSpacing: "1.5px", 
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 6px #00ff88", animation: "flicker 1.5s infinite" }}></span>
            Heuristic Engine Diagnostics
          </div>
          <div className="scan-terminal">
            {logs.map((log, index) => (
              <div key={index} className={getLogClass(log)}>
                {log}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
