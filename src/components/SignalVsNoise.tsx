import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import type { DiscernmentItem } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function DiscernmentCard({
  item,
  tone,
  selected,
  onToggle,
}: {
  item: DiscernmentItem;
  tone: "signal" | "noise";
  selected: boolean;
  onToggle: () => void;
}) {
  const Icon = tone === "signal" ? CheckCircle2 : XCircle;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group rounded-3xl border p-5 text-left transition hover:-translate-y-1 ${
        selected
          ? tone === "signal"
            ? "border-signal/48 bg-signal/[0.13] shadow-glow"
            : "border-ember/48 bg-ember/[0.13] shadow-ember"
          : tone === "signal"
            ? "border-signal/16 bg-signal/[0.07] hover:border-signal/35"
            : "border-ember/16 bg-ember/[0.06] hover:border-ember/35"
      }`}
    >
      <div
        className={`mb-4 grid size-10 place-items-center rounded-2xl ${
          tone === "signal" ? "bg-signal/12 text-signal" : "bg-ember/12 text-ember"
        }`}
      >
        <Icon size={19} />
      </div>
      <h4 className="text-base font-black text-white">{item.title}</h4>
      <p className="mt-2 text-sm leading-6 text-white/62">{item.description}</p>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-white/34">
        {selected ? "Ditandai untuk refleksi" : "Tap untuk tandai"}
      </p>
    </button>
  );
}

export function SignalVsNoise() {
  const { discernment } = devotionalContent;
  const [selectedSignals, setSelectedSignals] = useState<string[]>([]);
  const [selectedNoise, setSelectedNoise] = useState<string[]>([]);

  const toggleSelection = (
    title: string,
    selected: string[],
    setSelected: (value: string[]) => void,
  ) => {
    setSelected(
      selected.includes(title)
        ? selected.filter((item) => item !== title)
        : [...selected, title],
    );
  };

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={discernment.eyebrow}
            title={discernment.title}
            intro={discernment.intro}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/62 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Tandai kartu yang terasa relevan untuk dibawa ke diskusi atau doa pribadi.
            </span>
            <span className="shrink-0 rounded-full border border-white/10 bg-night/60 px-4 py-2 font-black text-white">
              {selectedSignals.length} signal / {selectedNoise.length} noise
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[2rem] border border-signal/18 bg-gradient-to-br from-signal/12 to-white/[0.035] p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid size-12 place-items-center rounded-2xl bg-signal/14 text-signal">
                  <CheckCircle2 />
                </div>
                <h3 className="text-xl font-black text-white">{discernment.signalTitle}</h3>
              </div>
              <div className="grid gap-4">
                {discernment.signal.map((item) => (
                  <DiscernmentCard
                    key={item.title}
                    item={item}
                    tone="signal"
                    selected={selectedSignals.includes(item.title)}
                    onToggle={() =>
                      toggleSelection(item.title, selectedSignals, setSelectedSignals)
                    }
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[2rem] border border-ember/18 bg-gradient-to-br from-ember/10 to-white/[0.03] p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid size-12 place-items-center rounded-2xl bg-ember/14 text-ember">
                  <HelpCircle />
                </div>
                <h3 className="text-xl font-black text-white">{discernment.noiseTitle}</h3>
              </div>
              <div className="grid gap-4">
                {discernment.noise.map((item) => (
                  <DiscernmentCard
                    key={item.title}
                    item={item}
                    tone="noise"
                    selected={selectedNoise.includes(item.title)}
                    onToggle={() => toggleSelection(item.title, selectedNoise, setSelectedNoise)}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
