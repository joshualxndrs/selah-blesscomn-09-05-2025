import { CheckCircle2, Flame } from "lucide-react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function CoreMessageSection() {
  const { coreMessage } = devotionalContent;

  return (
    <section id="message" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <Reveal>
          <SectionHeader
            eyebrow={coreMessage.eyebrow}
            title={coreMessage.title}
            intro={coreMessage.intro}
          />
          <p className="mt-6 text-pretty text-base leading-8 text-white/68 sm:text-lg">
            {coreMessage.explanation}
          </p>
          <div className="mt-8 rounded-[1.75rem] border border-ember/24 bg-gradient-to-br from-ember/16 to-white/[0.035] p-6">
            <Flame className="mb-4 text-ember" />
            <p className="text-pretty text-xl font-black leading-snug text-white">
              {coreMessage.keyLine}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {coreMessage.points.map((point, index) => (
            <Reveal key={point} delay={index * 0.05}>
              <div className="group flex gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-signal/25 hover:bg-signal/8">
                <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-signal/12 text-signal transition group-hover:bg-signal group-hover:text-night">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-lg font-black text-white">Tuntunan sehari-hari</p>
                  <p className="mt-2 text-base leading-7 text-white/66">{point}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
