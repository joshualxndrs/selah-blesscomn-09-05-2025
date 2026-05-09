import { ChevronDown, Clock, Mic, MoveRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";

const noteItems = [
  { key: "estimatedDuration", label: "Estimated flow duration", Icon: Clock },
  { key: "openingQuestion", label: "Suggested opening question", Icon: Mic },
  { key: "messageToDiscussionTransition", label: "Message to discussion transition", Icon: MoveRight },
  { key: "closingPrayerCue", label: "Closing prayer cue", Icon: Sparkles },
] as const;

export function FacilitatorNotes() {
  const [open, setOpen] = useState(false);
  const notes = devotionalContent.facilitatorNotes;

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-ember/18 bg-ember/[0.065]">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
          >
            <span>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-ember/85">
                Facilitator Notes
              </span>
              <span className="mt-2 block text-2xl font-black text-white">{notes.title}</span>
            </span>
            <ChevronDown
              className={`shrink-0 text-white/60 transition ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open ? (
            <div className="grid gap-4 border-t border-white/10 p-5 sm:p-6 md:grid-cols-2">
              {noteItems.map(({ key, label, Icon }) => (
                <article key={key} className="rounded-3xl border border-white/10 bg-night/42 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-2xl bg-ember/12 text-ember">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white/80">
                      {label}
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-white/64">{notes[key]}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
