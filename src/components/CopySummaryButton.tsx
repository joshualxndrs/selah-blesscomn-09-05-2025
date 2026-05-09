import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";

export function CopySummaryButton() {
  const [copied, setCopied] = useState(false);

  const copySummary = async () => {
    await navigator.clipboard.writeText(devotionalContent.share.summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copySummary}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-night transition hover:-translate-y-0.5 hover:bg-signal"
    >
      {copied ? <Check size={17} /> : <Copy size={17} />}
      {copied ? devotionalContent.share.copiedLabel : devotionalContent.share.buttonLabel}
    </button>
  );
}
