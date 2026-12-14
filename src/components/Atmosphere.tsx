export function Atmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[72vh] overflow-hidden"
    >
      <svg
        className="atmosphere-peak absolute -bottom-8 left-1/2 h-[52%] w-[140%] max-w-none -translate-x-1/2 text-[var(--brand)] opacity-[0.12]"
        viewBox="0 0 1200 420"
        fill="none"
      >
        <path
          d="M0 420 L180 220 C260 130 320 110 390 150 C460 190 500 120 560 90 C640 50 710 80 760 130 C820 190 880 160 940 120 C1010 70 1080 100 1200 180 L1200 420 Z"
          fill="currentColor"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-1/2 h-[38%] w-[150%] max-w-none -translate-x-1/2 text-[var(--brand-deep)] opacity-[0.1]"
        viewBox="0 0 1200 320"
        fill="none"
      >
        <path
          d="M0 320 L120 190 C210 110 280 100 350 140 C430 190 490 90 580 70 C670 50 730 110 800 150 C870 190 940 130 1020 110 C1080 95 1140 120 1200 160 L1200 320 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
