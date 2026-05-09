import { useReducedMotion } from "framer-motion";

export function SignalFallback() {
  const reducedMotion = useReducedMotion();

  const spin = (duration: string, reverse = false) =>
    reducedMotion ? null : (
      <animateTransform
        attributeName="transform"
        type="rotate"
        from={reverse ? "360 210 210" : "0 210 210"}
        to={reverse ? "0 210 210" : "360 210 210"}
        dur={duration}
        repeatCount="indefinite"
      />
    );

  return (
    <div className="signal-stage relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 420 420"
        role="img"
        aria-label="Animated signal orb"
      >
        <defs>
          <radialGradient id="mobileOrbGlow" cx="48%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="28%" stopColor="#4dd9ff" stopOpacity="0.72" />
            <stop offset="68%" stopColor="#a78bfa" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#f6b453" stopOpacity="0.62" />
          </radialGradient>
          <radialGradient id="mobileAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4dd9ff" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#4dd9ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#050816" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mobileBeam" x1="0%" x2="100%" y1="0%" y2="0%">
            <stop offset="0%" stopColor="#4dd9ff" stopOpacity="0" />
            <stop offset="42%" stopColor="#4dd9ff" stopOpacity="0.64" />
            <stop offset="58%" stopColor="#f6b453" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#f6b453" stopOpacity="0" />
          </linearGradient>
          <filter id="mobileSoftGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="210" cy="210" r="178" fill="url(#mobileAura)" />

        <g opacity="0.62">
          {spin("22s")}
          <ellipse cx="210" cy="210" rx="156" ry="42" fill="none" stroke="#4dd9ff" strokeOpacity="0.45" />
          <ellipse cx="210" cy="210" rx="118" ry="31" fill="none" stroke="#a78bfa" strokeOpacity="0.36" />
        </g>

        <g opacity="0.52">
          {spin("28s", true)}
          <ellipse
            cx="210"
            cy="210"
            rx="158"
            ry="44"
            fill="none"
            stroke="#f6b453"
            strokeOpacity="0.34"
            transform="rotate(62 210 210)"
          />
        </g>

        <g filter="url(#mobileSoftGlow)">
          {spin("6.5s")}
          <line x1="52" x2="368" y1="210" y2="210" stroke="url(#mobileBeam)" strokeWidth="2.5" />
        </g>

        <g>
          <circle cx="210" cy="210" r="72" fill="url(#mobileOrbGlow)" stroke="#ffffff" strokeOpacity="0.7">
            {!reducedMotion ? (
              <animate attributeName="r" values="70;75;70" dur="4.8s" repeatCount="indefinite" />
            ) : null}
          </circle>
          <circle cx="184" cy="172" r="5" fill="#ffffff" opacity="0.78" />
          <circle cx="210" cy="210" r="38" fill="#050816" opacity="0.22">
            {!reducedMotion ? (
              <animate attributeName="r" values="36;40;36" dur="4.8s" repeatCount="indefinite" />
            ) : null}
          </circle>
        </g>

        <g opacity="0.86">
          {spin("18s")}
          {[
            [210, 44],
            [330, 94],
            [365, 218],
            [292, 350],
            [154, 358],
            [68, 250],
            [84, 126],
          ].map(([cx, cy], index) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={index % 2 === 0 ? 3.2 : 2.5} fill="#e9fbff">
              {!reducedMotion ? (
                <animate
                  attributeName="opacity"
                  values="0.35;1;0.35"
                  dur={`${2.8 + index * 0.22}s`}
                  repeatCount="indefinite"
                />
              ) : null}
            </circle>
          ))}
        </g>

        <circle cx="210" cy="210" r="88" fill="none" stroke="#4dd9ff" strokeOpacity="0.32" />
        <circle cx="210" cy="210" r="126" fill="none" stroke="#a78bfa" strokeOpacity="0.2" />
        <circle cx="210" cy="210" r="166" fill="none" stroke="#4dd9ff" strokeOpacity="0.28" />
      </svg>
    </div>
  );
}
