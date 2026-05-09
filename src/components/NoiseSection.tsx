import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function NoiseSection() {
  const [quietBubbles, setQuietBubbles] = useState<string[]>([]);
  const { opening } = devotionalContent;

  const toggleBubble = (bubble: string) => {
    setQuietBubbles((current) =>
      current.includes(bubble)
        ? current.filter((item) => item !== bubble)
        : [...current, bubble],
    );
  };

  return (
    <section id="opening" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeader eyebrow={opening.eyebrow} title={opening.title} />
          <div className="mt-7 space-y-5 text-pretty text-base leading-8 text-white/68 sm:text-lg">
            {opening.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-ember/22 bg-ember/10 p-5 text-base font-semibold leading-7 text-white shadow-ember">
            {opening.keyMessage}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(77,217,255,0.16),transparent_30rem)]" />
            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  Tap the noise
                </p>
                <h3 className="mt-2 text-2xl font-black text-white">What gets louder?</h3>
              </div>
              <div className="grid size-12 place-items-center rounded-full bg-white/8 text-signal">
                {quietBubbles.length > 0 ? <VolumeX /> : <Volume2 />}
              </div>
            </div>

            <div className="relative mt-8 grid min-h-[22rem] grid-cols-2 gap-3 sm:grid-cols-3">
              {opening.noiseBubbles.map((bubble, index) => {
                const isQuiet = quietBubbles.includes(bubble);
                return (
                  <motion.button
                    key={bubble}
                    type="button"
                    onClick={() => toggleBubble(bubble)}
                    className={`min-h-28 rounded-[1.5rem] border p-4 text-left text-sm font-bold leading-5 transition ${
                      isQuiet
                        ? "border-mint/20 bg-mint/8 text-white/35"
                        : "border-white/12 bg-white/[0.055] text-white hover:border-signal/40 hover:bg-signal/10"
                    }`}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ marginTop: `${(index % 3) * 14}px` }}
                  >
                    <span className="mb-4 block text-xs text-white/36">0{index + 1}</span>
                    <span className={isQuiet ? "line-through decoration-mint/50" : ""}>
                      {bubble}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="relative mt-7 rounded-3xl border border-signal/20 bg-signal/10 p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal/80">
                when noise fades
              </p>
              <p className="mt-3 text-2xl font-black text-white">{opening.revealText}</p>
              <p className="mt-3 text-sm leading-6 text-white/58">
                Klik beberapa noise di atas. Bukan untuk menyangkal realitas, tetapi
                untuk mengingat bahwa suara itu tidak harus memimpin hati.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
