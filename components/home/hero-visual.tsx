import { ListChecks, Newspaper } from "lucide-react";
import { exams } from "@/data/exams";
import { iconArt, logoArt, logoColors } from "@/lib/logo-art";

const SKIN = ["#c98d63", "#a86f48", "#d9a27a"] as const;
const HAIR = "#1c1210";

/** The class board: the Manthan logo in a wooden frame, hung like a signboard. */
function LogoBoard() {
  const scale = 370 / logoArt.width;
  return (
    <g>
      <path d="M170 156L295 82L420 156" stroke="#7d4f0e" strokeWidth="5" fill="none" strokeLinejoin="round" />
      <circle cx="295" cy="82" r="9" fill="#7d4f0e" />
      <circle cx="295" cy="82" r="4" fill="#f2dcb5" />
      <rect x="97" y="152" width="396" height="233" rx="34" fill="#7d4f0e" />
      <rect x="97" y="152" width="396" height="227" rx="34" fill="#d99a36" />
      <g transform={`translate(110 163) scale(${scale})`}>
        <rect width={logoArt.width} height={logoArt.height} rx={logoArt.radius} fill={logoColors.black} />
        <ellipse {...logoArt.ellipse} fill={logoColors.white} />
        <path d={logoArt.hindi} fill={logoColors.red} />
        <path d={logoArt.english} fill={logoColors.black} />
      </g>
      {/* chalk ledge */}
      <rect x="150" y="385" width="290" height="10" rx="5" fill="#b97d22" />
      <rect x="180" y="377" width="34" height="8" rx="4" fill="#fff" />
      <rect x="222" y="377" width="22" height="8" rx="4" fill="#f2dcb5" />
      <rect x="372" y="371" width="44" height="14" rx="4" fill="#3e6491" />
    </g>
  );
}

function Teacher() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* hair and bun behind the head */}
      <circle cx="534" cy="226" r="15" fill={HAIR} />
      <ellipse cx="534" cy="258" rx="29" ry="31" fill={HAIR} />
      {/* saree */}
      <path d="M526 282h16v26h-16z" fill="#b57a52" />
      <path d="M490 620V338C490 314 508 304 534 304S580 314 580 338V620Z" fill="#e23b34" />
      <path d="M557 307C573 312 580 322 580 338V620H562C568 520 566 400 540 305Z" fill="#b8261f" />
      <path d="M508 309C530 360 562 420 580 470" stroke="#e6b467" strokeWidth="9" fill="none" />
      <path d="M520 304Q534 320 548 304" fill={SKIN[0]} />
      {/* arm holding a book */}
      <path d="M572 334L582 384L550 400" stroke={SKIN[0]} strokeWidth="15" fill="none" />
      <path d="M569 328L576 358" stroke="#8f1c17" strokeWidth="20" fill="none" />
      <g transform="rotate(-8 534 390)">
        <rect x="514" y="364" width="42" height="54" rx="4" fill="#f8f7f3" />
        <rect x="514" y="364" width="10" height="54" rx="3" fill="#d99a36" />
      </g>
      {/* arm pointing at the board */}
      <path d="M498 332L476 366L456 338" stroke={SKIN[0]} strokeWidth="15" fill="none" />
      <path d="M499 328L484 352" stroke="#8f1c17" strokeWidth="20" fill="none" />
      <path d="M458 342L418 272" stroke="#d99a36" strokeWidth="5" />
      <circle cx="456" cy="338" r="9" fill={SKIN[0]} />
      {/* face */}
      <ellipse cx="534" cy="266" rx="22" ry="26" fill={SKIN[0]} />
      <path d="M511 262C510 238 526 236 534 240C542 236 558 238 557 262C552 250 544 246 534 244C524 246 516 250 511 262Z" fill={HAIR} />
      <circle cx="534" cy="256" r="2.6" fill="#ff3131" />
      <circle cx="526" cy="267" r="2.3" fill={HAIR} />
      <circle cx="542" cy="267" r="2.3" fill={HAIR} />
      <path d="M527 278Q534 284 541 278" stroke="#7a3d25" strokeWidth="2.4" fill="none" />
      <circle cx="511" cy="276" r="3" fill="#e6b467" />
      <circle cx="557" cy="276" r="3" fill="#e6b467" />
    </g>
  );
}

/** A student seen from behind, drawn around the middle of the head. */
function Student({
  x,
  y,
  skin,
  shirt,
  shade,
  children,
}: {
  x: number;
  y: number;
  skin: string;
  shirt: string;
  shade: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      <path d="M-12 24h24v34h-24z" fill={skin} />
      <path d="M-70 160C-70 92-52 64-18 52Q0 66 18 52C52 64 70 92 70 160Z" fill={shirt} />
      <path d="M18 52C52 64 70 92 70 160H44C46 108 38 72 18 52Z" fill={shade} />
      <circle cx="-31" cy="6" r="7" fill={skin} />
      <circle cx="31" cy="6" r="7" fill={skin} />
      {children}
    </g>
  );
}

function Students() {
  return (
    <g>
      {/* long braid with red ribbons */}
      <Student x={324} y={466} skin={SKIN[2]} shirt="#4f9185" shade="#3d776d">
        <ellipse cx="0" cy="0" rx="33" ry="38" fill={HAIR} />
        <path d="M0-38V30" stroke="#4a342d" strokeWidth="2.5" />
        {[42, 60, 78, 95].map((cy, i) => (
          <ellipse key={cy} cx="0" cy={cy} rx={13 - i} ry="12" fill={i % 2 ? "#2c1d19" : HAIR} />
        ))}
        <path d="M0 108L-17 98V120ZM0 108L17 98V120Z" fill="#ff3131" />
        <circle cx="0" cy="109" r="5" fill="#b8261f" />
      </Student>

      {/* raised hand */}
      <Student x={162} y={470} skin={SKIN[1]} shirt="#9fb9d4" shade="#7f9cbb">
        <path d="M50 92L66 12L60-36" stroke={SKIN[1]} strokeWidth="17" fill="none" strokeLinejoin="round" />
        <path d="M48 98L63 22" stroke="#7f9cbb" strokeWidth="27" />
        <path d="M60-36L53-58M60-38L61-62M62-36L69-57" stroke={SKIN[1]} strokeWidth="7" />
        <ellipse cx="0" cy="2" rx="30" ry="36" fill={SKIN[1]} />
        <path d="M-32 4C-38-54 38-54 32 4C31 16 25 22 20 24H-20C-25 22-31 16-32 4Z" fill={HAIR} />
      </Student>

      {/* ponytail */}
      <Student x={448} y={476} skin={SKIN[0]} shirt="#d99a36" shade="#b97d22">
        <ellipse cx="0" cy="0" rx="32" ry="37" fill={HAIR} />
        <path d="M-12-4C-22 30-20 66-4 96C16 70 22 30 12-4Z" fill="#2c1d19" />
        <rect x="-13" y="-10" width="26" height="10" rx="5" fill="#ff3131" />
      </Student>
    </g>
  );
}

const bookColors = [
  { cover: "#d8322c", text: "#ffffff", band: "#e6b467", x: 46, width: 176 },
  { cover: "#e6b467", text: "#142b45", band: "#142b45", x: 30, width: 184 },
  { cover: "#3e6491", text: "#ffffff", band: "#e6b467", x: 40, width: 190 },
];

/** The viewer's own desk: exam books, chai and the class on a phone. */
function FrontDesk() {
  return (
    <g>
      {exams.slice(0, 3).map((exam, i) => {
        const b = bookColors[i];
        const y = 492 + i * 38;
        return (
          <g key={exam.id}>
            <rect x={b.x} y={y} width={b.width} height="38" rx="6" fill={b.cover} />
            <rect x={b.x + b.width - 14} y={y + 5} width="14" height="26" rx="2" fill="#f4ebda" />
            <path
              d={`M${b.x + b.width - 14} ${y + 14}h14M${b.x + b.width - 14} ${y + 22}h14`}
              stroke="#cdbfa3"
              strokeWidth="1.5"
            />
            <rect x={b.x + 12} y={y} width="5" height="38" fill={b.band} />
            <text x={b.x + 30} y={y + 25} fill={b.text} fontSize="19" fontWeight="800" className="font-sans">
              {exam.shortName}
            </text>
          </g>
        );
      })}

      {/* kulhad chai */}
      <path d="M246 546h46l-7 60h-32Z" fill="#b5653a" />
      <path d="M278 546h14l-7 60h-12Z" fill="#96502c" />
      <ellipse cx="269" cy="546" rx="23" ry="6" fill="#6b3d22" />
      <path d="M249 564h40" stroke="#8d4a28" strokeWidth="3" />
      <path d="M260 530c-5-8 5-12 0-20M277 530c-5-8 5-12 0-20" stroke="#8a95a3" strokeOpacity="0.8" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* phone running the class */}
      <g transform="rotate(5 548 546)">
        <rect x="506" y="474" width="84" height="138" rx="15" fill="#0b1a2c" stroke="#f8f7f3" strokeWidth="4" />
        <rect x="514" y="484" width="68" height="118" rx="8" fill="#f8f7f3" />
        <g transform="translate(525 494) scale(.72)">
          <rect width={iconArt.size} height={iconArt.size} rx={iconArt.radius} fill={logoColors.black} />
          <circle {...iconArt.circle} fill={logoColors.white} />
          <path d={iconArt.hindi} fill={logoColors.red} />
        </g>
        <circle cx="548" cy="566" r="13" fill="#ff3131" />
        <path d="M544 559.5L555 566L544 572.5Z" fill="#fff" />
        <rect x="522" y="588" width="52" height="5" rx="2.5" fill="#d6dae0" />
        <rect x="522" y="588" width="26" height="5" rx="2.5" fill="#ff3131" />
      </g>

      {/* desk */}
      <rect x="12" y="604" width="616" height="56" rx="14" fill="#9a6212" />
      <rect x="12" y="604" width="616" height="14" rx="7" fill="#d99a36" />
      <text
        x="320"
        y="645"
        textAnchor="middle"
        fill="#fff"
        fontSize="20"
        fontWeight="700"
        style={{ fontFamily: "var(--font-devanagari), var(--font-jakarta)" }}
      >
        100% हिंदी माध्यम · नोट्स · कक्षाएँ · टेस्ट
      </text>
    </g>
  );
}

/**
 * Hero illustration: a Manthan classroom. The logo is the class board, hung
 * in front of the rising sun, and the viewer sits at the front desk with their
 * exam books. Scales with its container. Decorative — hidden
 * from assistive tech.
 */
export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="@container relative mx-auto aspect-[640/665] w-full max-w-[620px] select-none"
    >
      <svg viewBox="0 0 640 665" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <circle cx="320" cy="222" r="158" fill="#d99a36" />
        <LogoBoard />
        <Teacher />
        <Students />
        <FrontDesk />
        {/* live badge, pinned to the board's corner */}
        <g>
          <rect x="74" y="136" width="92" height="36" rx="18" fill="#d8322c" stroke="#fff" strokeWidth="3" />
          <circle cx="94" cy="154" r="5.5" fill="#fff" />
          <text x="106" y="160.5" fill="#fff" fontSize="17" fontWeight="800" className="font-sans">
            LIVE
          </text>
        </g>
      </svg>

      <div className="absolute top-[3%] left-0 flex w-[42%] animate-float-slow items-center gap-[2cqw] rounded-[12px] border border-line bg-surface p-[2.4cqw] shadow-lift sm:-left-[4%]">
        <span className="grid size-[8.5cqw] min-h-7 min-w-7 shrink-0 place-items-center rounded-[9px] bg-saffron-50 text-saffron-700">
          <Newspaper className="size-[4.6cqw] min-h-4 min-w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[max(10.5px,2.6cqw)] leading-[1.4] font-bold text-navy-900">डेली करंट अफ़ेयर्स</span>
          <span className="block text-[max(9px,2.1cqw)] leading-[1.4] text-muted">परीक्षोपयोगी विश्लेषण</span>
        </span>
      </div>

      <div className="absolute top-[7%] right-0 w-max animate-float-slower rounded-[12px] border border-line bg-surface p-[2.4cqw] shadow-lift [animation-delay:1.2s] sm:-right-[3%]">
        <p className="flex items-center gap-[1.4cqw] text-[max(10.5px,2.6cqw)] leading-[1.4] font-bold text-navy-900">
          <ListChecks className="size-[3.8cqw] min-h-3.5 min-w-3.5 text-saffron-700" />
          टेस्ट सीरीज़
        </p>
        <div className="mt-[1.4cqw] flex gap-[1.2cqw]">
          {["अ", "ब", "स", "द"].map((label, i) => (
            <span
              key={label}
              className={
                i === 1
                  ? "grid size-[5.2cqw] place-items-center rounded-full bg-navy-900 text-[max(8px,2cqw)] leading-none font-bold text-white"
                  : "grid size-[5.2cqw] place-items-center rounded-full border border-line-strong text-[max(8px,2cqw)] leading-none font-semibold text-muted"
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
