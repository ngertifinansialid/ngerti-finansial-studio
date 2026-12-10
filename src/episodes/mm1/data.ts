import { SubtitleCue } from "../../shared/theme";

export const MM1_TOTAL_FRAMES = 2880; // 96.0s @ 30fps

export const MM1_SCENES = {
  s1:    { start: 0,    end: 260  }, // Hook: Jabodetabek Depok -> Thamrin + 2 MPV
  s2:    { start: 260,  end: 600  }, // Harga Beli: 475,4jt vs 298jt (selisih 177,4jt)
  s3:    { start: 600,  end: 962  }, // [X-RAY] Skema Hybrid 1,6 kWh vs 7,4 kWh EV 40km
  s4:    { start: 962,  end: 2050 }, // Kalkulator Harian Macet 70km
  s5a:   { start: 2050, end: 2368 }, // Tol + Jebakan (3 Stempel Merah)
  s5b:   { start: 2368, end: 2790 }, // Total Untung 221,4jt / 5 Tahun & Verdict
  outro: { start: 2790, end: 2880 }, // Outro Mending Mana #1 (3.0s)
} as const;

// Frame-accurate keyword-highlighted subtitles synced to public/mm1/audio_mixed.wav
export const MM1_SUBS: SubtitleCue[] = [
  // Scene 1
  { start: 2,    end: 78,   text: "Innova Zenix Hybrid lawan {{BYD M6 DM}}" },
  { start: 78,   end: 155,  text: "sama-sama Hybrid, sama-sama {{tipe terendah}}." },
  { start: 157,  end: 220,  text: "{{70 KM}} pulang pergi, Depok ke Thamrin." },
  { start: 220,  end: 258,  text: "{{Mending mana?}}" },

  // Scene 2
  { start: 262,  end: 368,  text: "Zenix G Hybrid harganya [[Rp475,4 juta]]." },
  { start: 371,  end: 473,  text: "M6 DM Classic Standard cuma <<Rp298 juta>>." },
  { start: 476,  end: 549,  text: "Selisihnya {{Rp177,4 juta}}!" },
  { start: 552,  end: 598,  text: "M6 udah <<menang telak>> di depan." },

  // Scene 3 [X-RAY]
  { start: 604,  end: 628,  text: "Bedanya di mana?" },
  { start: 629,  end: 731,  text: "Zenix Hybrid biasa, baterai kecil, [[nggak bisa dicas]]." },
  { start: 734,  end: 825,  text: "M6 DM itu {{Plug-in Hybrid}}, baterai <<7,4 kWh>>." },
  { start: 825,  end: 959,  text: "Bisa dicas, jalan listrik murni <<40 kilometer>>." },

  // Scene 4 (Kalkulator Macet 70km)
  { start: 965,  end: 1048, text: "Hitungan rute macet {{70 KM}}:" },
  { start: 1051, end: 1125, text: "Zenix butuh [[4,37 liter]] bensin," },
  { start: 1125, end: 1208, text: "total [[Rp69.781]] per hari." },
  { start: 1211, end: 1310, text: "M6 DM rajin cas: {{35 KM}} pertama pakai listrik," },
  { start: 1310, end: 1403, text: "cuma <<Rp11.044>>." },
  { start: 1406, end: 1480, text: "{{35 KM}} sisanya pakai bensin," },
  { start: 1480, end: 1540, text: "Rp25.375." },
  { start: 1543, end: 1645, text: "Total cuma <<Rp36.418>> per hari." },
  { start: 1645, end: 1762, text: "Hemat <<Rp33.363>> SEHARI!" },
  { start: 1765, end: 1850, text: "Kalaupun lo males ngecas, M6 DM <<tetep menang>>!" },
  { start: 1850, end: 1965, text: "Cuma {{Rp55.825}}, hemat <<Rp13.956>> per hari." },
  { start: 1965, end: 2046, text: "Karena mesinnya lebih irit." },

  // Scene 5A (Jebakan + Tol)
  { start: 2053, end: 2115, text: "Tapi ada [[jebakannya]]." },
  { start: 2115, end: 2201, text: "EV cuma {{40 KM}}, nggak bisa full listrik PP." },
  { start: 2203, end: 2270, text: "[[Tanpa DC fast charging]], cuma cas rumah." },
  { start: 2272, end: 2364, text: "Fitur dipangkas: [[jok fabric]], [[tanpa ADAS]]." },

  // Scene 5B (Total Untung & Verdict)
  { start: 2369, end: 2470, text: "Cari irit & bisa cas rumah? {{M6 DM menang telak}}!" },
  { start: 2470, end: 2600, text: "Total untung <<Rp221,4 JUTA>> dalam 5 tahun!" },
  { start: 2603, end: 2697, text: "Cari fitur lengkap & anti ribet? {{Zenix}} yang menang." },
  { start: 2701, end: 2788, text: "Kalau lo, tim mana? {{Komen, mending mana?}}" },
];
