import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../shared/theme";
import { RedStampSvg } from "../../shared/EditorialElements";
import { EditorialEvCar } from "./CarIllustrations";

/**
 * SCENE 1: HOOK HEAD-TO-HEAD — CAS DI RUMAH vs CAS DI SPKLU (> HYBRID?!)
 * Local frames: 0..196
 */
export const Scene1HookDuel: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const headlinePop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });
  const leftCard = spring({ frame: Math.max(0, localFrame - 12), fps, config: { damping: 14, stiffness: 170 } });
  const rightCard = spring({ frame: Math.max(0, localFrame - 24), fps, config: { damping: 14, stiffness: 170 } });
  const vsPop = spring({ frame: Math.max(0, localFrame - 34), fps, config: { damping: 11, stiffness: 220 } });
  const bottomPop = spring({ frame: Math.max(0, localFrame - 110), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP SHOCKING HEADLINE (y = 285..480) */}
      <g transform={`translate(540, 385) scale(${interpolate(headlinePop, [0, 1], [0.9, 1])})`} opacity={headlinePop}>
        <text
          x={0}
          y={-52}
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontSize={44}
          fontWeight={800}
          fill={COLORS.navy}
          letterSpacing="-0.02em"
        >
          CAS MOBIL LISTRIK DI SPKLU
        </text>
        <rect x={-452} y={-24} width={904} height={96} rx={18} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
        <text
          x={0}
          y={38}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={40}
          fontWeight={800}
          fill={COLORS.red}
          letterSpacing="0.02em"
        >
          BISA LEBIH MAHAL DARI HYBRID?!
        </text>
      </g>

      {/* CENTER HEAD-TO-HEAD CARDS (y = 530..1260) */}
      {/* LEFT CARD: CAS DI RUMAH */}
      <g
        transform={`translate(${interpolate(leftCard, [0, 1], [230, 292])}, 905)`}
        opacity={leftCard}
      >
        <rect x={-214} y={-340} width={428} height={680} rx={24} fill={COLORS.white} stroke={COLORS.green} strokeWidth={4.5} />
        <rect x={-214} y={-340} width={428} height={68} rx={20} fill={COLORS.green} />
        <rect x={-214} y={-298} width={428} height={26} fill={COLORS.green} />
        <text x={0} y={-296} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
          CAS DI RUMAH
        </text>

        {/* Flat Editorial House Wallbox + Plugged-In EV Car Illustration */}
        <g transform="translate(0, -68)">
          {/* Mini House + Wallbox on Left */}
          <g transform="translate(-105, -24) scale(0.76)">
            <polygon points="-92,-38 0,-116 92,-38" fill={COLORS.skyTint} stroke={COLORS.ink} strokeWidth={4.5} strokeLinejoin="round" />
            <rect x={-76} y={-38} width={152} height={138} rx={6} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={4.5} />
            <rect x={-34} y={-6} width={68} height={86} rx={12} fill={COLORS.white} stroke={COLORS.green} strokeWidth={4} />
            <polygon points="3,18 -10,40 0,40 -5,58 12,35 2,35" fill={COLORS.green} stroke={COLORS.ink} strokeWidth={2} />
          </g>
          {/* Green Charging Cable from Wallbox -> EV Car */}
          <path d="M -78 24 C -46 58, -28 58, -12 30" fill="none" stroke={COLORS.green} strokeWidth={5.5} strokeLinecap="round" />
          {/* Sleek EV Car parked on Right */}
          <EditorialEvCar x={72} y={42} scale={1.06} bodyColor={COLORS.white} accentColor={COLORS.green} badge="bolt" />
        </g>

        {/* Bottom specs strip */}
        <rect x={-176} y={132} width={352} height={80} rx={14} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3} />
        <text x={0} y={168} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.muted}>
          PLN RUMAH (R1/R2)
        </text>
        <text x={0} y={200} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.green}>
          Rp1.700 / kWh
        </text>
        <text x={0} y={272} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.navy}>
          BIAYA LAYANAN: Rp0
        </text>
      </g>

      {/* RIGHT CARD: CAS DI SPKLU */}
      <g
        transform={`translate(${interpolate(rightCard, [0, 1], [850, 788])}, 905)`}
        opacity={rightCard}
      >
        <rect x={-214} y={-340} width={428} height={680} rx={24} fill={COLORS.white} stroke={COLORS.red} strokeWidth={4.5} />
        <rect x={-214} y={-340} width={428} height={68} rx={20} fill={COLORS.red} />
        <rect x={-214} y={-298} width={428} height={26} fill={COLORS.red} />
        <text x={0} y={-296} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white}>
          SPKLU ULTRA FAST
        </text>

        {/* Flat Editorial SPKLU Ultra Fast Pillar + Plugged-In EV Car Illustration */}
        <g transform="translate(0, -68)">
          {/* SPKLU Pillar on Right */}
          <g transform="translate(112, -16) scale(0.76)">
            <rect x={-72} y={96} width={144} height={18} rx={5} fill={COLORS.navy} />
            <rect x={-56} y={-114} width={112} height={210} rx={16} fill={COLORS.navy} stroke={COLORS.ink} strokeWidth={4.5} />
            <rect x={-56} y={-114} width={112} height={32} rx={12} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
            <text x={0} y={-92} textAnchor="middle" fontFamily={FONT_MONO} fontSize={15} fontWeight={800} fill={COLORS.navy}>
              &gt;50 kW
            </text>
            <rect x={-38} y={-64} width={76} height={60} rx={8} fill="#06182C" stroke={COLORS.xrayCyan} strokeWidth={3} />
            <polygon points="3,-52 -12,-30 0,-30 -5,-12 14,-36 2,-36" fill={COLORS.yellow} />
          </g>
          {/* Heavy Red DC Cable from SPKLU -> EV Car */}
          <path d="M 70 8 C 46 46, 28 52, 16 32" fill="none" stroke={COLORS.red} strokeWidth={6.5} strokeLinecap="round" />
          {/* Sleek EV Car parked on Left (facing left) */}
          <EditorialEvCar x={-68} y={42} scale={1.06} flipX bodyColor={COLORS.silver} accentColor={COLORS.red} badge="bolt" />
        </g>

        {/* Bottom specs strip */}
        <rect x={-176} y={132} width={352} height={80} rx={14} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3} />
        <text x={0} y={168} textAnchor="middle" fontFamily={FONT_MONO} fontSize={20} fontWeight={800} fill={COLORS.muted}>
          TARIF SPKLU PLN
        </text>
        <text x={0} y={200} textAnchor="middle" fontFamily={FONT_MONO} fontSize={30} fontWeight={800} fill={COLORS.red}>
          Rp2.466 / kWh
        </text>
        <text x={0} y={272} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red}>
          + BIAYA LAYANAN?!
        </text>
      </g>

      {/* CENTER VS BADGE */}
      <g transform={`translate(540, 880) scale(${vsPop})`}>
        <circle cx={0} cy={0} r={54} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={5} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT_MONO} fontSize={38} fontWeight={800} fill={COLORS.navy}>
          VS
        </text>
      </g>

      {/* BOTTOM TEASER BANNER (y = 1365..1480) */}
      <g transform={`translate(540, 1410) scale(${interpolate(bottomPop, [0, 1], [0.88, 1])})`} opacity={bottomPop}>
        <rect x={-452} y={-50} width={904} height={100} rx={18} fill={COLORS.navy} />
        <text
          x={0}
          y={12}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={31}
          fontWeight={800}
          fill={COLORS.yellow}
          letterSpacing="0.05em"
        >
          YUK HITUNG ANGKA NYATANYA! →
        </text>
      </g>
    </svg>
  );
};

/**
 * SCENE 2: TARIF DASAR vs JEBAKAN BIAYA LAYANAN Rp57.000 / SESI
 * Local frames: 0..486 (global 196..682)
 */
export const Scene2TariffTrap: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const homePop = spring({ frame: Math.max(0, localFrame - 6), fps, config: { damping: 14, stiffness: 180 } });
  const spkluPop = spring({ frame: Math.max(0, localFrame - 126), fps, config: { damping: 14, stiffness: 180 } });
  const trapCardPop = spring({ frame: Math.max(0, localFrame - 242), fps, config: { damping: 12, stiffness: 200 } });
  const flatNotePop = spring({ frame: Math.max(0, localFrame - 396), fps, config: { damping: 14, stiffness: 180 } });

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* TOP: BASE ELECTRICITY TARIFF COMPARISON (y = 290..725) */}
      {/* LEFT: RUMAH */}
      <g transform={`translate(292, 505) scale(${interpolate(homePop, [0, 1], [0.9, 1])})`} opacity={homePop}>
        <rect x={-216} y={-200} width={432} height={400} rx={22} fill={COLORS.white} stroke={COLORS.green} strokeWidth={4.5} />
        <rect x={-216} y={-200} width={432} height={60} rx={20} fill={COLORS.green} />
        <rect x={-216} y={-162} width={432} height={22} fill={COLORS.green} />
        <text x={0} y={-161} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.white}>
          CAS DI RUMAH
        </text>
        <text x={0} y={-88} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.muted}>
          TARIF LISTRIK PLN
        </text>
        <text x={0} y={-16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={62} fontWeight={800} fill={COLORS.navy}>
          Rp1.700
        </text>
        <text x={0} y={26} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={700} fill={COLORS.muted}>
          per kWh
        </text>
        <rect x={-178} y={66} width={356} height={68} rx={14} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3} />
        <text x={0} y={109} textAnchor="middle" fontFamily={FONT_MONO} fontSize={25} fontWeight={800} fill={COLORS.green}>
          BIAYA TAMBAHAN: Rp0
        </text>
        <text x={0} y={172} textAnchor="middle" fontFamily={FONT_SANS} fontSize={19} fontWeight={700} fill={COLORS.muted}>
          (Malam 22–05 diskon 30%!)
        </text>
      </g>

      {/* RIGHT: SPKLU */}
      <g transform={`translate(788, 505) scale(${interpolate(spkluPop, [0, 1], [0.9, 1])})`} opacity={spkluPop}>
        <rect x={-216} y={-200} width={432} height={400} rx={22} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <rect x={-216} y={-200} width={432} height={60} rx={20} fill={COLORS.navy} />
        <rect x={-216} y={-162} width={432} height={22} fill={COLORS.navy} />
        <text x={0} y={-161} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.yellow}>
          SPKLU ULTRA FAST
        </text>
        <text x={0} y={-88} textAnchor="middle" fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.muted}>
          TARIF LISTRIK SPKLU
        </text>
        <text x={0} y={-16} textAnchor="middle" fontFamily={FONT_MONO} fontSize={62} fontWeight={800} fill={COLORS.navy}>
          Rp2.466
        </text>
        <text x={0} y={26} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={700} fill={COLORS.muted}>
          per kWh
        </text>
        <rect x={-178} y={66} width={356} height={68} rx={14} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={3} />
        <text x={0} y={109} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.red}>
          + BIAYA LAYANAN!
        </text>
        <text x={0} y={172} textAnchor="middle" fontFamily={FONT_SANS} fontSize={19} fontWeight={700} fill={COLORS.muted}>
          (Kategori &gt;50 kW)
        </text>
      </g>

      {/* BOTTOM: HUGE JEBAKAN REVEAL CARD — BIAYA LAYANAN Rp57.000 / SESI (y = 765..1480) */}
      <g
        transform={`translate(540, 1085) scale(${interpolate(trapCardPop, [0, 1], [0.86, 1])})`}
        opacity={trapCardPop}
      >
        <rect x={-462} y={-295} width={924} height={580} rx={26} fill={COLORS.white} stroke={COLORS.red} strokeWidth={5} />
        <rect x={-462} y={-295} width={924} height={68} rx={22} fill={COLORS.red} />
        <rect x={-462} y={-252} width={924} height={26} fill={COLORS.red} />
        <text x={0} y={-251} textAnchor="middle" fontFamily={FONT_MONO} fontSize={26} fontWeight={800} fill={COLORS.white} letterSpacing="0.1em">
          JEBAKAN BIAYA TERSEMBUNYI • ESDM
        </text>

        <text x={0} y={-158} textAnchor="middle" fontFamily={FONT_SANS} fontSize={34} fontWeight={800} fill={COLORS.navy}>
          BIAYA LAYANAN ULTRA FAST (&gt;50 kW)
        </text>

        {/* Giant Highlighted Fee Box */}
        <rect x={-390} y={-120} width={780} height={170} rx={20} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
        <text x={0} y={-12} textAnchor="middle" fontFamily={FONT_MONO} fontSize={92} fontWeight={800} fill={COLORS.red}>
          Rp57.000
        </text>
        <text x={0} y={32} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.navy} letterSpacing="0.1em">
          FLAT PER SESI COLOK!
        </text>

        {/* Flat fee explanation strip */}
        <g transform="translate(0, 132)" opacity={flatNotePop}>
          <rect x={-390} y={-44} width={780} height={116} rx={16} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3} />
          <text x={0} y={2} textAnchor="middle" fontFamily={FONT_SANS} fontSize={29} fontWeight={800} fill={COLORS.navy}>
            Mau cas 10 kWh atau 50 kWh...
          </text>
          <text x={0} y={44} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.red}>
            TETEP KENA Rp57.000 SEKALI COLOK!
          </text>
        </g>
      </g>

      {/* RED STAMP SLAMMING CLEANLY AT BOTTOM (zero overlap!) */}
      <RedStampSvg
        x={540}
        y={1455}
        text="FLAT +Rp57.000 / SESI!"
        startFrame={326}
        localFrame={localFrame}
        rotate={-4}
        width={780}
        fontSize={44}
      />
    </svg>
  );
};

/**
 * SCENE 3: [X-RAY] KALKULATOR NGECAS NANGGUNG 10 kWh (~64 KM) -> Rp1.274 / KM!
 * Local frames: 0..472 (global 682..1154)
 */
export const Scene3XrayCalc10kWh: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const battPop = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 160 } });
  const row1Pop = spring({ frame: Math.max(0, localFrame - 140), fps, config: { damping: 14, stiffness: 200 } });
  const row2Pop = spring({ frame: Math.max(0, localFrame - 214), fps, config: { damping: 14, stiffness: 200 } });
  const totalPop = spring({ frame: Math.max(0, localFrame - 275), fps, config: { damping: 13, stiffness: 210 } });
  const boomPop = spring({ frame: Math.max(0, localFrame - 374), fps, config: { damping: 10, stiffness: 240 } });

  const fillW = interpolate(battPop, [0, 1], [0, 128]); // 10 kWh = tiny 20% slice of 50 kWh battery!

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* 1. X-RAY EV BATTERY: NGECAS NANGGUNG 10 kWh (~64 KM) (y = 285..535) */}
      <g transform={`translate(540, 410) scale(${interpolate(battPop, [0, 1], [0.94, 1])})`} opacity={battPop}>
        <rect
          x={-462}
          y={-122}
          width={924}
          height={236}
          rx={24}
          fill="rgba(14,51,88,0.55)"
          stroke={COLORS.xrayCyan}
          strokeWidth={3}
        />
        <text x={-420} y={-72} fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.xrayGlow} letterSpacing="0.08em">
          SKENARIO: NGECAS NANGGUNG DI SPKLU
        </text>
        <text x={420} y={-72} textAnchor="end" fontFamily={FONT_MONO} fontSize={22} fontWeight={800} fill={COLORS.yellow}>
          6,4 km / kWh
        </text>

        {/* Battery Frame (compact so X-RAY EV Car sits cleanly beside it!) */}
        <rect x={-420} y={-44} width={455} height={84} rx={14} fill="#04111F" stroke={COLORS.xrayCyan} strokeWidth={3.5} />
        <rect x={35} y={-20} width={16} height={36} rx={4} fill={COLORS.xrayCyan} />
        {/* 10 kWh Fill Segment */}
        <rect x={-412} y={-36} width={fillW} height={68} rx={10} fill={COLORS.yellow} />
        <text x={-412 + fillW + 20} y={10} fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.yellow}>
          10 kWh
        </text>

        {/* X-RAY Wireframe EV Car + Range Readout on Right */}
        <EditorialEvCar x={198} y={-2} scale={0.78} xray accentColor={COLORS.yellow} badge="bolt" />
        <text x={365} y={-4} textAnchor="middle" fontFamily={FONT_MONO} fontSize={36} fontWeight={800} fill={COLORS.white}>
          ≈64 KM
        </text>
        <text x={365} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={18} fontWeight={700} fill={COLORS.xrayGlow}>
          JARAK
        </text>
        <text x={0} y={88} textAnchor="middle" fontFamily={FONT_SANS} fontSize={22} fontWeight={700} fill={COLORS.xrayGlow}>
          (Ngecas bentar sambil ngopi / kepepet di mall)
        </text>
      </g>

      {/* 2. X-RAY CALCULATOR BREAKDOWN (y = 560..1130) */}
      <g transform="translate(540, 845)">
        <rect
          x={-462}
          y={-278}
          width={924}
          height={546}
          rx={26}
          fill="#0B2440"
          stroke={COLORS.xrayCyan}
          strokeWidth={3.8}
        />
        <rect x={-462} y={-278} width={924} height={58} rx={22} fill={COLORS.xrayCyan} />
        <rect x={-462} y={-242} width={924} height={22} fill={COLORS.xrayCyan} />
        <text x={0} y={-240} textAnchor="middle" fontFamily={FONT_MONO} fontSize={23} fontWeight={800} fill={COLORS.navy} letterSpacing="0.14em">
          KALKULATOR STRUK SPKLU • X-RAY
        </text>

        {/* LCD Inner Box */}
        <rect x={-420} y={-196} width={840} height={436} rx={18} fill="#04111F" stroke={COLORS.xrayGlow} strokeWidth={2.5} />

        {/* Row 1: Listrik 10 kWh */}
        <g transform="translate(0, -124)" opacity={row1Pop}>
          <text x={-382} y={0} fontFamily={FONT_MONO} fontSize={28} fontWeight={700} fill={COLORS.xrayGlow}>
            Listrik 10 kWh × Rp2.466
          </text>
          <text x={382} y={4} textAnchor="end" fontFamily={FONT_MONO} fontSize={40} fontWeight={800} fill={COLORS.white}>
            Rp24.660
          </text>
          <line x1={-382} y1={34} x2={382} y2={34} stroke="rgba(56,189,248,0.25)" strokeWidth={2} strokeDasharray="8 6" />
        </g>

        {/* Row 2: Biaya Layanan Rp57.000 */}
        <g transform="translate(0, -18)" opacity={row2Pop}>
          <text x={-382} y={0} fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.yellow}>
            Biaya Layanan Ultra Fast
          </text>
          <text x={382} y={4} textAnchor="end" fontFamily={FONT_MONO} fontSize={42} fontWeight={800} fill={COLORS.red}>
            +Rp57.000
          </text>
          <line x1={-382} y1={38} x2={382} y2={38} stroke={COLORS.xrayCyan} strokeWidth={3} />
        </g>

        {/* Row 3: Total Bayar Rp81.660 */}
        <g transform={`translate(0, 126) scale(${interpolate(totalPop, [0, 1], [0.9, 1])})`} opacity={totalPop}>
          <rect x={-382} y={-68} width={764} height={138} rx={16} fill="rgba(56,189,248,0.14)" stroke={COLORS.xrayCyan} strokeWidth={3} />
          <text x={-346} y={-10} fontFamily={FONT_MONO} fontSize={24} fontWeight={800} fill={COLORS.xrayGlow}>
            TOTAL BAYAR (64 KM):
          </text>
          <text x={-346} y={36} fontFamily={FONT_MONO} fontSize={22} fontWeight={700} fill={COLORS.yellow}>
            (70% biaya cuma fee layanan!)
          </text>
          <text x={346} y={24} textAnchor="end" fontFamily={FONT_MONO} fontSize={62} fontWeight={800} fill={COLORS.white}>
            Rp81.660
          </text>
        </g>
      </g>

      {/* 3. SHOCK RESULT SMASH: Rp1.274 / KM!! (y = 1175..1540) */}
      <g
        transform={`translate(540, 1345) scale(${interpolate(boomPop, [0, 1], [1.45, 1])})`}
        opacity={boomPop}
      >
        <rect x={-462} y={-152} width={924} height={304} rx={26} fill={COLORS.red} stroke={COLORS.yellow} strokeWidth={6} />
        <text x={0} y={-88} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.yellow} letterSpacing="0.1em">
          Rp81.660 ÷ 64 KM =
        </text>
        <text x={0} y={28} textAnchor="middle" fontFamily={FONT_MONO} fontSize={106} fontWeight={800} fill={COLORS.white}>
          Rp1.274/km
        </text>
        <rect x={-340} y={64} width={680} height={58} rx={14} fill={COLORS.yellow} />
        <text x={0} y={103} textAnchor="middle" fontFamily={FONT_MONO} fontSize={28} fontWeight={800} fill={COLORS.navy} letterSpacing="0.06em">
          LEBIH MAHAL DARI MOBIL HYBRID!
        </text>
      </g>
    </svg>
  );
};
