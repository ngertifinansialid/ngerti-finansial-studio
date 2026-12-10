# NGERTI FINANSIAL — Production Playbook & SOP v2.1

Semua konten video & cover thumbnail **Ngerti Finansial** memakai **1 identitas visual & audio yang sama**, terbagi menjadi **3 tipe seri flagship**: **`JEBAKAN`**, **`MENDING MANA`**, dan **`BONGKAR BISNIS`**.

---

## 1. Logo Resmi & Palet Warna Brand (Locked)
- **Logo Resmi (`public/brand/nf_logo.jpg` & komponen `NFLogoBadge`):**
  - Balon bicara lingkaran garis kuning emas `#FFD600` berlatar gelap `#0B0F17`, huruf miring `NF` (`N` kuning `#FFD600`, `F` putih `#FFFFFF`), teks `NGERTI FINANSIAL` + pill `ID`, serta tagline **`BIAR NGGAK CUMA DENGAR, TAPI NGERTI.`**.
  - Wajib hadir di Header (`NFLogoBadge` di kanan atas), layar penutup (`NFOutro`), dan Cover Thumbnail (`AutoCover`).
- **Palet Warna Senada Logo:**
  - Latar Utama: Putih bersih `#FFFFFF` + grid tipis `#E8ECEF` (54px)
  - Gelap / Ink Primer: `#0B0F17` & Navy `#0A2540`
  - Kuning Emas Brand: `#FFD600`
  - Hijau Cuan: `#00C853` · Merah Alert/Boncos: `#FF3B30`
  - Mode X-RAY: Deep Navy `#06182C` + grid `#0E3358` + cyan `#38BDF8`
- **Format Video:** `1080×1920` (9:16), `30 fps`, H.264 + AAC 192kbps, `--concurrency=8` (cloud `2–4`).

---

## 2. SOP Kualitas Visual, Layout & Cover (Berlaku untuk Semua 3 Seri)
1. **Zero Overflow (Anti-Lewat Border):**
   - Semua teks variabel wajib dibungkus `<foreignObject>` HTML/CSS dengan *word-wrap* dan *adaptive font-size* sehingga tidak pernah melewati border kartu, lingkaran `VS`, atau tepi layar.
2. **Wajib Ilustrasi & Ikon Relevan (Dilarang Polosan):**
   - Setiap scene wajib menampilkan ilustrasi tematik relevan (`src/shared/EditorialIllustrations.tsx`) + ikon reaksi (`arrow_up`, `arrow_down`, `emoji_smile`, `emoji_cry`, `emoji_shock`, `warning`, stempel merah).
3. **Outro CTA Wajib Muncul:**
   - Wajib menutup dengan `NFOutro` (logo resmi NF, tagline `BIAR NGGAK CUMA DENGAR, TAPI NGERTI.`, kotak kuning CTA komentar, dan tombol `FOLLOW FOR MORE`) + VO CTA + subtitle CTA.
4. **Cover Thumbnail (`@kalbotau` Layout + Brand NF):**
   - `1080×1920` PNG (safe zone 3:4 `top: 250px..bottom: 250px`), judul 2 baris kontras, objek diorama 3D/isometrik besar di tengah + panah callout, logo resmi & tagline. Di cloud mode diunggah ke Google Drive (`cover_url`) dan otomatis dipasang ke IG Reels / YouTube / Facebook.

---

## 3. Tiga Tipe Seri Konten

| Elemen | Seri 1: **`JEBAKAN`** | Seri 2: **`MENDING MANA`** | Seri 3: **`BONGKAR BISNIS`** |
|---|---|---|---|
| **Fokus Konten** | Psikologi harga & trik marketing | Duel head-to-head finansial/produk | Bedah hitung modal, masalah, twist & untung bersih bisnis riil |
| **Deteksi Sheet** | `JB-...` / `Jebakan:` | `MM-...` / `vs` | `BB-...` / `Bongkar` |
| **Durasi Target** | 50–65 detik | 55–65 detik | **75–88 detik (maks 90 detik agar aman di IG/FB/YT/TikTok)** |
| **Header Kiri** | Dot merah + `JEBAKAN #X` | Dot kuning + `MENDING MANA #X` | Dot hijau + `BONGKAR BISNIS #X` |
| **Header Kanan** | `KASUS: <TOPIK>` + Logo `NF` | `DUEL: <A vs B>` + Logo `NF` | `BISNIS: <NAMA>` + Logo `NF` |
| **CTA Outro** | `Menurut lo gimana?` / `KOMEN DI BAWAH ↓` | `Kalau lo, tim mana?` / `KOMEN DI BAWAH ↓` | `Menurut lo gimana?` / `KOMEN BISNIS APA LAGI? ↓` |

---

## 4. Struktur Baku Seri 3: `BONGKAR BISNIS` (75–88 Detik)
Rumus wajib berurutan:
**`MODAL → MASALAH 1 → UPGRADE 1 → MASALAH 2 → UPGRADE 2 → TWIST → BIAYA TERSEMBUNYI → BEP → VERDICT`**

1. **Hook (0–3s) — Wajib 2 Angka Kontras:** *"Modal [Rp X] doang, omzetnya bisa [Rp Y] per bulan? Bongkar bisnis [NAMA BISNIS]!"* (Dilarang "Halo guys").
2. **Modal Awal — 1 Set Doang:** Pecah 1 unit terkecil (`Barang Utama + Barang Pendukung = Modal 1 Set`, `Harga Jual × Kapasitas = Omzet Harian 1 Set`).
3. **Masalah #1 — Antrean / Sepi / Capek + Upgrade #1:** Tampilkan bottleneck kapasitas → tambah unit/kapasitas → efek kenaikan Modal & Omzet.
4. **Masalah #2 — Kenyamanan + Upgrade #2:** Panas/kursi/antre lama → upgrade kenyamanan (`Rp..`) → harga jual naik → omzet naik.
5. **Twist — Uangnya Bukan dari Sini:** Produk sampingan (kopi, rice bowl, deterjen, pomade, aksesoris) omzetnya mengalahkan atau menyamai bisnis utama!
6. **Biaya Tersembunyi (`[X-RAY]` — Pembeda NF):** Potong `Omzet Gabungan` dengan checklist biaya riil (HPP/bahan, gaji karyawan, sewa tempat, listrik+air+internet, service/maintenance, pajak/QRIS, marketing) → `Untung Bersih / Bulan` menyusut drastis.
7. **BEP + Verdict 2 Sisi + Outro CTA:** `Total Modal ÷ Untung Bersih = BEP [..] bulan`, wajib 2 sisi (`WORTH IT KALAU ...` vs `GAK WORTH IT KALAU ...`), ditutup CTA *"Menurut lo gimana? Komen BISNIS apa lagi yang mau gue bongkar?"*.

### Cheat Sheet 15 Poin Wajib (Diisi Otomatis / Hybrid Sebelum Render)
`NAMA BISNIS` · `MODAL 1 SET` · `HARGA JUAL / UNIT` · `OMZET 1 SET / HARI` · `MASALAH #1` · `SOLUSI #1 + BIAYA` · `MASALAH #2` · `SOLUSI #2 + BIAYA` · `TWIST / PRODUK SAMPINGAN` · `TOTAL OMZET / BULAN` · `TOTAL BIAYA / BULAN` · `UNTUNG BERSIH / BULAN` · `TOTAL MODAL AWAL` · `BEP (BULAN)` · `WORTH IT KALAU` · `GAK WORTH IT KALAU`.
