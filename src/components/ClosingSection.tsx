import { Heart, Send } from "lucide-react";
import { devotionalContent } from "../data/devotionalContent";
import { CopySummaryButton } from "./CopySummaryButton";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function ClosingSection() {
  const { closing, share } = devotionalContent;

  return (
    <section id="closing" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader eyebrow={closing.eyebrow} title={closing.title} align="center" />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 rounded-[2.25rem] border border-white/12 bg-white/[0.045] p-6 backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="mx-auto max-w-3xl space-y-5 text-pretty text-base leading-8 text-white/70 sm:text-lg">
              {closing.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mx-auto mt-9 max-w-3xl rounded-3xl border border-signal/22 bg-signal/10 p-6 text-center">
              <Heart className="mx-auto mb-4 text-signal" />
              <p className="text-balance text-2xl font-black leading-tight text-white">
                {closing.punchline}
              </p>
            </div>

            <div className="mx-auto mt-7 max-w-3xl rounded-3xl border border-ember/22 bg-ember/10 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-ember/85">
                Prayer
              </p>
              <p className="mt-4 text-pretty text-lg font-semibold leading-8 text-white">
                {closing.prayer}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 rounded-[2rem] border border-white/10 bg-night/70 p-6 sm:p-7">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-3 text-signal">
                  <Send size={19} />
                  <h3 className="text-xl font-black text-white">{share.title}</h3>
                </div>
                <p className="text-sm leading-7 text-white/62">{share.summary}</p>
              </div>
              <CopySummaryButton />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
