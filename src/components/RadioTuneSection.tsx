import { motion, useScroll, useTransform } from "framer-motion";
import { Radio, Waves } from "lucide-react";
import { useRef } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function RadioTuneSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const knobX = useTransform(scrollYProgress, [0.15, 0.78], ["4%", "82%"]);
  const clarity = useTransform(scrollYProgress, [0.2, 0.75], [0.22, 1]);
  const blur = useTransform(scrollYProgress, [0.2, 0.75], ["blur(7px)", "blur(0px)"]);

  const { illustration } = devotionalContent;

  return (
    <section ref={ref} className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal>
          <SectionHeader eyebrow={illustration.eyebrow} title={illustration.title} />
          <div className="mt-7 space-y-5 text-pretty text-base leading-8 text-white/68 sm:text-lg">
            {illustration.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-7 rounded-3xl border border-mint/18 bg-mint/8 p-5 text-lg font-black leading-snug text-white">
            {illustration.keyLine}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel overflow-hidden rounded-[2rem] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  Frequency Dial
                </p>
                <h3 className="mt-2 text-2xl font-black text-white">Tune the heart</h3>
              </div>
              <div className="grid size-12 place-items-center rounded-full bg-white/8 text-signal">
                <Radio />
              </div>
            </div>

            <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-white/10 bg-night/68 p-5">
              <div className="frequency-bg h-28 rounded-2xl opacity-70" />
              <div className="absolute left-8 right-8 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/10">
                <motion.div
                  className="absolute top-1/2 size-9 -translate-y-1/2 rounded-full border border-white/50 bg-gradient-to-br from-white to-signal shadow-glow"
                  style={{ left: knobX }}
                />
              </div>
              <div className="absolute inset-x-8 top-1/2 flex -translate-y-1/2 items-center justify-between text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/36">
                <span>Noise</span>
                <span>Stillness</span>
                <span>Obey</span>
              </div>
            </div>

            <motion.div
              className="mt-8 rounded-[1.75rem] border border-signal/22 bg-signal/10 p-6 text-center"
              style={{ opacity: clarity, filter: blur }}
            >
              <Waves className="mx-auto mb-4 text-signal" />
              <p className="text-balance text-3xl font-black leading-tight text-white">
                {illustration.reveal}
              </p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/58">
                Saat hati kembali kepada firman, doa, kejujuran, dan ketaatan,
                tuntunan Tuhan menjadi lebih mudah dikenali.
              </p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
