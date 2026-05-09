import { BookOpen, MessageCircle, Radio } from "lucide-react";
import { lazy, Suspense } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { useDesktopLike } from "../hooks/useDesktopLike";
import { useLowPerformanceMode } from "../hooks/useLowPerformanceMode";
import { Reveal } from "./Reveal";
import { SignalFallback } from "./SignalFallback";

const ThreeSignalScene = lazy(() => import("./ThreeSignalScene"));

type HeroSectionProps = {
  onOpenReflection: () => void;
};

export function HeroSection({ onOpenReflection }: HeroSectionProps) {
  const lowPerformance = useLowPerformanceMode();
  const desktopLike = useDesktopLike();

  const scrollTo = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="relative isolate min-h-[92vh] overflow-hidden px-4 pb-16 pt-20 sm:px-6 md:pt-36 lg:px-8"
      style={desktopLike ? { paddingTop: "10rem" } : undefined}
    >
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-signal/15 blur-3xl sm:h-[32rem] sm:w-[32rem]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <Reveal>
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              <Radio size={16} className="text-signal" />
              {devotionalContent.hero.label}
            </div>

            <h1 className="text-balance text-6xl font-black leading-[0.86] tracking-normal text-white sm:text-7xl lg:text-8xl">
              {devotionalContent.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-signal sm:text-3xl">
              {devotionalContent.hero.subtitle}
            </p>
            <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-white/70 sm:text-lg">
              {devotionalContent.hero.copy}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollTo("opening")}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-4 text-sm font-black text-night transition hover:-translate-y-0.5 hover:bg-signal"
              >
                <BookOpen size={18} />
                {devotionalContent.hero.primaryCta}
              </button>
              <button
                type="button"
                onClick={() => scrollTo("discussion")}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/14 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-ember/50 hover:bg-ember/12"
              >
                <MessageCircle size={18} />
                {devotionalContent.hero.secondaryCta}
              </button>
              <button
                type="button"
                onClick={onOpenReflection}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-signal/30 bg-signal/10 px-6 py-4 text-sm font-bold text-signal transition hover:-translate-y-0.5 hover:bg-signal/18"
              >
                {devotionalContent.reflection.buttonLabel}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="absolute inset-x-10 top-1/2 h-px signal-line opacity-60" />
          {lowPerformance ? (
            <SignalFallback />
          ) : (
            <Suspense fallback={<SignalFallback />}>
              <ThreeSignalScene />
            </Suspense>
          )}
          <div className="mx-auto -mt-4 max-w-sm rounded-3xl border border-white/10 bg-night/50 p-4 text-center text-sm leading-6 text-white/60 backdrop-blur-xl">
            Signal bukan untuk dipandangi saja. Ia mengundang hati untuk berhenti,
            menyaring, dan merespons.
          </div>
        </Reveal>
      </div>
    </header>
  );
}
