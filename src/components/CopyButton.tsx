"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export function CopyButton({ value, className = "btn mono" }: { value: string; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  async function copy() {
    try { await navigator.clipboard.writeText(value); setState("done"); } catch { setState("failed"); }
  }
  return (
    <button type="button" className={className} onClick={copy} style={{ textTransform: "none" }}>
      {value}
      <Icon name={state === "done" ? "check" : "copy"} size={16} />
      <span className="sr" role="status">
        {state === "done" ? "Copied" : state === "failed" ? "Copy failed. Select the text and copy it yourself." : ""}
      </span>
      <span className="sr">Copy</span>
    </button>
  );
}
