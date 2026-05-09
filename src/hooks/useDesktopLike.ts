import { useEffect, useState } from "react";

function detectDesktopLike() {
  if (typeof window === "undefined") return true;

  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const wideViewport = window.innerWidth >= 840;
  const desktopScreen = window.screen.width >= 900 && !coarsePointer;
  const tabletScreen = window.screen.width >= 1024 && coarsePointer;

  return wideViewport || desktopScreen || tabletScreen;
}

export function useDesktopLike() {
  const [desktopLike, setDesktopLike] = useState(detectDesktopLike);

  useEffect(() => {
    const update = () => setDesktopLike(detectDesktopLike());

    update();
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);

    return () => {
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  return desktopLike;
}
