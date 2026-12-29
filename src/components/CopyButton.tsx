"use client";
import { Icon } from "./Icon";
import { useCopy } from "./useCopy";
import s from "./CopyButton.module.css";

/** An email that is too long for one line breaks after the @, not in the middle of a word. */
export function Value({ text }: { text: string }) {
  const at = text.indexOf("@") + 1;
  return <>{text.slice(0, at)}{at > 0 && <wbr />}{text.slice(at)}</>;
}

/** Click to copy. A tag pops up over the button to say it worked. */
export function CopyButton({ value, name = "Email", className = "btn mono", iconSize = 16, side = "left", showName = false }: { value: string; name?: string; className?: string; iconSize?: number; side?: "left" | "right"; showName?: boolean }) {
  const { state, copy } = useCopy(value);
  return (
    <span className={s.wrap} data-copy={state} data-side={side} data-cursor-label="Copy">
      <button type="button" className={className} onClick={copy} style={{ textTransform: "none" }}>
        <span className="sr">Copy </span>
        {showName && <span className="mono">{name} </span>}
        <span><Value text={value} /></span>
        <Icon name={state === "done" ? "check" : "copy"} size={iconSize} />
      </button>
      <span className={`mono ${s.tag}`} role="status">
        {state === "done" ? <span><Icon name="check" size={14} />{name} copied</span> : state === "failed" ? <span>Could not copy</span> : null}
      </span>
    </span>
  );
}
