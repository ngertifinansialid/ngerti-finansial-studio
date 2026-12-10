import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";
import { RedStampSvg } from "../../shared/EditorialElements";
import { EditorialEvCar } from "./CarIllustrations";

/**
 * SCENE 4A: DUEL BAR CHART — SPKLU 10 kWh (Rp1.274) vs HYBRID (Rp760) vs CAS RUMAH (Rp265)
 * Local frames: 0..196 (global 1154..1350)
 */
export const Scene4aCostChart: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });
  const b2 = spring({ frame: Math.max(0, localFrame - 14), fps, config: { damping: 13, stiffness: 150 } });
  const b3 = spring({ frame: Math.max(0, localFrame - 84), fps, config: { damping: 12, stiffness: 170 } });
  const badgePop = spring({ frame: Math.max(0, localFrame - 102), fps, config: { damping: 12, stiffness: 220 } });

  // Max bar height = 470px for Rp1.274/km (leaves crisp space for car icons above every bar!)
  const hSpklu = interpolate(b1, [0, 1], [0, 470]);
  const hHybrid = interpolate(b2, [0, 1], [0, 280]);
  const hHome = interpolate(b3, [0, 1], [0, 102]);

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* MAIN EDITORIAL BAR CHART CARD (y = 290..1330) */}
      <g transform="translate(540, 810)">
        <rect x={-462} y={-515} width={924} height={1020} rx={26} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
        <rect x={-462} y={-515} width={924} height={68} rx={22} fill={COLORS.navy} />
        <rect x={-462} y={-470} width={924} height={24} fill={COLORS.navy} />
        <text x={0} y={-470} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.1em">
          DUEL BIAYA PER KILOMETER (Rp / KM)
        </text>

        {/* Horizontal dashed reference lines */}
        {[-320, -180, -40, 100, 240].map((gy) => (
          <line key={gy} x1={-410} y1={gy} x2={410} y2={gy} stroke="#E2E8F0" strokeWidth={2.2} strokeDasharray="8 8" />
        ))}

        {/* Baseline */}
        <line x1={-410} y1={350} x2={410} y2={350} stroke={COLORS.ink} strokeWidth={4.5} />

        {/* BAR 1: SPKLU 10 kWh (Rp1.274 / km) — RED */}
        <g transform="translate(-270, 350)">
          <rect x={-94} y={-hSpklu} width={188} height={hSpklu} rx={14} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={4} />
          <g transform={`translate(0, ${-hSpklu - 48})`} opacity={b1}>
            <EditorialEvCar x={0} y={-80} scale={0.76} bodyColor={COLORS.silver} accentColor={COLORS.red} badge="bolt" />
            <rect x={-114} y={-34} width={228} height={58} rx={12} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.red}>
              Rp1.274
            </text>
          </g>
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT_SANS} fontSize={26} fontWeight={800} fill={COLORS.red}>
            SPKLU 10 kWh
          </text>
          <text x={0} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.muted}>
            (Nanggung)
          </text>
        </g>

        {/* BAR 2: MOBIL HYBRID (Rp760 / km) — NAVY */}
        <g transform="translate(0, 350)">
          <rect x={-94} y={-hHybrid} width={188} height={hHybrid} rx={14} fill={COLORS.navy} stroke={COLORS.ink} strokeWidth={4} />
          <g transform={`translate(0, ${-hHybrid - 48})`} opacity={b2}>
            <EditorialEvCar x={0} y={-80} scale={0.76} bodyColor={COLORS.skyTint} accentColor={COLORS.navy} badge="hybrid" />
            <rect x={-100} y={-34} width={200} height={58} rx={12} fill="#F1F5F9" stroke={COLORS.navy} strokeWidth={3.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.navy}>
              Rp760
            </text>
          </g>
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT_SANS} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            MOBIL HYBRID
          </text>
          <text x={0} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.muted}>
            (~18 km/L)
          </text>
        </g>

        {/* BAR 3: CAS DI RUMAH (Rp265 / km) — GREEN */}
        <g transform="translate(270, 350)">
          <rect x={-94} y={-hHome} width={188} height={hHome} rx={14} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={4} />
          <g transform={`translate(0, ${-hHome - 48})`} opacity={b3}>
            <rect x={-100} y={-34} width={200} height={58} rx={12} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.green}>
              Rp265
            </text>
          </g>
          {/* Floating 5x Cheaper Callout + EV Car above Home Bar */}
          <g transform={`translate(0, ${-hHome - 150}) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`} opacity={badgePop}>
            <EditorialEvCar x={0} y={-86} scale={0.76} bodyColor={COLORS.white} accentColor={COLORS.green} badge="bolt" />
            <rect x={-124} y={-38} width={248} height={74} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.navy}>
              HAMPIR 5×
            </text>
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.green}>
              LEBIH MURAH!
            </text>
          </g>
          <text x={0} y={48} textAnchor="middle" fontFamily={FONT_SANS} fontSize={26} fontWeight={800} fill={COLORS.green}>
            CAS RUMAH
          </text>
          <text x={0} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.muted}>
            (PLN Normal)
          </text>
        </g>
      </g>

      {/* BOTTOM PUNCHLINE BAR (y = 1380..1500) */}
      <g transform={`translate(540, 1440) scale(${interpolate(badgePop, [0, 1], [0.88, 1])})`} opacity={badgePop}>
        <rect x={-462} y={-52} width={924} height={104} rx={20} fill={COLORS.navy} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={31} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.04em">
          SPKLU 10 kWh = 1,7× HYBRID • 4,8× CAS RUMAH!
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 4B: SIMULASI ISI PENUH 50 kWh (~320 KM) DI SPKLU -> TURUN JADI Rp563 / KM
 * Local frames: 0..178 (global 1350..1528)
 */
export const Scene4bFullCharge50kWh: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const battFill = spring({ frame: Math.max(0, localFrame - 35), fps, config: { damping: 15, stiffness: 120 } });
  const cardRight = spring({ frame: Math.max(0, localFrame - 95), fps, config: { damping: 12, stiffness: 190 } });
  const notePop = spring({ frame: Math.max(0, localFrame - 115), fps, config: { damping: 14, stiffness: 180 } });

  const fullW = interpolate(battFill, [0, 1], [96, 440]);

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP CARD: FULL 50 kWh BATTERY BAR (y = 290..570) */}
      <g transform="translate(540, 430)">
        <rect x={-462} y={-135} width={924} height={270} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <rect x={-462} y={-135} width={924} height={58} rx={22} fill={COLORS.navy} />
        <rect x={-462} y={-98} width={924} height={22} fill={COLORS.navy} />
        <text x={0} y={-98} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.1em">
          TRIK PAKAI SPKLU • ISI PENUH SEKALIAN!
        </text>

        {/* Battery Filling to 50 kWh */}
        <rect x={-420} y={-40} width={456} height={82} rx={14} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={4} />
        <rect x={36} y={-16} width={16} height={34} rx={4} fill={COLORS.ink} />
        <rect x={-412} y={-32} width={fullW} height={66} rx={10} fill={COLORS.green} />
        <text x={-192} y={13} textAnchor="middle" fontFamily={FONT_MONO} fontSize={34} fontWeight={800} fill={COLORS.white}>
          50 kWh PENUH!
        </text>

        {/* Cruising EV Car + Range Readout */}
        <EditorialEvCar x={188} y={0} scale={0.76} bodyColor={COLORS.white} accentColor={COLORS.green} badge="bolt" />
        <text x={358} y={-2} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.navy}>
          ≈320 KM
        </text>
        <text x={358} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill={COLORS.muted}>
          JARAK
        </text>

        <text x={0} y={96} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.navy}>
          Rp57.000 dibagi 50 kWh → cuma +Rp1.140 / kWh
        </text>
      </g>

      {/* CENTER: BEFORE (10 kWh) -> AFTER (50 kWh) COMPARISON (y = 615..1240) */}
      <g transform="translate(540, 930)">
        {/* Left: 10 kWh Nanggung */}
        <g transform="translate(-252, 0)">
          <rect x={-204} y={-280} width={408} height={560} rx={24} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3.5} strokeDasharray="10 8" />
          <text x={0} y={-220} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red}>
            CAS NANGGUNG
          </text>
          <text x={0} y={-168} textAnchor="middle" fontFamily={FONT_MONO} fontSize={44} fontWeight={800} fill={COLORS.ink}>
            10 kWh
          </text>
          <text x={0} y={-110} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={700} fill={COLORS.muted}>
            Total Rp81.660
          </text>
          <rect x={-166} y={-50} width={332} height={110} rx={16} fill={COLORS.white} stroke={COLORS.red} strokeWidth={3.5} />
          <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={48} fontWeight={800} fill={COLORS.red}>
            Rp1.274
          </text>
          <text x={0} y={50} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.red}>
            per kilometer
          </text>
          <text x={0} y={145} textAnchor="middle" fontFamily={FONT_SANS} fontSize={24} fontWeight={800} fill={COLORS.red}>
            ✗ Lebih mahal dari Hybrid!
          </text>
        </g>

        {/* Arrow -> */}
        <g opacity={cardRight}>
          <path d="M -36 0 L 22 0" stroke={COLORS.green} strokeWidth={9} strokeLinecap="round" />
          <polygon points="46,0 14,-20 14,20" fill={COLORS.green} />
        </g>

        {/* Right: 50 kWh Penuh */}
        <g transform={`translate(252, 0) scale(${interpolate(cardRight, [0, 1], [0.85, 1])})`} opacity={cardRight}>
          <rect x={-204} y={-280} width={408} height={560} rx={24} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={5} />
          <rect x={-204} y={-280} width={408} height={60} rx={20} fill={COLORS.green} />
          <rect x={-204} y={-242} width={408} height={24} fill={COLORS.green} />
          <text x={0} y={-240} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
            ISI PENUH SEKALIAN
          </text>
          <text x={0} y={-162} textAnchor="middle" fontFamily={FONT_MONO} fontSize={48} fontWeight={800} fill={COLORS.navy}>
            50 kWh
          </text>
          <text x={0} y={-106} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={700} fill={COLORS.muted}>
            Total Rp180.300
          </text>
          <rect x={-166} y={-50} width={332} height={116} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
          <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MONO} fontSize={54} fontWeight={800} fill={COLORS.navy}>
            Rp563
          </text>
          <text x={0} y={52} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.navy}>
            per kilometer
          </text>
          <text x={0} y={132} textAnchor="middle" fontFamily={FONT_SANS} fontSize={23} fontWeight={800} fill={COLORS.green}>
            ✓ Turun 56% dari 10 kWh!
          </text>
          <text x={0} y={170} textAnchor="middle" fontFamily={FONT_SANS} fontSize={21} fontWeight={700} fill={COLORS.navy}>
            Menang dari Hybrid (Rp760)
          </text>
        </g>
      </g>

      {/* BOTTOM REMINDER BAR (y = 1320..1490) */}
      <g transform={`translate(540, 1410) scale(${interpolate(notePop, [0, 1], [0.88, 1])})`} opacity={notePop}>
        <rect x={-462} y={-56} width={924} height={112} rx={20} fill={COLORS.navy} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
          TAPI TETEP 2× LEBIH MAHAL
        </text>
        <text x={0} y={34} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.yellow}>
          DARI CAS DI RUMAH (Rp265 / KM)!
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 5: VERDICT SKENARIO PEMENANG — HARIAN RUMAH vs LUAR KOTA SPKLU
 * Local frames: 0..132 (global 1528..1660)
 */
export const Scene5Verdict: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: Math.max(0, localFrame - 24), fps, config: { damping: 13, stiffness: 190 } });
  const card2 = spring({ frame: Math.max(0, localFrame - 64), fps, config: { damping: 13, stiffness: 190 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* CARD 1: PEMENANG HARIAN — CAS DI RUMAH (y = 310..735) */}
      <g
        transform={`translate(540, 520) scale(${interpolate(card1, [0, 1], [0.9, 1])})`}
        opacity={card1}
      >
        <rect x={-456} y={-198} width={920} height={408} rx={26} fill="rgba(0,200,83,0.12)" />
        <rect x={-462} y={-205} width={924} height={408} rx={26} fill={COLORS.white} stroke={COLORS.green} strokeWidth={5} />
        <rect x={-462} y={-205} width={924} height={66} rx={22} fill={COLORS.green} />
        <rect x={-462} y={-162} width={924} height={24} fill={COLORS.green} />
        <text x={-420} y={-162} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white} letterSpacing="0.08em">
          ✓ PEMENANG HARIAN • PALING CUAN
        </text>

        <text x={-420} y={-68} fontFamily={FONT_SANS} fontSize={50} fontWeight={800} fill={COLORS.navy}>
          WAJIB CAS DI RUMAH
        </text>
        <text x={-420} y={-14} fontFamily={FONT_SANS} fontSize={26} fontWeight={700} fill={COLORS.muted}>
          Colok malam sambil tidur, bangun penuh!
        </text>
        {/* Crisp EV Car Accent on Right */}
        <EditorialEvCar x={312} y={-52} scale={0.86} bodyColor={COLORS.white} accentColor={COLORS.green} badge="bolt" />

        {/* Bottom Green Stats Pills */}
        <rect x={-420} y={36} width={395} height={116} rx={16} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3.5} />
        <text x={-222} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.muted}>
          BIAYA NORMAL
        </text>
        <text x={-222} y={128} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.green}>
          Rp265 / km
        </text>

        <rect x={15} y={36} width={405} height={116} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
        <text x={218} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.navy}>
          DISKON MALAM 30%
        </text>
        <text x={218} y={128} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.navy}>
          Rp186 / km!
        </text>
      </g>

      {/* CARD 2: KHUSUS LUAR KOTA — SPKLU ULTRA FAST (y = 775..1195) */}
      <g
        transform={`translate(540, 985) scale(${interpolate(card2, [0, 1], [0.9, 1])})`}
        opacity={card2}
      >
        <rect x={-456} y={-198} width={920} height={408} rx={26} fill="rgba(10,37,64,0.10)" />
        <rect x={-462} y={-205} width={924} height={408} rx={26} fill={COLORS.white} stroke={COLORS.navy} strokeWidth={5} />
        <rect x={-462} y={-205} width={924} height={66} rx={22} fill={COLORS.navy} />
        <rect x={-462} y={-162} width={924} height={24} fill={COLORS.navy} />
        <text x={-420} y={-162} fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.08em">
          ⚡ KHUSUS ROAD TRIP &amp; LUAR KOTA
        </text>

        <text x={-420} y={-68} fontFamily={FONT_SANS} fontSize={50} fontWeight={800} fill={COLORS.navy}>
          SPKLU ULTRA FAST
        </text>
        <text x={-420} y={-14} fontFamily={FONT_SANS} fontSize={26} fontWeight={700} fill={COLORS.muted}>
          Isi banyak (40–50 kWh) biar fee Rp57rb impas!
        </text>
        {/* Crisp Road-Trip EV Car Accent on Right */}
        <EditorialEvCar x={312} y={-52} scale={0.86} bodyColor={COLORS.skyTint} accentColor={COLORS.yellow} badge="bolt" />

        <rect x={-420} y={36} width={395} height={116} rx={16} fill="#F1F5F9" stroke={COLORS.navy} strokeWidth={3.5} />
        <text x={-222} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.muted}>
          ISI PENUH 50 kWh
        </text>
        <text x={-222} y={128} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.navy}>
          Rp563 / km
        </text>

        <rect x={15} y={36} width={405} height={116} rx={16} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3.5} />
        <text x={218} y={82} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.red}>
          ATURAN WAJIB
        </text>
        <text x={218} y={126} textAnchor="middle" fontFamily={FONT_MONO} fontSize={29} fontWeight={800} fill={COLORS.red}>
          ANTI CAS NANGGUNG!
        </text>
      </g>

      {/* RED VERDICT STAMP BELOW CARDS */}
      <RedStampSvg
        x={540}
        y={1375}
        text="JANGAN CAS NANGGUNG!"
        startFrame={78}
        localFrame={localFrame}
        rotate={-4}
        width={780}
        fontSize={46}
      />
    </svg>
  );
};
