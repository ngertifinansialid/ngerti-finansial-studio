import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";

/**
 * SCENE 1 — HOOK: 2 MPV 7-Seater berdampingan di atas Peta Jabodetabek (Depok -> Thamrin)
 * Texts: "SAMA-SAMA HYBRID" + "70KM PP / HARI" + "SELISIH Rp177,4JT?!"
 */
export const Scene1Jabodetabek: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardsPop = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 130 } });
  const mapPop = spring({ frame: Math.max(0, localFrame - 16), fps, config: { damping: 16, stiffness: 120 } });
  const priceTagPop = spring({ frame: Math.max(0, localFrame - 75), fps, config: { damping: 12, stiffness: 170 } });

  // Animated route draw Depok (south) -> Thamrin (north)
  const routeDraw = interpolate(localFrame, [28, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Mini commuting shuttle motion Depok <-> Thamrin
  const shuttle = (Math.sin(localFrame * 0.065 - Math.PI / 2) + 1) * 0.5;
  const carY = interpolate(shuttle, [0, 1], [358, 138]);
  const carX = interpolate(shuttle, [0, 1], [500, 476]);

  const pulse = (frame % 32) / 32;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* TOP HALF: 2 REAL CAR EDITORIAL CARDS SIDE BY SIDE */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 52,
          right: 52,
          display: "flex",
          gap: 24,
          alignItems: "stretch",
          transform: `scale(${interpolate(cardsPop, [0, 1], [0.92, 1])})`,
          opacity: cardsPop,
        }}
      >
        {/* Left Card: Innova Zenix G HV */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.white,
            border: `3.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 8px 0 rgba(10,37,64,0.12)",
          }}
        >
          <div style={{ height: 225, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile("mm1/zenix.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }}
            />
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                backgroundColor: COLORS.navy,
                color: COLORS.white,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                padding: "5px 12px",
                borderRadius: 8,
              }}
            >
              7-SEATER HEV
            </div>
          </div>
          <div style={{ padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: COLORS.navy }}>
              INNOVA ZENIX G HV
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.red, marginTop: 4 }}>
              Rp475,4 JT
            </div>
          </div>
        </div>

        {/* Center VS Badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 112,
            transform: "translate(-50%, -50%)",
            width: 68,
            height: 68,
            borderRadius: "50%",
            backgroundColor: COLORS.yellow,
            border: `3.5px solid ${COLORS.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 5,
            boxShadow: "0 4px 0 rgba(10,37,64,0.2)",
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: COLORS.navy }}>
            VS
          </span>
        </div>

        {/* Right Card: BYD M6 DM Classic Standard */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.white,
            border: `3.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 8px 0 rgba(10,37,64,0.12)",
          }}
        >
          <div style={{ height: 225, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile("mm1/byd_m6_dm.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 62%" }}
            />
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                backgroundColor: COLORS.green,
                color: COLORS.white,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                padding: "5px 12px",
                borderRadius: 8,
              }}
            >
              7-SEATER PHEV
            </div>
          </div>
          <div style={{ padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: COLORS.navy }}>
              BYD M6 DM CLASSIC
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.green, marginTop: 4 }}>
              Rp298 JT
            </div>
          </div>
        </div>
      </div>

      {/* KEY PILLS ROW: "SAMA-SAMA HYBRID" + "70KM PP / HARI" */}
      <div
        style={{
          position: "absolute",
          top: 644,
          left: 52,
          right: 52,
          display: "flex",
          justifyContent: "center",
          gap: 18,
          opacity: mapPop,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.navy,
            color: COLORS.white,
            fontFamily: FONT_MONO,
            fontSize: 23,
            fontWeight: 800,
            padding: "10px 24px",
            borderRadius: 12,
            letterSpacing: "0.06em",
          }}
        >
          SAMA-SAMA HYBRID
        </div>
        <div
          style={{
            backgroundColor: COLORS.white,
            color: COLORS.navy,
            border: `3px solid ${COLORS.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 23,
            fontWeight: 800,
            padding: "10px 24px",
            borderRadius: 12,
            letterSpacing: "0.06em",
          }}
        >
          70 KM PP / HARI
        </div>
      </div>

      {/* BOTTOM HALF: MINIMALIST FLAT LINE-ART JABODETABEK MAP (DEPOK -> THAMRIN ONLY!) */}
      <div
        style={{
          position: "absolute",
          top: 716,
          left: 52,
          right: 52,
          opacity: mapPop,
          transform: `translateY(${interpolate(mapPop, [0, 1], [24, 0])}px)`,
        }}
      >
        <svg viewBox="0 0 976 520" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          {/* Clean Jabodetabek Editorial Map Canvas */}
          <rect
            x={8}
            y={8}
            width={960}
            height={504}
            rx={22}
            fill="#F8FAFC"
            stroke={COLORS.ink}
            strokeWidth={3.5}
          />
          {/* Subtle North Sea / Teluk Jakarta coast at top */}
          <path
            d="M 10 92 Q 260 66, 480 86 T 966 72 L 966 10 L 10 10 Z"
            fill="#E0F2FE"
            stroke="#93C5FD"
            strokeWidth={2}
          />
          <text
            x={488}
            y={54}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={16}
            fontWeight={700}
            fill="#0284C7"
            letterSpacing="0.22em"
          >
            PETA JABODETABEK • RUTE HARIAN
          </text>

          {/* Jabodetabek Zone Shapes (Tangerang, DKI Jakarta, Bekasi, Depok, Bogor) */}
          {/* Tangerang (West) */}
          <path
            d="M 85 160 C 120 120, 260 115, 345 145 L 330 330 C 240 355, 115 330, 85 260 Z"
            fill="#F1F5F9"
            stroke="#CBD5E1"
            strokeWidth={2.5}
          />
          <text x={205} y={240} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill="#94A3B8">
            TANGERANG
          </text>

          {/* Bekasi (East) */}
          <path
            d="M 620 135 C 720 110, 860 125, 895 190 L 875 340 C 780 350, 665 335, 625 280 Z"
            fill="#F1F5F9"
            stroke="#CBD5E1"
            strokeWidth={2.5}
          />
          <text x={765} y={240} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill="#94A3B8">
            BEKASI
          </text>

          {/* DKI Jakarta (Center-North) */}
          <path
            d="M 345 128 C 430 108, 540 110, 622 135 L 620 278 C 545 300, 425 302, 345 274 Z"
            fill="#E2E8F0"
            stroke={COLORS.navy}
            strokeWidth={2.5}
          />
          <text x={402} y={214} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill="#64748B">
            DKI JAKARTA
          </text>

          {/* Depok (South of Jakarta) */}
          <path
            d="M 365 292 C 440 282, 545 284, 610 300 L 625 408 C 545 430, 430 426, 355 398 Z"
            fill="#E2E8F0"
            stroke={COLORS.navy}
            strokeWidth={2.5}
          />
          {/* Bogor edge (South) */}
          <text x={488} y={468} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill="#94A3B8" letterSpacing="0.16em">
            ARAH BOGOR
          </text>

          {/* Animated Commute Route: DEPOK (500, 360) <-> THAMRIN (476, 138) */}
          <path
            d="M 500 360 C 512 290, 466 220, 476 138"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <path
            d="M 500 360 C 512 290, 466 220, 476 138"
            fill="none"
            stroke={COLORS.navy}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={240}
            strokeDashoffset={240 * (1 - routeDraw)}
          />
          <path
            d="M 500 360 C 512 290, 466 220, 476 138"
            fill="none"
            stroke={COLORS.yellow}
            strokeWidth={2.5}
            strokeDasharray="8 10"
            opacity={routeDraw > 0.1 ? 0.9 : 0}
          />

          {/* THAMRIN Pin (North / Destination) */}
          <g transform="translate(476, 138)">
            <circle r={12 + pulse * 18} fill={COLORS.green} opacity={0.6 * (1 - pulse)} />
            <circle r={11} fill={COLORS.green} stroke={COLORS.white} strokeWidth={3} />
            <rect x={22} y={-22} width={175} height={42} rx={10} fill={COLORS.navy} />
            <text x={109} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.yellow}>
              THAMRIN (JKT)
            </text>
          </g>

          {/* DEPOK Pin (South / Origin) */}
          <g transform="translate(500, 360)">
            <circle r={12 + pulse * 18} fill={COLORS.red} opacity={0.6 * (1 - pulse)} />
            <circle r={11} fill={COLORS.red} stroke={COLORS.white} strokeWidth={3} />
            <rect x={22} y={-20} width={132} height={42} rx={10} fill={COLORS.red} />
            <text x={88} y={8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.white}>
              DEPOK
            </text>
          </g>

          {/* Moving Mini MPV Marker along Depok <-> Thamrin */}
          <g transform={`translate(${carX}, ${carY})`}>
            <circle r={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={14} fontWeight={800} fill={COLORS.navy}>
              PP
            </text>
          </g>

          {/* Distance Tag on route */}
          <g transform="translate(362, 248)">
            <rect x={-78} y={-22} width={156} height={42} rx={10} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={2.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={19} fontWeight={800} fill={COLORS.navy}>
              35 KM × 2
            </text>
          </g>
        </svg>
      </div>

      {/* BIG YELLOW KEY NUMBER BANNER: "SELISIH Rp177,4JT?!" */}
      {priceTagPop > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 1280,
            left: 52,
            right: 52,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${priceTagPop})`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.yellow,
              border: `4px solid ${COLORS.ink}`,
              borderRadius: 18,
              padding: "16px 42px",
              boxShadow: "0 8px 0 rgba(10,37,64,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 44,
                fontWeight: 800,
                color: COLORS.navy,
                letterSpacing: "0.02em",
              }}
            >
              SELISIH Rp177,4 JT?!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * SCENE 2 — HARGA BELI: Zenix G HV Rp475,4jt vs M6 DM Classic Standard Rp298jt
 * Bar M6 jauh lebih pendek & hijau. Label: "SAMA-SAMA TIPE TERENDAH".
 */
export const Scene2PriceChart: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const barZenix = spring({ frame: Math.max(0, localFrame - 6), fps, config: { damping: 14, stiffness: 90 } });
  const barM6 = spring({ frame: Math.max(0, localFrame - 108), fps, config: { damping: 14, stiffness: 90 } });
  const diffPop = spring({ frame: Math.max(0, localFrame - 212), fps, config: { damping: 11, stiffness: 170 } });

  const baseY = 1220;
  const maxZenixH = 560; // Rp475,4jt
  const maxM6H = 350;    // Rp298jt (proportional 298/475.4 = 0.626 -> clearly much shorter!)

  const hZ = maxZenixH * barZenix;
  const hM = maxM6H * barM6;

  const valZ = (475.4 * barZenix).toFixed(1).replace(".", ",");
  const valM = Math.round(298 * barM6);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LABEL ATAS: SAMA-SAMA TIPE TERENDAH */}
        <g transform="translate(540, 395)">
          <rect x={-280} y={-34} width={560} height={66} rx={14} fill={COLORS.navy} />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={28}
            fontWeight={800}
            fill={COLORS.yellow}
            letterSpacing="0.1em"
          >
            SAMA-SAMA TIPE TERENDAH
          </text>
        </g>

        {/* Clean floor baseline */}
        <line x1={96} y1={baseY} x2={984} y2={baseY} stroke={COLORS.ink} strokeWidth={4} strokeLinecap="round" />

        {/* BAR 1 (LEFT): ZENIX G HV — Rp475,4 JT (Tall Navy/Red Bar) */}
        <g>
          {/* Crisp flat editorial offset shadow */}
          <rect x={174} y={baseY - hZ} width={250} height={hZ} rx={12} fill="rgba(10,37,64,0.12)" />
          <rect
            x={162}
            y={baseY - hZ}
            width={250}
            height={hZ}
            rx={12}
            fill={COLORS.red}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
          {/* Subtle diagonal editorial stripes */}
          <text
            x={287}
            y={baseY - hZ - 30}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={46}
            fontWeight={800}
            fill={COLORS.red}
            opacity={barZenix}
          >
            Rp{valZ}jt
          </text>
          <text x={287} y={baseY + 54} textAnchor="middle" fontFamily={FONT_SANS} fontSize={32} fontWeight={800} fill={COLORS.navy}>
            ZENIX G HV
          </text>
          <text x={287} y={baseY + 90} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.muted}>
            HYBRID TERENDAH
          </text>
        </g>

        {/* BAR 2 (RIGHT): BYD M6 DM CLASSIC — Rp298 JT (Short Vibrant Green Bar!) */}
        <g>
          <rect x={680} y={baseY - hM} width={250} height={hM} rx={12} fill="rgba(10,37,64,0.12)" />
          <rect
            x={668}
            y={baseY - hM}
            width={250}
            height={hM}
            rx={12}
            fill={COLORS.green}
            stroke={COLORS.ink}
            strokeWidth={4}
          />
          <text
            x={793}
            y={baseY - hM - 30}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={48}
            fontWeight={800}
            fill={COLORS.green}
            opacity={barM6}
          >
            Rp{valM}jt
          </text>
          <text x={793} y={baseY + 54} textAnchor="middle" fontFamily={FONT_SANS} fontSize={32} fontWeight={800} fill={COLORS.navy}>
            M6 DM CLASSIC
          </text>
          <text x={793} y={baseY + 90} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.green}>
            STANDARD • LEBIH MURAH
          </text>
        </g>

        {/* GAP CALLOUT: SELISIH Rp177,4 JUTA */}
        {diffPop > 0.01 && (
          <g opacity={diffPop}>
            {/* Horizontal dashed guide from Zenix top to M6 column */}
            <line
              x1={420}
              y1={baseY - maxZenixH}
              x2={793}
              y2={baseY - maxZenixH}
              stroke={COLORS.ink}
              strokeWidth={3}
              strokeDasharray="10 8"
              opacity={0.45}
            />
            {/* Double-ended green arrow showing savings gap */}
            <line
              x1={542}
              y1={baseY - maxZenixH + 14}
              x2={542}
              y2={baseY - maxM6H - 14}
              stroke={COLORS.green}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <polygon points={`530,${baseY - maxZenixH + 26} 554,${baseY - maxZenixH + 26} 542,${baseY - maxZenixH + 4}`} fill={COLORS.green} />
            <polygon points={`530,${baseY - maxM6H - 26} 554,${baseY - maxM6H - 26} 542,${baseY - maxM6H - 4}`} fill={COLORS.green} />

            {/* Crisp Yellow Savings Badge cleanly in open space above M6 bar */}
            <g transform={`translate(765, ${baseY - maxZenixH + 14}) scale(${diffPop})`}>
              <rect
                x={-215}
                y={-54}
                width={430}
                height={108}
                rx={18}
                fill={COLORS.yellow}
                stroke={COLORS.ink}
                strokeWidth={4}
              />
              <text x={0} y={-10} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.navy} letterSpacing="0.08em">
                M6 LEBIH MURAH DI DEPAN
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily={FONT_MONO} fontSize={44} fontWeight={800} fill={COLORS.navy}>
                -Rp177,4 JUTA
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * SCENE 3 — [X-RAY] SKEMA HYBRID:
 * Left: Zenix G HV = Mesin + Baterai Kecil 1,6 kWh (TIDAK BISA DICAS)
 * Right: BYD M6 DM Classic = Mesin 1.5L + Baterai 7,4 kWh + Colokan AC, EV 40 KM
 * Live animation: M6 battery drains 100% -> 0% at 40 KM, then MESIN 1.5L NYALA!
 */
export const Scene3XrayHybrid: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const scanY = interpolate(localFrame, [0, 30], [220, 1620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanOp = interpolate(localFrame, [0, 6, 22, 32], [0, 0.9, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftEnter = spring({ frame: Math.max(0, localFrame - 24), fps, config: { damping: 16, stiffness: 130 } });
  const rightEnter = spring({ frame: Math.max(0, localFrame - 120), fps, config: { damping: 16, stiffness: 130 } });

  // Live EV 40km -> Engine On animation across localFrame 160..340!
  const kmDriven = interpolate(localFrame, [160, 330], [0, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const battPct = Math.max(0, interpolate(kmDriven, [0, 40], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const engineOn = kmDriven >= 40;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <filter id="mm1Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* X-RAY Scanline Sweep */}
        {scanOp > 0.01 && (
          <g opacity={scanOp}>
            <line x1={30} y1={scanY} x2={1050} y2={scanY} stroke={COLORS.xrayCyan} strokeWidth={5} filter="url(#mm1Glow)" />
            <rect x={30} y={scanY - 40} width={1020} height={40} fill={COLORS.xrayCyan} opacity={0.14} />
          </g>
        )}

        {/* LEFT PANEL: ZENIX G HV (HEV BIASA) */}
        <g transform="translate(56, 360)" opacity={leftEnter}>
          <rect
            x={0}
            y={0}
            width={462}
            height={740}
            rx={20}
            fill="rgba(56,189,248,0.06)"
            stroke={COLORS.xrayCyan}
            strokeWidth={2.5}
          />
          <rect x={0} y={0} width={462} height={64} rx={18} fill="rgba(56,189,248,0.16)" />
          <text x={231} y={42} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
            ZENIX G HV (HEV)
          </text>

          {/* Engine Block Wireframe */}
          <g transform="translate(231, 185)">
            <rect x={-125} y={-58} width={250} height={116} rx={14} fill="rgba(56,189,248,0.12)" stroke={COLORS.xrayCyan} strokeWidth={3} />
            <text x={0} y={-8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.xrayGlow}>
              MESIN BENSIN
            </text>
            <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={700} fill={COLORS.white} opacity={0.8}>
              2.0L HYBRID
            </text>
          </g>

          {/* Connecting energy flow line */}
          <line x1={231} y1={243} x2={231} y2={318} stroke={COLORS.xrayCyan} strokeWidth={3.5} strokeDasharray="8 6" />

          {/* Small Battery 1,6 kWh */}
          <g transform="translate(231, 388)">
            <rect x={-82} y={-50} width={164} height={96} rx={12} fill="rgba(255,214,0,0.12)" stroke={COLORS.yellow} strokeWidth={3} />
            <rect x={-26} y={-64} width={52} height={14} rx={4} fill={COLORS.yellow} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.yellow}>
              1,6 kWh
            </text>
            <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={17} fontWeight={700} fill={COLORS.white}>
              BATERAI KECIL
            </text>
          </g>

          {/* Crossed-out Plug Icon: TIDAK BISA DICAS */}
          <g transform="translate(231, 590)">
            <rect x={-186} y={-52} width={372} height={106} rx={14} fill="rgba(255,59,48,0.16)" stroke={COLORS.red} strokeWidth={3} />
            <text x={0} y={-6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red}>
              ✕ TIDAK BISA DICAS
            </text>
            <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={17} fontWeight={700} fill={COLORS.white} opacity={0.85}>
              SELF-CHARGING ONLY
            </text>
          </g>
        </g>

        {/* RIGHT PANEL: BYD M6 DM CLASSIC (PHEV 7,4 kWh) */}
        <g transform="translate(562, 360)" opacity={rightEnter}>
          <rect
            x={0}
            y={0}
            width={462}
            height={740}
            rx={20}
            fill="rgba(0,200,83,0.07)"
            stroke={COLORS.green}
            strokeWidth={3}
          />
          <rect x={0} y={0} width={462} height={64} rx={18} fill="rgba(0,200,83,0.22)" />
          <text x={231} y={42} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
            BYD M6 DM (PHEV)
          </text>

          {/* Engine 1.5L Block — glows bright amber/yellow once battery hits 0 at 40km! */}
          <g transform="translate(231, 185)">
            <rect
              x={-135}
              y={-58}
              width={270}
              height={116}
              rx={14}
              fill={engineOn ? "rgba(255,214,0,0.26)" : "rgba(56,189,248,0.10)"}
              stroke={engineOn ? COLORS.yellow : COLORS.xrayCyan}
              strokeWidth={engineOn ? 4 : 2.5}
              filter={engineOn ? "url(#mm1Glow)" : undefined}
            />
            <text x={0} y={-8} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={engineOn ? COLORS.yellow : COLORS.xrayGlow}>
              MESIN 1.5L
            </text>
            <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={19} fontWeight={800} fill={engineOn ? COLORS.white : "#94A3B8"}>
              {engineOn ? "● NYALA OTOMATIS!" : "STANDBY (EV MODE)"}
            </text>
          </g>

          {/* Energy link */}
          <line x1={231} y1={243} x2={231} y2={310} stroke={engineOn ? COLORS.yellow : COLORS.green} strokeWidth={4} strokeDasharray="8 6" />

          {/* Larger Battery 7,4 kWh with LIVE DRAIN ANIMATION! */}
          <g transform="translate(231, 405)">
            <rect x={-148} y={-76} width={296} height={152} rx={16} fill="rgba(6,24,44,0.8)" stroke={battPct > 0 ? COLORS.green : COLORS.red} strokeWidth={3.5} />
            <rect x={-38} y={-92} width={76} height={16} rx={5} fill={battPct > 0 ? COLORS.green : COLORS.red} />
            {/* Battery fill bar */}
            <rect
              x={-136}
              y={-64}
              width={Math.max(0, (272 * battPct) / 100)}
              height={128}
              rx={10}
              fill={battPct > 25 ? COLORS.green : COLORS.red}
              opacity={0.38}
            />
            <text x={0} y={-12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.white}>
              7,4 kWh
            </text>
            <text x={0} y={24} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={battPct > 0 ? COLORS.yellow : COLORS.red}>
              BATERAI: {Math.round(battPct)}%
            </text>
            <text x={0} y={54} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill={COLORS.xrayGlow}>
              CLASSIC STANDARD
            </text>
          </g>

          {/* AC Plug Active + EV 40 KM Badge */}
          <g transform="translate(231, 595)">
            <rect x={-186} y={-52} width={372} height={106} rx={14} fill="rgba(0,200,83,0.18)" stroke={COLORS.green} strokeWidth={3} />
            <text x={0} y={-6} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.green}>
              ⚡ BISA DICAS (AC)
            </text>
            <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.yellow}>
              LISTRIK MURNI: 40 KM
            </text>
          </g>
        </g>

        {/* BOTTOM LIVE SIMULATOR BAR: 0 KM -> 40 KM (BATERAI HABIS) -> 70 KM (MESIN NYALA) */}
        <g transform="translate(80, 1175)" opacity={rightEnter}>
          <text x={0} y={0} fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.xrayGlow} letterSpacing="0.08em">
            SIMULASI M6 DM: {Math.round(kmDriven)} / 70 KM
          </text>
          <text x={920} y={0} textAnchor="end" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={engineOn ? COLORS.yellow : COLORS.green}>
            {engineOn ? "40 KM HABIS → MESIN 1.5L NYALA!" : "MODE EV LISTRIK MURNI"}
          </text>

          {/* Track */}
          <rect x={0} y={24} width={920} height={42} rx={12} fill="rgba(56,189,248,0.12)" stroke={COLORS.xrayCyan} strokeWidth={2.5} />
          {/* EV segment (0 -> 40/70 = 57.1%) */}
          <rect
            x={5}
            y={29}
            width={Math.min(520, (910 * kmDriven) / 70)}
            height={32}
            rx={8}
            fill={COLORS.green}
          />
          {/* Petrol segment after 40km */}
          {kmDriven > 40 && (
            <rect
              x={525}
              y={29}
              width={Math.max(8, (910 * (kmDriven - 40)) / 70)}
              height={32}
              rx={8}
              fill={COLORS.yellow}
            />
          )}
          {/* 40 KM vertical threshold marker */}
          <line x1={525} y1={16} x2={525} y2={76} stroke={COLORS.white} strokeWidth={3.5} strokeDasharray="5 4" />
          <text x={525} y={102} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.yellow}>
            BATAS EV 40 KM
          </text>
        </g>
      </svg>
    </div>
  );
};
