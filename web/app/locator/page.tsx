"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Search, Phone, Building2, Wrench, ArrowRight } from "lucide-react";

type NetworkEntry = {
  id: string;
  name: string;
  kind: "hospital" | "garage";
  city: string;
  address: string;
  insurer: string;
  phone: string;
};

const NETWORK_ENTRIES: NetworkEntry[] = [
  { id: "h1", name: "Apollo Hospitals", kind: "hospital", city: "New Delhi", address: "Sarita Vihar, Mathura Road, New Delhi", insurer: "HDFC ERGO / Star Health / ICICI Lombard", phone: "011-71791090" },
  { id: "h2", name: "Max Super Speciality Hospital", kind: "hospital", city: "New Delhi", address: "1, 2 Press Enclave Road, Saket, New Delhi", insurer: "Star Health / Niva Bupa / Care Health", phone: "011-26515050" },
  { id: "h3", name: "Kokilaben Dhirubhai Ambani Hospital", kind: "hospital", city: "Mumbai", address: "Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West", insurer: "HDFC ERGO / ICICI Lombard / Bajaj Allianz", phone: "022-42696969" },
  { id: "h4", name: "Manipal Hospital", kind: "hospital", city: "Bengaluru", address: "98, HAL Old Airport Road, Bengaluru", insurer: "HDFC ERGO / Star Health / Tata AIG", phone: "080-25024444" },
  { id: "g1", name: "Competent Automobiles Cashless Hub", kind: "garage", city: "New Delhi", address: "F-14 Connaught Place / Okhla Phase III, New Delhi", insurer: "HDFC ERGO / Go Digit / ICICI Lombard", phone: "011-45700000" },
  { id: "g2", name: "Modi Hyundai Cashless Bodyshop", kind: "garage", city: "Mumbai", address: "Saki Vihar Road, Andheri East, Mumbai", insurer: "Tata AIG / Go Digit / Bajaj Allianz", phone: "022-61280000" },
  { id: "g3", name: "Advaith Motors Authorized Service", kind: "garage", city: "Bengaluru", address: "Outer Ring Road, Bellandur, Bengaluru", insurer: "HDFC ERGO / ICICI Lombard / Tata AIG", phone: "080-40404040" },
  { id: "g4", name: "Bimal Auto Agency Cashless Garage", kind: "garage", city: "Gurugram", address: "Sector 18, Udyog Vihar, Gurugram", insurer: "Go Digit / HDFC ERGO / New India", phone: "0124-4120000" },
];

export default function LocatorPage() {
  const [kind, setKind] = useState<"all" | "hospital" | "garage">("all");
  const [city, setCity] = useState("All Cities");
  const [query, setQuery] = useState("");

  const cities = useMemo(
    () => ["All Cities", ...Array.from(new Set(NETWORK_ENTRIES.map((e) => e.city)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NETWORK_ENTRIES.filter((item) => {
      if (kind !== "all" && item.kind !== kind) return false;
      if (city !== "All Cities" && item.city !== city) return false;
      if (q && !`${item.name} ${item.city} ${item.address} ${item.insurer}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [kind, city, query]);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh", background: "var(--bg)", padding: "48px 24px 80px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 28 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Cashless Network Directory
            </span>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: "var(--text)", margin: "6px 0 8px" }}>
              Cashless Hospitals &amp; Network Garages
            </h1>
            <p style={{ fontSize: 15, color: "var(--text-muted)", margin: 0 }}>
              Find cashless healthcare hospitals and authorized motor repair garages across India.
            </p>
          </div>

          <div
            style={{
              background: "white",
              padding: 20,
              borderRadius: 16,
              border: "1px solid var(--border)",
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              {(
                [
                  { id: "all", label: "All" },
                  { id: "hospital", label: "Hospitals" },
                  { id: "garage", label: "Garages" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setKind(tab.id)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: 10,
                    border: kind === tab.id ? "1px solid var(--primary)" : "1px solid var(--border)",
                    background: kind === tab.id ? "var(--primary)" : "white",
                    color: kind === tab.id ? "white" : "var(--text)",
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                padding: "9px 14px",
                borderRadius: 10,
                border: "1px solid var(--border)",
                fontSize: 13,
                fontWeight: 600,
                background: "white",
              }}
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <div style={{ flex: 1, minWidth: 220, position: "relative" }}>
              <Search size={16} color="var(--text-muted)" style={{ position: "absolute", left: 12, top: 11 }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hospital, garage, city, or insurer..."
                style={{
                  width: "100%",
                  padding: "9px 14px 9px 36px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  fontSize: 13,
                }}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 18 }}>
            {filtered.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "white",
                  borderRadius: 16,
                  border: "1px solid var(--border)",
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 99,
                      background: item.kind === "hospital" ? "#ECFDF5" : "#EFF6FF",
                      color: item.kind === "hospital" ? "#059669" : "#1D4ED8",
                    }}
                  >
                    {item.kind === "hospital" ? <Building2 size={12} /> : <Wrench size={12} />}
                    {item.kind === "hospital" ? "Cashless Hospital" : "Cashless Garage"}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)" }}>{item.city}</span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: "var(--text)", margin: 0 }}>{item.name}</h3>
                <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0, display: "flex", gap: 6 }}>
                  <MapPin size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  {item.address}
                </p>
                <div style={{ fontSize: 12, color: "var(--text)" }}>
                  <strong>Insurers:</strong> {item.insurer}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Phone size={13} /> {item.phone}
                  </span>
                  <Link href="/claims" style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 }}>
                    File Claim <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
