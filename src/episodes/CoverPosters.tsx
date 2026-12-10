import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../shared/theme";
import { GridBackground } from "../shared/EditorialChrome";
import { EditorialEvCar } from "./mm3/CarIllustrations";

/**
 * Shared Top Brand Strip placed inside 3:4 IG/TikTok profile grid safe zone (y = 270px)
 */
const PosterBrandHeader: React.FC<{
  badge: string;
  dotColor: string;
  dotBorder?: boolean;
}> = ({ badge, dotColor, dotBorder = false }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      paddingBottom: 22,
      borderBottom: `3px solid ${COLORS.ink}`,
    }}
  >
    {/* Left: Series Pill */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: COLORS.navy,
        padding: "12px 24px",
        borderRadius: 12,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: dotColor,
          border: dotBorder ? `2px solid ${COLORS.white}` : "none",
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 25,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: "0.1em",
        }}
      >
        {badge}
      </span>
    </div>

    {/* Right: NF Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "0.12em",
            lineHeight: 1.15,
          }}
        >
          NGERTI
          <br />
          FINANSIAL
        </div>
      </div>
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 14,
          backgroundColor: COLORS.navy,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 800,
            color: COLORS.white,
            letterSpacing: "-0.04em",
          }}
        >
          NF
        </span>
      </div>
    </div>
  </div>
);

/**
 * FRAME 0: COVER 1 — ROCKY X vs ROCKY HYBRID (119 TAHUN BALIK MODAL?!)
 */
const Poster1Rocky: React.FC = () => (
  <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
    <GridBackground xray={false} />
    <div
      style={{
        position: "absolute",
        top: 255,
        bottom: 255,
        left: 58,
        right: 58,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <PosterBrandHeader badge="MENDING MANA" dotColor={COLORS.yellow} dotBorder />

      {/* HERO HEADLINE (Huge, ultra-readable even on tiny profile thumbnails!) */}
      <div style={{ textAlign: "center", width: "100%", marginTop: 12 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 66,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          ROCKY X vs HYBRID
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: COLORS.yellow,
            border: `4.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: "14px 36px",
            boxShadow: "0 8px 0 #0A2540",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 78,
              fontWeight: 800,
              color: COLORS.red,
              letterSpacing: "-0.02em",
            }}
          >
            119 TAHUN?!
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "0.08em",
          }}
        >
          BARU BALIK MODAL DI TOL!
        </div>
      </div>

      {/* CENTER EDITORIAL VISUAL: JAVA MAP + PRICE DUEL + STAMP */}
      <div style={{ width: "100%", position: "relative" }}>
        <svg viewBox="0 0 960 560" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          {/* Clean Editorial Card Frame */}
          <rect
            x={8}
            y={8}
            width={944}
            height={544}
            rx={24}
            fill={COLORS.white}
            stroke={COLORS.ink}
            strokeWidth={4}
          />

          {/* Top Bar: Jakarta -> Malang */}
          <rect x={8} y={8} width={944} height={58} rx={20} fill={COLORS.navy} />
          <rect x={8} y={42} width={944} height={24} fill={COLORS.navy} />
          <text
            x={480}
            y={46}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize={24}
            fontWeight={800}
            fill={COLORS.yellow}
            letterSpacing="0.1em"
          >
            TOL TRANS JAWA • JAKARTA → MALANG (850 KM)
          </text>

          {/* Stylized Java Island + Route */}
          <g transform="translate(20, 75) scale(0.92)">
            <path
              d="M 52 174 C 46 156, 62 138, 84 128 C 98 122, 102 98, 114 88 C 132 76, 158 84, 178 96 C 192 104, 202 110, 218 112 C 242 114, 266 112, 292 122 C 322 134, 348 148, 376 164 C 404 178, 446 176, 488 182 C 522 187, 554 190, 578 176 C 592 166, 592 144, 608 139 C 626 135, 640 156, 658 172 C 684 192, 720 184, 756 196 C 778 204, 792 214, 804 226 C 816 238, 818 258, 838 266 C 868 278, 902 266, 934 274 C 956 280, 974 298, 974 322 C 974 342, 982 362, 968 374 C 952 384, 932 364, 904 358 C 868 350, 826 350, 782 346 C 738 342, 692 332, 646 322 C 604 314, 566 306, 524 294 C 480 282, 434 278, 386 266 C 340 254, 294 244, 248 232 C 210 222, 174 214, 138 198 C 104 184, 66 190, 52 174 Z"
              fill="#F1F5F9"
              stroke={COLORS.ink}
              strokeWidth={3.5}
            />
            <path
              d="M 205 120 Q 380 175, 562 196 T 794 228 L 785 300"
              fill="none"
              stroke={COLORS.navy}
              strokeWidth={9}
              strokeLinecap="round"
            />
            <path
              d="M 205 120 Q 380 175, 562 196 T 794 228 L 785 300"
              fill="none"
              stroke={COLORS.yellow}
              strokeWidth={2.5}
              strokeDasharray="10 10"
            />
            <circle cx={205} cy={120} r={12} fill={COLORS.red} stroke={COLORS.white} strokeWidth={3} />
            <text x={180} y={96} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.navy}>
              JAKARTA
            </text>
            <circle cx={785} cy={300} r={12} fill={COLORS.green} stroke={COLORS.white} strokeWidth={3} />
            <text x={785} y={338} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.navy}>
              MALANG
            </text>
          </g>

          {/* Bottom Price Strip inside card */}
          <g transform="translate(46, 444)">
            <rect x={0} y={0} width={410} height={82} rx={14} fill="#EFF6FF" stroke={COLORS.ink} strokeWidth={3} />
            <text x={205} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.muted}>
              ROCKY X • 18 KM/L
            </text>
            <text x={205} y={66} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.navy}>
              Rp248 JUTA
            </text>

            <rect x={458} y={0} width={410} height={82} rx={14} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3} />
            <text x={663} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.red}>
              HYBRID • 21 KM/L
            </text>
            <text x={663} y={66} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.red}>
              Rp299 JUTA
            </text>
          </g>

          {/* Bold Tilted Red Stamp */}
          <g transform="translate(520, 210) rotate(-8)">
            <rect x={-260} y={-48} width={520} height={96} rx={14} fill="rgba(255,59,48,0.14)" stroke={COLORS.red} strokeWidth={7} />
            <rect x={-250} y={-38} width={500} height={76} rx={8} fill="none" stroke={COLORS.red} strokeWidth={2.5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.red} letterSpacing="0.06em">
              HEMAT CUMA Rp106rb!
            </text>
          </g>
        </svg>
      </div>

      {/* BOTTOM HOOK BAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.navy,
          borderRadius: 18,
          padding: "22px 32px",
          textAlign: "center",
          boxShadow: "0 8px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
          }}
        >
          HYBRID BUAT KOTA, BUKAN BUAT TOL!
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/**
 * FRAME 1: COVER 2 — JEBAKAN #1 (KENAPA LAPTOP APPLE MIRING 70°?!)
 */
const Poster2Jebakan1: React.FC = () => (
  <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
    <GridBackground xray={false} />
    <div
      style={{
        position: "absolute",
        top: 255,
        bottom: 255,
        left: 58,
        right: 58,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <PosterBrandHeader badge="JEBAKAN #1" dotColor={COLORS.red} />

      {/* HERO HEADLINE */}
      <div style={{ textAlign: "center", width: "100%", marginTop: 10 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          KENAPA LAPTOP APPLE
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: COLORS.yellow,
            border: `4.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: "14px 40px",
            boxShadow: "0 8px 0 #0A2540",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 78,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.02em",
            }}
          >
            MIRING 70°?!
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.red,
            letterSpacing: "0.1em",
          }}
        >
          KASUS: EFEK SENTUHAN • ON PURPOSE
        </div>
      </div>

      {/* CENTER EDITORIAL VISUAL: SPLIT WHITE APPLE STORE vs DARK X-RAY HAND */}
      <div style={{ width: "100%" }}>
        <svg viewBox="0 0 960 560" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          {/* Split Card Container */}
          <clipPath id="splitClip">
            <rect x={8} y={8} width={944} height={544} rx={24} />
          </clipPath>

          <g clipPath="url(#splitClip)">
            {/* Left Half: Clean White Apple Store */}
            <rect x={8} y={8} width={472} height={544} fill={COLORS.white} />
            {/* Right Half: Dark Navy X-RAY Blueprint */}
            <rect x={480} y={8} width={472} height={544} fill={COLORS.xrayBg} />
            {/* X-Ray grid lines on right */}
            {[520, 580, 640, 700, 760, 820, 880].map((gx) => (
              <line key={gx} x1={gx} y1={8} x2={gx} y2={552} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}
            {[80, 140, 200, 260, 320, 380, 440, 500].map((gy) => (
              <line key={gy} x1={480} y1={gy} x2={952} y2={gy} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}

            {/* LEFT ILLUSTRATION: Apple Store Laptop tilted 70° on wooden table */}
            <g transform="translate(200, 395)">
              {/* Pendant Lamp above */}
              <line x1={40} y1={-385} x2={40} y2={-285} stroke={COLORS.ink} strokeWidth={3.5} />
              <path d="M -2 -248 C -2 -278, 18 -290, 40 -290 C 62 -290, 82 -278, 82 -248 Z" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3.5} />
              <ellipse cx={40} cy={-248} rx={42} ry={8} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3} />
              <polygon points="10,-242 70,-242 155,15 -75,15" fill={COLORS.yellow} opacity={0.10} />

              {/* Wooden Table */}
              <rect x={-165} y={14} width={420} height={36} rx={6} fill={COLORS.wood} stroke={COLORS.ink} strokeWidth={3.5} />
              {/* Laptop Base */}
              <path d="M -12 0 L 210 0 L 202 14 L -4 14 Z" fill={COLORS.silver} stroke={COLORS.ink} strokeWidth={3.5} />
              {/* Screen Lid at 70° */}
              <line x1={0} y1={0} x2={74} y2={-202} stroke={COLORS.ink} strokeWidth={16} strokeLinecap="round" />
              <line x1={0} y1={0} x2={74} y2={-202} stroke={COLORS.skyTint} strokeWidth={9} strokeLinecap="round" />
              <circle cx={0} cy={0} r={9} fill={COLORS.navy} />

              {/* 70° Yellow Badge */}
              <rect x={102} y={-142} width={114} height={64} rx={14} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
              <text x={159} y={-98} textAnchor="middle" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.navy}>
                70°
              </text>
            </g>

            {/* RIGHT ILLUSTRATION: X-RAY Protractor + Hand Touching */}
            <g transform="translate(650, 395)">
              {/* Neon Protractor Arc */}
              <path d="M -145 0 A 145 145 0 0 1 180 0" fill="none" stroke={COLORS.xrayCyan} strokeWidth={2.5} opacity={0.65} />
              {/* 105° dashed ideal */}
              <line x1={0} y1={0} x2={-58} y2={-210} stroke={COLORS.xrayGlow} strokeWidth={3} strokeDasharray="8 6" />
              {/* 35° yellow deficit wedge */}
              <path d="M 0 0 L 58 -158 A 168 168 0 0 0 -43 -162 Z" fill={COLORS.yellow} opacity={0.28} />
              {/* Wireframe base */}
              <path d="M -12 0 L 210 0 L 202 16 L -4 16 Z" fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={3} />
              {/* Wireframe lid */}
              <line x1={0} y1={0} x2={74} y2={-202} stroke={COLORS.xrayCyan} strokeWidth={13} strokeLinecap="round" />
              <line x1={0} y1={0} x2={74} y2={-202} stroke={COLORS.white} strokeWidth={3.5} strokeLinecap="round" />
              {/* Illustrated Hand Reaching from Right */}
              <g transform="translate(62, -162)">
                <circle cx={-8} cy={4} r={24} fill={COLORS.green} opacity={0.3} />
                <path d="M 85 -10 L 240 -14 L 240 36 L 85 32 Z" fill="#0D2C4D" stroke={COLORS.xrayGlow} strokeWidth={3} />
                <path
                  d="M 90 -12 C 66 -20, 38 -22, 10 -18 L -14 -8 C -22 -4, -20 8, -8 10 L 24 10 L -2 20 C -12 24, -10 34, 2 34 L 58 32 C 74 32, 84 34, 90 34 Z"
                  fill={COLORS.skin}
                  stroke={COLORS.ink}
                  strokeWidth={3.2}
                />
              </g>
              {/* X-RAY Pill */}
              <rect x={-110} y={-322} width={285} height={50} rx={12} fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={2.5} />
              <text x={32} y={-289} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.xrayCyan}>
                X-RAY • -35° NYAMAN
              </text>
              {/* Ownership bar */}
              <rect x={-130} y={56} width={360} height={32} rx={8} fill="rgba(56,189,248,0.15)" stroke={COLORS.xrayCyan} strokeWidth={2} />
              <rect x={-126} y={60} width={310} height={24} rx={5} fill={COLORS.green} />
              <text x={50} y={114} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.green}>
                RASA PUNYA NAIK ↑
              </text>
            </g>

            {/* Center Split Divider */}
            <line x1={480} y1={8} x2={480} y2={552} stroke={COLORS.yellow} strokeWidth={5} />
          </g>

          {/* Outer Frame Border */}
          <rect x={8} y={8} width={944} height={544} rx={24} fill="none" stroke={COLORS.ink} strokeWidth={4} />
        </svg>

        {/* Tilted Red Rubber Stamp cleanly below split card (zero overlap!) */}
        <div
          style={{
            marginTop: 22,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#FFF5F5",
              border: `5px solid ${COLORS.red}`,
              borderRadius: 16,
              padding: "14px 40px",
              transform: "rotate(-2deg)",
              boxShadow: "0 6px 0 rgba(255,59,48,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.red,
                letterSpacing: "0.08em",
              }}
            >
              TRIK PSIKOLOGI!
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM HOOK BAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.navy,
          borderRadius: 18,
          padding: "22px 32px",
          textAlign: "center",
          boxShadow: "0 8px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
          }}
        >
          TRIK DI BALIK APA YANG LO BELI
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/**
 * FRAME 2: COVER 3 — MENDING MANA #1 (ZENIX HV vs BYD M6 DM — SELISIH Rp177,4JT!)
 */
const Poster3ZenixVsM6: React.FC = () => (
  <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
    <GridBackground xray={false} />
    <div
      style={{
        position: "absolute",
        top: 255,
        bottom: 255,
        left: 58,
        right: 58,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <PosterBrandHeader badge="MENDING MANA #1" dotColor={COLORS.yellow} dotBorder />

      {/* HERO HEADLINE */}
      <div style={{ textAlign: "center", width: "100%", marginTop: 10 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          ZENIX HV vs BYD M6 DM
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: COLORS.yellow,
            border: `4.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: "14px 34px",
            boxShadow: "0 8px 0 #0A2540",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 66,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.02em",
            }}
          >
            SELISIH Rp177,4 JT!
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "0.08em",
          }}
        >
          SAMA-SAMA HYBRID • TIPE TERENDAH
        </div>
      </div>

      {/* CENTER VISUAL: BOTH REAL CAR PHOTOS + PRICE COMPARISON + GREEN STAMP */}
      <div style={{ width: "100%", position: "relative" }}>
        <div style={{ display: "flex", gap: 22, width: "100%" }}>
          {/* Left Car: Zenix G HV */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              border: `4px solid ${COLORS.ink}`,
              borderRadius: 22,
              overflow: "hidden",
              boxShadow: "0 8px 0 rgba(10,37,64,0.12)",
            }}
          >
            <div style={{ height: 290, overflow: "hidden", position: "relative" }}>
              <Img
                src={staticFile("mm1/zenix.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 58%" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  left: 14,
                  backgroundColor: COLORS.navy,
                  color: COLORS.white,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                HEV • 1,6 kWh
              </div>
            </div>
            <div style={{ padding: "18px 16px", textAlign: "center" }}>
              <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: COLORS.navy }}>
                ZENIX G HYBRID
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 800, color: COLORS.red, marginTop: 6 }}>
                Rp475,4 JT
              </div>
            </div>
          </div>

          {/* Right Car: BYD M6 DM Classic */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              border: `4px solid ${COLORS.green}`,
              borderRadius: 22,
              overflow: "hidden",
              boxShadow: "0 8px 0 rgba(0,200,83,0.18)",
            }}
          >
            <div style={{ height: 290, overflow: "hidden", position: "relative" }}>
              <Img
                src={staticFile("mm1/byd_m6_dm.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  backgroundColor: COLORS.green,
                  color: COLORS.white,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                PHEV • 7,4 kWh
              </div>
            </div>
            <div style={{ padding: "18px 16px", textAlign: "center" }}>
              <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: COLORS.navy }}>
                BYD M6 DM CLASSIC
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 800, color: COLORS.green, marginTop: 6 }}>
                Rp298 JT
              </div>
            </div>
          </div>
        </div>

        {/* Center VS Circle */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 145,
            transform: "translate(-50%, -50%)",
            width: 82,
            height: 82,
            borderRadius: "50%",
            backgroundColor: COLORS.yellow,
            border: `4px solid ${COLORS.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 0 rgba(10,37,64,0.22)",
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 32, fontWeight: 800, color: COLORS.navy }}>
            VS
          </span>
        </div>

        {/* Green Verdict Stamp below cars */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#ECFDF5",
              border: `5px solid ${COLORS.green}`,
              borderRadius: 16,
              padding: "16px 36px",
              transform: "rotate(-2deg)",
              boxShadow: "0 6px 0 rgba(0,200,83,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.green,
                letterSpacing: "0.05em",
              }}
            >
              UNTUNG Rp221,4 JT / 5 TAHUN!
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM HOOK BAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.navy,
          borderRadius: 18,
          padding: "22px 32px",
          textAlign: "center",
          boxShadow: "0 8px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
          }}
        >
          DEPOK – THAMRIN 70 KM PP • MENDING MANA?
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/**
 * FRAME 3: COVER 4 — JEBAKAN #2 (HARGA Rp9.900 — KENAPA KERASA JAUH LEBIH MURAH?!)
 */
const Poster4Jebakan2: React.FC = () => (
  <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
    <GridBackground xray={false} />
    <div
      style={{
        position: "absolute",
        top: 255,
        bottom: 255,
        left: 58,
        right: 58,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <PosterBrandHeader badge="JEBAKAN #2" dotColor={COLORS.red} />

      {/* HERO HEADLINE */}
      <div style={{ textAlign: "center", width: "100%", marginTop: 10 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          HARGA Rp9.900
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: COLORS.yellow,
            border: `4.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: "14px 40px",
            boxShadow: "0 8px 0 #0A2540",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 70,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.02em",
            }}
          >
            KERASA MURAH?!
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.red,
            letterSpacing: "0.09em",
          }}
        >
          KASUS: LEFT-DIGIT EFFECT • BEDA Rp100
        </div>
      </div>

      {/* CENTER EDITORIAL VISUAL: SPLIT WHITE PRICE TAG vs X-RAY BRAIN */}
      <div style={{ width: "100%" }}>
        <svg viewBox="0 0 960 560" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          <clipPath id="splitClipJb2">
            <rect x={8} y={8} width={944} height={544} rx={24} />
          </clipPath>

          <g clipPath="url(#splitClipJb2)">
            {/* Left Half: Clean White Price Tag */}
            <rect x={8} y={8} width={472} height={544} fill={COLORS.white} />
            {/* Right Half: Dark Navy X-RAY Brain */}
            <rect x={480} y={8} width={472} height={544} fill={COLORS.xrayBg} />
            {[520, 580, 640, 700, 760, 820, 880].map((gx) => (
              <line key={gx} x1={gx} y1={8} x2={gx} y2={552} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}
            {[80, 140, 200, 260, 320, 380, 440, 500].map((gy) => (
              <line key={gy} x1={480} y1={gy} x2={952} y2={gy} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}

            {/* LEFT ILLUSTRATION: Giant Rp[9].900 vs Rp10.000 */}
            <g transform="translate(244, 275)">
              <rect x={-196} y={-210} width={392} height={240} rx={20} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={4} />
              <rect x={-196} y={-210} width={392} height={52} rx={18} fill={COLORS.navy} />
              <rect x={-196} y={-178} width={392} height={20} fill={COLORS.navy} />
              <text x={0} y={-174} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.yellow}>
                YANG LO LIAT
              </text>
              {/* Huge Yellow 9 */}
              <text x={-144} y={-50} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.muted}>
                Rp
              </text>
              <rect x={-106} y={-136} width={116} height={134} rx={18} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
              <text x={-48} y={-34} textAnchor="middle" fontFamily={FONT_MONO} fontSize={106} fontWeight={800} fill={COLORS.navy}>
                9
              </text>
              <text x={96} y={-50} textAnchor="middle" fontFamily={FONT_MONO} fontSize={54} fontWeight={800} fill={COLORS.muted}>
                .900
              </text>

              {/* vs Rp10.000 below */}
              <rect x={-175} y={66} width={350} height={84} rx={16} fill="#F1F5F9" stroke={COLORS.ink} strokeWidth={3.2} />
              <text x={0} y={118} textAnchor="middle" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.muted}>
                vs Rp10.000
              </text>
              <text x={0} y={200} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red}>
                BEDANYA CUMA 1%!
              </text>
            </g>

            {/* RIGHT ILLUSTRATION: X-RAY BRAIN + 2x BUY BAR */}
            <g transform="translate(716, 275)">
              <rect x={-188} y={-225} width={376} height={50} rx={12} fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={2.5} />
              <text x={0} y={-192} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.xrayCyan}>
                X-RAY • MEMORI OTAK
              </text>

              {/* Glowing Brain Icon */}
              <g transform="translate(0, -70)">
                <circle cx={0} cy={0} r={76} fill="rgba(56,189,248,0.12)" stroke={COLORS.xrayCyan} strokeWidth={2.5} strokeDasharray="7 5" />
                <path
                  d="M -3 -44 C -38 -48, -58 -22, -52 6 C -60 26, -42 48, -12 44 L -3 44 Z"
                  fill="rgba(255,214,0,0.22)"
                  stroke={COLORS.yellow}
                  strokeWidth={3.2}
                />
                <path
                  d="M 3 -44 C 38 -48, 58 -22, 52 6 C 60 26, 42 48, 12 44 L 3 44 Z"
                  fill="rgba(56,189,248,0.18)"
                  stroke={COLORS.xrayCyan}
                  strokeWidth={3.2}
                />
                <text x={0} y={12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.yellow}>
                  9!
                </text>
              </g>

              {/* 9 RIBUAN Pill */}
              <rect x={-165} y={34} width={330} height={68} rx={14} fill={COLORS.yellow} stroke={COLORS.white} strokeWidth={3} />
              <text x={0} y={78} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.navy}>
                KERASA 9 RIBUAN!
              </text>

              {/* 2x Pembeli Bar */}
              <rect x={-175} y={136} width={350} height={36} rx={10} fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={2} />
              <rect x={-171} y={140} width={310} height={28} rx={7} fill={COLORS.green} />
              <text x={0} y={208} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.green}>
                BELI 2× LEBIH BANYAK ↑
              </text>
            </g>

            {/* Center Split Divider */}
            <line x1={480} y1={8} x2={480} y2={552} stroke={COLORS.yellow} strokeWidth={5} />
          </g>

          <rect x={8} y={8} width={944} height={544} rx={24} fill="none" stroke={COLORS.ink} strokeWidth={4} />
        </svg>

        {/* Tilted Red Rubber Stamp cleanly below split card */}
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              backgroundColor: "#FFF5F5",
              border: `5px solid ${COLORS.red}`,
              borderRadius: 16,
              padding: "14px 40px",
              transform: "rotate(-2deg)",
              boxShadow: "0 6px 0 rgba(255,59,48,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.red,
                letterSpacing: "0.08em",
              }}
            >
              SELISIH CUMA 1%!
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM HOOK BAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.navy,
          borderRadius: 18,
          padding: "22px 32px",
          textAlign: "center",
          boxShadow: "0 8px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
          }}
        >
          TRIK DI BALIK APA YANG LO BELI
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/**
 * FRAME 4: COVER 5 — MENDING MANA #3 (CAS RUMAH vs SPKLU — Rp1.274/KM LEBIH MAHAL DARI HYBRID?!)
 */
const Poster5MendingMana3: React.FC = () => (
  <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
    <GridBackground xray={false} />
    <div
      style={{
        position: "absolute",
        top: 255,
        bottom: 255,
        left: 58,
        right: 58,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <PosterBrandHeader badge="MENDING MANA #3" dotColor={COLORS.yellow} dotBorder />

      {/* HERO HEADLINE */}
      <div style={{ textAlign: "center", width: "100%", marginTop: 10 }}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          CAS RUMAH vs SPKLU
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            backgroundColor: COLORS.yellow,
            border: `4.5px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: "14px 38px",
            boxShadow: "0 8px 0 #0A2540",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 70,
              fontWeight: 800,
              color: COLORS.red,
              letterSpacing: "-0.02em",
            }}
          >
            Rp1.274 / KM?!
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_MONO,
            fontSize: 27,
            fontWeight: 800,
            color: COLORS.navy,
            letterSpacing: "0.07em",
          }}
        >
          LEBIH MAHAL DARI HYBRID (Rp760/KM)!
        </div>
      </div>

      {/* CENTER VISUAL: SPLIT WHITE BAR DUEL vs X-RAY RECEIPT FEE */}
      <div style={{ width: "100%" }}>
        <svg viewBox="0 0 960 560" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          <clipPath id="splitClipMm3">
            <rect x={8} y={8} width={944} height={544} rx={24} />
          </clipPath>

          <g clipPath="url(#splitClipMm3)">
            {/* Left Half: Clean White Bar Chart Duel */}
            <rect x={8} y={8} width={472} height={544} fill={COLORS.white} />
            {/* Right Half: Deep Navy X-RAY SPKLU Fee Breakdown */}
            <rect x={480} y={8} width={472} height={544} fill={COLORS.xrayBg} />
            {[520, 580, 640, 700, 760, 820, 880].map((gx) => (
              <line key={gx} x1={gx} y1={8} x2={gx} y2={552} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}
            {[80, 140, 200, 260, 320, 380, 440, 500].map((gy) => (
              <line key={gy} x1={480} y1={gy} x2={952} y2={gy} stroke={COLORS.xrayGrid} strokeWidth={1.5} />
            ))}

            {/* LEFT: 3-BAR COST PER KM COMPARISON */}
            <g transform="translate(244, 430)">
              <rect x={-196} y={-392} width={392} height={48} rx={12} fill={COLORS.navy} />
              <text x={0} y={-360} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.yellow}>
                ADU BIAYA PER KM (10 kWh)
              </text>

              {/* Baseline */}
              <line x1={-195} y1={0} x2={195} y2={0} stroke={COLORS.ink} strokeWidth={4} />

              {/* Bar 1: SPKLU 10kWh */}
              <rect x={-166} y={-260} width={96} height={260} rx={10} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={3.5} />
              <text x={-118} y={-274} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.red}>
                Rp1.274
              </text>
              <text x={-118} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.red}>
                SPKLU
              </text>
              <text x={-118} y={56} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill={COLORS.muted}>
                10 kWh
              </text>

              {/* Bar 2: Hybrid */}
              <rect x={-48} y={-156} width={96} height={156} rx={10} fill={COLORS.navy} stroke={COLORS.ink} strokeWidth={3.5} />
              <text x={0} y={-170} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.navy}>
                Rp760
              </text>
              <text x={0} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.navy}>
                HYBRID
              </text>
              <text x={0} y={56} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill={COLORS.muted}>
                Bensin
              </text>

              {/* Bar 3: Cas Rumah */}
              <rect x={70} y={-60} width={96} height={60} rx={10} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={3.5} />
              <text x={118} y={-74} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.green}>
                Rp265
              </text>
              <text x={118} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.green}>
                RUMAH
              </text>
              <text x={118} y={56} textAnchor="middle" fontFamily={FONT_MONO} fontSize={16} fontWeight={700} fill={COLORS.muted}>
                PLN
              </text>
            </g>

            {/* RIGHT: X-RAY SPKLU ULTRA FAST RECEIPT */}
            <g transform="translate(716, 280)">
              <rect x={-188} y={-230} width={376} height={48} rx={12} fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={2.5} />
              <text x={0} y={-198} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.xrayCyan}>
                X-RAY • STRUK SPKLU
              </text>

              {/* SPKLU Mini Tower + Plugged-In X-RAY EV Car */}
              <g transform="translate(0, -104)">
                <EditorialEvCar x={-64} y={14} scale={0.86} flipX xray accentColor={COLORS.yellow} badge="bolt" />
                <path d="M 88 2 C 62 32, 42 36, 26 16" fill="none" stroke={COLORS.red} strokeWidth={5.5} strokeLinecap="round" />
                <g transform="translate(124, -4)">
                  <rect x={-36} y={-44} width={72} height={96} rx={12} fill="rgba(56,189,248,0.16)" stroke={COLORS.xrayCyan} strokeWidth={3} />
                  <polygon points="3,-22 -12,4 -1,4 -6,24 14,-4 1,-4" fill={COLORS.yellow} />
                </g>
              </g>

              {/* Hidden Fee Alert Box */}
              <rect x={-184} y={-6} width={368} height={112} rx={16} fill="rgba(255,59,48,0.20)" stroke={COLORS.red} strokeWidth={3.5} />
              <text x={0} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.yellow}>
                BIAYA LAYANAN (&gt;50 kW)
              </text>
              <text x={0} y={84} textAnchor="middle" fontFamily={FONT_MONO} fontSize={44} fontWeight={800} fill={COLORS.white}>
                +Rp57.000
              </text>

              {/* 5x Note */}
              <rect x={-184} y={132} width={368} height={74} rx={14} fill={COLORS.yellow} />
              <text x={0} y={166} textAnchor="middle" fontFamily={FONT_MONO} fontSize={21} fontWeight={800} fill={COLORS.navy}>
                CAS RUMAH HAMPIR
              </text>
              <text x={0} y={194} textAnchor="middle" fontFamily={FONT_MONO} fontSize={25} fontWeight={800} fill={COLORS.red}>
                5× LEBIH MURAH!
              </text>
            </g>

            {/* Center Split Divider */}
            <line x1={480} y1={8} x2={480} y2={552} stroke={COLORS.yellow} strokeWidth={5} />
          </g>

          <rect x={8} y={8} width={944} height={544} rx={24} fill="none" stroke={COLORS.ink} strokeWidth={4} />
        </svg>

        {/* Tilted Red Rubber Stamp cleanly below card */}
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              backgroundColor: "#FFF5F5",
              border: `5px solid ${COLORS.red}`,
              borderRadius: 16,
              padding: "14px 36px",
              transform: "rotate(-2deg)",
              boxShadow: "0 6px 0 rgba(255,59,48,0.16)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 33,
                fontWeight: 800,
                color: COLORS.red,
                letterSpacing: "0.06em",
              }}
            >
              BIAYA LAYANAN Rp57rb / SESI!
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM HOOK BAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.navy,
          borderRadius: 18,
          padding: "22px 32px",
          textAlign: "center",
          boxShadow: "0 8px 0 #051629",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
          }}
        >
          HITUNG DULU SEBELUM BELI • EV WAJIB TAU!
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

export const CoverPosters: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame === 0) return <Poster1Rocky />;
  if (frame === 1) return <Poster2Jebakan1 />;
  if (frame === 2) return <Poster3ZenixVsM6 />;
  if (frame === 3) return <Poster4Jebakan2 />;
  return <Poster5MendingMana3 />;
};
