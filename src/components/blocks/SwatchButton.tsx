"use client";
import { useEffect, useState } from "react";
import s from "./blocks.module.css";

export function SwatchButton({ name, hex }: { name: string; hex: string }) {
  const [msg, setMsg] = useState("");
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 1600); return () => clearTimeout(t); }, [msg]);
  return (
    <button type="button" className={s.swatch} onClick={async () => {
      try { await navigator.clipboard.writeText(hex); setMsg("Copied"); } catch { setMsg("Could not copy"); }
    }}>
      <span className={s.chip} style={{ background: hex }} />
      <span>{name}</span>
      <span className={s.hex} role="status">{msg || hex}</span>
    </button>
  );
}
