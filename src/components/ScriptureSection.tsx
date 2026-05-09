import { BookMarked, Check, Copy, Quote } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function ScriptureSection() {
  const { scripture } = devotionalContent;
  const [copied, setCopied] = useState(false);

  const copyVerse = async () => {
    await navigator.clipboard.writeText(`${scripture.main.reference}\n${scripture.main.text}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="scripture" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={scripture.eyebrow}
            title="Roh Kebenaran memimpin ke dalam kebenaran."
            intro={scripture.explanation}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <article className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] border border-signal/28 bg-white/[0.055] p-7 shadow-glow backdrop-blur-2xl sm:p-10 lg:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent" />
            <div className="absolute -right-20 -top-20 size-64 rounded-full bg-signal/14 blur-3xl" />
            <Quote className="relative text-ember" size={34} />
            <p className="relative mt-7 text-balance text-2xl font-black leading-tight text-white sm:text-4xl">
              {scripture.main.text}
            </p>
            <div className="relative mt-7 inline-flex items-center gap-3 rounded-full border border-white/12 bg-night/60 px-4 py-2 text-sm font-bold text-signal">
              <BookMarked size={17} />
              {scripture.main.reference}
            </div>
            <button
              type="button"
              onClick={copyVerse}
              className="relative ml-0 mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-4 py-2 text-sm font-bold text-white/72 transition hover:border-signal/35 hover:bg-signal/12 hover:text-white sm:ml-3"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Ayat copied" : "Copy ayat"}
            </button>
          </article>
        </Reveal>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {scripture.supporting.map((verse, index) => (
            <Reveal key={verse.reference} delay={index * 0.06}>
              <article className="h-full rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055]">
                <p className="text-sm font-black text-ember">{verse.reference}</p>
                <p className="mt-3 text-sm leading-7 text-white/68">{verse.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
