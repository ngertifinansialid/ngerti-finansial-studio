import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { fetchJsonWithRetry, log, sanitizeSlug } from "../utils/retry.mjs";

const SR = 24000;
const FPS = 30;
let cachedServeUrl = null;

function ensureHashtagShorts(title) {
  const clean = String(title || "").trim();
  if (!clean) return "Ngerti Finansial #Shorts";
  if (/#shorts\b/i.test(clean)) return clean.slice(0, 100);
  const maxBase = 92;
  return `${clean.slice(0, maxBase).trim()} #Shorts`;
}

export async function getOrBuildBundle() {
  if (!cachedServeUrl) {
    log("RENDER", "Bundling Remotion project (1× bundle)...");
    cachedServeUrl = await bundle({
      entryPoint: path.resolve(process.cwd(), "src", "index.ts"),
      webpackOverride: (c) => c,
    });
  }
  return cachedServeUrl;
}

export function detectSeriesType(topicRow) {
  const id = String(topicRow?.topic_id || "").trim();
  const title = String(topicRow?.topic_title || "").trim();
  if (/^bb[-_\s]/i.test(id) || /\bbongkar(\s+bisnis)?\b/i.test(title)) {
    return "bongkar-bisnis";
  }
  if (/^mm[-_\s]/i.test(id) || /\bvs\b|mending\s*mana/i.test(title)) {
    return "mending-mana";
  }
  return "jebakan";
}

/**
 * Step 1: Call Gemini structured JSON API to generate Indonesian finfluencer script,
 * SOP v2.1 visual blueprint (mandatory illustrations + reaction icons + Outro CTA + @kalbotau Cover),
 * and platform-specific copywriting (YouTube #Shorts, IG, FB, TikTok).
 */
export async function generateContentBlueprint(cfg, topicRow) {
  const detectedSeries = detectSeriesType(topicRow);

  if (cfg.dryRun) {
    log("CONTENT", `[DRY_RUN] Menggunakan blueprint simulasi SOP v2.1 (${detectedSeries}) untuk: ${topicRow.topic_title}`);
    if (detectedSeries === "bongkar-bisnis") {
      return {
        seriesType: "bongkar-bisnis",
        seriesTitle: `BONGKAR BISNIS • ${topicRow.topic_id}`,
        caseTitle: "RENTAL PS",
        cheatSheet: {
          namaBisnis: "Rental PS5 & Gaming Cafe",
          modal1Set: "PS5 Rp8,5jt + TV 4K Rp4jt + Sofa Rp1,5jt = Rp14jt",
          hargaJualUnit: "Rp20.000 / jam",
          omzet1SetHari: "Rp20rb x 6 jam = Rp120rb / hari",
          masalah1: "Antrean numpuk malam hari, 1 unit cuma muat 1 grup",
          solusi1Biaya: "Tambah 4 unit jadi 5 unit (+Rp56jt)",
          masalah2: "Ruangan gerah & kursi keras bikin player cuma betah 1 jam",
          solusi2Biaya: "Pasang AC & bean bag nyaman (+Rp18jt)",
          twistProdukSampingan: "Kopi + Rice Bowl Rp25rb x 22 porsi = Rp550rb/hari",
          totalOmzetBulan: "Rp39.000.000 / bulan",
          totalBiayaBulan: "Rp24.500.000 / bulan",
          untungBersihBulan: "Rp14.500.000 / bulan",
          totalModalAwal: "Rp120.000.000",
          bepBulan: "±8,3 bulan",
          worthItKalau: "Lokasi dekat kampus/kosan & punya menu F&B margin tebal",
          gakWorthItKalau: "Sewa ruko mahal & cuma ngandelin tarif sewa jam PS",
        },
        title_yt: ensureHashtagShorts("Modal 120 Jt, Omzet 39 Jt/Bln? Bongkar Bisnis Rental PS!"),
        description_yt:
          "Bongkar hitungan real bisnis Rental PS! Ternyata uang gedenya bukan dari sewanya... #Shorts #NgertiFinansial #BongkarBisnis",
        caption_ig:
          "Modal Rp120 Jt, omzet bisa Rp39 Jt/bulan? Jangan cuma lihat rame-nya—intip biaya tersembunyi & twist F&B-nya! Komen BISNIS apa lagi yang mau dibongkar? #NgertiFinansial #BongkarBisnis #UMKMIndonesia",
        caption_fb:
          "Bongkar bisnis Rental PS dari 1 set awal, masalah antrean, upgrade AC, sampai twist omzet F&B dan BEP real-nya. Menurut lo worth it atau nggak?",
        caption_tiktok:
          "Hitungan real bisnis Rental PS modal 120 Jt! #ngertifinansial #bongkarbisnis #umkm #fyp",
        outroCtaLine1: "Menurut lo gimana?",
        outroCtaLine2: "KOMEN BISNIS APA LAGI? ↓",
        outroVoText: "Menurut lo gimana? Komen bisnis apa lagi yang mau gue bongkar!",
        coverHeadlineTop: "Rental PS,",
        coverHeadlinePill: "cuan atau boncos?",
        coverCallout: "BEP 8 BULAN!",
        coverImagePrompt:
          "3D isometric cutaway modern gaming room with cozy sofa, big TV screen showing a racing game, gaming console, and an iced coffee plus rice bowl on a side table with glowing gold coins",
        scenes: [
          {
            kind: "hook_duel",
            topTag: "BONGKAR BISNIS #1 • HOOK",
            headline: "BONGKAR BISNIS RENTAL PS!",
            highlightBox: "CUAN ATAU BONCOS?",
            leftTitle: "MODAL AWAL",
            leftValue: "Rp120 JUTA",
            leftNote: "5 unit PS + AC + Renov",
            leftIllustration: "gamepad",
            leftIcon: "warning",
            rightTitle: "OMZET / BULAN",
            rightValue: "Rp39 JUTA",
            rightNote: "Sewa PS + F&B sampingan",
            rightIllustration: "money_rupiah",
            rightIcon: "arrow_up",
            bottomBanner: "JANGAN KAGET LIHAT UNTUNG BERSIHNYA!",
            voText:
              "Modal seratus dua puluh juta, omzetnya bisa tiga puluh sembilan juta per bulan? Yuk kita bongkar bisnis rental PS dari hitungan paling kecil!",
            subtitleText: "Modal {{Rp120 Jt}}, omzet [[Rp39 Jt/bln]]? Bongkar bisnis Rental PS!",
          },
          {
            kind: "business_step",
            topTag: "BEAT 2 • MODAL 1 SET",
            stepBadge: "LANGKAH 1 • HITUNG 1 SET",
            headline: "MULAI DARI 1 SET DULU",
            illustration: "gamepad",
            reactionIcon: "emoji_smile",
            highlightBox: "TOTAL 1 SET: Rp14 JUTA",
            stepFormula: "Sewa Rp20rb/jam × 6 jam = Rp120rb per hari.",
            calcRows: [
              { label: "Konsol Game + Stick", value: "Rp8.500.000", accent: "white" },
              { label: "TV 4K + Meja & Sofa", value: "Rp5.500.000", accent: "yellow" },
              { label: "Omzet 1 Set / Hari", value: "Rp120.000", accent: "green" },
            ],
            effectText: "1 SET KELIATAN MURAH, TAPI ADA MASALAH...",
            voText:
              "Satu set itu isinya konsol delapan setengah juta plus TV dan sofa lima setengah juta, total empat belas juta. Disewain dua puluh ribu per jam kali enam jam, dapet seratus dua puluh ribu per hari.",
            subtitleText: "1 set total {{Rp14 Jt}} -> omzet <<Rp120rb/hari>>.",
          },
          {
            kind: "business_step",
            topTag: "BEAT 3 • MASALAH #1",
            stepBadge: "MASALAH #1 • ANTREAN",
            headline: "RAME MALAM, TAPI ANTRE!",
            illustration: "person_think",
            reactionIcon: "warning",
            highlightBox: "SOLUSI: JADI 5 UNIT",
            stepFormula: "Yang datang 10 grup, yang kebagian main cuma 1!",
            calcRows: [
              { label: "Masalah Awal", value: "9 Grup Pulang", accent: "red" },
              { label: "Tambah 4 Set Lagi", value: "+Rp56 Juta", accent: "yellow" },
              { label: "Omzet PS / Bulan", value: "Rp18 Juta", accent: "green" },
            ],
            effectText: "MODAL NAIK Rp70 JT -> OMZET NAIK Rp18 JT!",
            voText:
              "Masalah pertama, pas malam minggu antrean numpuk. Yang datang sepuluh grup, yang main cuma satu. Solusinya tambah jadi lima unit, modal naik tujuh puluh juta, omzet naik jadi delapan belas juta sebulan.",
            subtitleText: "Antrean numpuk! Tambah 5 unit -> omzet naik [[Rp18 Jt/bln]].",
          },
          {
            kind: "business_step",
            topTag: "BEAT 4 • MASALAH #2",
            stepBadge: "MASALAH #2 • KENYAMANAN",
            headline: "RUANGAN GERAH, CEPET CABUT",
            illustration: "tools",
            reactionIcon: "emoji_shock",
            highlightBox: "UPGRADE AC + BEAN BAG",
            stepFormula: "Panas bikin player main sejam doang langsung pulang.",
            calcRows: [
              { label: "Renov + AC + Kursi Empuk", value: "+Rp50 Juta", accent: "yellow" },
              { label: "Tarif Naik per Jam", value: "Rp25.000", accent: "green" },
              { label: "Omzet Sewa PS / Bln", value: "Rp22,5 Juta", accent: "green" },
            ],
            effectText: "BETAH 3 JAM -> TARIF NAIK TANPA KOMPLAIN!",
            voText:
              "Udah rame, masalah baru muncul: ruangan gerah dan kursi keras bikin orang cepet pulang. Upgrade AC dan bean bag butuh total seratus dua puluh juta, tapi tarif naik jadi dua puluh lima ribu dan durasi main jadi tiga jam!",
            subtitleText: "Upgrade kenyamanan -> tarif naik ke {{Rp25rb/jam}}!",
          },
          {
            kind: "business_step",
            topTag: "BEAT 5 • TWIST SAMPINGAN",
            stepBadge: "TWIST • UANGNYA DI SINI!",
            headline: "GEDEAN JUALAN MAKANANNYA!",
            illustration: "rice_bowl",
            reactionIcon: "arrow_up",
            highlightBox: "KOPI + RICE BOWL",
            stepFormula: "22 porsi × Rp25rb = Rp550rb/hari (Rp16,5 Jt/bln).",
            calcRows: [
              { label: "Omzet Sewa PS / Bln", value: "Rp22,5 Juta", accent: "white" },
              { label: "Omzet F&B / Bulan", value: "Rp16,5 Juta", accent: "yellow" },
              { label: "Total Omzet Gabungan", value: "Rp39 Juta", accent: "green" },
            ],
            effectText: "MARGIN F&B SERING LEBIH TEBAL DARI SEWA!",
            voText:
              "Nah ini twist-nya! Saking betahnya main berjam-jam, mereka laper dan haus. Jual kopi sama rice bowl dua puluh lima ribuan laku dua puluh dua porsi sehari, dapet enam belas setengah juta sebulan. Total omzet tembus tiga puluh sembilan juta!",
            subtitleText: "Twist F&B sumbang {{Rp16,5 Jt}} -> Total [[Rp39 Jt/bln]]!",
          },
          {
            kind: "xray_calc",
            topTag: "MODE X-RAY • BIAYA TERSEMBUNYI",
            headline: "TAPI DIPOTONG BIAYA REAL",
            illustration: "coins",
            reactionIcon: "arrow_down",
            calcRows: [
              { label: "HPP F&B + Listrik + Net", value: "-Rp11,5 Jt", accent: "red" },
              { label: "Gaji 2 Kru + Sewa Ruko", value: "-Rp10,5 Jt", accent: "red" },
              { label: "Service + QRIS + Susut", value: "-Rp2,5 Jt", accent: "yellow" },
            ],
            calcResultLabel: "UNTUNG BERSIH / BULAN:",
            calcResultValue: "Rp14,5 JUTA",
            voText:
              "Tapi tunggu, jangan silau sama omzet! Dipotong bahan baku F&B, listrik AC nonstop, gaji dua karyawan, sewa tempat, plus servis stik rusak, total biaya dua puluh empat setengah juta. Untung bersihnya empat belas setengah juta per bulan.",
            subtitleText: "Dipotong biaya {{Rp24,5 Jt}} -> Untung bersih <<Rp14,5 Jt>>!",
          },
          {
            kind: "bep_verdict",
            topTag: "BEAT 7 • BEP & VERDICT",
            stepBadge: "HITUNGAN BALIK MODAL",
            headline: "KAPAN BALIK MODALNYA?",
            illustration: "chart_growth",
            reactionIcon: "arrow_up",
            bepValue: "±8,3 BULAN",
            bepFormula: "Modal Rp120 Jt ÷ Untung Rp14,5 Jt/bln",
            worthItText: "Dekat kampus atau kosan rame + wajib punya menu F&B margin tinggi.",
            notWorthItText: "Sewa ruko kemahalan & cuma ngandelin tarif jam main PS doang.",
            bottomBanner: "WAJIB HITUNG BIAYA LISTRIK & SERVIS STIK!",
            voText:
              "Modal seratus dua puluh juta dibagi untung bersih empat belas setengah juta, balik modal sekitar delapan koma tiga bulan. Jadi bisnis ini worth it kalau dekat kampus dan ada F&B, tapi gak worth it kalau sewa tempat terlalu mahal!",
            subtitleText: "BEP {{±8,3 Bulan}} — worth it kalau <<lokasi + F&B tepat!>>",
          },
        ],
      };
    }

    return {
      seriesType: detectedSeries === "mending-mana" ? "mending-mana" : "jebakan",
      seriesTitle: `${detectedSeries === "mending-mana" ? "MENDING MANA" : "JEBAKAN"} • ${topicRow.topic_id}`,
      caseTitle: "EFEK DECOY",
      title_yt: ensureHashtagShorts("Kenapa Kopi Ukuran Medium Selalu Kerasa Rugi?!"),
      description_yt:
        "Kenapa gelas Medium di kedai kopi cuma beda tipis dari Large? Ini trik psikologi Decoy Effect! #Shorts #NgertiFinansial",
      caption_ig:
        "Pernah ngerasa gelas Medium nanggung banget, akhirnya ambil Large? Itu bukan kebetulan — itu Decoy Effect! Menurut lo gimana? Komen di bawah! #NgertiFinansial #PsikologiHarga #EdukasiFinansial",
      caption_fb:
        "Kenapa ukuran kopi Medium selalu cuma beda Rp3rb–Rp4rb dari Large? Ternyata memang sengaja dipasang sebagai umpan (Decoy Effect) biar kita naik ke harga termahal. Lo tim Small, Medium, atau Large?",
      caption_tiktok:
        "Trik kedai kopi bikin lo selalu beli ukuran Large! #ngertifinansial #jebakanmarketing #edukasifinansial #fyp",
      outroCtaLine1: "Menurut lo gimana?",
      outroCtaLine2: "KOMEN DI BAWAH ↓",
      outroVoText: "Menurut lo gimana? Komen di bawah ya!",
      coverHeadlineTop: "Kopi Medium,",
      coverHeadlinePill: "kok kerasa rugi?",
      coverCallout: "UMPAN +50%!",
      coverImagePrompt:
        "Three 3D isometric takeaway coffee cups in Small, Medium, and Large sizes lined up on a tray with glowing gold coins spilling out",
      scenes: [
        {
          kind: "hook_duel",
          topTag: "OBSERVASI • MENU KOPI",
          headline: "KENAPA UKURAN MEDIUM",
          highlightBox: "SELALU KERASA RUGI?!",
          leftTitle: "MEDIUM",
          leftValue: "Rp38.000",
          leftNote: "Beda tipis Rp4rb",
          leftIllustration: "coffee",
          leftIcon: "emoji_shock",
          rightTitle: "LARGE",
          rightValue: "Rp42.000",
          rightNote: "Lebih banyak 40%!",
          rightIllustration: "money_rupiah",
          rightIcon: "arrow_up",
          bottomBanner: "ITU TRIK DECOY EFFECT!",
          voText:
            "Pernah sadar nggak, kenapa kopi ukuran Medium di kafe selalu kerasa paling rugi dibanding Large? Bedanya cuma empat ribu rupiah.",
          subtitleText: "Kenapa ukuran {{Medium}} kerasa [[rugi]] dibanding Large?",
        },
        {
          kind: "xray_calc",
          topTag: "MODE X-RAY • UMPAN HARGA",
          headline: "HITUNGAN REALITA MENU",
          illustration: "coffee",
          reactionIcon: "warning",
          calcRows: [
            { label: "Small (Kebutuhan)", value: "Rp28.000", accent: "white" },
            { label: "Medium (Umpan)", value: "Rp38.000", accent: "yellow" },
            { label: "Large (Target)", value: "Rp42.000", accent: "red" },
          ],
          calcResultLabel: "NAIK PENGELUARAN LO:",
          calcResultValue: "+50% PER CUP!",
          voText:
            "Ini namanya Decoy Effect. Ukuran Medium sengaja dipasang jadi umpan, biar lo ngerasa Large lebih untung, padahal pengeluaran lo naik lima puluh persen!",
          subtitleText: "{{Decoy Effect}} bikin pengeluaran lo naik [[+50%]]!",
        },
      ],
    };
  }

  const prompt =
    detectedSeries === "bongkar-bisnis"
      ? `Kamu adalah scriptwriter, analis UMKM, & creative director channel edukasi keuangan Indonesia "NGERTI FINANSIAL ID" (tagline: "BIAR NGGAK CUMA DENGAR, TAPI NGERTI.").
Tugas: Buat paket konten seri **BONGKAR BISNIS** berdurasi 75-88 detik (WAJIB <= 90 detik agar lolos IG Reels / YT Shorts / FB / TikTok!) + Cover Thumbnail dari topik berikut:
- topic_id: ${topicRow.topic_id}
- topic_title: ${topicRow.topic_title}

SOP WAJIB BONGKAR BISNIS v2.1:
1. Isi seri: seriesType WAJIB "bongkar-bisnis", seriesTitle format "BONGKAR BISNIS #X" (ambil angka dari topic_id, jika BB-01 maka "BONGKAR BISNIS #1").
2. MODE HYBRID CHEAT SHEET: Sebelum menulis scene, isi objek "cheatSheet" secara lengkap & matematis konsisten (angka realistis UMKM Indonesia; kalau topic_title sudah mencantumkan angka, WAJIB pakai angka tersebut!):
   - namaBisnis, modal1Set, hargaJualUnit, omzet1SetHari, masalah1, solusi1Biaya, masalah2, solusi2Biaya, twistProdukSampingan, totalOmzetBulan, totalBiayaBulan, untungBersihBulan, totalModalAwal, bepBulan, worthItKalau, gakWorthItKalau.
3. Gaya bahasa VO: Finfluencer Jakarta tegas, punchy, pakai "lo/gue". DILARANG membuka dengan "Halo guys" atau pola monoton. Variasikan gaya kalimat hook pembuka (Scene 1) antar episode: (a) kontras omzet vs untung bersih, (b) peringatan biaya tersembunyi, (c) hitungan 1 set kecil, atau (d) dua angka kontras modal vs omzet. Angka di voText dieja natural untuk TTS (misal "seratus dua puluh juta" bukan "120jt"), sedangkan di teks visual, title_yt & caption IG/FB/TikTok WAJIB pakai format angka ringkas ("Rp120 Jt", "Rp3,5 Jt", "20%").
4. TARGET DURASI 75-88 DETIK: Total kata VO seluruh 7 scene + outroVoText WAJIB sekitar 205-235 kata (masing-masing scene 27-33 kata). Jangan kepanjangan >90 detik dan jangan kependekan <70 detik!
5. ATURAN BATAS TEKS (ZERO OVERFLOW):
   - headline: MAKS 32 karakter
   - stepBadge: MAKS 28 karakter
   - highlightBox: MAKS 28 karakter
   - stepFormula: MAKS 72 karakter
   - effectText / bottomBanner: MAKS 44 karakter
   - leftTitle / rightTitle: MAKS 16 karakter, leftValue / rightValue: MAKS 16 karakter, leftNote / rightNote: MAKS 30 karakter
   - calcRows[].label: MAKS 24 karakter, calcRows[].value: MAKS 14 karakter
   - bepValue: MAKS 16 karakter, bepFormula: MAKS 46 karakter
   - worthItText / notWorthItText: MAKS 74 karakter
6. WAJIB ILUSTRASI & IKON KONTEKSTUAL PER SCENE (SESUAI NARASI VO!):
   Pilih nama ilustrasi HANYA dari daftar resmi ini:
   ["house","bank","car","motorcycle","money_rupiah","coins","person_happy","person_cry","person_think","shop","cart","coffee","phone_ads","warehouse","influencer","chart_growth","gamepad","washing_machine","scissors","tools","rice_bowl","marketplace","discount_tag","delivery_truck","freelancer","branch_expand","megaphone","camera_studio","credit_card","tenda_kuliner","tea_booth","coffee_cart","winter_jacket","kids_toys","healthy_bento","photocopy_machine","shoe_care","fried_chicken","school_canteen","warung_madura","gym_fitness","nasgor_cart","stock_invest","inventory_boxes","expense_breakdown","location_pin","bep_calendar","laundry_steamer","ac_comfort","delivery_courier"]
   ATURAN KONTEKSTUAL: Setiap scene (Scene 1 s/d 7) WAJIB memakai ilustrasi yang cocok dengan narasi voText yang sedang dibacakan di scene itu (jangan sama semua & jangan pakai koin/timbangan/jam pasir kalau tidak relevan!):
   - Scene 3 (Masalah #1): stok kurang -> "inventory_boxes" / "warehouse"; sepi -> "megaphone"; order online/iklan -> "phone_ads" / "marketplace"; kurir -> "delivery_courier"; dapur -> "rice_bowl"; buka cabang -> "branch_expand".
   - Scene 4 (Masalah #2): bau/cuci/steril -> "laundry_steamer" / "washing_machine"; panas/gerah/kursi -> "ac_comfort"; antrean bayar/QRIS -> "credit_card"; maintenance/servis -> "tools"; telat antar -> "delivery_courier".
   - Scene 6 (X-Ray Biaya): rincian listrik/gaji/sewa/servis -> "expense_breakdown" / "tools" / "credit_card" / "delivery_courier" / "laundry_steamer".
   - Scene 7 (BEP & Verdict): syarat lokasi ramai/kampus/bandara -> "location_pin"; hitungan balik modal bulan -> "bep_calendar".
   Pilih reactionIcon/leftIcon/rightIcon HANYA dari:
   ["arrow_up","arrow_down","emoji_smile","emoji_cry","emoji_shock","warning","fire","money_fly","idea","none"]
7. Buat TEPAT 7 scene berurutan mengikuti RUMUS BAKU BONGKAR BISNIS:
   - Scene 1 (Hook 0-3s): kind="hook_duel" -> lempar 2 angka kontras (MODAL AWAL di kiri vs OMZET/BULAN di kanan) + pertanyaan "Modal Rp.. doang, omzetnya bisa Rp.. per bulan? Bongkar bisnis [NAMA]!" Wajib isi leftIllustration, leftIcon, rightIllustration, rightIcon.
   - Scene 2 (Modal Awal - 1 Set Doang): kind="business_step", stepBadge="LANGKAH 1 • MODAL 1 SET" -> rinci 1 set paling kecil (barang utama + pendukung = total, harga jual/unit, omzet 1 set/hari) di calcRows (3 baris) + stepFormula + effectText.
   - Scene 3 (Masalah #1 + Upgrade #1): kind="business_step", stepBadge="MASALAH #1 • KAPASITAS" -> pilih antrean/sepi/capek + solusi tambah unit/kapasitas -> effectText wajib tunjukkan modal naik jadi Rp.. & omzet naik jadi Rp..
   - Scene 4 (Masalah #2 + Upgrade #2): kind="business_step", stepBadge="MASALAH #2 • KENYAMANAN" -> masalah panas/kursi/nunggu lama + solusi upgrade Rp.. -> effectText tunjukkan harga/omzet naik.
   - Scene 5 (Twist - Uangnya dari Sampingan!): kind="business_step", stepBadge="TWIST • PRODUK SAMPINGAN" -> tunjukkan omzet produk sampingan (misal kopi/rice bowl/deterjen/pomade) + total omzet gabungan/bulan + punchline gedean sampingannya.
   - Scene 6 ([X-RAY] Biaya Tersembunyi): kind="xray_calc", topTag="MODE X-RAY • BIAYA REAL" -> wajib hitung HPP, gaji, sewa, listrik/air/net, service/QRIS/pajak di calcRows (3 baris) -> calcResultLabel="UNTUNG BERSIH / BULAN:" & calcResultValue="Rp..".
   - Scene 7 (BEP + Verdict 2 Sisi): kind="bep_verdict", stepBadge="BEP & VERDICT 2 SISI" -> isi bepValue ("±X BULAN"), bepFormula ("Modal Rp.. ÷ Untung Rp../bln"), worthItText, notWorthItText (WAJIB 2 sisi!), dan bottomBanner.
8. OUTRO CTA WAJIB:
   - outroCtaLine1: "Menurut lo gimana?"
   - outroCtaLine2: "KOMEN BISNIS APA LAGI? ↓"
   - outroVoText: "Menurut lo gimana? Komen bisnis apa lagi yang mau gue bongkar!"
9. COVER THUMBNAIL (Gaya @kalbotau):
   - coverHeadlineTop: 2-3 kata singkat baris atas (contoh: "Rental PS," atau "Bisnis Laundry,")
   - coverHeadlinePill: 2-4 kata hook di pill kontras (contoh: "untung atau boncos?" atau "beneran cuan?")
   - coverCallout: 2-3 kata callout panah (contoh: "BEP 8 BULAN!")
   - coverImagePrompt: deskripsi objek diorama 3D isometrik dalam bahasa Inggris tanpa teks apa pun.
10. Subtitle mendukung highlight inline: {{kuning}}, [[merah]], <<hijau>>. PENTING: subtitleText pada setiap scene WAJIB berisi kalimat/ringkasan VO yang sedang diucapkan (6-12 kata), JANGAN hanya 2 kata judul kartu! Copywriting berkinerja tinggi WAJIB di 4 platform:
   - title_yt: WAJIB MAKSIMAL 52 karakter TOTAL (termasuk "#Shorts" di akhir!) supaya tidak terpotong "..." di feed HP. DILARANG diawali kata "Bongkar Bisnis..." dan DILARANG akhiran klise "Untung Atau Boncos?" / "Modal Kecil Cuan...". WAJIB pakai format angka ("Rp13 Jt", "6 Jt", "5 Bln") + curiosity gap / peringatan di 4 kata pertama! Contoh bagus: "Modal Rp13 Jt Sewa Jaket, Bersihnya Segini?! #Shorts", "Jangan Buka Fotokopian Sebelum Tau Biaya Ini #Shorts", "Omzet Gym Rp45 Jt, Kok Untung Cuma Segini? #Shorts".
   - description_yt: Baris 1 kalimat ringkasan + kata kunci pencarian alami ("analisa modal usaha ...", "peluang usaha ...", "hitungan untung bersih"); Baris 2 pertanyaan singkat pancing diskusi; Baris 3 tagar #Shorts #NgertiFinansial #BongkarBisnis #UMKMIndonesia #TipsBisnis #Keuangan.
   - caption_ig (WAJIB FORMAT 3 BAGIAN RINGKAS MAKS 300 KARAKTER):
     * Baris 1 (Hook/Hot Take maks 12 kata + angka Rp eksplisit): DILARANG kalimat iklan klise seperti "Bingung mau...", "Simak hitungan lengkapnya di video ini", "Tonton sampai habis", "Cek perhitungannya!". Langsung lempar fakta kontras/anomali (contoh: "Banyak yang kira omzet warung Rp45 Jt udah kaya—padahal bersihnya segini. 👇").
     * Baris 2 (CTA Komentar 1-Kata / Pilihan Mudah): Ajukan pertanyaan debat singkat yang bisa dijawab 1 kata supaya pecah rekor komentar (contoh: "Di kota lo, modal Rp15 Jt ini cukup gak? Ketik CUKUP atau KURANG 👇").
     * Baris 3: Tepat 5 hashtag konsisten Indonesia (#NgertiFinansial #BongkarBisnis + 3 hashtag topik relevan).
   - caption_fb: 2 kalimat micro-story dengan angka Rp nyata + pertanyaan diskusi komunitas UMKM di akhir.
   - caption_tiktok: 1 kalimat hot take pendek (<90 karakter) + pertanyaan 1 kata + 4 hashtag (#ngertifinansial #bisnis #umkm #fyp).

Kembalikan HANYA JSON valid dengan struktur:
{
  "seriesType": "bongkar-bisnis",
  "seriesTitle": "BONGKAR BISNIS #...",
  "caseTitle": "MAX 18 CHARS UPPERCASE",
  "cheatSheet": {
    "namaBisnis": "string",
    "modal1Set": "string",
    "hargaJualUnit": "string",
    "omzet1SetHari": "string",
    "masalah1": "string",
    "solusi1Biaya": "string",
    "masalah2": "string",
    "solusi2Biaya": "string",
    "twistProdukSampingan": "string",
    "totalOmzetBulan": "string",
    "totalBiayaBulan": "string",
    "untungBersihBulan": "string",
    "totalModalAwal": "string",
    "bepBulan": "string",
    "worthItKalau": "string",
    "gakWorthItKalau": "string"
  },
  "title_yt": "string dengan #Shorts",
  "description_yt": "string",
  "caption_ig": "string",
  "caption_fb": "string",
  "caption_tiktok": "string",
  "outroCtaLine1": "Menurut lo gimana?",
  "outroCtaLine2": "KOMEN BISNIS APA LAGI? ↓",
  "outroVoText": "Menurut lo gimana? Komen bisnis apa lagi yang mau gue bongkar!",
  "coverHeadlineTop": "string",
  "coverHeadlinePill": "string",
  "coverCallout": "string",
  "coverImagePrompt": "string",
  "scenes": [
    {
      "kind": "hook_duel | business_step | xray_calc | bep_verdict",
      "topTag": "string",
      "headline": "string maks 32 char",
      "illustration": "nama ilustrasi resmi",
      "reactionIcon": "nama ikon resmi",
      "voText": "WAJIB diisi 25-33 kata naskah VO bahasa Indonesia natural dengan angka dieja",
      "subtitleText": "WAJIB diisi 6-12 kata ringkasan VO dengan {{kuning}}/[[merah]]"
    }
  ]
}`
      : `Kamu adalah scriptwriter & creative director channel edukasi keuangan Indonesia "NGERTI FINANSIAL ID" (tagline: "BIAR NGGAK CUMA DENGAR, TAPI NGERTI.").
Tugas: Buat paket konten video vertikal 9:16 berdurasi ~50-60 detik + konsep Cover Thumbnail dari topik berikut:
- topic_id: ${topicRow.topic_id}
- topic_title: ${topicRow.topic_title}

SOP WAJIB NGERTI FINANSIAL v2.1:
1. Pilih tepat 1 seri: "jebakan" (psikologi harga/marketing trap) atau "mending-mana" (duel perbandingan finansial A vs B).
2. Gaya bahasa VO: Finfluencer Jakarta tegas, punchy, pakai "lo/gue", angka dieja natural agar enak dibaca TTS (misal "dua puluh ribu" bukan "20rb", tapi di teks visual & subtitle tetap pakai format ringkas "Rp20.000").
3. Total kata VO seluruh scene WAJIB sekitar 140-165 kata (masing-masing scene 26-34 kata, sehingga durasi video ~52-60 detik termasuk Outro CTA 4 detik). Jangan terlalu singkat!
4. ATURAN BATAS TEKS (ZERO OVERFLOW):
   - headline: MAKS 34 karakter
   - highlightBox: MAKS 30 karakter
   - leftTitle / rightTitle: MAKS 16 karakter
   - leftValue / rightValue: MAKS 16 karakter
   - leftNote / rightNote: MAKS 34 karakter
   - calcRows[].label: MAKS 24 karakter, calcRows[].value: MAKS 14 karakter
   - bars[].label: MAKS 14 karakter, bars[].valueText: MAKS 12 karakter
5. WAJIB ILUSTRASI & IKON RELEVAN DI SETIAP SCENE (DILARANG POLOSAN!):
   Pilih nama ilustrasi HANYA dari daftar resmi ini:
   ["house","bank","car","motorcycle","money_rupiah","coins","person_happy","person_cry","person_think","shop","cart","coffee","phone_ads","warehouse","influencer","chart_growth","gamepad","washing_machine","scissors","tools","rice_bowl","marketplace","discount_tag","delivery_truck","freelancer","branch_expand","megaphone","camera_studio","credit_card","tenda_kuliner","tea_booth","coffee_cart","winter_jacket","kids_toys","healthy_bento","photocopy_machine","shoe_care","fried_chicken","school_canteen","warung_madura","gym_fitness","nasgor_cart","stock_invest"]
   Pilih reactionIcon/leftIcon/rightIcon HANYA dari:
   ["arrow_up","arrow_down","emoji_smile","emoji_cry","emoji_shock","warning","fire","money_fly","idea","none"]
6. Buat TEPAT 5 scene berurutan:
   - Scene 1: kind="hook_duel" (wajib isi leftIllustration, leftIcon, rightIllustration, rightIcon sesuai topik!)
   - Scene 2: kind="source_fact" (wajib isi illustration & reactionIcon + sourceHeader & sourceQuote singkat maks 85 karakter)
   - Scene 3: kind="xray_calc" (wajib isi illustration, reactionIcon, calcRows 3 baris, calcResultLabel, calcResultValue)
   - Scene 4: kind="bar_chart" (wajib isi bars 2-3 item masing-masing punya label, valueText, ratio angka desimal 0.25..0.95, color, illustration, icon + stampText singkat)
   - Scene 5: kind="verdict_stamp" (wajib isi 2-3 items masing-masing punya title, subtitle, value, illustration + stampText)
7. OUTRO CTA WAJIB:
   - Isi outroCtaLine1 ("Kalau lo, tim ...?" atau "Menurut lo gimana?"), outroCtaLine2 ("KOMEN DI BAWAH ↓"), dan outroVoText (kalimat CTA yang diucapkan VO di akhir video, misal "Kalau lo, tim mana? Komen di bawah ya!").
8. COVER THUMBNAIL (Gaya @kalbotau):
   - coverHeadlineTop: 2-3 kata singkat baris atas (contoh: "KPR 15 vs 25," atau "Iklan vs Influencer,")
   - coverHeadlinePill: 2-4 kata hook di pill kontras (contoh: "rugi ratusan juta?" atau "mana lebih cuan?")
   - coverCallout: 2-3 kata callout panah (contoh: "+Rp300 JT BUNGA!")
   - coverImagePrompt: deskripsi objek diorama 3D isometrik dalam bahasa Inggris tanpa teks apa pun (misal: "3D isometric cutaway miniature house next to stacks of red Indonesian Rupiah banknotes and gold coins").
9. Subtitle mendukung highlight inline: {{kuning}}, [[merah]], <<hijau>>. PENTING: subtitleText pada setiap scene WAJIB berisi kalimat/ringkasan VO yang sedang diucapkan (6-12 kata), JANGAN hanya 2 kata judul kartu!
10. Copywriting berkinerja tinggi WAJIB di 4 platform:
   - title_yt: WAJIB MAKSIMAL 52 karakter TOTAL (termasuk "#Shorts" di akhir!) supaya tidak terpotong "..." di HP. WAJIB pakai angka ringkas ("Rp50 Jt", "15 vs 25 Thn") bukan huruf, dan fokus ke kontras/kerugian mengejutkan di 4 kata pertama (contoh: "KPR 15 vs 25 Thn: Uang Hilang Rp300 Jt?! #Shorts", "Iklan Rp1 Jt vs Influencer: Ini Yang Balik Modal #Shorts").
   - description_yt: Ringkasan angka nyata + keyword pencarian Indonesia (#NgertiFinansial #EdukasiFinansial #TipsKeuangan #Shorts).
   - caption_ig (WAJIB FORMAT 3 BAGIAN RINGKAS MAKS 300 KARAKTER):
     * Baris 1: Hot take/pertanyaan relasional dengan angka Rp/% eksplisit (WAJIB angka seperti "Rp15 Jt" atau "30%", DILARANG eja huruf seperti "lima belas juta" atau "tiga puluh persen"; DILARANG kalimat klise "Bingung mau...", "Simak di video ini", "Tonton sampai habis").
     * Baris 2: CTA komentar pilihan A vs B atau 1 kata (misal "Lo tim A atau tim B? Ketik jawaban lo di bawah 👇").
     * Baris 3: Tepat 5 hashtag Indonesia konsisten (#NgertiFinansial + 4 hashtag topik).
   - caption_fb & caption_tiktok: Hook angka kontras + CTA 1 kata.

Kembalikan HANYA JSON valid dengan struktur:
{
  "seriesType": "jebakan" | "mending-mana",
  "seriesTitle": "JEBAKAN #..." | "MENDING MANA #...",
  "caseTitle": "MAX 18 CHARS UPPERCASE",
  "title_yt": "string dengan #Shorts",
  "description_yt": "string",
  "caption_ig": "string",
  "caption_fb": "string",
  "caption_tiktok": "string",
  "outroCtaLine1": "string",
  "outroCtaLine2": "KOMEN DI BAWAH ↓",
  "outroVoText": "string",
  "coverHeadlineTop": "string",
  "coverHeadlinePill": "string",
  "coverCallout": "string",
  "coverImagePrompt": "string",
  "scenes": [
    {
      "kind": "hook_duel | source_fact | xray_calc | bar_chart | verdict_stamp",
      "topTag": "string",
      "headline": "string maks 34 char",
      "illustration": "nama ilustrasi resmi",
      "reactionIcon": "nama ikon resmi",
      "voText": "WAJIB diisi 24-34 kata naskah VO bahasa Indonesia natural dengan angka dieja",
      "subtitleText": "WAJIB diisi 6-12 kata ringkasan VO dengan {{kuning}}/[[merah]]"
    }
  ]
}`;

function parseGeminiJson(rawText) {
  let cleaned = String(rawText || "").trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) cleaned = fenceMatch[1].trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  cleaned = cleaned.replace(/,\s*([}\]])/g, "$1");
  return JSON.parse(cleaned);
}

  const candidateTextModels = Array.from(
    new Set([
      cfg.gemini.textModel || "gemini-3.5-flash-lite",
      "gemini-3.6-flash",
      "gemini-3.7-flash",
      "gemini-3.8-flash",
      "gemini-3.1-flash-lite",
    ])
  );

  let bp = null;
  let lastErr = null;
  for (const model of candidateTextModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const data = await fetchJsonWithRetry(
          url,
          {
            method: "POST",
            headers: {
              "x-goog-api-key": cfg.gemini.apiKey,
              "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: attempt === 1 ? 0.7 : 0.4,
              },
            }),
          },
          { label: `Gemini ${model} blueprint (try ${attempt})`, maxAttempts: 3, timeoutMs: 60000 }
        );

        const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawJson) {
          lastErr = new Error(`Model ${model} tidak mengembalikan JSON blueprint episode.`);
          continue;
        }
        const parsed = parseGeminiJson(rawJson);
        const minScenes = detectedSeries === "bongkar-bisnis" ? 7 : 5;
        const scenesArr = Array.isArray(parsed?.scenes) ? parsed.scenes : [];
        for (const sc of scenesArr) {
          if (sc && !sc.voText) {
            sc.voText = sc.vo || sc.narration || sc.narasi || sc.voiceOver || sc.voiceover || sc.script || sc.text || "";
          }
          if (sc && !sc.subtitleText) {
            sc.subtitleText = sc.subtitle || sc.headline || "";
          }
        }
        const totalVoWords = scenesArr
          .map((sc) => String(sc?.voText || "").trim())
          .join(" ")
          .split(/\s+/)
          .filter(Boolean).length;
        const minWords = detectedSeries === "bongkar-bisnis" ? 145 : 85;
        if (scenesArr.length < minScenes || totalVoWords < minWords) {
          throw new Error(
            `Blueprint terlalu singkat (${scenesArr.length} scenes, ${totalVoWords} kata VO; minimal ${minScenes} scenes & ${minWords} kata).`
          );
        }
        bp = parsed;
        break;
      } catch (err) {
        lastErr = err;
        log("GEMINI", `Blueprint model ${model} attempt ${attempt}/2 gagal: ${err.message}`);
      }
    }
    if (bp) break;
  }
  if (!bp) {
    throw lastErr || new Error("Gagal mem-parse JSON blueprint episode dari Gemini.");
  }
  if (detectedSeries === "bongkar-bisnis") {
    bp.seriesType = "bongkar-bisnis";
  } else if (bp.seriesType !== "mending-mana" && bp.seriesType !== "bongkar-bisnis") {
    bp.seriesType = detectedSeries === "mending-mana" ? "mending-mana" : "jebakan";
  }

  const epNumMatch = String(topicRow.topic_id || "").match(/(\d+)/);
  const epNum = epNumMatch ? String(parseInt(epNumMatch[1], 10)) : "";
  const defaultPrefix =
    bp.seriesType === "mending-mana"
      ? "MENDING MANA"
      : bp.seriesType === "bongkar-bisnis"
      ? "BONGKAR BISNIS"
      : "JEBAKAN";
  if (epNum) {
    bp.seriesTitle = `${defaultPrefix} #${epNum}`;
  } else if (!bp.seriesTitle || /#\.\.\.|#\s*$/.test(String(bp.seriesTitle))) {
    bp.seriesTitle = defaultPrefix;
  }
  bp.title_yt = ensureHashtagShorts(topicRow.title_yt || bp.title_yt);
  bp.caption_ig = topicRow.caption_ig || bp.caption_ig || bp.description_yt;
  bp.caption_fb = topicRow.caption_fb || bp.caption_fb || bp.caption_ig;
  bp.caption_tiktok = topicRow.caption_tiktok || bp.caption_tiktok || bp.caption_ig;
  bp.description_yt = bp.description_yt || `${bp.title_yt}\n\n${bp.caption_ig}`;
  bp.outroVoText =
    bp.outroVoText ||
    (bp.seriesType === "mending-mana"
      ? "Kalau lo, tim mana? Komen di bawah ya!"
      : bp.seriesType === "bongkar-bisnis"
      ? "Menurut lo gimana? Komen bisnis apa lagi yang mau gue bongkar!"
      : "Menurut lo gimana? Komen di bawah ya!");
  if (bp.seriesType === "bongkar-bisnis" && !bp.outroCtaLine2) {
    bp.outroCtaLine2 = "KOMEN BISNIS APA LAGI? ↓";
  }

  if (!Array.isArray(bp.scenes) || bp.scenes.length === 0) {
    throw new Error("Blueprint Gemini tidak memiliki daftar scenes.");
  }

  bp.caseTitle = String(bp.caseTitle || bp.seriesTitle || "NGERTI FINANSIAL").slice(0, 28);

  // Sanitize scene fields, bar ratios & colors so Remotion & TTS never see undefined/.length crashes
  bp.scenes = bp.scenes.map((rawSc, sIdx) => {
    const sc = { ...(rawSc || {}) };
    sc.kind = sc.kind || "hook_duel";
    sc.topTag = String(sc.topTag || `${bp.seriesTitle || "NGERTI FINANSIAL"} • BAGIAN ${sIdx + 1}`);
    sc.headline = String(sc.headline || bp.caseTitle || "FAKTA FINANSIAL");
    sc.voText = String(sc.voText || sc.subline || sc.headline || "Simak hitungan lengkapnya.");
    sc.subtitleText = String(sc.subtitleText || sc.headline);

    if (Array.isArray(sc.bars)) {
      sc.bars = sc.bars.map((b, idx) => {
        const raw = Number(String(b?.ratio ?? "").replace("%", "").trim());
        const norm = Number.isFinite(raw) ? (raw > 1 ? raw / 100 : raw) : 0.45 + idx * 0.2;
        const allowedColors = ["red", "navy", "green", "yellow"];
        const safeColor = allowedColors.includes(String(b?.color || "").toLowerCase())
          ? String(b.color).toLowerCase()
          : idx === 0
          ? "navy"
          : "green";
        return {
          ...b,
          label: String(b?.label || `Opsi ${idx + 1}`),
          valueText: String(b?.valueText || "—"),
          ratio: Math.max(0.2, Math.min(0.98, norm)),
          color: safeColor,
        };
      });
    }
    return sc;
  });

  log("CONTENT", `Blueprint SOP v2.1 generated: ${bp.seriesTitle} — ${bp.caseTitle} (${bp.scenes.length} scenes)`);
  return bp;
}

/**
 * Generate WAV audio via Gemini TTS (interactions API) with automatic fallback across TTS models
 * when Free Tier daily quota (10 req/day) on a specific TTS model is reached.
 */
async function synthesizeTtsWithFallback(cfg, text) {
  const style =
    "Confident, firm, sharp Indonesian male finfluencer style, slightly brisk pace (about 1.05x speed), neutral Jakarta accent, neutral pitch, punchy short-form video delivery with crisp articulation and strong emphasis on key numbers and punchlines.";

  const candidateModels = Array.from(
    new Set([
      cfg.gemini.ttsModel || "gemini-3.8-flash-tts",
      "gemini-3.8-flash-lite-tts",
      "gemini-3.1-flash-tts-preview",
    ])
  );

  let lastErr;
  for (const model of candidateModels) {
    try {
      const data = await fetchJsonWithRetry(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "x-goog-api-key": cfg.gemini.apiKey,
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify({
            model,
            input: [
              {
                type: "user_input",
                content: [
                  model.includes("3.8")
                    ? {
                        type: "text",
                        text,
                        annotations: [{ type: "speech_metadata", style }],
                      }
                    : {
                        type: "text",
                        text,
                      },
                ],
              },
            ],
            response_format: { type: "audio" },
            generation_config: {
              speech_config: [{ voice: cfg.gemini.ttsVoice }],
            },
          }),
        },
        {
          label: `Gemini TTS (${model})`,
          maxAttempts: 3,
          timeoutMs: 60000,
          shouldRetry: (err) => {
            const msg = String(err?.message || "");
            if (/requests per day|limit:\s*0\b|not supported for model/i.test(msg)) return false;
            return true;
          },
        }
      );

      let audioB64 = null;
      for (const step of data.steps || []) {
        if (step.type === "model_output") {
          for (const c of step.content || []) {
            if (c.type === "audio" && c.data) audioB64 = c.data;
          }
        }
      }
      if (!audioB64) throw new Error(`Gemini TTS (${model}) tidak mengembalikan data audio.`);

      const wavBuf = Buffer.from(audioB64, "base64");
      const sampleCount = (wavBuf.length - 44) / 2;
      const pcm = new Float32Array(sampleCount);
      for (let i = 0; i < sampleCount; i++) {
        pcm[i] = wavBuf.readInt16LE(44 + i * 2) / 32768.0;
      }

      log("TTS", `Berhasil generate audio via ${model} (${(sampleCount / SR).toFixed(2)}s).`);
      return pcm;
    } catch (err) {
      lastErr = err;
      const errTxt = String(err?.message || err || "Unknown TTS error");
      log("TTS", `Model ${model} gagal/habis kuota (${errTxt.slice(0, 120)}), mencoba fallback berikutnya...`);
    }
  }

  throw lastErr || new Error("Seluruh model Gemini TTS gagal mengembalikan audio.");
}

/**
 * Split a batched PCM recording into N segments using the (N-1) widest RMS silence pauses,
 * with word-count proportional fallback if fewer clean pauses are detected.
 */
function splitPcmByPauses(pcm, texts) {
  const safePcm = pcm && pcm.length > 0 ? pcm : new Float32Array(Math.round(SR * 2));
  const safeTexts = Array.isArray(texts) && texts.length > 0 ? texts : [""];
  const n = safeTexts.length;
  if (n <= 1) return [safePcm];

  // Trim outer silence first
  let s0 = 0;
  let s1 = safePcm.length - 1;
  while (s0 < s1 && Math.abs(safePcm[s0]) < 0.014) s0++;
  while (s1 > s0 && Math.abs(safePcm[s1]) < 0.014) s1--;
  const trimmed = safePcm.slice(
    Math.max(0, s0 - Math.round(0.03 * SR)),
    Math.min(safePcm.length, s1 + Math.round(0.05 * SR))
  );

  // Find internal silence intervals >= 0.28s using 40ms RMS windows
  const win = Math.round(SR * 0.04);
  const silences = [];
  let inSil = false;
  let silStart = 0;

  for (let i = 0; i < trimmed.length; i += win) {
    let sumSq = 0;
    const count = Math.min(win, trimmed.length - i);
    for (let j = 0; j < count; j++) sumSq += trimmed[i + j] * trimmed[i + j];
    const rms = Math.sqrt(sumSq / count);
    if (rms < 0.015) {
      if (!inSil) {
        inSil = true;
        silStart = i;
      }
    } else if (inSil) {
      const len = i - silStart;
      if (silStart > SR * 0.6 && len >= SR * 0.28) {
        silences.push({ start: silStart, end: i, mid: Math.round((silStart + i) / 2), len });
      }
      inSil = false;
    }
  }

  // Pick top (n-1) longest silence pauses, sorted chronologically
  if (silences.length >= n - 1) {
    const topCuts = silences
      .sort((a, b) => b.len - a.len)
      .slice(0, n - 1)
      .sort((a, b) => a.mid - b.mid);

    const out = [];
    let prev = 0;
    for (const cut of topCuts) {
      out.push(trimmed.slice(prev, cut.start + Math.round(0.04 * SR)));
      prev = Math.max(0, cut.end - Math.round(0.03 * SR));
    }
    out.push(trimmed.slice(prev));
    return out;
  }

  // Proportional fallback by word count
  const wordCounts = texts.map((t) => Math.max(1, String(t || "").trim().split(/\s+/).length));
  const totalWords = wordCounts.reduce((a, b) => a + b, 0);
  const out = [];
  let cursor = 0;
  for (let i = 0; i < n; i++) {
    const sliceLen = i === n - 1 ? trimmed.length - cursor : Math.round((wordCounts[i] / totalWords) * trimmed.length);
    out.push(trimmed.slice(cursor, cursor + sliceLen));
    cursor += sliceLen;
  }
  return out;
}

function writeWavMono16(filePath, samples) {
  const dataLen = samples.length * 2;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

function mixSfxChime(master, timeSec, freq = 1568, amp = 0.22) {
  const idx = Math.round(timeSec * SR);
  const n = Math.round(0.35 * SR);
  for (let i = 0; i < n && idx + i < master.length; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.005) * Math.exp(-t * 9);
    master[idx + i] += Math.sin(2 * Math.PI * freq * t) * env * amp;
  }
}

function mixSfxStamp(master, timeSec, amp = 0.34) {
  const idx = Math.round(timeSec * SR);
  const n = Math.round(0.45 * SR);
  for (let i = 0; i < n && idx + i < master.length; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.005) * Math.exp(-t * 6.5);
    const sig =
      Math.sin(2 * Math.PI * 110 * t) * 0.5 +
      Math.sin(2 * Math.PI * 165 * t) * 0.3 +
      Math.sin(2 * Math.PI * (95 * Math.exp(-t * 24)) * t) * 0.5;
    master[idx + i] += sig * env * amp;
  }
}

/**
 * Generates VO audio per scene + mandatory Outro CTA VO, stitches + mixes procedural SFX,
 * aligns scene & subtitle frames, and renders final 1080x1920 H.264 MP4.
 */
export async function generateAndRenderEpisode(cfg, topicRow, options = {}) {
  const bp = options.blueprint || (await generateContentBlueprint(cfg, topicRow));
  const slug = sanitizeSlug(topicRow.topic_id, "ep");

  fs.mkdirSync(cfg.tempDir, { recursive: true });
  const localVideoPath = path.join(cfg.tempDir, `render_${slug}_${Date.now()}.mp4`);

  if (cfg.dryRun) {
    fs.writeFileSync(localVideoPath, Buffer.from("DRY_RUN_PLACEHOLDER_MP4"));
    log("RENDER", `[DRY_RUN] Placeholder video ditulis: ${localVideoPath}`);
    return {
      localVideoPath,
      blueprint: bp,
      durationSec: bp.seriesType === "bongkar-bisnis" ? 82 : 55,
      serveUrl: null,
    };
  }

  // Generate ALL scene VOs + mandatory Outro CTA VO in just 2 batched TTS calls (saves 3x Free Tier quota!)
  const splitIdx = Math.ceil(bp.scenes.length / 2);
  const partAScenes = bp.scenes.slice(0, splitIdx);
  const partBTexts = [...bp.scenes.slice(splitIdx).map((s) => s.voText), bp.outroVoText];

  log("TTS", `Generating batched VO Part A (${partAScenes.length} scenes) & Part B (${partBTexts.length} segments)...`);
  const partAPcm = await synthesizeTtsWithFallback(
    cfg,
    partAScenes.map((s) => s.voText).join("\n\n<short pause> <short pause>\n\n")
  );
  const partBPcm = await synthesizeTtsWithFallback(
    cfg,
    partBTexts.join("\n\n<short pause> <short pause>\n\n")
  );

  const partASegments = splitPcmByPauses(partAPcm, partAScenes.map((s) => s.voText));
  const partBSegments = splitPcmByPauses(partBPcm, partBTexts);

  const scenePcms = [...partASegments, ...partBSegments.slice(0, Math.max(0, partBSegments.length - 1))].map(
    (seg) => (seg && seg.length > 0 ? seg : new Float32Array(Math.round(SR * 1.5)))
  );
  const outroPcmRaw = partBSegments[partBSegments.length - 1];
  const outroPcm = outroPcmRaw && outroPcmRaw.length > 0 ? outroPcmRaw : new Float32Array(Math.round(SR * 1.5));

  const gapSec = 0.30;
  const outroTailHoldSec = 1.65;
  let totalSamples = Math.round(0.15 * SR);
  for (const pcm of scenePcms) {
    totalSamples += pcm.length + Math.round(gapSec * SR);
  }
  const outroStartSec = totalSamples / SR;
  totalSamples += outroPcm.length + Math.round(outroTailHoldSec * SR);

  const totalFrames = Math.ceil((totalSamples / SR) * FPS);
  totalSamples = Math.round((totalFrames / FPS) * SR);
  const master = new Float32Array(totalSamples);

  const alignedScenes = [];
  const subtitles = [];
  const fadeSamples = Math.round(0.008 * SR);
  let cursor = Math.round(0.15 * SR);

  for (let i = 0; i < bp.scenes.length; i++) {
    const sc = bp.scenes[i];
    const pcm = scenePcms[i];
    const startSec = cursor / SR;

    for (let k = 0; k < pcm.length; k++) {
      let g = 1.0;
      if (k < fadeSamples) g = k / fadeSamples;
      else if (k > pcm.length - fadeSamples) g = (pcm.length - k) / fadeSamples;
      master[cursor + k] = pcm[k] * g;
    }

    const endSec = (cursor + pcm.length + Math.round(gapSec * SR)) / SR;
    const startFrame = Math.round(startSec * FPS);
    const endFrame = Math.round(endSec * FPS);

    if (sc.kind === "xray_calc") mixSfxChime(master, startSec, 784, 0.22);
    else mixSfxChime(master, startSec, 1318, 0.16);
    if (sc.stampText) mixSfxStamp(master, startSec + Math.min(2.4, (endSec - startSec) * 0.46), 0.34);

    alignedScenes.push({ ...sc, start: startFrame, end: endFrame });
    subtitles.push({
      start: startFrame + 2,
      end: Math.max(startFrame + 15, endFrame - 2),
      text: sc.subtitleText || sc.headline,
    });

    cursor += pcm.length + Math.round(gapSec * SR);
  }

  // Place Outro CTA VO & Outro CTA Subtitle
  const outroStartFrame = Math.round(outroStartSec * FPS);
  for (let k = 0; k < outroPcm.length; k++) {
    let g = 1.0;
    if (k < fadeSamples) g = k / fadeSamples;
    else if (k > outroPcm.length - fadeSamples) g = (outroPcm.length - k) / fadeSamples;
    master[cursor + k] = outroPcm[k] * g;
  }
  const outroVoEndFrame = Math.round((cursor + outroPcm.length) / SR * FPS);
  subtitles.push({
    start: outroStartFrame + 2,
    end: Math.min(totalFrames - 4, Math.max(outroStartFrame + 30, outroVoEndFrame + 6)),
    text: `${bp.outroCtaLine1 || "Menurut lo gimana?"} {{KOMEN DI BAWAH!}}`,
  });

  // Outro chime
  mixSfxChime(master, outroStartSec, 1046.5, 0.22);

  // Peak normalize safely
  let peak = 0;
  for (let i = 0; i < master.length; i++) {
    const a = Math.abs(master[i]);
    if (a > peak) peak = a;
  }
  if (peak > 0.88) {
    const scale = 0.86 / peak;
    for (let i = 0; i < master.length; i++) master[i] *= scale;
  }

  const audioRelPath = `auto/${slug}_${Date.now()}_mixed.wav`;
  const audioAbsPath = path.resolve(process.cwd(), "public", audioRelPath);
  writeWavMono16(audioAbsPath, master);

  const resolvedSeriesType =
    bp.seriesType === "mending-mana" || bp.seriesType === "bongkar-bisnis"
      ? bp.seriesType
      : "jebakan";

  const inputProps = {
    seriesType: resolvedSeriesType,
    seriesTitle: bp.seriesTitle || "JEBAKAN",
    caseTitle: bp.caseTitle || slug.toUpperCase(),
    audioFile: audioRelPath,
    totalFrames,
    outroStartFrame,
    outroBadge:
      bp.seriesType === "mending-mana"
        ? `${bp.seriesTitle} • VERDICT`
        : bp.seriesType === "bongkar-bisnis"
        ? `${bp.seriesTitle} • DIBONGKAR`
        : `${bp.seriesTitle} • TERBONGKAR`,
    outroCtaLine1:
      bp.outroCtaLine1 ||
      (bp.seriesType === "mending-mana" ? "Kalau lo, tim mana?" : "Menurut lo gimana?"),
    outroCtaLine2:
      bp.outroCtaLine2 ||
      (bp.seriesType === "bongkar-bisnis" ? "KOMEN BISNIS APA LAGI? ↓" : "KOMEN DI BAWAH ↓"),
    hookCoverTop: bp.coverHeadlineTop || bp.caseTitle,
    hookCoverPill: bp.coverHeadlinePill || "",
    hookCoverCallout: bp.coverCallout || "",
    coverImageFile: options.coverObjectFile || undefined,
    scenes: alignedScenes,
    subtitles,
  };

  let serveUrl = null;
  try {
    serveUrl = await getOrBuildBundle();

    const composition = await selectComposition({
      serveUrl,
      id: "AutoEpisode",
      inputProps,
    });

    log(
      "RENDER",
      `Merender AutoEpisode (${totalFrames} frames / ${(totalFrames / FPS).toFixed(1)}s, concurrency=${cfg.remotionConcurrency})...`
    );

    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      audioCodec: "aac",
      audioBitrate: "192k",
      crf: 18,
      pixelFormat: "yuv420p",
      concurrency: cfg.remotionConcurrency,
      outputLocation: localVideoPath,
      inputProps,
    });

    log("RENDER", `Video sementara selesai dirender: ${localVideoPath}`);
  } finally {
    try {
      if (fs.existsSync(audioAbsPath)) fs.unlinkSync(audioAbsPath);
    } catch {
      // ignore cleanup error
    }
  }

  return {
    localVideoPath,
    blueprint: bp,
    durationSec: +(totalFrames / FPS).toFixed(1),
    serveUrl,
  };
}
