"use client";

import { useState } from "react";

export default function QRCodePage() {
  const [sku, setSku] = useState("");
  const [qrCode, setQrCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!sku) return;

    setLoading(true);
    setError("");
    setQrCode(null);

    try {
      const res = await fetch(`/api/qrcode?sku=${encodeURIComponent(sku)}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate QR code");
      }
      const data = await res.json();
      setQrCode(data.qrCode);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = qrCode;
    link.download = `qrcode-${sku}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fadeIn">
      <div className="page-header" style={{ textAlign: "center" }}>
        <h1 className="page-title">QR Code <span style={{ color: "var(--primary)" }}>Generator</span></h1>
        <p className="page-subtitle">Generate high-resolution QR codes for inventory labels.</p>
      </div>

      <div className="qr-container">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Generate QR Code</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleGenerate} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="form-group">
                <label className="form-label">Enter Product SKU</label>
                <input
                  className="input"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. LAP-X1-2024"
                  style={{ fontSize: "15px", textAlign: "center" }}
                />
              </div>

              <button className="btn btn-primary" disabled={loading || !sku} style={{ width: "100%", padding: "12px" }}>
                {loading ? "Generating..." : "Generate QR Code"}
              </button>
            </form>

            {error && (
              <div className="message message-error mt-16">
                {error}
              </div>
            )}

            {qrCode && (
              <div className="qr-result" style={{ animation: "scaleUp 0.3s ease-out" }}>
                <div className="qr-image-wrapper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrCode} alt={`QR Code for ${sku}`} style={{ width: "200px", height: "200px", display: "block" }} />
                </div>
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                  <div style={{ fontWeight: 600, marginBottom: "12px", fontSize: "14px" }}>SKU: {sku}</div>
                  <button onClick={handleDownload} className="btn btn-outline" style={{ borderColor: "var(--primary)", color: "var(--primary)" }}>
                    Download PNG
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
