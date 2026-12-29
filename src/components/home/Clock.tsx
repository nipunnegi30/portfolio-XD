"use client";
import { useEffect, useState } from "react";

/** The time where the designer is, not where the visitor is. */
export function Clock({ timeZone, city, className }: { timeZone: string; city: string; className?: string }) {
  const [now, setNow] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", second: "2-digit" });
    const tick = () => setNow(format.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [timeZone]);
  return <p className={className}><span className="sr">Time in {city}: </span>{now || "\u00a0"}</p>;
}
