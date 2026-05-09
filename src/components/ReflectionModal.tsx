import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { devotionalContent } from "../data/devotionalContent";

type ReflectionModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ReflectionModal({ open, onClose }: ReflectionModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousActiveElement?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-night/78 p-4 backdrop-blur-md sm:items-center"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-modal="true"
        aria-labelledby="reflection-title"
        className="glass-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] p-6 sm:p-8"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-ember/85">
              Personal Selah
            </p>
            <h2 id="reflection-title" className="text-2xl font-black text-white sm:text-3xl">
              {devotionalContent.reflection.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/65">
              {devotionalContent.reflection.intro}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Tutup refleksi pribadi"
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/8 text-white/70 transition hover:bg-white/14 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        <ol className="mt-7 space-y-4">
          {devotionalContent.reflection.questions.map((question, index) => (
            <li
              key={question}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-white/78"
            >
              <span className="mr-3 font-black text-signal">{index + 1}.</span>
              {question}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
