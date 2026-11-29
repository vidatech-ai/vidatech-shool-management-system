const CSS = `
@keyframes vt-cw { to { transform: rotate(360deg); } }
@keyframes vt-ccw { to { transform: rotate(-360deg); } }
@keyframes vt-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
.vt-cw { transform-origin: 110px 110px; animation: vt-cw 1.8s linear infinite; }
.vt-ccw { transform-origin: 110px 110px; animation: vt-ccw 1.2s linear infinite; }
.vt-pulse { animation: vt-pulse 1.6s ease-in-out infinite; }
`;

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <style>{CSS}</style>
      <div className="relative h-56 w-56">
        <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="110" cy="110" r="100" fill="none" stroke="#e2f6f8" strokeWidth="6" />
          <circle cx="110" cy="110" r="70" fill="none" stroke="#e3ebfb" strokeWidth="6" />
          <g className="vt-cw">
            <path d="M110 10 A100 100 0 1 1 10 110" fill="none" stroke="#06b6c4" strokeWidth="6" strokeLinecap="round" />
            <polygon points="10,94 1,112 19,112" fill="#06b6c4" />
          </g>
          <g className="vt-ccw">
            <path d="M110 40 A70 70 0 1 0 180 110" fill="none" stroke="#1d4ed8" strokeWidth="6" strokeLinecap="round" />
            <polygon points="180,94 171,112 189,112" fill="#1d4ed8" />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-xl font-extrabold tracking-wide text-blue-900">VIDATECH</span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Industries</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-600">Kenya</span>
        </div>
      </div>
      <p className="vt-pulse mt-8 text-sm font-medium tracking-[0.3em] text-slate-500">LOADING</p>
    </div>
  );
}
