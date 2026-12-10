import { SubtitleCue } from "../../shared/theme";

export const JB2_TOTAL_FRAMES = 2230; // 74.33s @ 30fps

export const JB2_SCENES = {
  s1:    { start: 0,    end: 340  }, // Rak minimarket: Rp9.900 vs Rp10.000
  s2:    { start: 340,  end: 530  }, // Source Card Thomas & Morwitz (2005) + Eye Left-to-Right
  s3:    { start: 530,  end: 652  }, // [X-RAY] Brain Diagram + Bar 9 vs 10 + Calc 99% / 1%
  s4a:   { start: 652,  end: 1024 }, // Eksperimen 2 Kelompok (Rp20.000 vs Rp19.900 -> 2x beli)
  s4b:   { start: 1024, end: 1252 }, // 3 Contoh Toko Nyata + Stempel Merah 0,5% - 1%
  s5a:   { start: 1252, end: 1475 }, // Kalkulator Kerugian Setahun (Rp100 x 30 -> Rp36.000/thn)
  s5b:   { start: 1475, end: 1773 }, // Barang Gede Rp99.900 vs Rp100.000 -> Beli 2 Barang!
  s6:    { start: 1773, end: 1986 }, // Kesimpulan: Bulatin ke Atas + Stempel JEBAKAN #2
  outro: { start: 1986, end: 2230 }, // Outro NGERTI FINANSIAL + Kotak Kuning CTA + FOLLOW
} as const;

// Frame-accurate keyword-highlighted subtitles synced to public/jb2/audio_mixed.wav
export const JB2_SUBS: SubtitleCue[] = [
  // Scene 1: Rak Minimarket
  { start: 2,    end: 24,   text: "Coba liat ini." },
  { start: 24,   end: 98,   text: "{{Rp9.900}}, lawan Rp10.000." },
  { start: 98,   end: 140,  text: "Bedanya cuma {{Rp100}}." },
  { start: 141,  end: 192,  text: "Tapi otak lo bilang [[bedanya jauh banget]]." },
  { start: 193,  end: 241,  text: "Yang kiri kerasa {{9 ribuan}}," },
  { start: 241,  end: 288,  text: "yang kanan kerasa Rp10 ribuan." },
  { start: 288,  end: 338,  text: "Padahal selisihnya cuma [[1%]]!" },

  // Scene 2: Source Card + Eye Left-to-Right
  { start: 342,  end: 388,  text: "Ini namanya {{Left-Digit Effect}}." },
  { start: 388,  end: 468,  text: "Thomas & Morwitz nemuin di tahun {{2005}}." },
  { start: 468,  end: 528,  text: "Otak kita baca harga {{dari kiri ke kanan}}." },

  // Scene 3: [X-RAY] Brain Diagram + Calc
  { start: 532,  end: 573,  text: "{{Angka pertama}} yang paling nempel." },
  { start: 573,  end: 648,  text: "Jadi otak lo [[bulatin ke bawah]], bukan ke atas." },

  // Scene 4A: Eksperimen 2 Kelompok
  { start: 656,  end: 706,  text: "Buktinya gini. Ada {{eksperimen}}," },
  { start: 706,  end: 764,  text: "2 kelompok dikasih barang yang sama." },
  { start: 764,  end: 816,  text: "Satu dikasih harga Rp20.000," },
  { start: 816,  end: 876,  text: "satu lagi {{Rp19.900}}." },
  { start: 876,  end: 932,  text: "Yang dikasih {{Rp19.900}}," },
  { start: 932,  end: 971,  text: "<<2× lebih banyak>> yang beli!" },
  { start: 971,  end: 1022, text: "Padahal bedanya cuma [[Rp100]]!" },

  // Scene 4B: 3 Contoh Toko Nyata
  { start: 1027, end: 1099, text: "Makanya {{Indomaret}}, {{Shopee}}, sampe {{toko kopi}}," },
  { start: 1099, end: 1154, text: "semua pake {{Rp9.900}}," },
  { start: 1154, end: 1198, text: "{{Rp49.900}}," },
  { start: 1198, end: 1248, text: "sampe {{Rp29.900}}!" },

  // Scene 5A: Kalkulator Kerugian Setahun
  { start: 1254, end: 1292, text: "Dan ini [[bahayanya]]." },
  { start: 1292, end: 1340, text: "Bukan cuma Rp100-nya." },
  { start: 1340, end: 1412, text: "Ketipu 1× sehari, sebulan [[Rp3.000]]," },
  { start: 1412, end: 1473, text: "setahun [[Rp36.000]] hilang!" },

  // Scene 5B: Barang Gede -> Beli 2x
  { start: 1477, end: 1585, text: "Barang gede: {{Rp99.900}} lawan Rp100.000," },
  { start: 1585, end: 1621, text: "lo jadi ngerasa {{murah}}," },
  { start: 1621, end: 1675, text: "akhirnya beli [[2 barang]], bukan 1!" },
  { start: 1675, end: 1725, text: "Yang bikin boncos bukan selisihnya," },
  { start: 1725, end: 1771, text: "tapi belinya jadi [[2 KALI]]!" },

  // Scene 6: Kesimpulan + Stempel JEBAKAN #2
  { start: 1776, end: 1837, text: "Lain kali sebelum beli, <<bulatin ke atas>> dulu." },
  { start: 1837, end: 1915, text: "{{Rp9.900}}, anggap aja <<Rp10.000>>." },
  { start: 1915, end: 1943, text: "Biar gak ketipu." },
  { start: 1943, end: 1982, text: "[[JEBAKAN #2]]." },

  // Outro VO
  { start: 1989, end: 2043, text: "Komen coba, lo pernah ketipu {{harga berapa}}?" },
  { start: 2043, end: 2132, text: "{{Rp9.900}} atau {{Rp49.900}}?" },
  { start: 2132, end: 2180, text: "{{Komen di bawah}}, gue baca semua!" },
];
