import { Compass, Footprints, Pause, SlidersHorizontal } from "lucide-react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const icons = [Pause, SlidersHorizontal, Compass, Footprints];

export function ListeningProcess() {
  const { process } = devotionalContent;

  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={process.eyebrow}
            title={process.title}
            intro={process.intro}
            align="center"
          />
        </Reveal>

        <div className="relative mt-12 grid gap-5 lg:grid-cols-4">
          <div className="absolute left-8 right-8 top-16 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />
          {process.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <article className="group relative h-full rounded-[2rem] border border-white/10 bg-night/62 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-signal/26">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="grid size-12 place-items-center rounded-2xl bg-signal/12 text-signal transition group-hover:bg-signal group-hover:text-night">
                      <Icon size={21} />
                    </div>
                    <span className="font-mono text-sm font-black text-white/28">{step.key}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">{step.title}</h3>
                  <p className="mt-2 font-semibold text-ember">{step.subtitle}</p>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-signal/80">
                      {step.verse.reference}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{step.verse.text}</p>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-white/64">{step.explanation}</p>
                  <p className="mt-4 rounded-2xl bg-white/[0.035] p-4 text-sm font-semibold leading-6 text-white/72">
                    {step.practice}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
