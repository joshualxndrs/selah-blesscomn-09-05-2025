import { useEffect, useState } from "react";

function detectLowPerformance() {
  if (typeof window === "undefined") return false;

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const smallViewport = window.innerWidth < 768;
  const lowCpu = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;

  return media.matches || smallViewport || (coarsePointer && (lowCpu || lowMemory));
}

export function useLowPerformanceMode() {
  const [isLowPerformance, setIsLowPerformance] = useState(detectLowPerformance);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewportMedia = window.matchMedia("(max-width: 767px)");

    const update = () => {
      setIsLowPerformance(detectLowPerformance());
    };

    update();
    media.addEventListener("change", update);
    viewportMedia.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      media.removeEventListener("change", update);
      viewportMedia.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return isLowPerformance;
}
