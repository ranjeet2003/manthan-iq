import {
  Calculator,
  Check,
  CircleCheck,
  Coins,
  Landmark,
  Map,
  MapPin,
  Maximize,
  Newspaper,
  Play,
  Scale,
  Volume2,
} from "lucide-react";
import { LogoMark } from "@/components/shared/logo";
import { cn } from "@/lib/utils";
import { PhoneQuiz } from "./phone-quiz";

const SKIN = "#bd835a";
const HAIR = "#211714";
const BEARD = "#352620";

const subjects = [
  { label: "इतिहास", Icon: Landmark, state: "done" },
  { label: "राजव्यवस्था", Icon: Scale, state: "active" },
  { label: "भूगोल", Icon: Map, state: "next" },
  { label: "अर्थव्यवस्था", Icon: Coins, state: "next" },
  { label: "UP विशेष", Icon: MapPin, state: "next" },
  { label: "CSAT", Icon: Calculator, state: "next" },
] as const;

/** Cartoon of the Manthan teacher, pointing at the lesson title. */
function Teacher({ className }: { className?: string }) {
  return (
    <svg viewBox="0 14 200 226" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="blazer-check" width="15" height="17" patternUnits="userSpaceOnUse">
          <path d="M7 0V17M0 8H15" stroke="#7f97cf" strokeOpacity="0.45" strokeWidth="1.1" />
        </pattern>
      </defs>

      {/* neck and open-collar shirt */}
      <path d="M103 98h30v34l-15 14-15-14z" fill="#9c6845" />
      <path d="M96 126L118 148L140 126L150 240H86Z" fill="#fff" />
      <path d="M118 148V240" stroke="#d6dae0" strokeWidth="1.6" />
      <circle cx="118" cy="176" r="1.8" fill="#b8c1cc" />
      <circle cx="118" cy="204" r="1.8" fill="#b8c1cc" />
      <path d="M102 114L118 147L99 152L92 128Z" fill="#fff" stroke="#d6dae0" strokeWidth="1.4" />
      <path d="M134 114L118 147L137 152L144 128Z" fill="#f1f4f8" stroke="#d6dae0" strokeWidth="1.4" />

      {/* checked blazer */}
      <path d="M48 240V174C48 148 68 138 94 128L110 240ZM188 240V174C188 148 168 138 142 128L126 240Z" fill="#2c4379" />
      <path d="M48 240V174C48 148 68 138 94 128L110 240ZM188 240V174C188 148 168 138 142 128L126 240Z" fill="url(#blazer-check)" />
      <path d="M94 126L80 160L91 166L84 174L110 240H114L101 152Z" fill="#203463" />
      <path d="M142 126L156 160L145 166L152 174L126 240H122L135 152Z" fill="#1b2d57" />
      <path d="M172 180V240" stroke="#1b2d57" strokeWidth="2.5" />

      {/* arm raised towards the title */}
      <path d="M64 168L40 206L29 168" stroke="#2c4379" strokeWidth="27" />
      <path d="M64 168L40 206L29 168" stroke="url(#blazer-check)" strokeWidth="27" />
      <path d="M66 184L50 212" stroke="#1b2d57" strokeWidth="2.5" />
      <path d="M26 157L25 152" stroke="#fff" strokeWidth="23" strokeLinecap="butt" />
      <path d="M20 138L5 112" stroke={SKIN} strokeWidth="8.5" />
      <path d="M32 140L33 131" stroke={SKIN} strokeWidth="8" />
      <circle cx="25" cy="141" r="11.5" fill={SKIN} />
      <path d="M18 144q6 4 13 1M21 149q5 2 9 0" stroke="#9c6845" strokeWidth="1.8" />

      {/* head */}
      <circle cx="88" cy="77" r="7.5" fill={SKIN} />
      <circle cx="148" cy="77" r="7.5" fill="#a9734d" />
      <path d="M89 58C89 36 147 36 147 58V84C147 106 132 120 118 120S89 106 89 84Z" fill={SKIN} />
      {/* short trimmed beard and moustache */}
      <path
        d="M88 72C91 77 91.5 86 95 93C98 99 101 102 103 107C108 112 128 112 133 107C135 102 138 99 141 93C144.5 86 145 77 148 72V85C148 107 133 121.5 118 121.5S88 107 88 85Z"
        fill={BEARD}
      />
      <path
        d="M100 98C103 91 112 89.5 118 92C124 89.5 133 91 136 98C136.5 102 135 106 133 108L129.5 106C131 103 130 99.5 128 98C122 96.5 114 96.5 108 98C106 99.5 105 103 106.5 106L103 108C101 106 99.5 102 100 98Z"
        fill={BEARD}
      />
      <path d="M108.5 100C112 98.5 116 99.5 118 100C120 99.5 124 98.5 127.5 100C124 105.5 112 105.5 108.5 100Z" fill="#b06a58" />
      <path d="M107.5 99.8Q118 103.5 128.5 99.8" stroke="#7d4034" strokeWidth="1.6" />
      <path d="M114.5 107H121.5L120 113H116Z" fill={BEARD} />
      <path d="M118 72C117 78 113.5 81 114.5 84C116 86 120 86 121.5 84" stroke="#8f5c3a" strokeWidth="2.2" />
      {/* eyes, brows and glasses */}
      <circle cx="106" cy="70" r="2.9" fill={HAIR} />
      <circle cx="130" cy="70" r="2.9" fill={HAIR} />
      <path d="M97 58.5Q105 54 113 57.5M123 57.5Q131 54 139 58.5" stroke={HAIR} strokeWidth="3.8" />
      <g stroke="#8a3f30" strokeWidth="2.7">
        <rect x="94.5" y="62" width="21.5" height="16.5" rx="5.5" fill="#fff" fillOpacity="0.2" />
        <rect x="120" y="62" width="21.5" height="16.5" rx="5.5" fill="#fff" fillOpacity="0.2" />
        <path d="M116 68Q118 66 120 68M94.5 67L88 69M141.5 67L148 69" />
      </g>
      {/* thick, side-swept hair */}
      <path
        d="M88 70C79 44 88 24 112 20C138 15 159 34 148 70C147 60 145 53 140 47C131 51 113 50 102 42C95 48 90 58 88 70Z"
        fill={HAIR}
      />
      <path d="M100 38C108 29 124 26 138 33M108 42C116 36 128 35 141 42" stroke="#4a3a35" strokeWidth="2.2" />
    </svg>
  );
}

/** The live class, open on a laptop. */
function Laptop() {
  return (
    <div className="absolute top-[19cqw] left-0 w-[85cqw]">
      <div className="rounded-[2.4cqw] bg-navy-950 p-[1.3cqw] shadow-[0_0_0_0.3cqw_#3e6491,0_4cqw_7cqw_-2cqw_rgb(11_26_44/0.55)]">
        <div className="flex aspect-[16/10.2] flex-col overflow-hidden rounded-[1.3cqw] bg-paper">
          <div className="flex h-[7cqw] shrink-0 items-center justify-between border-b border-line bg-surface px-[2cqw]">
            <LogoMark className="h-[5cqw]" />
            <span className="h-[2.8cqw] w-[26cqw] rounded-full bg-paper-deep" />
            <span className="grid size-[4.2cqw] place-items-center rounded-full bg-saffron-500 text-[2.2cqw] leading-none font-bold text-navy-950">
              आ
            </span>
          </div>

          <div className="flex min-h-0 flex-1">
            <ul className="grid w-[23cqw] shrink-0 content-start gap-[0.8cqw] border-r border-line bg-surface p-[1.4cqw]">
              {subjects.map(({ label, Icon, state }) => (
                <li
                  key={label}
                  className={cn(
                    "flex h-[6cqw] items-center gap-[1.2cqw] rounded-[1.2cqw] px-[1.3cqw] text-[max(8px,2.45cqw)] leading-none font-semibold",
                    state === "active" ? "bg-navy-900 text-white" : "text-navy-800",
                  )}
                >
                  <Icon
                    className={cn("size-[3cqw] shrink-0", state === "active" ? "text-saffron-400" : "text-navy-600")}
                  />
                  <span className="flex-1 whitespace-nowrap">{label}</span>
                  {state === "done" && <Check className="size-[2.6cqw] text-success" strokeWidth={3.5} />}
                </li>
              ))}
            </ul>

            <div className="flex min-w-0 flex-1 flex-col p-[1.4cqw]">
              {/* player */}
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.6cqw] bg-linear-to-br from-navy-700 to-navy-950 text-white">
                <span className="absolute -right-[4cqw] -bottom-[8cqw] size-[34cqw] rounded-full bg-saffron-500" />
                <span className="absolute top-[2cqw] left-[2cqw] inline-flex items-center gap-[0.9cqw] rounded-full bg-[#e02b2b] px-[1.5cqw] py-[0.8cqw] text-[max(7px,1.9cqw)] leading-none font-bold">
                  <span className="size-[1.1cqw] animate-pulse rounded-full bg-white motion-reduce:animate-none" />
                  LIVE
                </span>
                <div className="absolute top-[7.6cqw] left-[2.4cqw] whitespace-nowrap">
                  <p className="font-display text-[3.9cqw] leading-[1.45] font-bold">73वाँ संविधान</p>
                  <p className="font-display text-[3.9cqw] leading-[1.45] font-bold">संशोधन</p>
                  <p className="mt-[0.8cqw] text-[max(8px,2.5cqw)] leading-[1.4] font-medium text-saffron-400">पंचायती राज</p>
                </div>
                <Teacher className="absolute right-[8.5cqw] bottom-0 h-[31cqw]" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-[1.6cqw] bg-linear-to-t from-navy-950 to-navy-950/0 px-[2.2cqw] pt-[4cqw] pb-[1.8cqw]">
                  <Play className="size-[2.8cqw] fill-current" />
                  <span className="h-[0.8cqw] w-[26cqw] overflow-hidden rounded-full bg-white/30">
                    <span className="block h-full w-[58%] rounded-full bg-saffron-500" />
                  </span>
                  <Volume2 className="size-[2.8cqw]" />
                  <Maximize className="size-[2.6cqw]" />
                </div>
              </div>
              <div className="mt-[1.3cqw] flex gap-[1cqw] text-[max(7.5px,2.2cqw)] leading-none font-semibold">
                <span className="rounded-full border border-saffron-500 bg-saffron-500 px-[2cqw] py-[1.2cqw] text-navy-950">नोट्स</span>
                <span className="rounded-full border border-line-strong bg-surface px-[2cqw] py-[1.2cqw] text-navy-800">डाउट पूछें</span>
                <span className="rounded-full border border-line-strong bg-surface px-[2cqw] py-[1.2cqw] text-navy-800">टेस्ट</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* keyboard deck */}
      <div className="relative -mx-[2.5cqw] h-[2.6cqw] rounded-b-[2.4cqw] bg-linear-to-b from-[#dfe5ec] to-[#a9b6c5]">
        <span className="absolute top-0 left-1/2 h-[1cqw] w-[14cqw] -translate-x-1/2 rounded-b-[1cqw] bg-[#8f9eb0]" />
      </div>
    </div>
  );
}

/**
 * Hero illustration: studying with Manthan online. A live class runs on a
 * laptop while the phone runs a small quiz that visitors can play. Everything is
 * sized in container units, so it scales as one picture. All of it except the
 * quiz is decorative and hidden from assistive tech. On narrow screens the phone
 * is larger and sits lower, so its answers are easy to tap.
 */
export function HeroVisual() {
  return (
    <div className="@container mx-auto w-full max-w-[660px] select-none">
      <div className="relative h-[97cqw] @max-[480px]:h-[138cqw]">
        <div aria-hidden="true" className="contents">
        {/* backdrop */}
        <span className="absolute top-[3cqw] right-[4cqw] size-[34cqw] rounded-full bg-saffron-500" />
        <span className="absolute top-[12cqw] left-[9cqw] h-[72cqw] @max-[480px]:h-[108cqw] w-[78cqw] -rotate-6 rounded-[9cqw] bg-linear-to-br from-navy-800 to-navy-900" />
        <span className="absolute top-[66cqw] @max-[480px]:top-[96cqw] left-[3cqw] h-[21cqw] w-[30cqw] bg-[radial-gradient(var(--color-saffron-500)_0.45cqw,transparent_0.5cqw)] bg-size-[3cqw_3cqw]" />

        <Laptop />

        <div className="absolute top-[4cqw] left-[1cqw] flex animate-float-slow items-center gap-[2cqw] rounded-[2.4cqw] border border-line bg-surface py-[2cqw] pr-[3.4cqw] pl-[2cqw] shadow-lift motion-reduce:animate-none">
          <span className="grid size-[8cqw] shrink-0 place-items-center rounded-[1.8cqw] bg-saffron-50 text-saffron-700">
            <Newspaper className="size-[4.4cqw]" />
          </span>
          <span>
            <span className="block text-[max(10px,2.8cqw)] leading-[1.4] font-bold text-navy-900">डेली करंट अफ़ेयर्स</span>
            <span className="block text-[max(8.5px,2.2cqw)] leading-[1.4] text-muted">परीक्षोपयोगी विश्लेषण</span>
          </span>
        </div>

        <div className="absolute bottom-[4cqw] left-[8cqw] @max-[480px]:bottom-[24cqw] @max-[480px]:left-[1cqw] animate-float-slow rounded-[2.4cqw] border border-line bg-surface px-[3cqw] py-[2.2cqw] shadow-lift [animation-delay:1.6s] motion-reduce:animate-none">
          <p className="flex items-center gap-[1.4cqw] text-[max(10px,2.8cqw)] leading-[1.4] font-bold text-navy-900">
            <CircleCheck className="size-[3.8cqw] text-success" />
            100% हिंदी माध्यम
          </p>
          <p className="mt-[0.4cqw] pl-[5.2cqw] text-[max(8.5px,2.3cqw)] leading-[1.4] text-muted">
            नोट्स · कक्षाएँ · टेस्ट
          </p>
        </div>
        </div>

        <PhoneQuiz className="absolute right-0 bottom-0 w-[31cqw] @max-[480px]:w-[45cqw]" />
      </div>
    </div>
  );
}
