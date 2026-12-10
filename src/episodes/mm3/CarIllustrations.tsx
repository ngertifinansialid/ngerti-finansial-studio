import React from "react";
import { COLORS, FONT_MONO } from "../../shared/theme";

/**
 * Sleek Modern Editorial Flat Line-Art EV Car (Side Profile, facing right by default)
 * Designed strictly in Ngerti Finansial minimalist architectural style.
 */
export const EditorialEvCar: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  bodyColor?: string;
  accentColor?: string;
  xray?: boolean;
  badge?: "bolt" | "hybrid" | "none";
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  bodyColor = COLORS.white,
  accentColor = COLORS.green,
  xray = false,
  badge = "bolt",
}) => {
  const stroke = xray ? COLORS.xrayCyan : COLORS.ink;
  const fillBody = xray ? "rgba(56,189,248,0.16)" : bodyColor;
  const windowFill = xray ? "rgba(6,24,44,0.85)" : COLORS.navy;
  const wheelOuter = xray ? "#06182C" : COLORS.ink;
  const wheelRim = xray ? COLORS.xrayGlow : COLORS.silver;
  const sx = flipX ? -scale : scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Subtle ground shadow */}
      {!xray && <ellipse cx={0} cy={38} rx={96} ry={7} fill="rgba(10,37,64,0.10)" />}

      {/* Main EV SUV / Crossover Body Silhouette */}
      <path
        d="M -96 18 L -96 -2 C -96 -14, -84 -20, -68 -22 L -46 -46 C -38 -54, -22 -58, 4 -58 L 32 -58 C 48 -58, 60 -50, 72 -30 L 92 -20 C 102 -15, 106 -6, 106 8 L 106 18 C 106 24, 100 26, 92 26 L -88 26 C -94 26, -96 23, -96 18 Z"
        fill={fillBody}
        stroke={stroke}
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Bottom Sill Accent Line */}
      <line x1={-42} y1={20} x2={42} y2={20} stroke={accentColor} strokeWidth={5} strokeLinecap="round" />

      {/* Cabin Windows (Front + Rear) */}
      <path
        d="M -56 -22 L -38 -44 C -33 -49, -22 -51, -4 -51 L -4 -22 Z"
        fill={windowFill}
        stroke={stroke}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />
      <path
        d="M 4 -51 L 28 -51 C 41 -51, 50 -45, 60 -22 L 4 -22 Z"
        fill={windowFill}
        stroke={stroke}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />

      {/* Headlight (right) & Taillight (left) */}
      <path
        d="M 88 -12 L 104 -8 L 104 2 L 88 2 Z"
        fill={xray ? COLORS.yellow : COLORS.yellow}
        stroke={stroke}
        strokeWidth={2.2}
      />
      <rect x={-96} y={-10} width={12} height={12} rx={3} fill={COLORS.red} stroke={stroke} strokeWidth={2} />

      {/* Charging Port Flap on rear-left fender */}
      <rect
        x={-80}
        y={-14}
        width={14}
        height={12}
        rx={3}
        fill={accentColor}
        stroke={stroke}
        strokeWidth={2}
      />

      {/* Door Badge (EV Lightning Bolt or Hybrid H+Bolt) */}
      {badge === "bolt" && (
        <g transform="translate(8, 2)">
          <circle cx={0} cy={0} r={14} fill={accentColor} stroke={stroke} strokeWidth={2.2} />
          <polygon
            points="2,-9 -6,1 0,1 -3,9 6,-1 0,-1"
            fill={xray ? COLORS.navy : COLORS.white}
          />
        </g>
      )}
      {badge === "hybrid" && (
        <g transform="translate(8, 2)">
          <rect x={-26} y={-12} width={52} height={24} rx={8} fill={COLORS.yellow} stroke={stroke} strokeWidth={2.2} />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={13}
            fontWeight={800}
            fill={COLORS.navy}
            transform={flipX ? "scale(-1, 1)" : undefined}
          >
            HEV
          </text>
        </g>
      )}

      {/* Rear Wheel */}
      <g transform="translate(-58, 24)">
        <circle cx={0} cy={0} r={20} fill={wheelOuter} stroke={stroke} strokeWidth={3.2} />
        <circle cx={0} cy={0} r={10} fill={wheelRim} stroke={stroke} strokeWidth={2} />
        <circle cx={0} cy={0} r={3.5} fill={wheelOuter} />
      </g>

      {/* Front Wheel */}
      <g transform="translate(62, 24)">
        <circle cx={0} cy={0} r={20} fill={wheelOuter} stroke={stroke} strokeWidth={3.2} />
        <circle cx={0} cy={0} r={10} fill={wheelRim} stroke={stroke} strokeWidth={2} />
        <circle cx={0} cy={0} r={3.5} fill={wheelOuter} />
      </g>
    </g>
  );
};
