import { SubtitleCue } from "../../shared/theme";

export const MM3_TOTAL_FRAMES = 1813; // 60.43s @ 30fps

export const MM3_SCENES = {
  s1:    { start: 0,    end: 196  }, // Hook Head-to-Head: Cas Rumah vs SPKLU (> Hybrid?!)
  s2:    { start: 196,  end: 682  }, // Tarif Dasar PLN vs SPKLU + Biaya Layanan Rp57.000/sesi
  s3:    { start: 682,  end: 1154 }, // [X-RAY] Kalkulator Ngecas Nanggung 10 kWh -> Rp1.274/km!
  s4a:   { start: 1154, end: 1350 }, // Duel Bar Chart: SPKLU Rp1.274 vs Hybrid Rp760 vs Rumah Rp265
  s4b:   { start: 1350, end: 1528 }, // Simulasi Isi Penuh 50 kWh -> Rp563/km
  s5:    { start: 1528, end: 1660 }, // Verdict: Harian Rumah vs Luar Kota SPKLU
  outro: { start: 1660, end: 1813 }, // Outro MENDING MANA #3 (5.1s incl. CTA VO)
} as const;

// Frame-accurate keyword-highlighted subtitles synced to public/mm3/audio_mixed.wav
export const MM3_SUBS: SubtitleCue[] = [
  // Scene 1: Hook
  { start: 2,    end: 60,   text: "Cas mobil listrik di {{SPKLU}}," },
  { start: 60,   end: 112,  text: "bisa [[lebih mahal]] dari mobil Hybrid?!" },
  { start: 114,  end: 152,  text: "Banyak yang nggak percaya," },
  { start: 152,  end: 194,  text: "padahal hitungannya {{nyata}}!" },

  // Scene 2: Tarif + Biaya Layanan Rp57rb
  { start: 198,  end: 285,  text: "Di rumah, tarif PLN <<Rp1.700 / kWh>>," },
  { start: 285,  end: 322,  text: "<<tanpa biaya tambahan>>." },
  { start: 323,  end: 434,  text: "Di SPKLU, tarifnya {{Rp2.466 / kWh}}." },
  { start: 435,  end: 470,  text: "Tapi [[jebakannya]] di sini:" },
  { start: 470,  end: 590,  text: "SPKLU Ultra Fast kena biaya layanan [[Rp57.000 / sesi]]!" },
  { start: 592,  end: 630,  text: "Mau cas dikit atau penuh," },
  { start: 630,  end: 680,  text: "tetep kena [[Rp57.000]]!" },

  // Scene 3: [X-RAY] Hitungan 10 kWh (~64 km)
  { start: 686,  end: 770,  text: "Hitung kalo lo cas nanggung {{10 kWh}}," },
  { start: 770,  end: 820,  text: "sekitar {{64 kilometer}}." },
  { start: 822,  end: 895,  text: "Listriknya {{Rp24.660}}," },
  { start: 895,  end: 955,  text: "tambah biaya layanan [[Rp57.000]]." },
  { start: 955,  end: 1035, text: "Total bayar [[Rp81.660]]!" },
  { start: 1038, end: 1152, text: "Jadinya [[Rp1.274 / KILOMETER]]!" },

  // Scene 4A: Duel Bar Chart
  { start: 1157, end: 1240, text: "Lebih mahal dari Hybrid {{Rp760 / km}}," },
  { start: 1240, end: 1348, text: "dan hampir [[5× lipat]] cas rumah <<Rp265 / km>>!" },

  // Scene 4B: Simulasi 50 kWh Penuh
  { start: 1353, end: 1451, text: "Kalo pake SPKLU, sekalian isi penuh {{50 kWh}}," },
  { start: 1451, end: 1525, text: "biaya turun jadi <<Rp563 / km>>." },

  // Scene 5: Verdict
  { start: 1531, end: 1605, text: "Kesimpulannya: harian wajib <<cas di rumah>>," },
  { start: 1605, end: 1658, text: "{{SPKLU}} buat luar kota aja!" },

  // Outro VO
  { start: 1663, end: 1722, text: "Kalau lo, {{tim mana?}} Komen di bawah!" },
];
