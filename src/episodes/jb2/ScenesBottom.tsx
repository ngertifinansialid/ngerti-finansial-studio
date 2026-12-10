import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";
import { RedStampSvg } from "../../shared/EditorialElements";

/**
 * Helper: Minimalist flat editorial person icon
 */
const MiniPerson: React.FC<{ x: number; y: number; fill: string }> = ({ x, y, fill }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx={0} cy={-18} r={11} fill={fill} stroke={COLORS.ink} strokeWidth={2.4} />
    <path d="M -17 16 C -17 -2, -10 -6, 0 -6 C 10 -6, 17 -2, 17 16 Z" fill={fill} stroke={COLORS.ink} strokeWidth={2.4} />
  </g>
);

/**
 * SCENE 4A: EKSPERIMEN 2 KELOMPOK (Rp20.000 vs Rp19.900 -> 2x LEBIH BANYAK BELI)
 * Local frames: 0..372 (global 652..1024)
 */
export const Scene4aExperiment: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const cardAPop = spring({ frame: Math.max(0, localFrame - 35), fps, config: { damping: 14, stiffness: 170 } });
  const cardBPop = spring({ frame: Math.max(0, localFrame - 55), fps, config: { damping: 14, stiffness: 170 } });
  const priceAPop = spring({ frame: Math.max(0, localFrame - 110), fps, config: { damping: 13, stiffness: 200 } });
  const priceBPop = spring({ frame: Math.max(0, localFrame - 162), fps, config: { damping: 12, stiffness: 210 } });
  const barARise = spring({ frame: Math.max(0, localFrame - 220), fps, config: { damping: 14, stiffness: 120 } });
  const barBRise = spring({ frame: Math.max(0, localFrame - 274), fps, config: { damping: 11, stiffness: 140 } });
  const notePop = spring({ frame: Math.max(0, localFrame - 318), fps, config: { damping: 14, stiffness: 200 } });

  const hA = interpolate(barARise, [0, 1], [0, 175]);
  const hB = interpolate(barBRise, [0, 1], [0, 355]);

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP: 2 EXPERIMENT GROUP CARDS (y = 285..655) */}
      {/* KELOMPOK A */}
      <g
        transform={`translate(292, 470) scale(${interpolate(cardAPop, [0, 1], [0.9, 1])})`}
        opacity={cardAPop}
      >
        <rect x={-216} y={-180} width={432} height={360} rx={22} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <rect x={-216} y={-180} width={432} height={56} rx={20} fill={COLORS.navy} />
        <rect x={-216} y={-146} width={432} height={22} fill={COLORS.navy} />
        <text x={0} y={-142} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
          KELOMPOK A
        </text>
        {/* 5 people icons */}
        {[-120, -60, 0, 60, 120].map((px) => (
          <MiniPerson key={px} x={px} y={-68} fill={COLORS.silver} />
        ))}
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT_SANS} fontSize={22} fontWeight={700} fill={COLORS.muted}>
          Barang yang sama
        </text>
        {/* Price Tag A: Rp20.000 */}
        <g transform={`translate(0, 82) scale(${interpolate(priceAPop, [0, 1], [0.75, 1])})`} opacity={priceAPop}>
          <rect x={-168} y={-50} width={336} height={100} rx={16} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={3.5} />
          <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={50} fontWeight={800} fill={COLORS.navy}>
            Rp20.000
          </text>
        </g>
      </g>

      {/* KELOMPOK B */}
      <g
        transform={`translate(788, 470) scale(${interpolate(cardBPop, [0, 1], [0.9, 1])})`}
        opacity={cardBPop}
      >
        <rect x={-216} y={-180} width={432} height={360} rx={22} fill={COLORS.white} stroke={COLORS.green} strokeWidth={4.5} />
        <rect x={-216} y={-180} width={432} height={56} rx={20} fill={COLORS.green} />
        <rect x={-216} y={-146} width={432} height={22} fill={COLORS.green} />
        <text x={0} y={-142} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
          KELOMPOK B
        </text>
        {/* 5 people icons */}
        {[-120, -60, 0, 60, 120].map((px) => (
          <MiniPerson key={px} x={px} y={-68} fill={COLORS.yellow} />
        ))}
        <text x={0} y={-14} textAnchor="middle" fontFamily={FONT_SANS} fontSize={22} fontWeight={700} fill={COLORS.muted}>
          Barang yang sama
        </text>
        {/* Price Tag B: Rp[19].900 */}
        <g transform={`translate(0, 82) scale(${interpolate(priceBPop, [0, 1], [0.75, 1])})`} opacity={priceBPop}>
          <rect x={-172} y={-50} width={344} height={100} rx={16} fill="#ECFDF5" stroke={COLORS.ink} strokeWidth={3.8} />
          <text x={-124} y={16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.navy}>
            Rp
          </text>
          <rect x={-86} y={-34} width={96} height={68} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.2} />
          <text x={-38} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={50} fontWeight={800} fill={COLORS.navy}>
            19
          </text>
          <text x={82} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={48} fontWeight={800} fill={COLORS.ink}>
            .900
          </text>
        </g>
      </g>

      {/* CENTER: ANIMATED BAR CHART CARD ("JUMLAH PEMBELI") (y = 700..1360) */}
      <g transform="translate(540, 1035)">
        <rect x={-462} y={-325} width={924} height={630} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <rect x={-462} y={-325} width={924} height={58} rx={22} fill={COLORS.navy} />
        <rect x={-462} y={-288} width={924} height={22} fill={COLORS.navy} />
        <text x={0} y={-288} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.1em">
          HASIL EKSPERIMEN • YANG BELI
        </text>

        {/* Horizontal dashed grid lines */}
        {[-170, -80, 10, 100].map((gy) => (
          <line key={gy} x1={-410} y1={gy} x2={410} y2={gy} stroke="#E2E8F0" strokeWidth={2} strokeDasharray="8 8" />
        ))}
        {/* Baseline */}
        <line x1={-410} y1={190} x2={410} y2={190} stroke={COLORS.ink} strokeWidth={4} />

        {/* BAR A: 1x */}
        <g transform="translate(-205, 190)">
          <rect x={-105} y={-hA} width={210} height={hA} rx={12} fill="#94A3B8" stroke={COLORS.ink} strokeWidth={3.5} />
          <text
            x={0}
            y={-hA - 22}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={44}
            fontWeight={800}
            fill={COLORS.muted}
            opacity={barARise}
          >
            1×
          </text>
          <text x={0} y={44} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            Rp20.000
          </text>
          <text x={0} y={76} textAnchor="middle" fontFamily={FONT_SANS} fontSize={22} fontWeight={700} fill={COLORS.muted}>
            Kelompok A
          </text>
        </g>

        {/* BAR B: 2x LEBIH BANYAK! */}
        <g transform="translate(205, 190)">
          <rect x={-105} y={-hB} width={210} height={hB} rx={12} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={4} />
          {/* 2x Callout Pill */}
          <g transform={`translate(0, ${-hB - 58}) scale(${interpolate(barBRise, [0, 1], [0.7, 1])})`} opacity={barBRise}>
            <rect x={-188} y={-40} width={376} height={74} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
            <text x={0} y={10} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.navy}>
              2× LEBIH BANYAK!
            </text>
          </g>
          <text x={0} y={44} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.green}>
            Rp19.900
          </text>
          <text x={0} y={76} textAnchor="middle" fontFamily={FONT_SANS} fontSize={22} fontWeight={700} fill={COLORS.navy}>
            Kelompok B
          </text>
        </g>
      </g>

      {/* BOTTOM CALLOUT: "PADAHAL BEDANYA CUMA Rp100" */}
      <g
        transform={`translate(540, 1455) scale(${interpolate(notePop, [0, 1], [0.85, 1])})`}
        opacity={notePop}
      >
        <rect x={-385} y={-46} width={770} height={92} rx={18} fill={COLORS.navy} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.06em">
          PADAHAL BEDANYA CUMA Rp100!
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 4B: 3 CONTOH TOKO NYATA CEPAT + STEMPEL MERAH "SELISIH CUMA 0,5% - 1%"
 * Local frames: 0..228 (global 1024..1252)
 */
export const Scene4bRealExamples: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const c1 = spring({ frame: Math.max(0, localFrame - 4), fps, config: { damping: 14, stiffness: 200 } });
  const c2 = spring({ frame: Math.max(0, localFrame - 28), fps, config: { damping: 14, stiffness: 200 } });
  const c3 = spring({ frame: Math.max(0, localFrame - 46), fps, config: { damping: 14, stiffness: 200 } });

  const hi1 = spring({ frame: Math.max(0, localFrame - 74), fps, config: { damping: 11, stiffness: 240 } });
  const hi2 = spring({ frame: Math.max(0, localFrame - 128), fps, config: { damping: 11, stiffness: 240 } });
  const hi3 = spring({ frame: Math.max(0, localFrame - 172), fps, config: { damping: 11, stiffness: 240 } });

  const cards = [
    {
      y: 445,
      pop: c1,
      hi: hi1,
      store: "INDOMARET",
      sub: "Snack & Minuman Harian",
      lead: "9",
      tail: ".900",
      vs: "vs Rp10.000 (beda 1%)",
      accent: "#2563EB",
      icon: "store",
    },
    {
      y: 745,
      pop: c2,
      hi: hi2,
      store: "SHOPEE",
      sub: "Flash Sale & Fashion",
      lead: "49",
      tail: ".900",
      vs: "vs Rp50.000 (beda 0,2%)",
      accent: "#EA580C",
      icon: "bag",
    },
    {
      y: 1045,
      pop: c3,
      hi: hi3,
      store: "TOKO KOPI",
      sub: "Es Kopi Susu Kekinian",
      lead: "29",
      tail: ".900",
      vs: "vs Rp30.000 (beda 0,3%)",
      accent: "#92400E",
      icon: "coffee",
    },
  ];

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {cards.map((item) => {
        const tx = interpolate(item.pop, [0, 1], [80, 0]);
        const yellowBg = item.hi > 0.2 ? COLORS.yellow : "#F1F5F9";
        const leadW = item.lead.length === 1 ? 66 : 104;

        return (
          <g key={item.store} transform={`translate(${540 + tx}, ${item.y})`} opacity={item.pop}>
            {/* Shadow */}
            <rect x={-456} y={-114} width={920} height={240} rx={22} fill="rgba(10,37,64,0.08)" />
            {/* Main Card */}
            <rect x={-462} y={-120} width={924} height={240} rx={22} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
            {/* Left accent strip */}
            <rect x={-462} y={-120} width={20} height={240} rx={10} fill={item.accent} />

            {/* Flat Line-art Store Icon */}
            <g transform="translate(-355, 0)">
              <rect x={-62} y={-62} width={124} height={124} rx={20} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3.5} />
              {item.icon === "store" && (
                <g>
                  <path d="M -38 -14 L 38 -14 L 44 4 L -44 4 Z" fill={COLORS.red} stroke={COLORS.ink} strokeWidth={3} />
                  <rect x={-36} y={4} width={72} height={36} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3} />
                  <rect x={-12} y={14} width={24} height={26} fill={COLORS.skyTint} stroke={COLORS.ink} strokeWidth={2.5} />
                </g>
              )}
              {item.icon === "bag" && (
                <g>
                  <path d="M -18 -20 C -18 -42, 18 -42, 18 -20" fill="none" stroke={COLORS.ink} strokeWidth={3.5} />
                  <rect x={-32} y={-20} width={64} height={58} rx={10} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.2} />
                  <text x={0} y={20} textAnchor="middle" fontFamily={FONT_SANS} fontSize={30} fontWeight={800} fill={COLORS.navy}>
                    S
                  </text>
                </g>
              )}
              {item.icon === "coffee" && (
                <g>
                  <line x1={8} y1={-46} x2={4} y2={-22} stroke={COLORS.ink} strokeWidth={3.5} strokeLinecap="round" />
                  <rect x={-30} y={-24} width={60} height={12} rx={4} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3} />
                  <path d="M -26 -12 L 26 -12 L 20 38 L -20 38 Z" fill={COLORS.wood} stroke={COLORS.ink} strokeWidth={3.2} />
                  <rect x={-23} y={6} width={46} height={18} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={2.5} />
                </g>
              )}
            </g>

            {/* Store Title & Subtitle */}
            <text x={-258} y={-22} fontFamily={FONT_SANS} fontSize={40} fontWeight={800} fill={COLORS.navy}>
              {item.store}
            </text>
            <text x={-258} y={22} fontFamily={FONT_SANS} fontSize={24} fontWeight={600} fill={COLORS.muted}>
              {item.sub}
            </text>
            <text x={-258} y={66} fontFamily={FONT_MONO} fontSize={21} fontWeight={700} fill={COLORS.red}>
              {item.vs}
            </text>

            {/* Price Pill on Right */}
            <g transform={`translate(245, 0) scale(${interpolate(item.hi, [0, 1], [0.95, 1.05])})`}>
              <rect x={-180} y={-64} width={360} height={128} rx={18} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3.5} />
              <text x={-136} y={16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.muted}>
                Rp
              </text>
              <rect
                x={-98}
                y={-44}
                width={leadW}
                height={88}
                rx={12}
                fill={yellowBg}
                stroke={COLORS.ink}
                strokeWidth={3.5}
              />
              <text
                x={-98 + leadW / 2}
                y={22}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={58}
                fontWeight={800}
                fill={COLORS.navy}
              >
                {item.lead}
              </text>
              <text
                x={-98 + leadW + 76}
                y={20}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={50}
                fontWeight={800}
                fill={COLORS.ink}
              >
                {item.tail}
              </text>
            </g>
          </g>
        );
      })}

      {/* RED RUBBER STAMP BELOW CARDS (zero overlap!) — synced with "JENG JENG!" */}
      <RedStampSvg
        x={540}
        y={1380}
        text="SELISIH CUMA 0,5% – 1%"
        startFrame={198}
        localFrame={localFrame}
        rotate={-5}
        width={820}
        fontSize={48}
      />
    </svg>
  );
};

/**
 * SCENE 5A: KALKULATOR KERUGIAN SETAHUN (Rp100 x 30 -> Rp3.000/bln -> Rp36.000/thn)
 * Local frames: 0..223 (global 1252..1475)
 */
export const Scene5aYearlyCalc: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const calcPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 160 } });
  const row1 = spring({ frame: Math.max(0, localFrame - 82), fps, config: { damping: 14, stiffness: 200 } });
  const row2 = spring({ frame: Math.max(0, localFrame - 125), fps, config: { damping: 14, stiffness: 200 } });
  const row3 = spring({ frame: Math.max(0, localFrame - 160), fps, config: { damping: 12, stiffness: 210 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* GIANT EDITORIAL CALCULATOR (y = 310..1520) */}
      <g transform={`translate(540, 915) scale(${interpolate(calcPop, [0, 1], [0.92, 1])})`} opacity={calcPop}>
        {/* Drop shadow */}
        <rect x={-442} y={-582} width={896} height={1160} rx={34} fill="rgba(10,37,64,0.12)" />
        {/* Calculator Body */}
        <rect x={-452} y={-595} width={904} height={1160} rx={34} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} />
        {/* Top Navy Header */}
        <rect x={-452} y={-595} width={904} height={92} rx={30} fill={COLORS.navy} />
        <rect x={-452} y={-535} width={904} height={32} fill={COLORS.navy} />
        <text x={-400} y={-536} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.1em">
          NF-CALC • HITUNGAN KERUGIAN
        </text>
        {/* Solar cells graphic */}
        <rect x={250} y={-566} width={150} height={36} rx={6} fill="#1E3A5F" stroke={COLORS.xrayCyan} strokeWidth={2} />
        {[288, 325, 362].map((sx) => (
          <line key={sx} x1={sx} y1={-566} x2={sx} y2={-530} stroke={COLORS.xrayCyan} strokeWidth={1.5} />
        ))}

        {/* LCD SCREEN */}
        <rect x={-402} y={-462} width={804} height={585} rx={22} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={4} />

        {/* Screen subtitle */}
        <rect x={-370} y={-430} width={740} height={58} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3} />
        <text x={0} y={-392} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.navy}>
          KALO KETIPU 1× SEHARI (SELISIH Rp100)
        </text>

        {/* Step 1: Rp100 x 30 hari */}
        <g transform="translate(0, -290)" opacity={row1}>
          <text x={-362} y={0} fontFamily={FONT_MONO} fontSize={29} fontWeight={700} fill={COLORS.muted}>
            Rp100 × 30 HARI
          </text>
          <text x={362} y={5} textAnchor="end" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.navy}>
            = Rp3.000 / bln
          </text>
          <line x1={-362} y1={34} x2={362} y2={34} stroke="#CBD5E1" strokeWidth={2.5} strokeDasharray="8 6" />
        </g>

        {/* Step 2: x 12 bulan */}
        <g transform="translate(0, -172)" opacity={row2}>
          <text x={-362} y={0} fontFamily={FONT_MONO} fontSize={29} fontWeight={700} fill={COLORS.muted}>
            Rp3.000 × 12 BLN
          </text>
          <text x={362} y={5} textAnchor="end" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.ink}>
            = Rp36.000 / thn
          </text>
        </g>

        {/* Step 3: Red Result Box */}
        <g transform={`translate(0, -18) scale(${interpolate(row3, [0, 1], [0.85, 1])})`} opacity={row3}>
          <rect x={-366} y={-88} width={732} height={176} rx={18} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={4.5} />
          <text x={0} y={-34} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red} letterSpacing="0.12em">
            TOTAL HILANG SETAHUN
          </text>
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT_MONO} fontSize={78} fontWeight={800} fill={COLORS.red}>
            -Rp36.000
          </text>
        </g>

        {/* Minimalist Editorial Keypad Buttons below LCD */}
        <g transform="translate(-402, 165)">
          {[
            ["7", "8", "9", "÷"],
            ["4", "5", "6", "×"],
            ["1", "2", "3", "−"],
            ["C", "0", "00", "="],
          ].map((row, rIdx) =>
            row.map((key, cIdx) => {
              const bx = cIdx * 206;
              const by = rIdx * 92;
              const isEq = key === "=";
              const isOp = cIdx === 3 && !isEq;
              const isC = key === "C";
              return (
                <g key={`${rIdx}-${cIdx}`} transform={`translate(${bx}, ${by})`}>
                  <rect
                    x={0}
                    y={0}
                    width={186}
                    height={74}
                    rx={14}
                    fill={isEq ? COLORS.yellow : isC ? "#FEE2E2" : isOp ? "#EFF6FF" : "#F8FAFC"}
                    stroke={COLORS.ink}
                    strokeWidth={3.2}
                  />
                  <text
                    x={93}
                    y={49}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={34}
                    fontWeight={800}
                    fill={isC ? COLORS.red : COLORS.navy}
                  >
                    {key}
                  </text>
                </g>
              );
            })
          )}
        </g>
      </g>
    </svg>
  );
};

/**
 * SCENE 5B: BARANG GEDE (Rp99.900 vs Rp100.000) + BOROS BELI 2 BARANG!
 * Local frames: 0..298 (global 1475..1773)
 */
export const Scene5bBuyTwoTrap: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const topPop = spring({ frame: Math.max(0, localFrame - 12), fps, config: { damping: 14, stiffness: 180 } });
  const thoughtPop = spring({ frame: Math.max(0, localFrame - 108), fps, config: { damping: 13, stiffness: 200 } });
  const twoItemsPop = spring({ frame: Math.max(0, localFrame - 142), fps, config: { damping: 11, stiffness: 210 } });
  const punchPop = spring({ frame: Math.max(0, localFrame - 205), fps, config: { damping: 10, stiffness: 240 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP COMPARISON CARD: Rp[99].900 vs Rp100.000 */}
      <g transform={`translate(540, 415) scale(${interpolate(topPop, [0, 1], [0.92, 1])})`} opacity={topPop}>
        <rect x={-462} y={-130} width={924} height={255} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <text x={0} y={-82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.muted} letterSpacing="0.1em">
          KALO BARANG HARGA GEDE
        </text>

        {/* Left: Rp[99].900 */}
        <g transform="translate(-225, -4)">
          <rect x={-196} y={-54} width={392} height={106} rx={16} fill="#FFFBEB" stroke={COLORS.ink} strokeWidth={3.8} />
          <text x={-146} y={16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.navy}>
            Rp
          </text>
          <rect x={-108} y={-36} width={104} height={72} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.2} />
          <text x={-56} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={52} fontWeight={800} fill={COLORS.navy}>
            99
          </text>
          <text x={82} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={48} fontWeight={800} fill={COLORS.ink}>
            .900
          </text>
        </g>

        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.red}>
          vs
        </text>

        {/* Right: Rp100.000 */}
        <g transform="translate(225, -4)">
          <rect x={-186} y={-54} width={372} height={106} rx={16} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={3.5} />
          <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={46} fontWeight={800} fill={COLORS.muted}>
            Rp100.000
          </text>
        </g>

        {/* Sub-note: Rp5.200/tahun */}
        <text x={0} y={96} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.muted}>
          Beli 1×/minggu = Rp5.200/tahun (cuma selisih Rp100-nya!)
        </text>
      </g>

      {/* THOUGHT BUBBLE: "NGERASA MURAH!" */}
      <g
        transform={`translate(540, 650) scale(${interpolate(thoughtPop, [0, 1], [0.75, 1])})`}
        opacity={thoughtPop}
      >
        <rect x={-320} y={-44} width={640} height={84} rx={42} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_SANS} fontSize={34} fontWeight={800} fill={COLORS.navy}>
          “WAH 99 RIBUAN! MURAH BANGET!”
        </text>
      </g>

      {/* CENTER: 1 BARANG -> 2 BARANG BONCOS! (y = 735..1240) */}
      <g transform="translate(540, 980)">
        {/* Left Box: RENCANA AWAL (1 BARANG) */}
        <g transform="translate(-258, 0)">
          <rect x={-196} y={-225} width={392} height={445} rx={24} fill="#F8FAFC" stroke={COLORS.muted} strokeWidth={3.5} strokeDasharray="10 8" />
          <text x={0} y={-172} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.muted}>
            RENCANA AWAL
          </text>
          {/* 1 Shopping Bag */}
          <g transform="translate(0, -30)">
            <path d="M -28 -48 C -28 -84, 28 -84, 28 -48" fill="none" stroke={COLORS.ink} strokeWidth={4} />
            <rect x={-56} y={-48} width={112} height={124} rx={14} fill={COLORS.silver} stroke={COLORS.ink} strokeWidth={3.8} />
            <text x={0} y={26} textAnchor="middle" fontFamily={FONT_MONO} fontSize={44} fontWeight={800} fill={COLORS.navy}>
              1
            </text>
          </g>
          <text x={0} y={108} textAnchor="middle" fontFamily={FONT_SANS} fontSize={30} fontWeight={800} fill={COLORS.navy}>
            1 BARANG
          </text>
          <text x={0} y={154} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.muted}>
            Rp99.900
          </text>
        </g>

        {/* Arrow -> */}
        <g opacity={twoItemsPop}>
          <path d="M -38 0 L 24 0" stroke={COLORS.red} strokeWidth={8} strokeLinecap="round" />
          <polygon points="48,0 16,-18 16,18" fill={COLORS.red} />
        </g>

        {/* Right Box: REALITA (2 BARANG — BONCOS!) */}
        <g
          transform={`translate(258, 0) scale(${interpolate(twoItemsPop, [0, 1], [0.8, 1])})`}
          opacity={twoItemsPop}
        >
          <rect x={-196} y={-225} width={392} height={445} rx={24} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={5} />
          <rect x={-196} y={-225} width={392} height={58} rx={20} fill={COLORS.red} />
          <rect x={-196} y={-190} width={392} height={24} fill={COLORS.red} />
          <text x={0} y={-186} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
            AKHIRNYA BELI 2!
          </text>

          {/* 2 Shopping Bags side-by-side */}
          <g transform="translate(-62, -26)">
            <path d="M -22 -42 C -22 -72, 22 -72, 22 -42" fill="none" stroke={COLORS.ink} strokeWidth={3.8} />
            <rect x={-46} y={-42} width={92} height={112} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.8} />
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.navy}>
              1
            </text>
          </g>
          <g transform="translate(62, -26)">
            <path d="M -22 -42 C -22 -72, 22 -72, 22 -42" fill="none" stroke={COLORS.ink} strokeWidth={3.8} />
            <rect x={-46} y={-42} width={92} height={112} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.8} />
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.navy}>
              2
            </text>
          </g>

          {/* Giant red x2 badge */}
          <g transform="translate(132, -112) rotate(12)">
            <circle cx={0} cy={0} r={42} fill={COLORS.red} stroke={COLORS.white} strokeWidth={4} />
            <text x={0} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.white}>
              2×
            </text>
          </g>

          <text x={0} y={108} textAnchor="middle" fontFamily={FONT_SANS} fontSize={32} fontWeight={800} fill={COLORS.red}>
            2 BARANG!
          </text>
          <text x={0} y={156} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.red}>
            Rp199.800
          </text>
        </g>
      </g>

      {/* BOTTOM SLAM LABEL: "BUKAN Rp100-NYA, TAPI BELINYA JADI 2X" */}
      <g
        transform={`translate(540, 1410) scale(${interpolate(punchPop, [0, 1], [1.45, 1])})`}
        opacity={punchPop}
      >
        <rect x={-462} y={-92} width={924} height={184} rx={22} fill={COLORS.navy} stroke={COLORS.yellow} strokeWidth={5} />
        <text x={0} y={-20} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.white} letterSpacing="0.06em">
          BUKAN Rp100-NYA,
        </text>
        <text x={0} y={48} textAnchor="middle" fontFamily={FONT_MONO} fontSize={48} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.04em">
          TAPI BELINYA JADI 2×!
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 6: KESIMPULAN (Rp9.900 -> Rp10.000) + STEMPEL MERAH "JEBAKAN #2"
 * Local frames: 0..213 (global 1773..1986)
 */
export const Scene6Conclusion: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const headPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });
  const roundUp = spring({ frame: Math.max(0, localFrame - 66), fps, config: { damping: 12, stiffness: 190 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP HEADLINE CARD: "BULATIN KE ATAS SEBELUM BELI" */}
      <g transform={`translate(540, 385) scale(${interpolate(headPop, [0, 1], [0.9, 1])})`} opacity={headPop}>
        <rect x={-452} y={-88} width={904} height={176} rx={24} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
        <text x={0} y={-10} textAnchor="middle" fontFamily={FONT_SANS} fontSize={50} fontWeight={800} fill={COLORS.navy} letterSpacing="-0.02em">
          BULATIN KE ATAS
        </text>
        <text x={0} y={50} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.navy} letterSpacing="0.1em">
          SEBELUM LO BELI!
        </text>
      </g>

      {/* CENTER EDITORIAL ROUNDING CALCULATOR (y = 530..1130) */}
      <g transform="translate(540, 825)">
        <rect x={-462} y={-285} width={924} height={560} rx={28} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
        <rect x={-462} y={-285} width={924} height={64} rx={24} fill={COLORS.navy} />
        <rect x={-462} y={-246} width={924} height={26} fill={COLORS.navy} />
        <text x={0} y={-244} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.12em">
          KALKULATOR ANTI KETIPU
        </text>

        {/* Top Input: Rp9.900 (gets crossed softly when rounded up) */}
        <g transform="translate(0, -110)">
          <rect x={-350} y={-64} width={700} height={128} rx={18} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3.5} />
          <text x={-295} y={14} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.muted}>
            DI LABEL:
          </text>
          <text x={295} y={24} textAnchor="end" fontFamily={FONT_MONO} fontSize={68} fontWeight={800} fill={COLORS.ink}>
            Rp9.900
          </text>
          {/* Red strike-through once rounded up */}
          <line
            x1={-10}
            y1={4}
            x2={interpolate(roundUp, [0, 1], [-10, 305])}
            y2={4}
            stroke={COLORS.red}
            strokeWidth={7}
            strokeLinecap="round"
            opacity={roundUp}
          />
        </g>

        {/* Big Green Upward Arrow */}
        <g transform={`translate(0, 18) scale(${interpolate(roundUp, [0, 1], [0.6, 1])})`} opacity={roundUp}>
          <rect x={-240} y={-32} width={480} height={64} rx={32} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3.5} />
          <text x={0} y={11} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.green} letterSpacing="0.06em">
            ▲ BULATIN KE ATAS ▲
          </text>
        </g>

        {/* Bottom Output: Rp10.000 */}
        <g transform={`translate(0, 152) scale(${interpolate(roundUp, [0, 1], [0.85, 1])})`} opacity={roundUp}>
          <rect x={-360} y={-76} width={720} height={152} rx={20} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={4.5} />
          <text x={-312} y={14} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
            ANGGAP:
          </text>
          <text x={312} y={28} textAnchor="end" fontFamily={FONT_MONO} fontSize={82} fontWeight={800} fill={COLORS.white}>
            Rp10.000
          </text>
        </g>
      </g>

      {/* HUGE TILTED RED STAMP: "JEBAKAN #2" (synced with "Jebakan nomor dua." + JENG JENG!) */}
      <RedStampSvg
        x={540}
        y={1360}
        text="JEBAKAN #2"
        startFrame={170}
        localFrame={localFrame}
        rotate={-7}
        width={620}
        fontSize={72}
      />
    </svg>
  );
};
