import { CalendarDays, CheckCircle2, Circle } from "lucide-react";
import { useEffect, useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function ChallengeSection() {
  const { challenge } = devotionalContent;
  const [completedDays, setCompletedDays] = useState<string[]>([]);
  const completion = Math.round((completedDays.length / challenge.days.length) * 100);

  useEffect(() => {
    const stored = window.localStorage.getItem("ignite-tune-in-challenge");
    if (stored) {
      setCompletedDays(JSON.parse(stored) as string[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("ignite-tune-in-challenge", JSON.stringify(completedDays));
  }, [completedDays]);

  const toggleDay = (day: string) => {
    setCompletedDays((current) =>
      current.includes(day) ? current.filter((item) => item !== day) : [...current, day],
    );
  };

  return (
    <section id="challenge" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={challenge.eyebrow}
            title={challenge.title}
            intro={challenge.intro}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-8 max-w-3xl rounded-[1.75rem] border border-mint/18 bg-mint/[0.07] p-5">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-mint/80">
                  Challenge progress
                </p>
                <p className="mt-2 text-lg font-black text-white">
                  {completedDays.length} dari {challenge.days.length} hari ditandai
                </p>
              </div>
              <span className="text-3xl font-black text-mint">{completion}%</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mint via-signal to-ember transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {challenge.days.map((day, index) => (
            <Reveal key={day.day} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => toggleDay(day.day)}
                className={`flex h-full min-h-56 w-full flex-col rounded-[1.6rem] border p-5 text-left transition hover:-translate-y-1 ${
                  completedDays.includes(day.day)
                    ? "border-mint/40 bg-mint/[0.1] shadow-[0_0_36px_rgba(97,228,189,0.12)]"
                    : "border-white/10 bg-white/[0.04] hover:border-mint/24 hover:bg-mint/[0.07]"
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-mint/80">
                    {day.day}
                  </span>
                  {completedDays.includes(day.day) ? (
                    <CheckCircle2 size={18} className="text-mint" />
                  ) : (
                    <CalendarDays size={17} className="text-white/36" />
                  )}
                </div>
                <h3 className="text-lg font-black leading-tight text-white">{day.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/62">{day.action}</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-black uppercase tracking-[0.16em] text-white/38">
                  {completedDays.includes(day.day) ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  {completedDays.includes(day.day) ? "Done" : "Mark done"}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
