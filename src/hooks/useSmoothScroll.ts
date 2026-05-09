import { useEffect } from "react";

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame = 0;
    let lenisInstance: { raf: (time: number) => void; destroy: () => void } | undefined;

    import("lenis")
      .then(({ default: Lenis }) => {
        lenisInstance = new Lenis({
          duration: 1.05,
          smoothWheel: true,
          wheelMultiplier: 0.85,
        });

        const raf = (time: number) => {
          lenisInstance?.raf(time);
          animationFrame = requestAnimationFrame(raf);
        };

        animationFrame = requestAnimationFrame(raf);
      })
      .catch(() => {
        document.documentElement.style.scrollBehavior = "smooth";
      });

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
      lenisInstance?.destroy();
    };
  }, []);
}
