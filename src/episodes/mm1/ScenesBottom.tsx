import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";
import { RedStampSvg } from "../../shared/EditorialElements";

/**
 * SCENE 4 — KALKULATOR HARIAN MACET 70 KM (f=962..2050, localFrame 0..1088)
 * Synced step-by-step to exact VO numbers:
 * - Card 1 (localFrame 88):  Zenix: 70 ÷ 16 = 4,37 L × Rp15.950 = Rp69.781
 * - Card 2 (localFrame 248): M6 DM Rajin Cas: 35km EV Rp11.044 + 35km Bensin Rp25.375 = Rp36.418 (Hemat Rp33.363/hari!)
 * - Card 3 (localFrame 800): M6 DM Males Cas: Rp55.825 (Hemat Rp13.956/hari • Test Real 22-25,6 km/L)
 * - Banner: "MENANG WALAU MALES CAS"
 */
export const Scene4DailyCalc: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: Math.max(0, localFrame - 75), fps, config: { damping: 15, stiffness: 130 } });
  const card2 = spring({ frame: Math.max(0, localFrame - 245), fps, config: { damping: 15, stiffness: 130 } });
  const card2Total = spring({ frame: Math.max(0, localFrame - 575), fps, config: { damping: 12, stiffness: 170 } });
  const card3 = spring({ frame: Math.max(0, localFrame - 798), fps, config: { damping: 15, stiffness: 130 } });
  const winnerPop = spring({ frame: Math.max(0, localFrame - 880), fps, config: { damping: 12, stiffness: 170 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 315,
        left: 52,
        right: 52,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* HEADER STRIP */}
      <div
        style={{
          backgroundColor: COLORS.navy,
          borderRadius: 14,
          padding: "14px 28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontFamily: FONT_MONO, fontSize: 23, fontWeight: 800, color: COLORS.yellow, letterSpacing: "0.08em" }}>
          KALKULATOR HARIAN • MACET 70 KM
        </span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: COLORS.white, opacity: 0.85 }}>
          TEST REAL
        </span>
      </div>

      {/* CARD 1: ZENIX G HV */}
      <div
        style={{
          backgroundColor: COLORS.white,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 18,
          padding: "22px 28px",
          boxShadow: "0 6px 0 rgba(10,37,64,0.10)",
          opacity: card1,
          transform: `translateY(${interpolate(card1, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: COLORS.muted, letterSpacing: "0.08em" }}>
              01 • INNOVA ZENIX G HV
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: COLORS.ink, marginTop: 8 }}>
              70 ÷ 16 = 4,37 L × Rp15.950
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 800, color: COLORS.red }}>
              Rp69.781
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: COLORS.muted }}>
              PER HARI
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2: M6 DM RAJIN CAS */}
      <div
        style={{
          backgroundColor: "#F0FDF4",
          border: `3.5px solid ${COLORS.green}`,
          borderRadius: 18,
          padding: "22px 28px",
          boxShadow: "0 6px 0 rgba(0,200,83,0.16)",
          opacity: card2,
          transform: `translateY(${interpolate(card2, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: COLORS.green, letterSpacing: "0.08em" }}>
            02 • M6 DM — RAJIN CAS DI RUMAH
          </div>
          {card2Total > 0.01 && (
            <div
              style={{
                backgroundColor: COLORS.green,
                color: COLORS.white,
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 800,
                padding: "6px 14px",
                borderRadius: 8,
                transform: `scale(${card2Total})`,
              }}
            >
              HEMAT Rp33.363/HARI
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              border: `2px solid ${COLORS.ink}`,
              borderRadius: 12,
              padding: "12px 16px",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: COLORS.muted }}>
              35 KM LISTRIK (EV)
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, color: COLORS.navy, marginTop: 4 }}>
              Rp11.044
            </div>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              border: `2px solid ${COLORS.ink}`,
              borderRadius: 12,
              padding: "12px 16px",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: COLORS.muted }}>
              35 KM BENSIN
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, color: COLORS.navy, marginTop: 4 }}>
              Rp25.375
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: "2px dashed #86EFAC",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: COLORS.navy }}>
            TOTAL HARIAN RAJIN CAS
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 800, color: COLORS.green }}>
            Rp36.418
          </span>
        </div>
      </div>

      {/* CARD 3: M6 DM MALES CAS */}
      <div
        style={{
          backgroundColor: COLORS.white,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 18,
          padding: "22px 28px",
          boxShadow: "0 6px 0 rgba(10,37,64,0.10)",
          opacity: card3,
          transform: `translateY(${interpolate(card3, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: COLORS.navy, letterSpacing: "0.08em" }}>
              03 • M6 DM — MALES CAS (BENSIN ONLY)
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: COLORS.muted, marginTop: 6 }}>
              Test Real 22–25,6 km/L • Hemat Rp13.956/hari
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 800, color: COLORS.navy }}>
              Rp55.825
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: COLORS.green }}>
              TETEP LEBIH IRIT
            </div>
          </div>
        </div>
      </div>

      {/* WINNER BANNER: "MENANG WALAU MALES CAS" */}
      {winnerPop > 0.01 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 10,
            transform: `scale(${winnerPop})`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.yellow,
              border: `4px solid ${COLORS.ink}`,
              borderRadius: 16,
              padding: "16px 40px",
              boxShadow: "0 7px 0 rgba(10,37,64,0.16)",
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 800, color: COLORS.navy, letterSpacing: "0.06em" }}>
              ✓ MENANG WALAU MALES CAS!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * SCENE 5A — GRAFIK TOL + JEBAKAN (3 STEMPEL MERAH)
 * f=2050..2368 (localFrame 0..318)
 * - Grafik Tol: Zenix Rp55.825 vs M6 DM Rp34.304
 * - 3 Stempel Merah: "TANPA DC FAST CHARGING", "JOK FABRIC", "TANPA ADAS"
 */
export const Scene5TrapsToll: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const tollBar = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 14, stiffness: 100 } });

  // Stamp impact frames synced to audio S5_2 & S5_3
  const fStamp1 = 158; // TANPA DC FAST CHARGING (~73.7s)
  const fStamp2 = 248; // JOK FABRIC (~76.7s)
  const fStamp3 = 278; // TANPA ADAS (~77.7s)

  const shake =
    (localFrame >= fStamp1 && localFrame < fStamp1 + 10) ||
    (localFrame >= fStamp2 && localFrame < fStamp2 + 10) ||
    (localFrame >= fStamp3 && localFrame < fStamp3 + 10)
      ? Math.sin(localFrame * 3.2) * 7
      : 0;

  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* TOP CARD: GRAFIK TOL 70 KM (REAL TEST) */}
        <g transform="translate(540, 505)">
          <rect x={-462} y={-155} width={924} height={310} rx={20} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3.5} />
          <rect x={-462} y={-155} width={924} height={54} rx={18} fill={COLORS.navy} />
          <rect x={-462} y={-118} width={924} height={18} fill={COLORS.navy} />
          <text x={0} y={-120} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.08em">
            SIMULASI TOL 70 KM (TEST REAL 22–25,6 KM/L)
          </text>

          {/* Row 1: Zenix Tol Rp55.825 */}
          <text x={-418} y={-50} fontFamily={FONT_SANS} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            ZENIX G HV (TOL)
          </text>
          <text x={418} y={-50} textAnchor="end" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.red}>
            Rp55.825
          </text>
          <rect x={-418} y={-34} width={836} height={36} rx={10} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={2.5} />
          <rect x={-414} y={-30} width={Math.max(12, 740 * tollBar)} height={28} rx={7} fill={COLORS.red} />

          {/* Row 2: M6 DM Tol Rp34.304 */}
          <text x={-418} y={58} fontFamily={FONT_SANS} fontSize={26} fontWeight={800} fill={COLORS.navy}>
            M6 DM CLASSIC (TOL)
          </text>
          <text x={418} y={58} textAnchor="end" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.green}>
            Rp34.304
          </text>
          <rect x={-418} y={74} width={836} height={36} rx={10} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={2.5} />
          <rect x={-414} y={78} width={Math.max(12, 455 * tollBar)} height={28} rx={7} fill={COLORS.green} />
        </g>

        {/* BOTTOM BOARD: TAPI ADA JEBAKANNYA! (3 RED STAMPS) */}
        <g transform="translate(540, 1085)">
          <rect x={-462} y={-350} width={924} height={680} rx={22} fill="#FFF5F5" stroke={COLORS.red} strokeWidth={3.5} />
          <text x={0} y={-284} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.red} letterSpacing="0.1em">
            ⚠ KOMPROMI M6 DM CLASSIC (7,4 kWh)
          </text>
          <text x={0} y={-242} textAnchor="middle" fontFamily={FONT_SANS} fontSize={25} fontWeight={700} fill={COLORS.navy}>
            Baterai EV cuma 40 KM (nggak full listrik PP) • Cas rumah only
          </text>

          {/* 3 Bold Tilted Red Stamps cleanly stacked with zero overlap */}
          <RedStampSvg
            x={0}
            y={-120}
            text="TANPA DC FAST CHARGING"
            startFrame={fStamp1}
            localFrame={localFrame}
            rotate={-3}
            width={780}
            fontSize={40}
          />
          <RedStampSvg
            x={-215}
            y={75}
            text="JOK FABRIC"
            startFrame={fStamp2}
            localFrame={localFrame}
            rotate={-8}
            width={360}
            fontSize={42}
          />
          <RedStampSvg
            x={215}
            y={120}
            text="TANPA ADAS"
            startFrame={fStamp3}
            localFrame={localFrame}
            rotate={6}
            width={360}
            fontSize={42}
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 5B — TOTAL UNTUNG 5 TAHUN & FINAL VERDICT
 * f=2368..2790 (localFrame 0..422)
 * - Giant Green Stamp: "TOTAL UNTUNG Rp221,4JT / 5 TAHUN"
 * - Clear 2-column decision guide (M6 DM vs Zenix)
 */
export const Scene5Verdict: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const stampFrame = 108; // exact "DUA RATUS DUA PULUH SATU KOMA EMPAT JUTA"
  const stampPop = spring({ frame: Math.max(0, localFrame - stampFrame), fps, config: { damping: 10, stiffness: 220 } });
  const m6Card = spring({ frame: Math.max(0, localFrame - 10), fps, config: { damping: 15, stiffness: 130 } });
  const zCard = spring({ frame: Math.max(0, localFrame - 230), fps, config: { damping: 15, stiffness: 130 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 325,
        left: 52,
        right: 52,
        display: "flex",
        flexDirection: "column",
        gap: 32,
        alignItems: "center",
      }}
    >
      {/* GIANT GREEN STAMP: TOTAL UNTUNG Rp221,4JT / 5 TAHUN */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#ECFDF5",
          border: `6px solid ${COLORS.green}`,
          borderRadius: 24,
          padding: "36px 32px",
          boxSizing: "border-box",
          textAlign: "center",
          transform: `rotate(-2.5deg) scale(${localFrame >= stampFrame ? interpolate(stampPop, [0, 1], [1.65, 1]) : 0.96})`,
          opacity: localFrame >= stampFrame ? Math.min(1, stampPop * 1.4) : 0.35,
          boxShadow: "0 12px 0 rgba(0,200,83,0.18)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.green,
            letterSpacing: "0.14em",
          }}
        >
          TOTAL UNTUNG M6 DM • 5 TAHUN
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 84,
            fontWeight: 800,
            color: COLORS.green,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            marginTop: 8,
          }}
        >
          Rp221,4 JUTA
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 24,
            fontWeight: 700,
            color: COLORS.navy,
            marginTop: 10,
          }}
        >
          Selisih Harga Rp177,4jt + Hemat Harian 5 Tahun
        </div>
      </div>

      {/* 2 DECISION CARDS: PILIH M6 DM vs PILIH ZENIX */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, marginTop: 12 }}>
        {/* Option A: M6 DM */}
        <div
          style={{
            backgroundColor: COLORS.white,
            border: `4px solid ${COLORS.green}`,
            borderRadius: 20,
            padding: "26px 32px",
            boxShadow: "0 8px 0 rgba(0,200,83,0.14)",
            opacity: m6Card,
            transform: `translateY(${interpolate(m6Card, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.green, letterSpacing: "0.08em" }}>
            PILIH BYD M6 DM CLASSIC JIKA:
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.navy, marginTop: 8 }}>
            Cari paling irit & bisa cas di rumah
          </div>
        </div>

        {/* Option B: ZENIX */}
        <div
          style={{
            backgroundColor: COLORS.white,
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 20,
            padding: "26px 32px",
            boxShadow: "0 8px 0 rgba(10,37,64,0.12)",
            opacity: zCard,
            transform: `translateY(${interpolate(zCard, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.navy, letterSpacing: "0.08em" }}>
            PILIH INNOVA ZENIX G HV JIKA:
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.navy, marginTop: 8 }}>
            Cari fitur lengkap & anti ribet ngecas
          </div>
        </div>
      </div>
    </div>
  );
};
