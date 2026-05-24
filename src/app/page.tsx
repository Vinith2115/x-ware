"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Globe, Award, Sparkles, Shield, Cpu, RefreshCw, Layers, History, HelpCircle, ArrowRightLeft } from "lucide-react";
import { ScannerForm } from "@/components/ScannerForm";
import { PopularSites } from "@/components/PopularSites";
import { ScanningOverlay } from "@/components/ScanningOverlay";
import { Dashboard } from "@/components/Dashboard";
import { ComparePanel } from "@/components/ComparePanel";
import { HistoryList } from "@/components/HistoryList";
import { ScanResult } from "./api/scan/route";

export default function Home() {
  const [targetUrl, setTargetUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [pendingResult, setPendingResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [activeView, setActiveView] = useState<"scan" | "compare" | "history">("scan");
  const [dashboardTab, setDashboardTab] = useState("stack");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load history from local storage on mount
  useEffect(() => {
    try {
      const cached = localStorage.getItem("x-ray-scan-history");
      if (cached) {
        setHistory(JSON.parse(cached));
      }
    } catch (e) {
      console.error("Failed to read scan history", e);
    }
  }, []);

  // Save history helper
  const saveHistory = (newHistory: ScanResult[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem("x-ray-scan-history", JSON.stringify(newHistory));
    } catch (e) {
      console.error("Failed to save scan history", e);
    }
  };

  const handleScan = async (url: string, forceSimulate: boolean) => {
    setIsLoading(true);
    setErrorMessage(null);
    setTargetUrl(url);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, simulate: forceSimulate }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to inspect host configuration");
      }

      const result: ScanResult = await response.json();
      setPendingResult(result);
      // Trigger the terminal logs overlay
      setScanning(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Unable to contact target domain. Ensure the URL is valid.");
      setIsLoading(false);
    }
  };

  const handleScanOverlayComplete = () => {
    if (pendingResult) {
      setScanResult(pendingResult);
      
      // Add to history (remove old duplicate of same domain)
      const filteredHistory = history.filter(
        (item) => item.domain !== pendingResult.domain
      );
      const updatedHistory = [pendingResult, ...filteredHistory];
      saveHistory(updatedHistory);
    }
    setScanning(false);
    setIsLoading(false);
    setDashboardTab("stack");
    setActiveView("scan");
  };

  const handleSelectHistoryItem = (item: ScanResult) => {
    setScanResult(item);
    setDashboardTab("stack");
    setActiveView("scan");
  };

  const handleRemoveHistoryItem = (domain: string) => {
    const updatedHistory = history.filter((item) => item.domain !== domain);
    saveHistory(updatedHistory);
    // If deleted the current scan result, clear it
    if (scanResult && scanResult.domain === domain) {
      setScanResult(null);
    }
  };

  const handleClearHistory = () => {
    saveHistory([]);
    setScanResult(null);
  };

  return (
    <div className="cyber-bg-container">
      {/* Background aesthetics */}
      <div className="cyber-bg">
        <div className="cyber-glow-orbs">
          <div className="orb-1"></div>
          <div className="orb-2"></div>
        </div>
      </div>

      <main className="app-container">
        {/* Header Title */}
        <header className="header">
          <h1>Software X-Ray</h1>
          <p>
            Point at any running app or site to inspect frontend frameworks, backend stacks, APIs, CDNs, database models, and security hardening.
          </p>
        </header>

        {/* Navigation Tabs (Top level) */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div className="cyber-card" style={{ padding: "6px 8px", borderRadius: 40, display: "flex", gap: 6, background: "rgba(13, 20, 38, 0.75)" }}>
            <button 
              className={`popular-tag ${activeView === "scan" ? "active" : ""}`}
              onClick={() => setActiveView("scan")}
              style={{
                background: activeView === "scan" ? "rgba(0, 240, 255, 0.15)" : "transparent",
                borderColor: activeView === "scan" ? "var(--neon-cyan)" : "transparent",
                color: activeView === "scan" ? "var(--neon-cyan)" : "var(--text-secondary)",
                borderRadius: "30px",
                borderStyle: "solid"
              }}
            >
              <Cpu size={14} />
              <span>Inspector Scan</span>
            </button>

            <button 
              className={`popular-tag ${activeView === "compare" ? "active" : ""}`}
              onClick={() => setActiveView("compare")}
              style={{
                background: activeView === "compare" ? "rgba(189, 0, 255, 0.15)" : "transparent",
                borderColor: activeView === "compare" ? "var(--neon-purple)" : "transparent",
                color: activeView === "compare" ? "var(--neon-purple)" : "var(--text-secondary)",
                borderRadius: "30px",
                borderStyle: "solid"
              }}
            >
              <ArrowRightLeft size={14} />
              <span>Compare Stacks</span>
            </button>

            <button 
              className={`popular-tag ${activeView === "history" ? "active" : ""}`}
              onClick={() => setActiveView("history")}
              style={{
                background: activeView === "history" ? "rgba(0, 255, 136, 0.15)" : "transparent",
                borderColor: activeView === "history" ? "var(--neon-emerald)" : "transparent",
                color: activeView === "history" ? "var(--neon-emerald)" : "var(--text-secondary)",
                borderRadius: "30px",
                borderStyle: "solid"
              }}
            >
              <History size={14} />
              <span>Scan Archive ({history.length})</span>
            </button>
          </div>
        </div>

        {/* View Layout Router */}
        {activeView === "scan" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {/* Input Bar Section */}
            {!scanning && (
              <div className="cyber-card" style={{ padding: "30px 24px" }}>
                <ScannerForm onScan={handleScan} isLoading={isLoading} />
                
                {errorMessage && (
                  <div style={{
                    marginTop: 15,
                    padding: "10px 16px",
                    background: "rgba(255, 43, 86, 0.1)",
                    border: "1px solid var(--neon-ruby)",
                    color: "#ff8da5",
                    borderRadius: "6px",
                    fontSize: "0.9rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}>
                    <Shield size={16} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <PopularSites onSelect={(url) => handleScan(url, false)} disabled={isLoading} />
              </div>
            )}

            {/* Scan Overlay sequence */}
            {scanning && (
              <ScanningOverlay targetUrl={targetUrl} onComplete={handleScanOverlayComplete} />
            )}

            {/* Scan Result Dashboard */}
            {!scanning && scanResult && (
              <Dashboard 
                data={scanResult} 
                activeTab={dashboardTab} 
                onSelectTab={setDashboardTab} 
              />
            )}

            {/* Empty scan prompt */}
            {!scanning && !scanResult && (
              <div className="cyber-card" style={{ textAlign: "center", padding: "60px 40px" }}>
                <Cpu size={48} style={{ color: "var(--neon-cyan)", marginBottom: 16, animation: "float-slow 6s ease-in-out infinite" }} />
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: 8 }}>X-Ray Engine Ready</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "1rem", maxWidth: "500px", margin: "0 auto" }}>
                  Provide a web URL above or click on a popular preset stack to dissect and visualize its infrastructure footprint.
                </p>
              </div>
            )}
          </div>
        )}

        {activeView === "compare" && (
          <ComparePanel history={history} />
        )}

        {activeView === "history" && (
          <div className="cyber-card">
            <HistoryList 
              history={history} 
              onSelect={handleSelectHistoryItem}
              onRemove={handleRemoveHistoryItem}
              onClear={handleClearHistory}
            />
          </div>
        )}

        {/* Footer */}
        <footer className="footer">
          <div>
            Built with extreme precision for pair-programming demonstration purposes.
          </div>
          <div>
            Powered by Next.js &amp; Custom Vanilla CSS • <span className="footer-link">Software X-Ray System v1.2.0</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
