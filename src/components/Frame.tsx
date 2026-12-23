import s from "./Frame.module.css";

/** A selected layer: outline, four handles and an optional name tag. */
export function Frame({ label, children, className = "", pad = false }: {
  label?: string; children: React.ReactNode; className?: string; pad?: boolean;
}) {
  return (
    <div className={`${s.frame} ${pad ? s.pad : ""} ${className}`}>
      {label && <span className={`mono ${s.label}`}>{label}</span>}
      {children}
      <Handles />
    </div>
  );
}
export function Handles() {
  return <span className={s.handles} aria-hidden="true"><i /><i /><i /><i /></span>;
}
