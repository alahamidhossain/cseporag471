import Link from "next/link";

export default function Home() {
  return (
    <div className="fadeIn">
      <div className="page-header">
        <h1 className="page-title">Inventory <span style={{ color: "var(--primary)" }}>Dashboard</span></h1>
        <p className="page-subtitle">Welcome back. Here is what is happening today.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 style={{ color: "var(--primary)" }}>Suppliers</h3>
          <p>Manage your network of product providers and contact details.</p>
          <Link href="/suppliers" className="btn btn-primary">Manage Suppliers</Link>
        </div>

        <div className="dashboard-card">
          <h3 style={{ color: "var(--accent)" }}>Inventory</h3>
          <p>Monitor stock levels, track products, and manage logistics.</p>
          <Link href="/inventory" className="btn btn-primary">View Inventory</Link>
        </div>

        <div className="dashboard-card">
          <h3 style={{ color: "#f59e0b" }}>QR Generator</h3>
          <p>Generate instant QR codes for your product SKUs.</p>
          <Link href="/qrcode" className="btn btn-primary" style={{ backgroundColor: "#f59e0b" }}>Generate QR</Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Quick Actions</h3>
        </div>
        <div className="card-body" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/suppliers" className="btn btn-outline">+ Add Supplier</Link>
          <Link href="/inventory" className="btn btn-outline">Check Low Stock</Link>
          <Link href="/qrcode" className="btn btn-outline">Print Labels</Link>
        </div>
      </div>
    </div>
  );
}
