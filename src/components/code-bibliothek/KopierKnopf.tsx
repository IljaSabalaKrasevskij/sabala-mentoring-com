"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/* Kopiert `text` (oder was `holen` liefert) in die Zwischenablage und sagt kurz „Kopiert“. */
export default function KopierKnopf({ text, holen, wort = "Kopieren", className = "" }: { text?: string; holen?: () => string; wort?: string; className?: string }) {
  const [stand, setStand] = useState<"" | "ok" | "nein">("");
  return (
    <button
      type="button"
      className={`cb-kopieren ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text ?? holen?.() ?? "");
          setStand("ok");
        } catch {
          setStand("nein");
        }
        setTimeout(() => setStand(""), 2000);
      }}
    >
      {stand === "ok" ? <Check aria-hidden size={16} strokeWidth={2.4} /> : <Copy aria-hidden size={16} strokeWidth={2} />}
      <span aria-live="polite">{stand === "ok" ? "Kopiert" : stand === "nein" ? "Bitte markieren und kopieren" : wort}</span>
    </button>
  );
}
