export function AnimatedLinesBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none print:hidden"
    >
      {/* Ambient multi-color gradient orbs */}
      <div className="glow-accent bg-orb-drift absolute -top-24 left-[12%] h-[520px] w-[520px] rounded-full blur-[130px] opacity-80" />
      <div className="glow-secondary bg-orb-drift-reverse absolute top-[35%] right-[8%] h-[460px] w-[460px] rounded-full blur-[130px] opacity-75" />
      <div className="glow-accent bg-orb-drift absolute -bottom-32 left-[35%] h-[420px] w-[420px] rounded-full blur-[140px] opacity-60" />

      {/* Abstract flowing curved lines with animated gradient pulses */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55 dark:opacity-45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#0ea5e9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="lineGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base subtle abstract curves */}
        <path
          d="M-120 180 C 260 60, 560 340, 960 190 C 1220 95, 1380 210, 1560 140"
          stroke="url(#lineGradA)"
          strokeWidth="1.25"
        />
        <path
          d="M-100 360 C 320 510, 680 210, 1080 370 C 1280 450, 1420 340, 1560 390"
          stroke="url(#lineGradB)"
          strokeWidth="1.25"
        />
        <path
          d="M-140 580 C 220 430, 610 720, 1020 540 C 1260 435, 1410 560, 1580 500"
          stroke="url(#lineGradA)"
          strokeWidth="1.1"
        />
        <path
          d="M-80 760 C 360 620, 740 860, 1140 700 C 1340 620, 1460 720, 1580 680"
          stroke="url(#lineGradB)"
          strokeWidth="1.1"
        />

        {/* Flowing animated light pulses along the curves */}
        <path
          d="M-120 180 C 260 60, 560 340, 960 190 C 1220 95, 1380 210, 1560 140"
          stroke="url(#pulseGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          className="bg-line-flow"
        />
        <path
          d="M-100 360 C 320 510, 680 210, 1080 370 C 1280 450, 1420 340, 1560 390"
          stroke="url(#pulseGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          className="bg-line-flow-delayed"
        />
        <path
          d="M-140 580 C 220 430, 610 720, 1020 540 C 1260 435, 1410 560, 1580 500"
          stroke="url(#pulseGrad)"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="bg-line-flow-slow"
        />
      </svg>
    </div>
  );
}
