import { ChevronDown, Menu, Radio } from "lucide-react";
import { useEffect, useState } from "react";
import { devotionalContent } from "../data/devotionalContent";
import { useDesktopLike } from "../hooks/useDesktopLike";

export function SessionFlowNav() {
  const [activeId, setActiveId] = useState(devotionalContent.sessionFlow[0].targetId);
  const [open, setOpen] = useState(true);
  const desktopLike = useDesktopLike();
  const activeIndex = Math.max(
    devotionalContent.sessionFlow.findIndex((item) => item.targetId === activeId),
    0,
  );
  const activeItem = devotionalContent.sessionFlow[activeIndex];
  const progress = ((activeIndex + 1) / devotionalContent.sessionFlow.length) * 100;

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.44, 380);
      const sections = devotionalContent.sessionFlow
        .map((item) => {
          const element = document.getElementById(item.targetId);
          if (!element) return null;
          return {
            id: item.targetId,
            top: element.getBoundingClientRect().top + window.scrollY,
          };
        })
        .filter(Boolean) as Array<{ id: string; top: number }>;

      let current = sections[0]?.id ?? devotionalContent.sessionFlow[0].targetId;
      for (const section of sections) {
        if (section.top <= marker) {
          current = section.id;
        } else {
          break;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      setActiveId(
        nearBottom
          ? devotionalContent.sessionFlow[devotionalContent.sessionFlow.length - 1].targetId
          : current,
      );
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const scrollTo = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    setActiveId(targetId);
    const offset = desktopLike ? (open ? 104 : 72) : 20;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const surfacePosition = desktopLike
    ? "pointer-events-none fixed inset-x-0 top-4 z-40 px-4"
    : "fixed inset-x-3 bottom-3 z-40";
  const surfaceWidth = desktopLike ? "mx-auto max-w-6xl" : "w-full";

  return (
    <nav aria-label="Session flow" className={surfacePosition}>
      <div
        className={`${surfaceWidth} pointer-events-auto overflow-hidden rounded-[1.65rem] border border-white/12 bg-night/78 shadow-[0_18px_70px_rgba(0,0,0,0.38)] backdrop-blur-2xl`}
      >
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left sm:px-5"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-signal/30 bg-signal/10 text-signal">
              {open ? <Radio size={18} /> : <Menu size={18} />}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.66rem] font-bold uppercase tracking-[0.26em] text-white/45">
                Session Flow
              </span>
              <span className="mt-1 block truncate text-sm font-black text-white sm:text-base">
                Step {activeIndex + 1} / {devotionalContent.sessionFlow.length}:{" "}
                {activeItem.label}
              </span>
            </span>
          </span>
          <ChevronDown
            size={20}
            className={`shrink-0 text-white/62 transition ${open ? "rotate-180" : ""}`}
          />
        </button>

        <div className="h-1 bg-white/8">
          <div
            className="h-full bg-gradient-to-r from-signal via-violet to-ember transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {open ? (
          <div
            className={`border-t border-white/10 p-3 ${
              desktopLike
                ? "flex flex-wrap items-center justify-center gap-2"
                : "no-scrollbar flex items-center gap-2 overflow-x-auto"
            }`}
          >
            {devotionalContent.sessionFlow.map((item) => {
              const isActive = item.targetId === activeId;
              return (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => scrollTo(item.targetId)}
                  className={`rounded-full border px-4 py-3 text-sm font-bold transition ${
                    isActive
                      ? "border-signal/50 bg-signal/14 text-white shadow-glow"
                      : "border-white/10 bg-white/[0.035] text-white/60 hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/[0.055] hover:text-white"
                  } ${desktopLike ? "" : "shrink-0"}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </nav>
  );
}
