export function Ecg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 60 H180 l18 -38 l16 76 l18 -58 l14 20 H460 l22 -46 l18 92 l20 -70 l16 24 H820 l20 -34 l16 68 l18 -52 l14 18 H1200"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ecg"
      />
    </svg>
  );
}
