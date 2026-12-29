import { useEffect, useState } from "react";

/** Older browsers, and phones opening the site over plain http, have no clipboard API. */
function copyByHand(value: string) {
  const box = Object.assign(document.createElement("textarea"), { value, readOnly: true });
  box.style.cssText = "position:fixed;top:0;opacity:0";
  const focused = document.activeElement as HTMLElement | null;
  document.body.append(box);
  box.select();
  const ok = document.execCommand("copy");
  box.remove();
  focused?.focus({ preventScroll: true });
  if (!ok) throw new Error("Copy failed");
}

/** Copies a value and remembers for a moment how it went. */
export function useCopy(value: string) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!count) return;
    const t = setTimeout(() => setState("idle"), 2400);
    return () => clearTimeout(t);
  }, [count]);
  async function copy() {
    let result: "done" | "failed" = "done";
    try { await navigator.clipboard.writeText(value); } catch {
      try { copyByHand(value); } catch { result = "failed"; }
    }
    setState(result);
    setCount((n) => n + 1);
  }
  return { state, copy };
}
