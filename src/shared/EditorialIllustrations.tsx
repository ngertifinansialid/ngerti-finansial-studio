import React from "react";
import { COLORS, FONT_MONO, FONT_SANS } from "./theme";

export type IllustrationType =
  | "house"
  | "bank"
  | "car"
  | "motorcycle"
  | "money_rupiah"
  | "coins"
  | "person_happy"
  | "person_cry"
  | "person_think"
  | "shop"
  | "cart"
  | "coffee"
  | "phone_ads"
  | "warehouse"
  | "influencer"
  | "chart_growth"
  | "gamepad"
  | "washing_machine"
  | "scissors"
  | "tools"
  | "rice_bowl";

export type ReactionIconType =
  | "arrow_up"
  | "arrow_down"
  | "emoji_smile"
  | "emoji_cry"
  | "emoji_shock"
  | "warning"
  | "none";

/**
 * Rich, crisp flat editorial SVG illustration library for Ngerti Finansial videos.
 * Designed around a centered (-95..95, -75..75) bounding box so every scene stays clean & inside borders.
 */
export const TopicIllustration: React.FC<{
  type?: IllustrationType | string;
  x?: number;
  y?: number;
  scale?: number;
  xray?: boolean;
  accentColor?: string;
}> = ({
  type = "money_rupiah",
  x = 0,
  y = 0,
  scale = 1,
  xray = false,
  accentColor = COLORS.yellow,
}) => {
  const stroke = xray ? COLORS.xrayCyan : COLORS.ink;
  const cardFill = xray ? "rgba(56,189,248,0.14)" : COLORS.white;
  const softFill = xray ? "rgba(14,51,88,0.65)" : "#F1F5F9";
  const t = String(type || "money_rupiah").toLowerCase();

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {t === "house" && (
        <g>
          {/* Lawn / base */}
          <rect x={-96} y={56} width={192} height={14} rx={7} fill={xray ? COLORS.xrayGrid : COLORS.green} stroke={stroke} strokeWidth={3} />
          {/* House body */}
          <rect x={-72} y={-14} width={144} height={70} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          {/* Roof */}
          <polygon points="-88,-12 0,-74 88,-12" fill={xray ? "rgba(255,214,0,0.22)" : COLORS.red} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          {/* Chimney */}
          <rect x={36} y={-58} width={20} height={28} fill={softFill} stroke={stroke} strokeWidth={3} />
          {/* Door */}
          <rect x={-16} y={14} width={32} height={42} rx={4} fill={COLORS.wood} stroke={stroke} strokeWidth={3} />
          {/* Windows */}
          <rect x={-56} y={6} width={26} height={24} rx={4} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.8} />
          <rect x={30} y={6} width={26} height={24} rx={4} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.8} />
          {/* Floating Rp badge */}
          <circle cx={68} cy={-46} r={22} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <text x={68} y={-39} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={800} fill={COLORS.dark}>
            Rp
          </text>
        </g>
      )}

      {t === "bank" && (
        <g>
          <rect x={-90} y={52} width={180} height={16} rx={4} fill={COLORS.navy} stroke={stroke} strokeWidth={3} />
          <rect x={-80} y={40} width={160} height={14} rx={3} fill={softFill} stroke={stroke} strokeWidth={3} />
          {/* Columns */}
          {[-58, -22, 14, 50].map((cx) => (
            <rect key={cx} x={cx - 8} y={-18} width={16} height={58} fill={cardFill} stroke={stroke} strokeWidth={3} />
          ))}
          {/* Roof Pediment */}
          <polygon points="-92,-18 0,-72 92,-18" fill={COLORS.yellow} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <circle cx={0} cy={-38} r={16} fill={COLORS.navy} stroke={stroke} strokeWidth={2.5} />
          <text x={0} y={-32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill={COLORS.yellow}>
            Rp
          </text>
        </g>
      )}

      {t === "car" && (
        <g>
          {!xray && <ellipse cx={0} cy={46} rx={94} ry={8} fill="rgba(11,15,23,0.10)" />}
          <path
            d="M -92 22 L -92 0 C -92 -12, -78 -18, -64 -20 L -42 -46 C -34 -54, -18 -58, 8 -58 L 32 -58 C 48 -58, 58 -48, 70 -28 L 90 -18 C 100 -12, 102 -2, 102 10 L 102 22 C 102 28, 96 30, 88 30 L -84 30 C -90 30, -92 26, -92 22 Z"
            fill={cardFill}
            stroke={stroke}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M -52 -20 L -36 -42 C -30 -48, -20 -50, -4 -50 L -4 -20 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={2.5} />
          <path d="M 4 -50 L 28 -50 C 40 -50, 48 -44, 58 -20 L 4 -20 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={2.5} />
          <rect x={-74} y={20} width={148} height={6} rx={3} fill={accentColor} />
          <circle cx={-54} cy={30} r={20} fill={COLORS.dark} stroke={stroke} strokeWidth={3.2} />
          <circle cx={-54} cy={30} r={9} fill={COLORS.silver} />
          <circle cx={58} cy={30} r={20} fill={COLORS.dark} stroke={stroke} strokeWidth={3.2} />
          <circle cx={58} cy={30} r={9} fill={COLORS.silver} />
        </g>
      )}

      {t === "motorcycle" && (
        <g>
          <circle cx={-56} cy={30} r={24} fill={COLORS.dark} stroke={stroke} strokeWidth={3.5} />
          <circle cx={-56} cy={30} r={11} fill={COLORS.silver} />
          <circle cx={58} cy={30} r={24} fill={COLORS.dark} stroke={stroke} strokeWidth={3.5} />
          <circle cx={58} cy={30} r={11} fill={COLORS.silver} />
          {/* Frame & Seat */}
          <path d="M -56 30 L -22 2 L 26 2 L 58 30" fill="none" stroke={stroke} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -42 -4 L -4 -10 L 20 -4 L 38 -36 L 54 -36" fill="none" stroke={COLORS.green} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-48} y={-22} width={50} height={14} rx={7} fill={COLORS.dark} />
          {/* Delivery / Scooter shield */}
          <path d="M 28 -32 L 46 -32 L 56 8 L 32 8 Z" fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {t === "money_rupiah" && (
        <g>
          {/* Back banknote */}
          <g transform="translate(-8, -14) rotate(-8)">
            <rect x={-78} y={-40} width={156} height={80} rx={10} fill="#93C5FD" stroke={stroke} strokeWidth={3.5} />
          </g>
          {/* Middle banknote */}
          <g transform="translate(8, -6) rotate(5)">
            <rect x={-78} y={-40} width={156} height={80} rx={10} fill="#FCA5A5" stroke={stroke} strokeWidth={3.5} />
          </g>
          {/* Front crisp 100rb-style Rupiah banknote */}
          <g transform="translate(0, 6)">
            <rect x={-82} y={-42} width={164} height={84} rx={10} fill="#FEE2E2" stroke={stroke} strokeWidth={3.8} />
            <rect x={-72} y={-32} width={144} height={64} rx={6} fill="none" stroke={COLORS.red} strokeWidth={2} strokeDasharray="6 4" />
            <circle cx={0} cy={0} r={24} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.dark}>
              Rp
            </text>
          </g>
          {/* Gold coins beside banknotes */}
          <g transform="translate(68, 36)">
            <ellipse cx={0} cy={14} rx={22} ry={8} fill="#D97706" stroke={stroke} strokeWidth={2.5} />
            <ellipse cx={0} cy={6} rx={22} ry={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
            <ellipse cx={0} cy={-2} rx={22} ry={8} fill="#FDE047" stroke={stroke} strokeWidth={2.5} />
          </g>
        </g>
      )}

      {t === "coins" && (
        <g>
          {/* Left short stack */}
          {[-1, 0, 1].map((i) => (
            <ellipse key={i} cx={-52} cy={38 - i * 14} rx={28} ry={10} fill={i === 1 ? "#FDE047" : COLORS.yellow} stroke={stroke} strokeWidth={3} />
          ))}
          {/* Center tall stack */}
          {[-1, 0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={0} cy={38 - i * 14} rx={30} ry={10} fill={i === 3 ? "#FDE047" : COLORS.yellow} stroke={stroke} strokeWidth={3} />
          ))}
          {/* Right medium stack */}
          {[-1, 0, 1, 2].map((i) => (
            <ellipse key={i} cx={52} cy={38 - i * 14} rx={28} ry={10} fill={i === 2 ? "#FDE047" : COLORS.yellow} stroke={stroke} strokeWidth={3} />
          ))}
          <text x={0} y={-20} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.dark}>
            Rp
          </text>
        </g>
      )}

      {t === "person_happy" && (
        <g>
          <path d="M -52 62 C -52 16, -28 -2, 0 -2 C 28 -2, 52 16, 52 62 Z" fill={COLORS.green} stroke={stroke} strokeWidth={3.8} />
          {/* Raised cheering arms */}
          <path d="M -42 26 L -74 -12" stroke={stroke} strokeWidth={12} strokeLinecap="round" />
          <path d="M 42 26 L 74 -12" stroke={stroke} strokeWidth={12} strokeLinecap="round" />
          <circle cx={-76} cy={-16} r={10} fill={COLORS.skin} stroke={stroke} strokeWidth={3} />
          <circle cx={76} cy={-16} r={10} fill={COLORS.skin} stroke={stroke} strokeWidth={3} />
          <circle cx={0} cy={-32} r={28} fill={COLORS.skin} stroke={stroke} strokeWidth={3.8} />
          <path d="M -28 -36 C -26 -64, 26 -64, 28 -36 C 14 -46, -14 -46, -28 -36 Z" fill={COLORS.dark} />
          {/* Happy smile & eyes */}
          <circle cx={-10} cy={-34} r={3} fill={COLORS.dark} />
          <circle cx={10} cy={-34} r={3} fill={COLORS.dark} />
          <path d="M -10 -22 Q 0 -12, 10 -22" fill="none" stroke={COLORS.dark} strokeWidth={3.2} strokeLinecap="round" />
        </g>
      )}

      {t === "person_cry" && (
        <g>
          <path d="M -52 62 C -52 16, -28 -2, 0 -2 C 28 -2, 52 16, 52 62 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} />
          <circle cx={0} cy={-32} r={28} fill={COLORS.skin} stroke={stroke} strokeWidth={3.8} />
          <path d="M -28 -36 C -26 -64, 26 -64, 28 -36 C 14 -46, -14 -46, -28 -36 Z" fill={COLORS.dark} />
          {/* Sad eyes & tears */}
          <path d="M -16 -36 L -6 -32 M 16 -36 L 6 -32" stroke={COLORS.dark} strokeWidth={3} strokeLinecap="round" />
          <path d="M -14 -28 L -14 -12 M 14 -28 L 14 -12" stroke={COLORS.xrayCyan} strokeWidth={4} strokeLinecap="round" />
          <path d="M -10 -16 Q 0 -24, 10 -16" fill="none" stroke={COLORS.dark} strokeWidth={3.2} strokeLinecap="round" />
          {/* Empty flying coin/fly */}
          <circle cx={62} cy={-34} r={16} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <text x={62} y={-28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill={COLORS.red}>
            -Rp
          </text>
        </g>
      )}

      {t === "person_think" && (
        <g>
          <path d="M -50 62 C -50 18, -28 0, 0 0 C 28 0, 50 18, 50 62 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={3.8} />
          <circle cx={0} cy={-30} r={28} fill={COLORS.skin} stroke={stroke} strokeWidth={3.8} />
          <path d="M -28 -34 C -26 -62, 26 -62, 28 -34 C 14 -44, -14 -44, -28 -34 Z" fill={COLORS.dark} />
          <circle cx={-9} cy={-32} r={3} fill={COLORS.dark} />
          <circle cx={9} cy={-32} r={3} fill={COLORS.dark} />
          <line x1={-7} y1={-18} x2={7} y2={-18} stroke={COLORS.dark} strokeWidth={3} strokeLinecap="round" />
          {/* Question bubble */}
          <circle cx={58} cy={-44} r={22} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.2} />
          <text x={58} y={-35} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.dark}>
            ?
          </text>
        </g>
      )}

      {t === "shop" && (
        <g>
          <rect x={-76} y={-10} width={152} height={74} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          {/* Awning */}
          <path d="M -86 -10 L 86 -10 L 76 -46 L -76 -46 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          {[-50, -18, 18, 50].map((sx) => (
            <line key={sx} x1={sx} y1={-46} x2={sx * 1.1} y2={-10} stroke={COLORS.white} strokeWidth={4} />
          ))}
          {/* Glass Window & Door */}
          <rect x={-58} y={8} width={68} height={38} rx={6} fill={COLORS.skyTint} stroke={stroke} strokeWidth={3} />
          <rect x={24} y={8} width={34} height={56} rx={4} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {t === "cart" && (
        <g>
          <path d="M -82 -40 L -58 -40 L -40 24 L 56 24 L 74 -22 L -52 -22" fill="none" stroke={stroke} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="-50,-18 70,-18 54,20 -38,20" fill={COLORS.yellow} opacity={0.85} />
          <circle cx={-30} cy={44} r={14} fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
          <circle cx={46} cy={44} r={14} fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
          {/* Package inside cart */}
          <rect x={-16} y={-48} width={44} height={36} rx={6} fill={COLORS.wood} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {t === "coffee" && (
        <g>
          <path d="M -8 -58 Q -16 -70, -4 -80 M 14 -58 Q 6 -70, 18 -80" fill="none" stroke={stroke} strokeWidth={3.5} strokeLinecap="round" />
          <rect x={-48} y={-44} width={96} height={18} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          <path d="M -40 -26 L 40 -26 L 30 58 L -30 58 Z" fill={COLORS.wood} stroke={stroke} strokeWidth={3.8} />
          <rect x={-35} y={-2} width={70} height={34} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <text x={0} y={21} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.dark}>
            KOPI
          </text>
        </g>
      )}

      {t === "phone_ads" && (
        <g>
          <rect x={-46} y={-64} width={92} height={132} rx={16} fill={COLORS.dark} stroke={stroke} strokeWidth={3.8} />
          <rect x={-38} y={-50} width={76} height={100} rx={8} fill={COLORS.white} />
          {/* Ad banner inside phone */}
          <rect x={-30} y={-40} width={60} height={36} rx={6} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.2} />
          <text x={0} y={-16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill={COLORS.dark}>
            ADS Rp
          </text>
          {/* Heart + Click metrics */}
          <circle cx={-16} cy={22} r={12} fill={COLORS.red} />
          <rect x={4} y={14} width={28} height={16} rx={4} fill={COLORS.green} />
        </g>
      )}

      {t === "warehouse" && (
        <g>
          {/* 3 stacked cardboard boxes */}
          <rect x={-72} y={6} width={68} height={54} rx={6} fill={COLORS.wood} stroke={stroke} strokeWidth={3.5} />
          <rect x={4} y={6} width={68} height={54} rx={6} fill={COLORS.wood} stroke={stroke} strokeWidth={3.5} />
          <rect x={-34} y={-48} width={68} height={54} rx={6} fill="#FDE68A" stroke={stroke} strokeWidth={3.5} />
          <line x1={-38} y1={6} x2={-38} y2={26} stroke={stroke} strokeWidth={3} />
          <line x1={38} y1={6} x2={38} y2={26} stroke={stroke} strokeWidth={3} />
          <line x1={0} y1={-48} x2={0} y2={-28} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {t === "influencer" && (
        <g>
          {/* Ring light */}
          <circle cx={0} cy={-16} r={54} fill="none" stroke={COLORS.yellow} strokeWidth={9} />
          <circle cx={0} cy={-16} r={54} fill="none" stroke={stroke} strokeWidth={2.5} />
          {/* Creator silhouette */}
          <path d="M -38 56 C -38 22, -20 8, 0 8 C 20 8, 38 22, 38 56 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          <circle cx={0} cy={-18} r={22} fill={COLORS.skin} stroke={stroke} strokeWidth={3.5} />
          {/* Star badge */}
          <circle cx={58} cy={-46} r={18} fill={COLORS.red} stroke={stroke} strokeWidth={3} />
          <text x={58} y={-40} textAnchor="middle" fontFamily={FONT_SANS} fontSize={20} fontWeight={800} fill={COLORS.white}>
            ★
          </text>
        </g>
      )}

      {t === "chart_growth" && (
        <g>
          <rect x={-74} y={14} width={34} height={44} rx={6} fill={softFill} stroke={stroke} strokeWidth={3} />
          <rect x={-18} y={-12} width={34} height={70} rx={6} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <rect x={38} y={-46} width={34} height={104} rx={6} fill={COLORS.green} stroke={stroke} strokeWidth={3} />
          <path d="M -68 -8 L -2 -32 L 58 -68" fill="none" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
          <polygon points="68,-72 48,-72 62,-54" fill={COLORS.red} />
        </g>
      )}

      {t === "gamepad" && (
        <g>
          {/* Console + TV Screen above */}
          <rect x={-72} y={-62} width={144} height={68} rx={10} fill={COLORS.dark} stroke={stroke} strokeWidth={3.5} />
          <rect x={-60} y={-52} width={120} height={48} rx={6} fill={COLORS.skyTint} />
          <polygon points="-14,-36 16,-28 -14,-20" fill={COLORS.yellow} stroke={COLORS.dark} strokeWidth={2} />
          {/* Gamepad controller */}
          <path
            d="M -64 26 C -76 26, -84 58, -64 64 C -50 68, -40 48, -26 48 L 26 48 C 40 48, 50 68, 64 64 C 84 58, 76 26, 64 26 C 46 20, -46 20, -64 26 Z"
            fill={cardFill}
            stroke={stroke}
            strokeWidth={3.8}
          />
          <path d="M -44 38 H -28 M -36 30 V 46" stroke={COLORS.dark} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={38} cy={34} r={5} fill={COLORS.green} />
          <circle cx={50} cy={42} r={5} fill={COLORS.red} />
        </g>
      )}

      {t === "washing_machine" && (
        <g>
          <rect x={-56} y={-64} width={112} height={132} rx={14} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          <rect x={-56} y={-64} width={112} height={30} rx={12} fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          <circle cx={-34} cy={-49} r={5} fill={COLORS.yellow} />
          <circle cx={32} cy={-49} r={6} fill={COLORS.green} />
          <circle cx={0} cy={16} r={34} fill={COLORS.skyTint} stroke={stroke} strokeWidth={4} />
          <path d="M -26 18 Q -10 6, 0 18 T 26 18" fill="none" stroke={COLORS.navy} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}

      {t === "scissors" && (
        <g>
          <rect x={-72} y={-60} width={144} height={124} rx={20} fill={softFill} stroke={stroke} strokeWidth={3.5} />
          {/* Barber pole stripe accent */}
          <rect x={-54} y={-40} width={22} height={84} rx={11} fill={COLORS.red} stroke={stroke} strokeWidth={2.8} />
          <rect x={-54} y={-14} width={22} height={32} fill={COLORS.white} />
          {/* Scissors */}
          <line x1={-6} y1={-32} x2={52} y2={26} stroke={stroke} strokeWidth={6} strokeLinecap="round" />
          <line x1={52} y1={-32} x2={-6} y2={26} stroke={stroke} strokeWidth={6} strokeLinecap="round" />
          <circle cx={-10} cy={34} r={14} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.2} />
          <circle cx={56} cy={34} r={14} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.2} />
        </g>
      )}

      {t === "tools" && (
        <g>
          {/* Water spray / car & bike wash foam */}
          <ellipse cx={0} cy={44} rx={82} ry={18} fill={COLORS.skyTint} stroke={stroke} strokeWidth={3} />
          <path d="M -46 32 L -20 -38 L 28 -38 L 54 32 Z" fill={COLORS.yellow} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <circle cx={-34} cy={-46} r={16} fill={COLORS.white} stroke={stroke} strokeWidth={3} />
          <circle cx={0} cy={-54} r={20} fill={COLORS.white} stroke={stroke} strokeWidth={3} />
          <circle cx={34} cy={-44} r={14} fill={COLORS.white} stroke={stroke} strokeWidth={3} />
          <text x={4} y={10} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.dark}>
            WASH
          </text>
        </g>
      )}

      {t === "rice_bowl" && (
        <g>
          <path d="M -8 -56 Q -14 -68, -2 -76 M 16 -56 Q 10 -68, 22 -76" fill="none" stroke={stroke} strokeWidth={3.5} strokeLinecap="round" />
          {/* Rice dome + egg/topping */}
          <path d="M -54 -6 C -54 -44, 54 -44, 54 -6 Z" fill={COLORS.white} stroke={stroke} strokeWidth={3.5} />
          <circle cx={14} cy={-22} r={12} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
          {/* Bowl */}
          <path d="M -66 -6 L 66 -6 C 62 44, 34 58, 0 58 C -34 58, -62 44, -66 -6 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} />
          <rect x={-26} y={56} width={52} height={10} rx={4} fill={COLORS.dark} />
        </g>
      )}
    </g>
  );
};

/**
 * Expressive reaction/accent badge (arrows, smile, cry, shock, warning) placed safely at corners.
 */
export const ReactionBadge: React.FC<{
  type?: ReactionIconType | string;
  x: number;
  y: number;
  scale?: number;
}> = ({ type = "none", x, y, scale = 1 }) => {
  const t = String(type || "none").toLowerCase();
  if (t === "none" || !t) return null;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {t === "arrow_up" && (
        <g>
          <circle cx={0} cy={0} r={34} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={3.8} />
          <path d="M 0 16 L 0 -14 M -14 -2 L 0 -16 L 14 -2" fill="none" stroke={COLORS.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {t === "arrow_down" && (
        <g>
          <circle cx={0} cy={0} r={34} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={3.8} />
          <path d="M 0 -16 L 0 14 M -14 2 L 0 16 L 14 2" fill="none" stroke={COLORS.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {t === "emoji_smile" && (
        <g>
          <circle cx={0} cy={0} r={34} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.8} />
          <circle cx={-11} cy={-7} r={4} fill={COLORS.dark} />
          <circle cx={11} cy={-7} r={4} fill={COLORS.dark} />
          <path d="M -14 6 Q 0 22, 14 6" fill="none" stroke={COLORS.dark} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      )}
      {t === "emoji_cry" && (
        <g>
          <circle cx={0} cy={0} r={34} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.8} />
          <path d="M -16 -10 L -6 -6 M 16 -10 L 6 -6" stroke={COLORS.dark} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M -12 -3 L -12 16 M 12 -3 L 12 16" stroke={COLORS.xrayCyan} strokeWidth={5} strokeLinecap="round" />
          <path d="M -11 16 Q 0 6, 11 16" fill="none" stroke={COLORS.dark} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {t === "emoji_shock" && (
        <g>
          <circle cx={0} cy={0} r={34} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.8} />
          <circle cx={-11} cy={-8} r={4.5} fill={COLORS.dark} />
          <circle cx={11} cy={-8} r={4.5} fill={COLORS.dark} />
          <ellipse cx={0} cy={12} rx={8} ry={11} fill={COLORS.red} stroke={COLORS.dark} strokeWidth={3} />
        </g>
      )}
      {t === "warning" && (
        <g>
          <polygon points="0,-34 36,28 -36,28" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} strokeLinejoin="round" />
          <text x={0} y={19} textAnchor="middle" fontFamily={FONT_SANS} fontSize={32} fontWeight={800} fill={COLORS.red}>
            !
          </text>
        </g>
      )}
    </g>
  );
};
