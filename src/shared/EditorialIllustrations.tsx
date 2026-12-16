import React from "react";
import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import { useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "./theme";
import fireLottie from "./lottie/1f525.json";
import moneyFlyLottie from "./lottie/1f4b8.json";
import cryLottie from "./lottie/1f62d.json";
import shockLottie from "./lottie/1f631.json";
import smileLottie from "./lottie/1f911.json";
import ideaLottie from "./lottie/1f4a1.json";

const LOTTIE_REACTIONS: Record<string, LottieAnimationData> = {
  fire: fireLottie as unknown as LottieAnimationData,
  money_fly: moneyFlyLottie as unknown as LottieAnimationData,
  emoji_cry: cryLottie as unknown as LottieAnimationData,
  emoji_shock: shockLottie as unknown as LottieAnimationData,
  emoji_smile: smileLottie as unknown as LottieAnimationData,
  idea: ideaLottie as unknown as LottieAnimationData,
};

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
  | "rice_bowl"
  | "marketplace"
  | "discount_tag"
  | "delivery_truck"
  | "freelancer"
  | "branch_expand"
  | "megaphone"
  | "camera_studio"
  | "credit_card"
  | "tenda_kuliner"
  | "tea_booth"
  | "coffee_cart"
  | "winter_jacket"
  | "kids_toys"
  | "healthy_bento"
  | "photocopy_machine"
  | "shoe_care"
  | "fried_chicken"
  | "school_canteen"
  | "warung_madura"
  | "gym_fitness"
  | "nasgor_cart"
  | "stock_invest"
  | "inventory_boxes"
  | "expense_breakdown"
  | "location_pin"
  | "bep_calendar"
  | "laundry_steamer"
  | "ac_comfort"
  | "delivery_courier";

const KNOWN_ILLUSTRATIONS = new Set<string>([
  "house", "bank", "car", "motorcycle", "money_rupiah", "coins",
  "person_happy", "person_cry", "person_think", "shop", "cart", "coffee",
  "phone_ads", "warehouse", "influencer", "chart_growth", "gamepad",
  "washing_machine", "scissors", "tools", "rice_bowl", "marketplace",
  "discount_tag", "delivery_truck", "freelancer", "branch_expand", "megaphone",
  "camera_studio", "credit_card", "tenda_kuliner", "tea_booth", "coffee_cart",
  "winter_jacket", "kids_toys", "healthy_bento", "photocopy_machine",
  "shoe_care", "fried_chicken", "school_canteen",
  "warung_madura", "gym_fitness", "nasgor_cart", "stock_invest",
  "inventory_boxes", "expense_breakdown", "location_pin", "bep_calendar",
  "laundry_steamer", "ac_comfort", "delivery_courier",
]);

export type ReactionIconType =
  | "arrow_up"
  | "arrow_down"
  | "emoji_smile"
  | "emoji_cry"
  | "emoji_shock"
  | "warning"
  | "fire"
  | "money_fly"
  | "idea"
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
  animated?: boolean;
}> = ({
  type = "money_rupiah",
  x = 0,
  y = 0,
  scale = 1,
  xray = false,
  accentColor = COLORS.yellow,
  animated = true,
}) => {
  const frame = useCurrentFrame();
  const f = animated ? frame : 0;
  const stroke = xray ? COLORS.xrayCyan : COLORS.ink;
  const cardFill = xray ? "rgba(56,189,248,0.14)" : COLORS.white;
  const softFill = xray ? "rgba(14,51,88,0.65)" : "#F1F5F9";
  const rawType = String(type || "money_rupiah").toLowerCase();
  const t = KNOWN_ILLUSTRATIONS.has(rawType) ? rawType : "money_rupiah";

  // Living motion primitives (all evaluate cleanly to neutral resting state at f=0)
  const bobY = Math.sin(f * 0.11) * 4.5;
  const swayDeg = Math.sin(f * 0.09) * 3.2;
  const pulse = 1 + Math.sin(f * 0.14) * 0.045;
  const waveShift = Math.sin(f * 0.22) * 5;
  const steamRise = (f * 0.65) % 12;
  const steamAlpha = f === 0 ? 1 : 0.45 + 0.55 * Math.cos((steamRise / 12) * Math.PI);
  const wheelAngle = (f * 14) % 360;

  return (
    <g transform={`translate(${x}, ${y + bobY * 0.55}) scale(${scale})`}>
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
          <g transform={`translate(68, ${-46 + Math.sin(f * 0.16) * 5}) scale(${pulse})`}>
            <circle cx={0} cy={0} r={22} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            <text x={0} y={7} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={800} fill={COLORS.dark}>
              Rp
            </text>
          </g>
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
          <g transform={`translate(-8, -14) rotate(${-8 - swayDeg})`}>
            <rect x={-78} y={-40} width={156} height={80} rx={10} fill="#93C5FD" stroke={stroke} strokeWidth={3.5} />
          </g>
          {/* Middle banknote */}
          <g transform={`translate(8, -6) rotate(${5 + swayDeg})`}>
            <rect x={-78} y={-40} width={156} height={80} rx={10} fill="#FCA5A5" stroke={stroke} strokeWidth={3.5} />
          </g>
          {/* Front crisp 100rb-style Rupiah banknote */}
          <g transform={`translate(0, 6) rotate(${swayDeg * 0.4})`}>
            <rect x={-82} y={-42} width={164} height={84} rx={10} fill="#FEE2E2" stroke={stroke} strokeWidth={3.8} />
            <rect x={-72} y={-32} width={144} height={64} rx={6} fill="none" stroke={COLORS.red} strokeWidth={2} strokeDasharray="6 4" />
            <circle cx={0} cy={0} r={24} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.dark}>
              Rp
            </text>
          </g>
          {/* Gold coins beside banknotes */}
          <g transform={`translate(68, ${36 + Math.sin(f * 0.18) * 3})`}>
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
          {/* Animated cheering arms */}
          <g transform={`rotate(${Math.sin(f * 0.2) * 10}, -42, 26)`}>
            <path d="M -42 26 L -74 -12" stroke={stroke} strokeWidth={12} strokeLinecap="round" />
            <circle cx={-76} cy={-16} r={10} fill={COLORS.skin} stroke={stroke} strokeWidth={3} />
          </g>
          <g transform={`rotate(${-Math.sin(f * 0.2) * 10}, 42, 26)`}>
            <path d="M 42 26 L 74 -12" stroke={stroke} strokeWidth={12} strokeLinecap="round" />
            <circle cx={76} cy={-16} r={10} fill={COLORS.skin} stroke={stroke} strokeWidth={3} />
          </g>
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
          {/* Animated rising steam */}
          <g transform={`translate(0, ${-steamRise * 0.7})`} opacity={steamAlpha}>
            <path d="M -8 -58 Q -16 -70, -4 -80 M 14 -58 Q 6 -70, 18 -80" fill="none" stroke={stroke} strokeWidth={3.5} strokeLinecap="round" />
          </g>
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
          <path
            d={`M -26 ${18 + waveShift * 0.4} Q -10 ${6 - waveShift * 0.5}, 0 ${18 + waveShift * 0.4} T 26 ${18 + waveShift * 0.4}`}
            fill="none"
            stroke={COLORS.navy}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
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
          <g transform={`translate(0, ${-steamRise * 0.65})`} opacity={steamAlpha}>
            <path d="M -8 -56 Q -14 -68, -2 -76 M 16 -56 Q 10 -68, 22 -76" fill="none" stroke={stroke} strokeWidth={3.5} strokeLinecap="round" />
          </g>
          {/* Rice dome + egg/topping */}
          <path d="M -54 -6 C -54 -44, 54 -44, 54 -6 Z" fill={COLORS.white} stroke={stroke} strokeWidth={3.5} />
          <circle cx={14} cy={-22} r={12} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
          {/* Bowl */}
          <path d="M -66 -6 L 66 -6 C 62 44, 34 58, 0 58 C -34 58, -62 44, -66 -6 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} />
          <rect x={-26} y={56} width={52} height={10} rx={4} fill={COLORS.dark} />
        </g>
      )}

      {t === "marketplace" && (
        <g>
          {/* Smartphone storefront + shopping bags */}
          <rect x={-58} y={-64} width={96} height={128} rx={14} fill={COLORS.dark} stroke={stroke} strokeWidth={3.5} />
          <rect x={-50} y={-50} width={80} height={96} rx={8} fill={COLORS.white} />
          <path d="M -52 -50 L 32 -50 L 26 -30 L -46 -30 Z" fill={COLORS.red} stroke={stroke} strokeWidth={2.5} />
          <rect x={-38} y={-18} width={56} height={24} rx={5} fill={COLORS.yellow} stroke={stroke} strokeWidth={2} />
          <text x={-10} y={-1} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill={COLORS.dark}>
            LIVE
          </text>
          <g transform={`translate(46, ${18 + Math.sin(f * 0.16) * 4}) rotate(${swayDeg})`}>
            <rect x={-26} y={-24} width={52} height={58} rx={8} fill={COLORS.green} stroke={stroke} strokeWidth={3.5} />
            <path d="M -12 -24 C -12 -38, 12 -38, 12 -24" fill="none" stroke={stroke} strokeWidth={3.5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={800} fill={COLORS.white}>
              Rp
            </text>
          </g>
        </g>
      )}

      {t === "discount_tag" && (
        <g transform={`rotate(${-6 + swayDeg * 0.8})`}>
          <path
            d="M -72 -38 L 16 -38 L 74 0 L 16 44 L -72 44 C -80 44, -84 38, -84 30 L -84 -24 C -84 -32, -80 -38, -72 -38 Z"
            fill={COLORS.red}
            stroke={stroke}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <circle cx={42} cy={3} r={10} fill={COLORS.white} stroke={stroke} strokeWidth={3} />
          <text x={-24} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.yellow}>
            % OFF
          </text>
        </g>
      )}

      {t === "delivery_truck" && (
        <g transform={`translate(${Math.sin(f * 0.15) * 4}, 0)`}>
          <rect x={-84} y={-36} width={104} height={64} rx={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.8} />
          <path d="M 20 -14 L 56 -14 L 78 6 L 78 28 L 20 28 Z" fill={COLORS.green} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <rect x={30} y={-6} width={28} height={18} rx={3} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.5} />
          <text x={-32} y={4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={800} fill={COLORS.dark}>
            FREE
          </text>
          {[-46, 48].map((wx) => (
            <g key={wx} transform={`translate(${wx}, 34) rotate(${wheelAngle})`}>
              <circle cx={0} cy={0} r={18} fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
              <circle cx={0} cy={0} r={7} fill={COLORS.silver} />
              <line x1={-10} y1={0} x2={10} y2={0} stroke={COLORS.white} strokeWidth={2} />
            </g>
          ))}
        </g>
      )}

      {t === "freelancer" && (
        <g>
          <rect x={-64} y={-46} width={128} height={82} rx={10} fill={COLORS.dark} stroke={stroke} strokeWidth={3.8} />
          <rect x={-54} y={-36} width={108} height={62} rx={6} fill={COLORS.skyTint} />
          <path d="M -82 38 L 82 38 L 92 54 L -92 54 Z" fill={softFill} stroke={stroke} strokeWidth={3.5} strokeLinejoin="round" />
          <rect x={-32} y={-20} width={64} height={24} rx={6} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
          <text x={0} y={-3} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill={COLORS.dark}>
            PROJEK
          </text>
        </g>
      )}

      {t === "branch_expand" && (
        <g>
          {/* Main Store */}
          <rect x={-86} y={-10} width={66} height={62} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.5} />
          <path d="M -92 -10 L -14 -10 L -20 -34 L -86 -34 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={3} />
          {/* Arrow scaling to #2 */}
          <path d="M -12 18 L 12 18 M 4 10 L 14 18 L 4 26" fill="none" stroke={COLORS.green} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
          {/* Second Branch */}
          <g transform={`scale(${pulse})`}>
            <rect x={20} y={-18} width={68} height={70} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.5} />
            <path d="M 14 -18 L 94 -18 L 88 -42 L 20 -42 Z" fill={COLORS.green} stroke={stroke} strokeWidth={3} />
            <circle cx={54} cy={14} r={16} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
            <text x={54} y={20} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={800} fill={COLORS.dark}>
              #2
            </text>
          </g>
        </g>
      )}

      {t === "megaphone" && (
        <g transform={`rotate(${-10 + swayDeg})`}>
          <path d="M -68 -10 L 24 -46 L 24 38 L -68 6 Z" fill={COLORS.yellow} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-78} y={-14} width={18} height={24} rx={6} fill={COLORS.red} stroke={stroke} strokeWidth={3} />
          <rect x={-48} y={10} width={16} height={36} rx={6} fill={COLORS.dark} />
          <g opacity={0.5 + 0.5 * Math.cos(f * 0.25)}>
            <path d="M 42 -26 Q 60 -4, 42 18" fill="none" stroke={COLORS.red} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M 58 -38 Q 82 -4, 58 30" fill="none" stroke={COLORS.green} strokeWidth={4.5} strokeLinecap="round" />
          </g>
        </g>
      )}

      {t === "camera_studio" && (
        <g>
          <rect x={-70} y={-32} width={108} height={74} rx={14} fill={COLORS.dark} stroke={stroke} strokeWidth={3.8} />
          <polygon points="38,-14 78,-34 78,24 38,6" fill={COLORS.yellow} stroke={stroke} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={-16} cy={5} r={22} fill={COLORS.skyTint} stroke={COLORS.white} strokeWidth={3.5} />
          <circle cx={-16} cy={5} r={10} fill={COLORS.navy} />
          <circle cx={-48} cy={-16} r={6} fill={COLORS.red} opacity={f === 0 ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(f * 0.18))} />
        </g>
      )}

      {t === "credit_card" && (
        <g transform={`rotate(${swayDeg * 0.6})`}>
          <rect x={-82} y={-48} width={164} height={100} rx={14} fill={COLORS.navy} stroke={stroke} strokeWidth={3.8} />
          <rect x={-82} y={-24} width={164} height={20} fill={COLORS.dark} />
          <rect x={-64} y={12} width={34} height={22} rx={5} fill={COLORS.yellow} />
          <text x={24} y={29} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={800} fill={COLORS.yellow}>
            6% / THN
          </text>
        </g>
      )}

      {t === "tenda_kuliner" && (
        <g>
          {/* Street food tent / tenda pecel lele + frying wok */}
          <path d="M -86 -12 L 0 -58 L 86 -12 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <rect x={-76} y={-12} width={152} height={18} rx={4} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <text x={0} y={2} textAnchor="middle" fontFamily={FONT_MONO} fontSize={13} fontWeight={800} fill={COLORS.dark}>
            PECEL LELE
          </text>
          <line x1={-70} y1={6} x2={-70} y2={60} stroke={stroke} strokeWidth={4.5} />
          <line x1={70} y1={6} x2={70} y2={60} stroke={stroke} strokeWidth={4.5} />
          {/* Table + wok */}
          <rect x={-62} y={34} width={124} height={24} rx={5} fill={COLORS.wood} stroke={stroke} strokeWidth={3.2} />
          <path d="M -32 34 C -24 52, 24 52, 32 34 Z" fill={COLORS.dark} stroke={stroke} strokeWidth={2.8} />
          <g transform={`translate(0, ${-steamRise * 0.6})`} opacity={steamAlpha}>
            <path d="M -12 22 Q -18 12, -8 6 M 12 22 Q 6 12, 16 6" fill="none" stroke={stroke} strokeWidth={2.8} strokeLinecap="round" />
          </g>
        </g>
      )}

      {t === "tea_booth" && (
        <g>
          {/* Jumbo Iced Tea Cup + Franchise Booth Accent */}
          <path d="M -38 -24 L 38 -24 L 26 58 L -26 58 Z" fill="#D97706" stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <path d="M -34 -8 L 34 -8 L 24 54 L -24 54 Z" fill="#F59E0B" opacity={0.85} />
          <rect x={-44} y={-36} width={88} height={14} rx={6} fill={COLORS.green} stroke={stroke} strokeWidth={3.2} />
          <g transform={`rotate(${swayDeg * 1.2}, 8, -36)`}>
            <path d="M 8 -36 L 22 -72 L 34 -72" fill="none" stroke={COLORS.red} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Floating Ice Cubes */}
          <rect x={-18} y={4 + Math.sin(f * 0.16) * 3} width={16} height={16} rx={3} fill={COLORS.white} stroke={stroke} strokeWidth={2} />
          <rect x={4} y={14 - Math.sin(f * 0.16) * 3} width={16} height={16} rx={3} fill={COLORS.white} stroke={stroke} strokeWidth={2} />
          <rect x={-26} y={24} width={52} height={20} rx={5} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.2} />
          <text x={0} y={39} textAnchor="middle" fontFamily={FONT_MONO} fontSize={13} fontWeight={800} fill={COLORS.dark}>
            ES TEH
          </text>
        </g>
      )}

      {t === "coffee_cart" && (
        <g transform={`translate(${Math.sin(f * 0.14) * 4}, 0)`}>
          {/* Mobile Coffee Cart / Gerobak Keliling */}
          <rect x={-64} y={-30} width={84} height={52} rx={8} fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          <rect x={-56} y={-20} width={68} height={22} rx={4} fill={COLORS.yellow} />
          <text x={-22} y={-4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={13} fontWeight={800} fill={COLORS.dark}>
            KOPI
          </text>
          {/* Umbrella */}
          <path d="M -78 -42 L 26 -42 L 10 -66 L -62 -66 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
          <line x1={-26} y1={-42} x2={-26} y2={-30} stroke={stroke} strokeWidth={3.5} />
          {/* Handlebar + Front Wheel */}
          <path d="M 20 10 L 46 10 L 56 -22 L 68 -22" fill="none" stroke={stroke} strokeWidth={5} strokeLinecap="round" />
          {[-42, 48].map((wx) => (
            <g key={wx} transform={`translate(${wx}, 34) rotate(${wheelAngle})`}>
              <circle cx={0} cy={0} r={20} fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
              <circle cx={0} cy={0} r={8} fill={COLORS.silver} />
              <line x1={-12} y1={0} x2={12} y2={0} stroke={COLORS.white} strokeWidth={2} />
            </g>
          ))}
        </g>
      )}

      {t === "winter_jacket" && (
        <g>
          {/* Puffer Winter Jacket + Animated Snowflakes */}
          <path
            d="M -32 -48 L 32 -48 L 74 -12 L 58 14 L 38 -2 L 38 56 L -38 56 L -38 -2 L -58 14 L -74 -12 Z"
            fill={COLORS.navy}
            stroke={stroke}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
          <line x1={0} y1={-46} x2={0} y2={56} stroke={COLORS.yellow} strokeWidth={4} />
          <line x1={-34} y1={-16} x2={34} y2={-16} stroke={stroke} strokeWidth={2.5} />
          <line x1={-36} y1={14} x2={36} y2={14} stroke={stroke} strokeWidth={2.5} />
          <g transform={`translate(-62, ${-46 + (f % 24) * 1.2})`} opacity={0.9}>
            <circle cx={0} cy={0} r={10} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fontSize={14} fill={COLORS.navy}>❄</text>
          </g>
          <g transform={`translate(64, ${-34 + ((f + 12) % 24) * 1.1})`} opacity={0.9}>
            <circle cx={0} cy={0} r={10} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fontSize={14} fill={COLORS.navy}>❄</text>
          </g>
        </g>
      )}

      {t === "kids_toys" && (
        <g>
          {/* Colorful Stacked Blocks + Bouncing Play Ball */}
          <rect x={-72} y={8} width={54} height={54} rx={8} fill={COLORS.red} stroke={stroke} strokeWidth={3.5} />
          <text x={-45} y={44} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>A</text>
          <rect x={-12} y={8} width={54} height={54} rx={8} fill={COLORS.green} stroke={stroke} strokeWidth={3.5} />
          <text x={15} y={44} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>B</text>
          <rect x={-42} y={-48} width={54} height={54} rx={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.5} />
          <text x={-15} y={-12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.dark}>C</text>
          <circle cx={62} cy={38 - Math.abs(Math.sin(f * 0.16)) * 28} r={20} fill={COLORS.xrayCyan} stroke={stroke} strokeWidth={3.2} />
        </g>
      )}

      {t === "healthy_bento" && (
        <g>
          {/* Healthy Catering Bento Box */}
          <rect x={-78} y={-40} width={156} height={96} rx={16} fill={cardFill} stroke={stroke} strokeWidth={4} />
          <line x1={0} y1={-36} x2={0} y2={52} stroke={stroke} strokeWidth={3} />
          <line x1={0} y1={8} x2={74} y2={8} stroke={stroke} strokeWidth={3} />
          {/* Salad green leaf */}
          <circle cx={-38} cy={6} r={26} fill={COLORS.green} stroke={stroke} strokeWidth={2.5} />
          {/* Protein & egg */}
          <rect x={14} y={-28} width={50} height={24} rx={6} fill="#F97316" stroke={stroke} strokeWidth={2.2} />
          <circle cx={38} cy={30} r={14} fill={COLORS.white} stroke={stroke} strokeWidth={2.2} />
          <circle cx={38} cy={30} r={7} fill={COLORS.yellow} />
          <g transform={`translate(0, ${-steamRise * 0.55})`} opacity={steamAlpha}>
            <path d="M -22 -48 Q -28 -60, -16 -68 M 20 -48 Q 14 -60, 26 -68" fill="none" stroke={COLORS.green} strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>
      )}

      {t === "photocopy_machine" && (
        <g>
          {/* Office Photocopier + Moving Paper + Green Scan Line */}
          <rect x={-64} y={-24} width={128} height={82} rx={10} fill={softFill} stroke={stroke} strokeWidth={3.8} />
          <rect x={-70} y={-40} width={140} height={18} rx={6} fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          {/* Paper tray + Animated output sheet */}
          <rect x={44} y={-6} width={44} height={28} rx={4} fill={COLORS.white} stroke={stroke} strokeWidth={2.8} transform={`translate(${Math.sin(f * 0.16) * 5}, 0)`} />
          <rect x={-46} y={-4} width={76} height={18} rx={4} fill={COLORS.dark} />
          <rect x={-40 + ((f * 2.5) % 52)} y={0} width={14} height={10} rx={2} fill={COLORS.green} />
          <line x1={-36} y1={32} x2={36} y2={32} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {t === "shoe_care" && (
        <g>
          {/* Sneaker + Animated Brush & Cleaning Foam */}
          <path
            d="M -78 26 L -78 46 L 78 46 C 84 46, 86 24, 68 20 L 22 6 L -14 -24 L -56 -12 L -78 26 Z"
            fill={COLORS.white}
            stroke={stroke}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <rect x={-78} y={36} width={160} height={12} rx={5} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <path d="M -22 -4 L -4 6 M -10 -12 L 8 -2" stroke={COLORS.navy} strokeWidth={3.5} strokeLinecap="round" />
          {/* Animated bubbles */}
          <g transform={`translate(${Math.sin(f * 0.18) * 6}, ${-Math.abs(Math.sin(f * 0.14)) * 6})`}>
            <circle cx={-34} cy={-40} r={14} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.8} />
            <circle cx={-10} cy={-48} r={18} fill={COLORS.white} stroke={stroke} strokeWidth={2.8} />
            <circle cx={18} cy={-36} r={12} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.8} />
          </g>
        </g>
      )}

      {t === "fried_chicken" && (
        <g>
          {/* Crispy Fried Chicken Bucket */}
          <path d="M -48 -14 L 48 -14 L 36 58 L -36 58 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <rect x={-42} y={8} width={84} height={28} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.5} />
          <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill={COLORS.dark}>
            CRISPY
          </text>
          {/* Drumsticks */}
          <g transform={`rotate(${-15 + swayDeg}, -16, -24)`}>
            <ellipse cx={-16} cy={-32} rx={18} ry={22} fill="#D97706" stroke={stroke} strokeWidth={3.2} />
            <rect x={-22} y={-16} width={12} height={12} fill={COLORS.white} />
          </g>
          <g transform={`rotate(${18 - swayDeg}, 18, -24)`}>
            <ellipse cx={18} cy={-32} rx={18} ry={22} fill="#B45309" stroke={stroke} strokeWidth={3.2} />
          </g>
        </g>
      )}

      {t === "school_canteen" && (
        <g>
          {/* School Building + Canteen Counter + Swinging Bell */}
          <rect x={-74} y={-14} width={148} height={74} rx={8} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          <polygon points="-86,-14 0,-56 86,-14" fill={COLORS.navy} stroke={stroke} strokeWidth={3.8} strokeLinejoin="round" />
          <rect x={-52} y={4} width={104} height={28} rx={6} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.8} />
          <text x={0} y={23} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill={COLORS.dark}>
            KANTIN
          </text>
          {/* School bell */}
          <g transform={`translate(68, -42) rotate(${Math.sin(f * 0.25) * 14})`}>
            <circle cx={0} cy={0} r={16} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontSize={16}>🔔</text>
          </g>
        </g>
      )}

      {t === "warung_madura" && (
        <g>
          {/* Warung Madura 24 Jam + Etalase Snack + Bensin Eceran */}
          <rect x={-76} y={-18} width={132} height={78} rx={8} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          {/* Striped red-yellow awning */}
          <path d="M -84 -18 L 64 -18 L 58 2 L -78 2 Z" fill={COLORS.red} stroke={stroke} strokeWidth={3.4} strokeLinejoin="round" />
          <rect x={-56} y={-16} width={22} height={16} fill={COLORS.yellow} />
          <rect x={-12} y={-16} width={22} height={16} fill={COLORS.yellow} />
          <rect x={32} y={-16} width={22} height={16} fill={COLORS.yellow} />
          {/* Etalase & rak jajan */}
          <rect x={-64} y={12} width={66} height={38} rx={5} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.8} />
          <line x1={-62} y1={28} x2={0} y2={28} stroke={stroke} strokeWidth={2.2} />
          <circle cx={-50} cy={20} r={5} fill={COLORS.red} />
          <circle cx={-34} cy={20} r={5} fill={COLORS.yellow} />
          <circle cx={-18} cy={20} r={5} fill={COLORS.green} />
          {/* Galon / Sembako stack */}
          <rect x={12} y={18} width={32} height={32} rx={6} fill={COLORS.navy} stroke={stroke} strokeWidth={2.6} />
          {/* Rak botol bensin eceran di kanan */}
          <rect x={60} y={24} width={30} height={36} rx={4} fill={COLORS.wood} stroke={stroke} strokeWidth={2.8} />
          <rect x={64} y={2} width={9} height={22} rx={3} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.2} />
          <rect x={76} y={2} width={9} height={22} rx={3} fill={COLORS.green} stroke={stroke} strokeWidth={2.2} />
          {/* Glowing 24 JAM Sign */}
          <g transform={`translate(-10, -44) scale(${pulse})`}>
            <rect x={-48} y={-16} width={96} height={30} rx={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.2} />
            <text x={0} y={4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={900} fill={COLORS.dark}>
              24 JAM
            </text>
          </g>
        </g>
      )}

      {t === "gym_fitness" && (
        <g>
          {/* Floor mat */}
          <rect x={-92} y={46} width={184} height={14} rx={7} fill={xray ? COLORS.xrayGrid : COLORS.navy} stroke={stroke} strokeWidth={3} />
          {/* Animated lifting Barbell */}
          <g transform={`translate(0, ${-8 + Math.sin(f * 0.16) * 7})`}>
            {/* Bar */}
            <rect x={-86} y={-5} width={172} height={10} rx={5} fill={COLORS.silver} stroke={stroke} strokeWidth={3} />
            {/* Left weight plates */}
            <rect x={-72} y={-34} width={16} height={68} rx={5} fill={COLORS.navy} stroke={stroke} strokeWidth={3.2} />
            <rect x={-52} y={-26} width={13} height={52} rx={4} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            {/* Right weight plates */}
            <rect x={56} y={-34} width={16} height={68} rx={5} fill={COLORS.navy} stroke={stroke} strokeWidth={3.2} />
            <rect x={39} y={-26} width={13} height={52} rx={4} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          </g>
          {/* Kettlebell accent */}
          <g transform={`translate(0, 26) scale(${pulse})`}>
            <path d="M -10 -12 C -10 -24, 10 -24, 10 -12" fill="none" stroke={stroke} strokeWidth={4} />
            <circle cx={0} cy={4} r={18} fill={COLORS.red} stroke={stroke} strokeWidth={3.2} />
            <text x={0} y={9} textAnchor="middle" fontFamily={FONT_MONO} fontSize={11} fontWeight={800} fill={COLORS.white}>
              20KG
            </text>
          </g>
        </g>
      )}

      {t === "nasgor_cart" && (
        <g>
          {/* Gerobak Nasi Goreng + Kuali Api Menyala */}
          {/* Gerobak body */}
          <rect x={-78} y={-10} width={126} height={56} rx={8} fill={COLORS.wood} stroke={stroke} strokeWidth={3.6} />
          {/* Display kaca depan */}
          <rect x={-68} y={-44} width={74} height={34} rx={5} fill={COLORS.skyTint} stroke={stroke} strokeWidth={3.2} />
          <circle cx={-48} cy={-26} r={7} fill={COLORS.white} stroke={stroke} strokeWidth={2} />
          <circle cx={-32} cy={-26} r={7} fill={COLORS.white} stroke={stroke} strokeWidth={2} />
          <rect x={-16} y={-36} width={14} height={18} rx={3} fill={COLORS.red} stroke={stroke} strokeWidth={2} />
          {/* Canopy / Banner NASGOR */}
          <rect x={-82} y={-62} width={134} height={20} rx={6} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
          <text x={-15} y={-47} textAnchor="middle" fontFamily={FONT_MONO} fontSize={13} fontWeight={900} fill={COLORS.dark}>
            NASI GORENG
          </text>
          {/* Spoked wheel */}
          <g transform={`translate(-34, 48) rotate(${wheelAngle})`}>
            <circle cx={0} cy={0} r={18} fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
            <circle cx={0} cy={0} r={8} fill={COLORS.silver} />
            <line x1={-14} y1={0} x2={14} y2={0} stroke={COLORS.white} strokeWidth={2.2} />
          </g>
          {/* Wok & glowing stove flame */}
          <g transform={`translate(64, 6)`}>
            <path d="M -22 -14 C -20 6, 20 6, 22 -14 Z" fill={COLORS.dark} stroke={stroke} strokeWidth={3} />
            <path d="M 18 -14 L 32 -24" stroke={stroke} strokeWidth={4} strokeLinecap="round" />
            <path
              d={`M -10 -4 Q 0 ${-16 - (f % 6)}, 10 -4`}
              fill="none"
              stroke="#F97316"
              strokeWidth={4}
              strokeLinecap="round"
            />
          </g>
          {/* Sizzling steam */}
          <g transform={`translate(64, ${-18 - steamRise * 0.7})`} opacity={steamAlpha}>
            <path d="M -8 0 Q -12 -10, -4 -16 M 6 0 Q 2 -10, 10 -16" fill="none" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>
      )}

      {t === "stock_invest" && (
        <g>
          {/* Candlestick Portfolio Chart + IDX / US$ Ticker */}
          <rect x={-86} y={-52} width={172} height={110} rx={12} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          {/* Header bar */}
          <rect x={-74} y={-42} width={54} height={20} rx={5} fill={COLORS.navy} />
          <text x={-47} y={-28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={11} fontWeight={800} fill={COLORS.yellow}>
            IDX / US
          </text>
          {/* Candlesticks */}
          <line x1={-54} y1={-6} x2={-54} y2={38} stroke={stroke} strokeWidth={2.5} />
          <rect x={-62} y={8} width={16} height={20} rx={3} fill={COLORS.green} stroke={stroke} strokeWidth={2.2} />
          <line x1={-22} y1={-12} x2={-22} y2={36} stroke={stroke} strokeWidth={2.5} />
          <rect x={-30} y={-2} width={16} height={24} rx={3} fill={COLORS.red} stroke={stroke} strokeWidth={2.2} />
          <line x1={10} y1={-22} x2={10} y2={28} stroke={stroke} strokeWidth={2.5} />
          <rect x={2} y={-12} width={16} height={28} rx={3} fill={COLORS.green} stroke={stroke} strokeWidth={2.2} />
          <line x1={42} y1={-34} x2={42} y2={18} stroke={stroke} strokeWidth={2.5} />
          <rect x={34} y={-24 + Math.sin(f * 0.16) * 4} width={16} height={32} rx={3} fill={COLORS.green} stroke={stroke} strokeWidth={2.2} />
          {/* Rising gold arrow */}
          <path d="M -62 34 L -22 14 L 10 2 L 54 -28" fill="none" stroke={COLORS.yellow} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
          {/* Floating coin */}
          <g transform={`translate(72, ${-34 + Math.sin(f * 0.18) * 5}) scale(${pulse})`}>
            <circle cx={0} cy={0} r={18} fill={COLORS.yellow} stroke={stroke} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={900} fill={COLORS.dark}>
              %
            </text>
          </g>
        </g>
      )}

      {(t === "inventory_boxes") && (
        <g>
          {/* Steel shelf frame */}
          <rect x={-86} y={48} width={172} height={12} rx={4} fill={COLORS.navy} stroke={stroke} strokeWidth={3} />
          {/* Bottom left box */}
          <rect x={-72} y={-2} width={64} height={50} rx={6} fill="#D97706" stroke={stroke} strokeWidth={3.2} />
          <line x1={-72} y1={14} x2={-8} y2={14} stroke={stroke} strokeWidth={2.4} />
          <rect x={-48} y={4} width={16} height={18} rx={2} fill={COLORS.yellow} />
          {/* Bottom right box */}
          <rect x={4} y={-8} width={68} height={56} rx={6} fill="#F59E0B" stroke={stroke} strokeWidth={3.2} />
          <line x1={4} y1={10} x2={72} y2={10} stroke={stroke} strokeWidth={2.4} />
          <rect x={28} y={-2} width={18} height={20} rx={2} fill={COLORS.white} opacity={0.85} />
          {/* Top stacked box */}
          <g transform={`translate(-14, ${-50 + Math.sin(f * 0.14) * 3})`}>
            <rect x={-32} y={0} width={64} height={44} rx={6} fill="#FBBF24" stroke={stroke} strokeWidth={3.2} />
            <rect x={-8} y={0} width={16} height={16} rx={2} fill={COLORS.navy} />
          </g>
          {/* Red alert badge */}
          <g transform={`translate(64, ${-36 + Math.sin(f * 0.2) * 4}) scale(${pulse})`}>
            <circle cx={0} cy={0} r={22} fill={COLORS.red} stroke={stroke} strokeWidth={3.2} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT_SANS} fontSize={26} fontWeight={900} fill={COLORS.white}>
              !
            </text>
          </g>
        </g>
      )}

      {(t === "expense_breakdown") && (
        <g>
          {/* Itemized Paper Receipt */}
          <path
            d="M -68 -62 L 42 -62 L 42 58 L 28 48 L 14 58 L 0 48 L -14 58 L -28 48 L -42 58 L -55 48 L -68 58 Z"
            fill={cardFill}
            stroke={stroke}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <rect x={-52} y={-44} width={76} height={10} rx={4} fill={xray ? COLORS.xrayCyan : COLORS.navy} opacity={0.85} />
          <rect x={-52} y={-24} width={48} height={8} rx={3} fill={COLORS.red} />
          <rect x={4} y={-24} width={22} height={8} rx={3} fill={COLORS.yellow} />
          <rect x={-52} y={-6} width={56} height={8} rx={3} fill={COLORS.red} />
          <rect x={-52} y={12} width={42} height={8} rx={3} fill={COLORS.red} />
          <line x1={-52} y1={30} x2={26} y2={30} stroke={stroke} strokeWidth={2.5} strokeDasharray="4 4" />
          {/* Electric utility meter bolt + downward cut badge */}
          <g transform={`translate(56, ${-24 + Math.sin(f * 0.16) * 4}) scale(${pulse})`}>
            <circle cx={0} cy={0} r={24} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.2} />
            <polygon points="3,-14 -9,2 0,2 -4,14 10,-2 1,-2" fill={COLORS.navy} />
          </g>
          <g transform={`translate(56, ${32 + Math.cos(f * 0.16) * 4})`}>
            <rect x={-26} y={-14} width={52} height={28} rx={8} fill={COLORS.red} stroke={stroke} strokeWidth={3} />
            <text x={0} y={5} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={900} fill={COLORS.white}>
              -BIAYA
            </text>
          </g>
        </g>
      )}

      {(t === "location_pin") && (
        <g>
          {/* Base city intersection slab */}
          <rect x={-88} y={36} width={176} height={24} rx={8} fill={COLORS.navy} stroke={stroke} strokeWidth={3.2} />
          {/* Storefront */}
          <rect x={-54} y={-6} width={108} height={46} rx={6} fill={cardFill} stroke={stroke} strokeWidth={3.2} />
          <polygon points="-62,-4 62,-4 54,-22 -54,-22" fill={COLORS.red} stroke={stroke} strokeWidth={3} />
          <rect x={-38} y={6} width={34} height={22} rx={4} fill={COLORS.skyTint} stroke={stroke} strokeWidth={2.4} />
          <rect x={8} y={8} width={28} height={32} rx={3} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.4} />
          {/* Animated GPS Pin */}
          <g transform={`translate(0, ${-44 + Math.sin(f * 0.16) * 6}) scale(${pulse})`}>
            <path
              d="M 0 -32 C -20 -32, -30 -16, -24 2 C -18 18, 0 34, 0 34 C 0 34, 18 18, 24 2 C 30 -16, 20 -32, 0 -32 Z"
              fill={COLORS.yellow}
              stroke={stroke}
              strokeWidth={3.5}
            />
            <circle cx={0} cy={-8} r={10} fill={COLORS.navy} />
          </g>
        </g>
      )}

      {(t === "bep_calendar") && (
        <g>
          {/* Desk Calendar */}
          <rect x={-72} y={-40} width={114} height={96} rx={12} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          <rect x={-72} y={-40} width={114} height={28} rx={10} fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          {/* Spiral rings */}
          {[-42, -15, 12].map((rx) => (
            <rect key={rx} x={rx} y={-50} width={10} height={18} rx={5} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.4} />
          ))}
          <text x={-15} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={900} fill={xray ? COLORS.white : COLORS.navy}>
            BEP
          </text>
          <rect x={-52} y={28} width={74} height={12} rx={4} fill={COLORS.green} />
          {/* Rising Profit Checkmark Medallion */}
          <g transform={`translate(56, ${6 + Math.sin(f * 0.16) * 5}) scale(${pulse})`}>
            <circle cx={0} cy={0} r={28} fill={COLORS.green} stroke={stroke} strokeWidth={3.5} />
            <path d="M -11 2 L -3 10 L 13 -9" fill="none" stroke={COLORS.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}

      {(t === "laundry_steamer") && (
        <g>
          <rect x={-48} y={-34} width={96} height={88} rx={12} fill={cardFill} stroke={stroke} strokeWidth={3.8} />
          <circle cx={0} cy={14} r={28} fill={COLORS.skyTint} stroke={stroke} strokeWidth={3.2} />
          <path d="M -22 14 Q -10 2, 0 14 T 22 14" fill="none" stroke={COLORS.navy} strokeWidth={4} />
          <g transform={`translate(0, ${-50 - steamRise * 0.5})`} opacity={steamAlpha}>
            <path d="M -18 0 Q -24 -10, -14 -16 M 0 0 Q -6 -10, 4 -16 M 18 0 Q 12 -10, 22 -16" fill="none" stroke={COLORS.xrayCyan} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        </g>
      )}

      {(t === "ac_comfort") && (
        <g>
          {/* Split AC Unit */}
          <rect x={-76} y={-62} width={152} height={40} rx={10} fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          <rect x={-58} y={-34} width={116} height={8} rx={4} fill={COLORS.skyTint} />
          {/* Cool airflow */}
          <g opacity={0.85} transform={`translate(0, ${waveShift * 0.4})`}>
            <path d="M -38 -16 Q -44 0, -34 10 M 0 -16 Q -6 0, 4 10 M 38 -16 Q 32 0, 42 10" fill="none" stroke={COLORS.xrayCyan} strokeWidth={3.5} strokeLinecap="round" />
          </g>
          {/* Cozy Lounge Chair */}
          <rect x={-46} y={14} width={92} height={42} rx={12} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.5} />
          <rect x={-56} y={26} width={18} height={32} rx={6} fill={COLORS.navy} stroke={stroke} strokeWidth={3} />
          <rect x={38} y={26} width={18} height={32} rx={6} fill={COLORS.navy} stroke={stroke} strokeWidth={3} />
        </g>
      )}

      {(t === "delivery_courier") && (
        <g>
          <rect x={-64} y={-32} width={74} height={54} rx={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={3.5} />
          <path d="M 10 -12 L 58 -12 L 76 14 L 76 34 L -64 34 L -64 22 L 10 22 Z" fill={COLORS.navy} stroke={stroke} strokeWidth={3.5} />
          <circle cx={-38} cy={38} r={18} fill={COLORS.dark} stroke={stroke} strokeWidth={3.2} />
          <circle cx={-38} cy={38} r={8} fill={COLORS.silver} />
          <circle cx={48} cy={38} r={18} fill={COLORS.dark} stroke={stroke} strokeWidth={3.2} />
          <circle cx={48} cy={38} r={8} fill={COLORS.silver} />
        </g>
      )}
    </g>
  );
};

/**
 * Expressive reaction/accent badge using animated Noto Emoji Lottie JSONs (with crisp SVG vectors for arrows & warning).
 */
export const ReactionBadge: React.FC<{
  type?: ReactionIconType | string;
  x: number;
  y: number;
  scale?: number;
  animated?: boolean;
}> = ({ type = "none", x, y, scale = 1, animated = true }) => {
  const frame = useCurrentFrame();
  const f = animated ? frame : 0;
  const t = String(type || "none").toLowerCase();
  if (t === "none" || !t) return null;

  const badgeBob = Math.sin(f * 0.16) * 4;
  const badgeScale = scale * (1 + Math.sin(f * 0.18) * 0.06);
  const lottieData = LOTTIE_REACTIONS[t];

  if (lottieData) {
    return (
      <g transform={`translate(${x}, ${y + badgeBob}) scale(${badgeScale})`}>
        <circle cx={0} cy={0} r={36} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3.8} />
        <foreignObject x={-30} y={-30} width={60} height={60}>
          <div style={{ width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Lottie animationData={lottieData} loop style={{ width: 56, height: 56 }} />
          </div>
        </foreignObject>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y + badgeBob}) scale(${badgeScale})`}>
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
