import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";
import { SourceCardSvg } from "../../shared/EditorialElements";

/**
 * SCENE 1: RAK MINIMARKET — Rp9.900 vs Rp10.000
 * Local frames: 0..340
 */
export const Scene1Minimarket: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const tagLeftPop = spring({ frame: Math.max(0, localFrame - 20), fps, config: { damping: 12, stiffness: 200 } });
  const tagRightPop = spring({ frame: Math.max(0, localFrame - 68), fps, config: { damping: 14, stiffness: 180 } });
  const badge100Pop = spring({ frame: Math.max(0, localFrame - 98), fps, config: { damping: 13, stiffness: 210 } });
  const questionPop = spring({ frame: Math.max(0, localFrame - 140), fps, config: { damping: 14, stiffness: 180 } });
  const handReach = spring({ frame: Math.max(0, localFrame - 146), fps, config: { damping: 15, stiffness: 110 } });
  const bubbleLeftPop = spring({ frame: Math.max(0, localFrame - 192), fps, config: { damping: 13, stiffness: 210 } });
  const bubbleRightPop = spring({ frame: Math.max(0, localFrame - 238), fps, config: { damping: 13, stiffness: 210 } });
  const pctPop = spring({ frame: Math.max(0, localFrame - 286), fps, config: { damping: 14, stiffness: 200 } });

  const ninePulse = localFrame >= 25 && localFrame < 65 ? 1 + Math.sin((localFrame - 25) * 0.25) * 0.08 : 1;

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP HOOK TEXTS: "BEDANYA CUMA Rp100" + "TAPI OTAK LO BILANG BEDA JAUH?" */}
      <g
        transform={`translate(540, 328) scale(${interpolate(badge100Pop, [0, 1], [0.82, 1])})`}
        opacity={badge100Pop}
      >
        <rect
          x={-295}
          y={-42}
          width={590}
          height={80}
          rx={16}
          fill={COLORS.yellow}
          stroke={COLORS.ink}
          strokeWidth={3.8}
        />
        <text
          x={0}
          y={12}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={36}
          fontWeight={800}
          fill={COLORS.navy}
          letterSpacing="0.06em"
        >
          BEDANYA CUMA Rp100
        </text>
      </g>

      <g
        transform={`translate(540, 422) translate(0, ${interpolate(questionPop, [0, 1], [16, 0])})`}
        opacity={questionPop}
      >
        <text
          x={0}
          y={0}
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontSize={42}
          fontWeight={800}
          fill={COLORS.red}
          letterSpacing="-0.02em"
        >
          TAPI OTAK LO BILANG BEDA JAUH?
        </text>
      </g>

      {/* EDITORIAL MINIMARKET SHELF ILLUSTRATION */}
      <g transform="translate(540, 880)">
        {/* Clean Backboard Frame */}
        <rect
          x={-470}
          y={-385}
          width={940}
          height={640}
          rx={24}
          fill="#F8FAFC"
          stroke={COLORS.ink}
          strokeWidth={3.5}
        />
        {/* Shelf Aisle Header Bar */}
        <rect x={-470} y={-385} width={940} height={64} rx={22} fill={COLORS.navy} />
        <rect x={-470} y={-342} width={940} height={24} fill={COLORS.navy} />
        {/* Red-yellow-blue minimarket stripe accent */}
        <rect x={-470} y={-321} width={940} height={8} fill={COLORS.red} />
        <rect x={-470} y={-313} width={940} height={6} fill={COLORS.yellow} />
        <text
          x={0}
          y={-344}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={24}
          fontWeight={800}
          fill={COLORS.white}
          letterSpacing="0.14em"
        >
          RAK MINIMARKET • PRODUK IDENTIK
        </text>

        {/* Subtle background ghost products for shelf depth */}
        {[-395, -315, 315, 395].map((gx) => (
          <g key={gx} opacity={0.35}>
            <rect
              x={gx - 30}
              y={-185}
              width={60}
              height={165}
              rx={8}
              fill={COLORS.silver}
              stroke={COLORS.muted}
              strokeWidth={2}
            />
            <line x1={gx - 18} y1={-135} x2={gx + 18} y2={-135} stroke={COLORS.muted} strokeWidth={2} />
            <line x1={gx - 14} y1={-115} x2={gx + 14} y2={-115} stroke={COLORS.muted} strokeWidth={2} />
          </g>
        ))}

        {/* === LEFT FEATURED PRODUCT (Rp9.900 — PICKED!) === */}
        <g transform="translate(-205, -18)">
          {/* Green selection halo when chosen */}
          <rect
            x={-135}
            y={-228}
            width={270}
            height={232}
            rx={18}
            fill="rgba(0,200,83,0.10)"
            stroke={COLORS.green}
            strokeWidth={3.5}
            strokeDasharray="10 6"
            opacity={handReach}
          />
          {/* Crisp flat line-art snack/drink box */}
          <rect
            x={-96}
            y={-205}
            width={192}
            height={200}
            rx={14}
            fill={COLORS.white}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
          <rect x={-96} y={-205} width={192} height={54} rx={12} fill={COLORS.skyTint} stroke={COLORS.ink} strokeWidth={3.5} />
          <circle cx={0} cy={-95} r={34} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.2} />
          <text x={0} y={-85} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            A
          </text>
          <line x1={-56} y1={-36} x2={56} y2={-36} stroke={COLORS.ink} strokeWidth={3} strokeLinecap="round" />

          {/* Thought bubble: "9 RIBUAN" */}
          <g
            transform={`translate(0, -262) scale(${interpolate(bubbleLeftPop, [0, 1], [0.7, 1])})`}
            opacity={bubbleLeftPop}
          >
            <rect x={-122} y={-34} width={244} height={60} rx={30} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.navy}>
              “9 RIBUAN”
            </text>
          </g>
        </g>

        {/* === RIGHT FEATURED PRODUCT (Rp10.000 — IGNORED) === */}
        <g transform="translate(205, -18)">
          <rect
            x={-96}
            y={-205}
            width={192}
            height={200}
            rx={14}
            fill={COLORS.white}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
          <rect x={-96} y={-205} width={192} height={54} rx={12} fill={COLORS.skyTint} stroke={COLORS.ink} strokeWidth={3.5} />
          <circle cx={0} cy={-95} r={34} fill={COLORS.silver} stroke={COLORS.ink} strokeWidth={3.2} />
          <text x={0} y={-85} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            B
          </text>
          <line x1={-56} y1={-36} x2={56} y2={-36} stroke={COLORS.ink} strokeWidth={3} strokeLinecap="round" />

          {/* Thought bubble: "10 RIBUAN" */}
          <g
            transform={`translate(0, -262) scale(${interpolate(bubbleRightPop, [0, 1], [0.7, 1])})`}
            opacity={bubbleRightPop}
          >
            <rect x={-126} y={-34} width={252} height={60} rx={30} fill={COLORS.white} stroke={COLORS.muted} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.muted}>
              “10 RIBUAN”
            </text>
          </g>
        </g>

        {/* METAL SHELF LEDGE */}
        <rect x={-452} y={-18} width={904} height={28} rx={4} fill={COLORS.wood} stroke={COLORS.ink} strokeWidth={3.5} />
        <rect x={-452} y={10} width={904} height={14} fill={COLORS.woodEdge} stroke={COLORS.ink} strokeWidth={2.5} />

        {/* === LEFT PRICE TAG: Rp[9].900 (Yellow highlighted 9!) === */}
        <g
          transform={`translate(-205, 118) scale(${interpolate(tagLeftPop, [0, 1], [0.72, 1])})`}
          opacity={tagLeftPop}
        >
          <rect x={-172} y={-76} width={344} height={154} rx={16} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
          <rect x={-172} y={-76} width={344} height={42} rx={14} fill={COLORS.yellow} />
          <rect x={-172} y={-48} width={344} height={16} fill={COLORS.yellow} />
          <line x1={-172} y1={-34} x2={172} y2={-34} stroke={COLORS.ink} strokeWidth={3} />
          <text x={0} y={-47} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.navy}>
            HARGA PROMO?
          </text>
          {/* Price with giant yellow 9 pill */}
          <text x={-114} y={38} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.navy}>
            Rp
          </text>
          <g transform={`translate(-46, 18) scale(${ninePulse})`}>
            <rect x={-34} y={-44} width={68} height={82} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT_MONO} fontSize={68} fontWeight={800} fill={COLORS.navy}>
              9
            </text>
          </g>
          <text x={72} y={38} textAnchor="middle" fontFamily={FONT_MONO} fontSize={54} fontWeight={800} fill={COLORS.ink}>
            .900
          </text>
        </g>

        {/* === RIGHT PRICE TAG: Rp10.000 === */}
        <g
          transform={`translate(205, 118) scale(${interpolate(tagRightPop, [0, 1], [0.72, 1])})`}
          opacity={tagRightPop}
        >
          <rect x={-172} y={-76} width={344} height={154} rx={16} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={4} />
          <rect x={-172} y={-76} width={344} height={42} rx={14} fill="#CBD5E1" />
          <rect x={-172} y={-48} width={344} height={16} fill="#CBD5E1" />
          <line x1={-172} y1={-34} x2={172} y2={-34} stroke={COLORS.ink} strokeWidth={2.5} />
          <text x={0} y={-47} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.muted}>
            HARGA BULAT
          </text>
          <text x={0} y={40} textAnchor="middle" fontFamily={FONT_MONO} fontSize={54} fontWeight={800} fill={COLORS.muted}>
            Rp10.000
          </text>
        </g>

        {/* Center VS Badge */}
        <circle cx={0} cy={118} r={34} fill={COLORS.navy} stroke={COLORS.white} strokeWidth={4} />
        <text x={0} y={128} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.yellow}>
          VS
        </text>
      </g>

      {/* SHOPPER CHARACTER PICKING THE LEFT ITEM (Rp9.900) */}
      <g
        transform={`translate(${interpolate(handReach, [0, 1], [430, 325])}, ${interpolate(handReach, [0, 1], [1370, 1280])})`}
        opacity={handReach}
      >
        {/* Reaching arm cleanly emerging from LEFT shoulder (behind head, never crossing face!) */}
        <path
          d="M -52 74 L -68 -66 L -40 -68 L -24 64 Z"
          fill={COLORS.navy}
          stroke={COLORS.ink}
          strokeWidth={3.8}
        />
        {/* Hand grabbing */}
        <circle cx={-54} cy={-78} r={20} fill={COLORS.skin} stroke={COLORS.ink} strokeWidth={3.8} />
        {/* Torso */}
        <path
          d="M -68 135 C -68 78, -36 52, 0 52 C 36 52, 68 78, 68 135 Z"
          fill={COLORS.navy}
          stroke={COLORS.ink}
          strokeWidth={4}
        />
        {/* Head */}
        <circle cx={0} cy={10} r={38} fill={COLORS.skin} stroke={COLORS.ink} strokeWidth={4} />
        {/* Hair */}
        <path d="M -38 6 C -38 -28, 38 -28, 38 6 C 24 -8, -24 -8, -38 6 Z" fill={COLORS.ink} />

        {/* Pill label next to shopper (generous padding!) */}
        <g transform="translate(210, 48)">
          <rect x={-120} y={-36} width={340} height={72} rx={16} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3.8} />
          <text x={50} y={10} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.green}>
            ✓ MILIH YANG KIRI!
          </text>
        </g>
      </g>

      {/* BOTTOM 1% CALLOUT BAR */}
      <g
        transform={`translate(540, 1515) scale(${interpolate(pctPop, [0, 1], [0.85, 1])})`}
        opacity={pctPop}
      >
        <rect x={-420} y={-44} width={840} height={88} rx={18} fill={COLORS.navy} />
        <text
          x={0}
          y={12}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={32}
          fontWeight={800}
          fill={COLORS.yellow}
          letterSpacing="0.06em"
        >
          PADAHAL SELISIHNYA CUMA 1% (Rp100)!
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 2: SOURCE CARD (THOMAS & MORWITZ 2005) + EYE READING LEFT-TO-RIGHT
 * Local frames: 0..190
 */
export const Scene2SourceEye: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  // Eye glides from left to right (frames 20..120), locks on digit 9!
  const eyeProgress = interpolate(localFrame, [22, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eyeX = interpolate(eyeProgress, [0, 0.35, 1], [280, 418, 760]);

  // At frame 115 (syncs with "Otak kita baca harga dari kiri ke kanan" + ting!), 9 expands HUGE & trailing 900 shrinks!
  const nineZoom = spring({
    frame: Math.max(0, localFrame - 95),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const labelPop = spring({
    frame: Math.max(0, localFrame - 115),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const nineScale = interpolate(nineZoom, [0, 1], [1.0, 1.55]);
  const tailScale = interpolate(nineZoom, [0, 1], [1.0, 0.56]);
  const tailOpacity = interpolate(nineZoom, [0, 1], [1.0, 0.48]);

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* SOURCE CARD: THOMAS & MORWITZ (2005) */}
      <SourceCardSvg
        x={540}
        y={395}
        width={920}
        header="THOMAS & MORWITZ • J. CONSUMER RESEARCH • 2005"
        quote="“Left-Digit Effect — Penny-Wise & Pound-Foolish”"
        localFrame={localFrame}
      />

      {/* CENTER EDITORIAL VISUAL CARD: EYE READING PRICE LEFT-TO-RIGHT */}
      <g transform="translate(540, 935)">
        <rect x={-462} y={-340} width={924} height={680} rx={26} fill="rgba(10,37,64,0.06)" transform="translate(8, 10)" />
        <rect
          x={-462}
          y={-340}
          width={924}
          height={680}
          rx={26}
          fill={COLORS.white}
          stroke={COLORS.ink}
          strokeWidth={4}
        />

        {/* Top card strip */}
        <rect x={-462} y={-340} width={924} height={58} rx={22} fill={COLORS.navy} />
        <rect x={-462} y={-304} width={924} height={22} fill={COLORS.navy} />
        <text
          x={0}
          y={-303}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={22}
          fontWeight={800}
          fill={COLORS.yellow}
          letterSpacing="0.12em"
        >
          POLA BACA MATA • KIRI KE KANAN
        </text>

        {/* Direction Arrow Track */}
        <g transform="translate(0, -225)">
          <line x1={-350} y1={0} x2={330} y2={0} stroke="#CBD5E1" strokeWidth={5} strokeDasharray="12 10" />
          <line
            x1={-350}
            y1={0}
            x2={interpolate(eyeProgress, [0, 1], [-350, 330])}
            y2={0}
            stroke={COLORS.navy}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <polygon points="355,0 322,-14 322,14" fill={COLORS.navy} />
          <text x={-350} y={-18} textAnchor="start" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.navy}>
            1. KIRI (FOKUS UTAMA)
          </text>
          <text x={355} y={-18} textAnchor="end" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.muted}>
            2. KANAN (DIABAIKAN)
          </text>
        </g>

        {/* ANIMATED EDITORIAL EYE + SCAN BEAM */}
        <g transform={`translate(${eyeX - 540}, -138)`}>
          {/* Soft scan cone shining down */}
          <polygon points="0,32 -78,195 78,195" fill={COLORS.yellow} opacity={0.18} />
          {/* Crisp flat line-art eye */}
          <path
            d="M -64 0 Q 0 -46, 64 0 Q 0 46, -64 0 Z"
            fill={COLORS.white}
            stroke={COLORS.ink}
            strokeWidth={4.5}
          />
          <circle cx={0} cy={0} r={22} fill={COLORS.navy} />
          <circle cx={6} cy={-6} r={7} fill={COLORS.white} />
        </g>

        {/* GIANT PRICE DISPLAY: Rp [9] .900 */}
        <g transform="translate(0, 108)">
          {/* "Rp" prefix */}
          <text
            x={-305}
            y={28}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={64}
            fontWeight={800}
            fill={COLORS.muted}
          >
            Rp
          </text>

          {/* HERO DIGIT "9" — ENLARGES HUGE IN YELLOW BOX! */}
          <g transform={`translate(-120, 0) scale(${nineScale})`}>
            <rect
              x={-72}
              y={-88}
              width={144}
              height={170}
              rx={22}
              fill={COLORS.yellow}
              stroke={COLORS.ink}
              strokeWidth={4.5}
            />
            <text
              x={0}
              y={42}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={132}
              fontWeight={800}
              fill={COLORS.navy}
            >
              9
            </text>
          </g>

          {/* TRAILING ".900" — SHRINKS SMALL & FADED! */}
          <g transform={`translate(185, 18) scale(${tailScale})`} opacity={tailOpacity}>
            <text
              x={0}
              y={24}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={118}
              fontWeight={800}
              fill={COLORS.muted}
            >
              .900
            </text>
          </g>
        </g>

        {/* Caption under price inside card */}
        <text
          x={-120}
          y={292}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={24}
          fontWeight={800}
          fill={COLORS.navy}
          opacity={nineZoom}
        >
          ▲ ANGKA PERTAMA NEMPEL!
        </text>
        <text
          x={205}
          y={292}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={20}
          fontWeight={700}
          fill={COLORS.muted}
          opacity={nineZoom}
        >
          (dianggap receh)
        </text>
      </g>

      {/* BOTTOM BOLD LABEL: "OTAK LO BACA DARI KIRI" */}
      <g
        transform={`translate(540, 1445) scale(${interpolate(labelPop, [0, 1], [0.85, 1])})`}
        opacity={labelPop}
      >
        <rect x={-390} y={-50} width={780} height={100} rx={20} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
        <text
          x={0}
          y={14}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={42}
          fontWeight={800}
          fill={COLORS.navy}
          letterSpacing="0.06em"
        >
          OTAK LO BACA DARI KIRI
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 3: [X-RAY] DIAGRAM OTAK + BAR 9 vs 10 + KALKULATOR 99% / 1%
 * Local frames: 0..122 (Deep Navy X-Ray Mode!)
 */
export const Scene3XrayBrain: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const brainPop = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 160 } });
  const barPop = spring({ frame: Math.max(0, localFrame - 14), fps, config: { damping: 14, stiffness: 150 } });
  const labelPop = spring({ frame: Math.max(0, localFrame - 38), fps, config: { damping: 13, stiffness: 200 } });
  const calcPop = spring({ frame: Math.max(0, localFrame - 56), fps, config: { damping: 14, stiffness: 190 } });

  const bar9Width = interpolate(barPop, [0, 1], [0, 420]); // Visually feels shorter!
  const bar10Width = interpolate(barPop, [0, 1], [0, 560]);

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* === 1. X-RAY GLOWING BRAIN DIAGRAM (y = 290..660) === */}
      <g transform={`translate(540, 470) scale(${interpolate(brainPop, [0, 1], [0.92, 1])})`} opacity={brainPop}>
        <rect
          x={-462}
          y={-185}
          width={924}
          height={360}
          rx={24}
          fill="rgba(14,51,88,0.55)"
          stroke={COLORS.xrayCyan}
          strokeWidth={3}
        />

        {/* Stylized X-Ray Brain Wireframe Center */}
        <g transform="translate(0, -18)">
          <circle cx={0} cy={0} r={88} fill="rgba(56,189,248,0.12)" stroke={COLORS.xrayCyan} strokeWidth={2.5} strokeDasharray="8 6" />
          {/* Left hemisphere */}
          <path
            d="M -4 -52 C -46 -56, -70 -26, -64 6 C -74 30, -52 58, -16 54 L -4 54 Z"
            fill="rgba(56,189,248,0.20)"
            stroke={COLORS.xrayGlow}
            strokeWidth={3.5}
          />
          {/* Right hemisphere */}
          <path
            d="M 4 -52 C 46 -56, 70 -26, 64 6 C 74 30, 52 58, 16 54 L 4 54 Z"
            fill="rgba(56,189,248,0.14)"
            stroke={COLORS.xrayCyan}
            strokeWidth={3.5}
          />
          {/* Brain folds */}
          <path d="M -42 -16 Q -24 -26, -16 -6 M -48 16 Q -26 26, -14 10" fill="none" stroke={COLORS.xrayGlow} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M 42 -16 Q 24 -26, 16 -6 M 48 16 Q 26 26, 14 10" fill="none" stroke={COLORS.xrayCyan} strokeWidth={2.5} strokeLinecap="round" />
          <text x={0} y={114} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.xrayCyan} letterSpacing="0.12em">
            MEMORI OTAK
          </text>
        </g>

        {/* Left Branch: Rp9.900 -> "9 RIBUAN" */}
        <line x1={-96} y1={-18} x2={-172} y2={-18} stroke={COLORS.yellow} strokeWidth={4} strokeDasharray="8 6" />
        <g transform="translate(-308, -18)">
          <text x={0} y={-68} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
            Rp9.900
          </text>
          <text x={0} y={-36} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.yellow}>
            ▼ DIPECAH JADI
          </text>
          <rect x={-128} y={-16} width={256} height={86} rx={16} fill={COLORS.yellow} stroke={COLORS.white} strokeWidth={3} />
          <text x={0} y={38} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.navy}>
            9 RIBUAN
          </text>
        </g>

        {/* Right Branch: Rp10.000 -> "10 RIBUAN" */}
        <line x1={96} y1={-18} x2={172} y2={-18} stroke={COLORS.xrayCyan} strokeWidth={4} strokeDasharray="8 6" />
        <g transform="translate(308, -18)">
          <text x={0} y={-68} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
            Rp10.000
          </text>
          <text x={0} y={-36} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.xrayGlow}>
            ▼ DIPECAH JADI
          </text>
          <rect x={-128} y={-16} width={256} height={86} rx={16} fill="rgba(56,189,248,0.18)" stroke={COLORS.xrayCyan} strokeWidth={3} />
          <text x={0} y={38} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.white}>
            10 RIBUAN
          </text>
        </g>
      </g>

      {/* === 2. X-RAY BAR COMPARISON: OTAK NYIMPEN 9 vs 10 (y = 685..1000) === */}
      <g transform="translate(540, 842)" opacity={barPop}>
        <rect
          x={-462}
          y={-155}
          width={924}
          height={290}
          rx={24}
          fill="rgba(6,24,44,0.85)"
          stroke={COLORS.xrayCyan}
          strokeWidth={2.8}
        />
        <text
          x={-424}
          y={-106}
          fontFamily={FONT_MONO}
          fontSize={22}
          fontWeight={800}
          fill={COLORS.xrayGlow}
          letterSpacing="0.08em"
        >
          YANG DISIMPEN OTAK: 9 vs 10 (KERASA BEDA 10%!)
        </text>

        {/* Bar 9 */}
        <text x={-424} y={-36} fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.yellow}>
          9
        </text>
        <rect x={-350} y={-72} width={580} height={54} rx={10} fill="rgba(255,255,255,0.08)" />
        <rect x={-350} y={-72} width={bar9Width} height={54} rx={10} fill={COLORS.yellow} />
        <text x={-350 + bar9Width + 18} y={-35} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.yellow}>
          MURAH!
        </text>

        {/* Bar 10 */}
        <text x={-424} y={48} fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.xrayCyan}>
          10
        </text>
        <rect x={-350} y={12} width={580} height={54} rx={10} fill="rgba(255,255,255,0.08)" />
        <rect x={-350} y={12} width={bar10Width} height={54} rx={10} fill={COLORS.xrayCyan} />
        <text x={252} y={48} fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
          MAHAL
        </text>

        {/* Bold Pill: "OTAK LO BULATIN KE BAWAH" */}
        <g
          transform={`translate(0, 128) scale(${interpolate(labelPop, [0, 1], [0.85, 1])})`}
          opacity={labelPop}
        >
          <rect x={-360} y={-36} width={720} height={72} rx={16} fill={COLORS.red} stroke={COLORS.white} strokeWidth={3} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.white} letterSpacing="0.06em">
            OTAK LO BULATIN KE BAWAH
          </text>
        </g>
      </g>

      {/* === 3. X-RAY CALCULATOR: 9.900 / 10.000 = 99%, SELISIH 1% (y = 1070..1535) === */}
      <g
        transform={`translate(540, 1300) scale(${interpolate(calcPop, [0, 1], [0.9, 1])})`}
        opacity={calcPop}
      >
        <rect
          x={-462}
          y={-215}
          width={924}
          height={420}
          rx={24}
          fill="#0B2440"
          stroke={COLORS.xrayCyan}
          strokeWidth={3.5}
        />
        {/* Calculator LCD top bar */}
        <rect x={-462} y={-215} width={924} height={54} rx={22} fill={COLORS.xrayCyan} />
        <rect x={-462} y={-182} width={924} height={22} fill={COLORS.xrayCyan} />
        <text x={0} y={-180} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.navy} letterSpacing="0.14em">
          KALKULATOR REALITA • X-RAY
        </text>

        {/* LCD Screen */}
        <rect x={-420} y={-130} width={840} height={154} rx={16} fill="#04111F" stroke={COLORS.xrayGlow} strokeWidth={2.5} />
        <text x={-385} y={-68} fontFamily={FONT_MONO} fontSize={32} fontWeight={700} fill={COLORS.xrayGlow}>
          Rp9.900 ÷ Rp10.000 =
        </text>
        <text x={385} y={-22} textAnchor="end" fontFamily={FONT_MONO} fontSize={88} fontWeight={800} fill={COLORS.white}>
          99%
        </text>

        {/* Bottom Result Strip */}
        <rect x={-420} y={52} width={840} height={116} rx={16} fill="rgba(255,59,48,0.18)" stroke={COLORS.red} strokeWidth={3} />
        <text x={-380} y={124} fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.white}>
          SELISIH ASLI CUMA:
        </text>
        <text x={380} y={126} textAnchor="end" fontFamily={FONT_MONO} fontSize={52} fontWeight={800} fill={COLORS.yellow}>
          1% (Rp100)
        </text>
      </g>
    </svg>
  );
};
