import { Sparkles } from "lucide-react";
import { useState } from "react";
import { ChallengeSection } from "./components/ChallengeSection";
import { ClosingSection } from "./components/ClosingSection";
import { CoreMessageSection } from "./components/CoreMessageSection";
import { DiscussionAccordion } from "./components/DiscussionAccordion";
import { FacilitatorNotes } from "./components/FacilitatorNotes";
import { HeroSection } from "./components/HeroSection";
import { ListeningProcess } from "./components/ListeningProcess";
import { NoiseSection } from "./components/NoiseSection";
import { RadioTuneSection } from "./components/RadioTuneSection";
import { ReflectionModal } from "./components/ReflectionModal";
import { ScriptureSection } from "./components/ScriptureSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { SessionFlowNav } from "./components/SessionFlowNav";
import { SignalVsNoise } from "./components/SignalVsNoise";
import { devotionalContent } from "./data/devotionalContent";
import { useDesktopLike } from "./hooks/useDesktopLike";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  const [reflectionOpen, setReflectionOpen] = useState(false);
  const desktopLike = useDesktopLike();
  useSmoothScroll();

  return (
    <div className="relative overflow-x-hidden pb-28 md:pb-0">
      <ScrollProgress />
      <HeroSection onOpenReflection={() => setReflectionOpen(true)} />
      <SessionFlowNav />

      <main>
        <NoiseSection />
        <ScriptureSection />
        <CoreMessageSection />
        <ListeningProcess />
        <SignalVsNoise />
        <RadioTuneSection />
        <DiscussionAccordion />
        <ChallengeSection />
        <FacilitatorNotes />
        <ClosingSection />
      </main>

      {desktopLike ? (
        <button
          type="button"
          onClick={() => setReflectionOpen(true)}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-signal/35 bg-night/82 px-4 py-3 text-sm font-bold text-white shadow-glow backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-signal/16"
        >
          <Sparkles size={17} className="text-signal" />
          {devotionalContent.reflection.buttonLabel}
        </button>
      ) : null}

      <ReflectionModal open={reflectionOpen} onClose={() => setReflectionOpen(false)} />
    </div>
  );
}
