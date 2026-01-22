"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ContactForm() {
  const sp = useSearchParams();
  const initialService = useMemo(() => sp.get("service") ?? "", [sp]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: initialService,
    message: "",
    company: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setStatus("error");
        setError(data?.error ?? "No se pudo enviar. Intenta de nuevo.");
        return;
      }

      setStatus("ok");
      setForm({ name: "", email: "", service: initialService, message: "", company: "" });
    } catch {
      setStatus("error");
      setError("Error de red. Intenta de nuevo.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card" style={{ marginTop: 16, display: "grid", gap: 12 }}>
      {/* honeypot */}
      <input
        value={form.company}
        onChange={(e) => setForm((s) => ({ ...s, company: e.target.value }))}
        autoComplete="off"
        tabIndex={-1}
        style={{ position: "absolute", left: -9999, top: -9999 }}
        aria-hidden="true"
      />

      <label style={{ display: "grid", gap: 6 }}>
        <span className="small">Nombre</span>
        <input className="input" required value={form.name}
          onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} />
      </label>

      <label style={{ display: "grid", gap: 6 }}>
        <span className="small">Email</span>
        <input className="input" required type="email" value={form.email}
          onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
      </label>

      <label style={{ display: "grid", gap: 6 }}>
        <span className="small">Servicio (opcional)</span>
        <input className="input" value={form.service}
          onChange={(e) => setForm((s) => ({ ...s, service: e.target.value }))} />
      </label>

      <label style={{ display: "grid", gap: 6 }}>
        <span className="small">Mensaje</span>
        <textarea className="textarea" required rows={6} value={form.message}
          onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))} />
      </label>

      <button className="btn" disabled={status === "loading"}>
        {status === "loading" ? "Enviando..." : "Enviar"}
      </button>

      {status === "ok" && <div className="ok">✅ Mensaje enviado.</div>}
      {status === "error" && <div className="bad">❌ {error}</div>}
    </form>
  );
}
