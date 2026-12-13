import { cn } from "@/lib/utils";
import { logoArt } from "@/lib/logo-art";

/* ---------- Sea ---------- */

function wavePath(y: number, rise: number) {
  let d = `M0 ${y}Q180 ${y - rise} 360 ${y}`;
  for (let x = 720; x <= 2880; x += 360) d += `T${x} ${y}`;
  return d;
}

/** One full-width drifting wave. Set its height with a class and its colour with `text-*`. */
export function Wave({
  className,
  rise = 70,
  seconds = 24,
  crest = true,
}: {
  className?: string;
  rise?: number;
  seconds?: number;
  crest?: boolean;
}) {
  const line = wavePath(50, rise);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 2880 240"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute bottom-0 left-0 w-[max(200%,2400px)] max-w-none motion-reduce:!animate-none",
        className,
      )}
      style={{ animation: `wave-drift ${seconds}s linear infinite` }}
    >
      <path d={`${line}V241H0Z`} fill="currentColor" />
      {crest && (
        <path d={line} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

/**
 * Still wave edge between two flat sections. Colour it like the section it
 * belongs to; it spills a few pixels into that section so no seam shows.
 */
export function WaveEdge({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn("pointer-events-none relative block h-8 w-full overflow-visible sm:h-14", flip && "rotate-180", className)}
    >
      <path d="M0 30Q180 -10 360 30T720 30T1080 30T1440 30V64H0Z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Objects ---------- */

function PencilAndRope() {
  const rope = "M390 404C330 410 262 452 246 600M390 404L492 380M388 368L492 344M390 332L490 310M490 310C556 318 606 400 612 600";
  return (
    <g
      className="motion-reduce:!animate-none"
      style={{ transformOrigin: "440px 600px", animation: "churn 3.6s ease-in-out infinite alternate" }}
    >
      {/* eraser and ferrule */}
      <rect x="400" y="30" width="80" height="64" rx="18" fill="#ffb7a6" />
      <path d="M400 48a18 18 0 0 1 18-18h10v64h-28z" fill="#f2917c" />
      <rect x="396" y="78" width="88" height="42" fill="#ffc044" />
      <rect x="396" y="78" width="28" height="42" fill="#e09a22" />
      <path d="M396 92h88M396 106h88" stroke="#b9770f" strokeWidth="3" />
      {/* wood, lead, then the painted body over it */}
      <path d="M396 452L440 610L484 452Z" fill="#ffe0b8" />
      <path d="M396 452L440 610L424 452Z" fill="#edbd88" />
      <path d="M427 564L440 610L453 564Z" fill="#04262b" />
      <path d="M396 120h28v334q-14 20-28 0z" fill="#c41c1c" />
      <path d="M424 120h38v334q-19 24-38 0z" fill="#ff3131" />
      <path d="M462 120h22v334q-11 18-22 0z" fill="#ff7563" />
      <g transform="translate(441 214) rotate(90) scale(.6) translate(-240 -107)">
        <path d={logoArt.hindi} fill="#fff" />
      </g>
      {/* rope */}
      <path d={rope} fill="none" stroke="#c98b3c" strokeWidth="23" strokeLinecap="round" />
      <path d={rope} fill="none" stroke="#ffe9c7" strokeWidth="17" strokeLinecap="round" />
      <path d={rope} fill="none" stroke="#d9a35c" strokeWidth="17" strokeDasharray="3 11" />
    </g>
  );
}

/** Gold pot of amrit, drawn around 0,0 (about 150 × 180). */
export function Pot() {
  return (
    <g>
      <path d="M-72 8C-72 62-34 92 0 92S72 62 72 8C72-34 40-54 0-54S-72-34-72 8Z" fill="#ffc044" />
      <path d="M-72 8C-72 62-34 92 0 92C-34 72-46 40-46 4C-46-24-34-42-18-52C-50-48-72-28-72 8Z" fill="#e39a20" />
      <path d="M34-38C52-28 60-10 58 10" fill="none" stroke="#fff3cf" strokeWidth="8" strokeLinecap="round" />
      <path d="M-71 14Q0 48 71 14L70 34Q0 68-69 34Z" fill="#d92d1b" />
      <g fill="#ffe9c7">
        <circle cx="-48" cy="35" r="5" />
        <circle cx="-25" cy="43" r="5" />
        <circle cx="0" cy="46" r="5" />
        <circle cx="25" cy="43" r="5" />
        <circle cx="48" cy="35" r="5" />
      </g>
      <path d="M-28-74H28L24-48Q0-40-24-48Z" fill="#f0ab2c" />
      <path d="M-28-74H-10L-10-45Q-18-46-24-48Z" fill="#cf8a18" />
      <rect x="-42" y="-90" width="84" height="20" rx="10" fill="#ffd77f" />
      {/* light rising from the pot */}
      <g fill="#fff">
        <path d="M0-150Q3-126 18-122Q3-118 0-98Q-3-118-18-122Q-3-126 0-150Z" fill="#ffc044" />
        <path d="M44-134Q46-122 54-120Q46-118 44-106Q42-118 34-120Q42-122 44-134Z" />
        <path d="M-44-124Q-42-114-36-112Q-42-110-44-100Q-46-110-52-112Q-46-114-44-124Z" />
      </g>
    </g>
  );
}

function FloatingBooks() {
  return (
    <g transform="translate(690 500) rotate(-9)">
      <rect x="-86" y="6" width="172" height="42" rx="7" fill="#0a5c64" />
      <path d="M-66 13H86V41H-66Z" fill="#fff5ef" />
      <path d="M-66 22H86M-66 31H86" stroke="#d8c6b8" strokeWidth="2" />
      <g transform="rotate(7) translate(-2 -40)">
        <rect x="-74" y="0" width="150" height="40" rx="7" fill="#d92d1b" />
        <path d="M-56 7H76V33H-56Z" fill="#fff5ef" />
        <path d="M-56 16H76M-56 24H76" stroke="#d8c6b8" strokeWidth="2" />
      </g>
    </g>
  );
}

/** Folded paper boat, sized with a class. */
export function PaperBoat({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 120" className={className}>
      <path d="M90 6L50 72H90Z" fill="#fff" />
      <path d="M90 6L130 72H90Z" fill="#ffd5bf" />
      <path d="M4 58L50 72H130L176 58L140 112H40Z" fill="#fff" />
      <path d="M90 72H130L176 58L140 112H90Z" fill="#ffe6d9" />
      <path d="M4 58L50 72L40 112Z" fill="#ffd5bf" />
      <path d="M62 84H84M60 94H84" stroke="#2fb4b3" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hero scene: a pencil churns the sea like the mountain in the samudra manthan
 * story, and books and a pot of amrit come to the surface.
 * Fills its positioned parent; the sea sits along the bottom edge.
 */
export function ChurnScene() {
  const stage =
    "pointer-events-none absolute -bottom-3 left-1/2 w-[460px] max-w-none -translate-x-1/2 sm:w-[560px] lg:-bottom-5 lg:left-auto lg:right-[1vw] lg:w-[min(60vw,980px,104svh)] lg:translate-x-0";
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 800 700" className={stage}>
        <defs>
          <linearGradient id="v1-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb08f" />
            <stop offset="1" stopColor="#ff6f4f" />
          </linearGradient>
        </defs>
        <circle cx="440" cy="330" r="290" fill="#fff" fillOpacity="0.35" />
        <circle cx="440" cy="330" r="215" fill="url(#v1-sun)" />
      </svg>
      <Wave className="h-[130px] text-sea-200 sm:h-[160px] lg:h-[250px]" rise={60} seconds={46} />
      <Wave className="h-[106px] text-sea-400 sm:h-[130px] lg:h-[200px]" rise={76} seconds={34} />
      <svg viewBox="0 0 800 700" className={stage}>
        <g fill="none" stroke="#fff">
          <ellipse cx="440" cy="528" rx="250" ry="36" strokeOpacity="0.35" strokeWidth="5" />
          <ellipse cx="440" cy="528" rx="185" ry="26" strokeOpacity="0.55" strokeWidth="6" />
          <ellipse cx="440" cy="528" rx="122" ry="17" strokeOpacity="0.8" strokeWidth="7" />
        </g>
        <PencilAndRope />
        <path d="M340 540Q440 568 540 540" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <g className="animate-float-slower motion-reduce:animate-none">
          <g transform="translate(132 478)">
            <Pot />
          </g>
        </g>
        <g className="animate-float-slow motion-reduce:animate-none">
          <FloatingBooks />
        </g>
      </svg>
      <PaperBoat className="absolute bottom-[138px] left-[7vw] hidden w-32 animate-float-slow motion-reduce:animate-none lg:block" />
      <Wave className="h-[78px] text-sea-600 sm:h-[96px] lg:h-[150px]" rise={84} seconds={26} />
      <Wave className="h-[44px] text-sea-900 sm:h-[54px] lg:h-[84px]" rise={70} seconds={20} crest={false} />
    </div>
  );
}

/** Pot resting on ripples, for the "why" section. */
export function PotOnRipples({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 420" className={className}>
      <circle cx="210" cy="210" r="205" fill="#ecf9f7" />
      <circle cx="210" cy="210" r="158" fill="#d3f0ed" />
      <circle cx="210" cy="210" r="112" fill="#a5dfdb" />
      <g transform="translate(210 226) scale(1.12)">
        <Pot />
      </g>
    </svg>
  );
}

/* ---------- OMR bubbles ---------- */

const omrPictures = {
  prelims: ["..........X", ".........XX", "X.......XX.", "XX.....XX..", ".XX...XX...", "..XX.XX....", "...XXX....."],
  mains: ["XXXXXXXXX..", "...........", "XXXXXXXXXXX", "...........", "XXXXXXX....", "...........", "XXXXXXXXXX."],
  subject: ["........XX.", "........XX.", "....XX..XX.", "....XX..XX.", "XX..XX..XX.", "XX..XX..XX.", "XX..XX..XX."],
  pyq: ["..XXXXXXX..", "...X...X...", "....X.X....", ".....X.....", "....X.X....", "...XXXXX...", "..XXXXXXX.."],
};

/** A picture made by filling in OMR answer-sheet bubbles. */
export function OmrPicture({ name, className }: { name: keyof typeof omrPictures; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 140" className={className}>
      {omrPictures[name].flatMap((row, y) =>
        [...row].map((c, x) => (
          <circle
            key={`${x}-${y}`}
            cx={10 + x * 20}
            cy={10 + y * 20}
            r="7.2"
            fill={c === "X" ? "#073b42" : "#fff"}
            stroke={c === "X" ? "#073b42" : "#8fcac6"}
            strokeWidth="1.6"
          />
        )),
      )}
    </svg>
  );
}

/** A length of rope that links the steps. Stretches to its box. */
export function Rope({ className }: { className?: string }) {
  const d = "M0 40Q150 -10 300 40T600 40T900 40T1200 40";
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none" className={className}>
      <g fill="none" style={{ vectorEffect: "non-scaling-stroke" }}>
        <path d={d} stroke="#c98b3c" strokeWidth="15" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke="#ffe9c7" strokeWidth="11" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke="#d9a35c" strokeWidth="11" strokeDasharray="3 9" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
