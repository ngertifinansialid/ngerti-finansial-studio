# Panduan Step-by-Step Setup Cloud Auto-Post (Ngerti Finansial Studio)

Panduan ini memandu Anda dari nol sampai sistem **generate video otomatis + simpan ke Google Drive + tracking di Google Sheets + auto-post ke YouTube Shorts, Instagram Reels, Facebook Reels, dan TikTok** berjalan otomatis setiap 1 jam di cloud (GitHub Actions) tanpa komputer lokal menyala.

---

## Ringkasan Arsitektur

```text
Google Sheets (Queue: status = Pending)
        │  (setiap 1 jam oleh GitHub Actions)
        ▼
[1] Lock 1 baris teratas -> status = Processing
[2] Gemini API -> Naskah + Storyboard + Copywriting (YT #Shorts, IG, FB, TikTok)
[3] Gemini 3.8 TTS + SFX + Remotion -> Render MP4 sementara
[4] Upload MP4 ke Google Drive -> Set anyone(reader) -> Hapus MP4 lokal
[5] Publish terpisah per platform:
      • YouTube Shorts  (stream langsung dari Google Drive API)
      • Instagram Reels (tarik via direct download URL Drive)
      • Facebook Reels  (tarik via direct download URL Drive)
      • TikTok          (FILE_UPLOAD dari buffer Drive)
[6] Update Google Sheets -> Published_All / Partial_Published / Failed
```

---

## Tahap 1 — Siapkan Google Drive & Google Sheets (3 Menit)

### 1.1 Buat Folder Output di Google Drive
1. Buka [Google Drive](https://drive.google.com/).
2. Buat folder baru, misalnya **`Ngerti Finansial Auto Videos`**.
3. Buka folder tersebut lalu lihat URL di browser:
   ```text
   https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOpQrStUvWxYz
   ```
4. Bagian setelah `/folders/` itulah **`GOOGLE_DRIVE_FOLDER_ID`** Anda. Simpan dulu di catatan.

### 1.2 Buat File Google Sheets Antrean
1. Buka [Google Sheets](https://sheets.google.com/) dan buat spreadsheet baru, misalnya **`Ngerti Finansial Content Queue`**.
2. Lihat URL spreadsheet di browser:
   ```text
   https://docs.google.com/spreadsheets/d/1ZxYvWuTsRqPoNmLkJiHgFeDcBa/edit#gid=0
   ```
3. Bagian di antara `/d/` dan `/edit` itulah **`GOOGLE_SHEET_ID`** Anda.
4. *(Header 15 kolom tidak perlu diketik manual — nanti otomatis dibuat oleh perintah `npm run sheet:init`.)*

---

## Tahap 2 — Setup Google Cloud (Drive + Sheets + YouTube Shorts) (10 Menit)

Dengan `GOOGLE_AUTH_MODE=oauth`, **1 set OAuth 2.0** sekaligus dipakai untuk **YouTube Upload + Google Drive + Google Sheets** (paling mudah dan langsung memakai kuota Google Drive akun Gmail Anda).

1. Buka [Google Cloud Console](https://console.cloud.google.com/) → buat project baru, misalnya **`ngerti-finansial-autopost`**.
2. Masuk ke **APIs & Services → Library**, cari lalu klik **Enable** untuk 3 API ini:
   - **Google Drive API**
   - **Google Sheets API**
   - **YouTube Data API v3**
3. Masuk ke **APIs & Services → OAuth consent screen**:
   - Pilih **External** → klik **Create**.
   - Isi **App name** (`Ngerti Finansial Studio`), **User support email**, dan **Developer contact email** → Save & Continue.
   - Pada bagian **Test users**, klik **Add Users** → masukkan alamat email Gmail channel YouTube & Google Drive Anda.
   - *(Penting untuk produksi 24/7: saat status masih "Testing", refresh token Google akan kedaluwarsa setiap 7 hari. Agar tidak pernah kedaluwarsa, klik **Publish App** di halaman OAuth consent screen setelah selesai tes.)*
4. Masuk ke **APIs & Services → Credentials → + Create Credentials → OAuth client ID**:
   - Application type: **Web application**
   - Name: `NF Cloud Automation`
   - Authorized redirect URIs → klik **+ Add URI**, masukkan persis:
     ```text
     http://localhost:3456/oauth2callback
     ```
   - Klik **Create**, lalu salin **Client ID** (`YT_CLIENT_ID`) dan **Client Secret** (`YT_CLIENT_SECRET`).

### Ambil `YT_REFRESH_TOKEN` (Sekali Klik)
1. Salin file `.env.example` menjadi `.env` di folder project ini.
2. Isi sementara di `.env`:
   ```env
   YT_CLIENT_ID=isi_client_id_anda
   YT_CLIENT_SECRET=isi_client_secret_anda
   ```
3. Jalankan perintah berikut di PowerShell (dari folder `ngerti-finansial-studio`):
   ```powershell
   $env:Path = "$env:USERPROFILE\.local\node;" + $env:Path
   npm.cmd run auth:google
   ```
4. Buka URL yang muncul di terminal lewat browser → login akun Google Anda → klik **Continue / Allow** untuk izin YouTube, Drive, dan Sheets.
5. Terminal akan mencetak:
   ```text
   YT_REFRESH_TOKEN=1//0gxxxxxxxxxxxxxxxxx
   ```
   Salin nilai tersebut ke `.env`.

---

## Tahap 3 — Setup Meta Developers (Instagram Reels & Facebook Page) (10 Menit)

### Prasyarat Akun
- Akun Instagram sudah diubah ke **Professional (Business atau Creator)**.
- Akun Instagram sudah **ditautkan (linked)** ke sebuah **Facebook Page** (bisa dicek di Facebook Page → *Settings → Linked Accounts → Instagram*).

### Langkah di Meta for Developers
1. Buka [Meta for Developers](https://developers.facebook.com/) → **My Apps → Create App**.
2. Pilih use case **Other → Business**, beri nama app (misal `NF AutoPost`).
3. Tambahkan produk **Facebook Login for Business** dan **Instagram** (jika belum otomatis aktif).
4. Buka [Graph API Explorer](https://developers.facebook.com/tools/explorer/):
   - Di kanan atas pilih **Meta App** yang baru Anda buat.
   - Di bagian **Permissions**, tambahkan 5 permission ini:
     - `pages_show_list`
     - `pages_read_engagement`
     - `pages_manage_posts`
     - `instagram_basic`
     - `instagram_content_publish`
   - Klik **Generate Access Token** → login Facebook → centang Facebook Page & akun Instagram target Anda.
5. **Ubah menjadi Long-Lived Token (agar tidak kedaluwarsa 1 jam!):**
   - Buka [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/), paste token sementara tadi → klik **Debug** → klik tombol **Extend Access Token** di bagian bawah untuk mendapatkan **Long-Lived User Token** (berlaku 60 hari).
   - Kembali ke **Graph API Explorer**, paste **Long-Lived User Token** tersebut di kolom *Access Token*, lalu jalankan query GET:
     ```text
     me/accounts?fields=id,name,access_token,instagram_business_account
     ```
   - Dari hasil JSON untuk Page Anda, ambil 3 nilai penting:
     - `id` → isi ke **`FB_PAGE_ID`**
     - `access_token` → ini adalah **Never-Expiring Page Access Token**! Isi ke **`FB_PAGE_ACCESS_TOKEN`** DAN **`IG_ACCESS_TOKEN`**
     - `instagram_business_account.id` → isi ke **`IG_USER_ID`**

---

## Tahap 4 — Setup TikTok for Developers (Content Posting API v2) (10 Menit)

*(Opsional: jika Anda belum siap dengan TikTok, cukup set `ENABLE_TT_POST=false` di `.env` — YouTube, IG, dan FB tetap jalan normal.)*

1. Buka [TikTok for Developers](https://developers.tiktok.com/) → login → **Manage apps → Create app**.
2. Di menu **Add products**, tambahkan:
   - **Login Kit**
   - **Content Posting API**
3. Pastikan scope berikut aktif: `user.info.basic`, `video.publish`, `video.upload`.
4. Pada bagian **Redirect URI** (Login Kit), tambahkan persis:
   ```text
   http://localhost:3457/tiktok/callback
   ```
5. Salin **Client Key** (`TT_CLIENT_KEY`) dan **Client Secret** (`TT_CLIENT_SECRET`) ke `.env`.
6. Jalankan helper OAuth TikTok di PowerShell:
   ```powershell
   $env:Path = "$env:USERPROFILE\.local\node;" + $env:Path
   npm.cmd run auth:tiktok
   ```
7. Buka URL di browser → login akun TikTok Anda → salin **`TT_REFRESH_TOKEN`** ke `.env`.

> **Catatan Penting Aturan TikTok:**
> - Selama App TikTok belum lulus **Audit / Review**, TikTok mengunci Direct Post hanya ke `TT_PRIVACY_LEVEL=SELF_ONLY` (Private), atau Anda bisa set `TT_POST_MODE=inbox` agar video masuk ke Draft TikTok Anda.
> - Setelah App lulus audit di TikTok Developer Portal, ubah ke `TT_POST_MODE=direct` dan `TT_PRIVACY_LEVEL=PUBLIC_TO_EVERYONE`.

---

## Tahap 5 — Lengkapi `.env`, Inisialisasi Sheet & Uji Lokal (5 Menit)

### 5.1 Cek Isi `.env` Minimal
Pastikan variabel inti ini terisi di `.env`:
```env
GEMINI_API_KEY=...
GOOGLE_DRIVE_FOLDER_ID=...
GOOGLE_SHEET_ID=...
GOOGLE_SHEET_TAB=Queue
GOOGLE_AUTH_MODE=oauth

YT_CLIENT_ID=...
YT_CLIENT_SECRET=...
YT_REFRESH_TOKEN=...
YT_PRIVACY_STATUS=unlisted    # gunakan unlisted/private saat tes pertama!

IG_USER_ID=...
IG_ACCESS_TOKEN=...
FB_PAGE_ID=...
FB_PAGE_ACCESS_TOKEN=...
FB_POST_MODE=reels

TT_CLIENT_KEY=...
TT_CLIENT_SECRET=...
TT_REFRESH_TOKEN=...
TT_POST_MODE=direct
TT_PRIVACY_LEVEL=SELF_ONLY

ENABLE_YT_POST=true
ENABLE_IG_POST=true
ENABLE_FB_POST=true
ENABLE_TT_POST=true
DRY_RUN=false
```

### 5.2 Buat Header 15 Kolom di Google Sheets Otomatis
Jalankan sekali di PowerShell:
```powershell
$env:Path = "$env:USERPROFILE\.local\node;" + $env:Path
node.exe scripts/init-google-sheet.mjs --seed
```
Buka Google Sheets Anda — tab **`Queue`** akan otomatis terisi 15 kolom (`topic_id`, `topic_title`, `title_yt`, `caption_ig`, `caption_fb`, `caption_tiktok`, `status`, `drive_file_id`, `video_url`, `yt_status`, `ig_status`, `fb_status`, `tt_status`, `published_at`, `error_log`) beserta 2 contoh topik `Pending`.

### 5.3 Uji Jalan Lokal (1 Siklus Penuh)
1. Tes simulasi tanpa upload/post dulu:
   ```powershell
   $env:Path = "$env:USERPROFILE\.local\node;" + $env:Path
   npm.cmd run pipeline:dry-run
   ```
2. Tes nyata 1 topik (disarankan sementara set `YT_PRIVACY_STATUS=private`, `ENABLE_IG_POST=false`, `ENABLE_FB_POST=false`, `ENABLE_TT_POST=false` dulu untuk cek Drive + Sheets + YouTube, lalu nyalakan satu per satu):
   ```powershell
   $env:Path = "$env:USERPROFILE\.local\node;" + $env:Path
   npm.cmd run pipeline:run
   ```
3. Cek hasilnya:
   - File `video_{topic_id}_{YYYYMMDD_HHMM}.mp4` muncul di folder Google Drive Anda.
   - Folder `tmp/` lokal tetap kosong (file sementara otomatis terhapus).
   - Baris di Google Sheets berubah menjadi `Published_All` dengan `drive_file_id`, `video_url`, dan status tiap platform terisi.

---

## Tahap 6 — Aktifkan Cloud Cron Setiap 1 Jam di GitHub Actions (5 Menit)

Agar pipeline berjalan otomatis 24/7 **tanpa komputer lokal menyala**:

1. Buat repository **Private** baru di [GitHub](https://github.com/new) (misal `ngerti-finansial-studio`).
2. Push project ini ke GitHub *(file `.env` otomatis diabaikan oleh `.gitignore` sehingga aman)*:
   ```powershell
   git init
   git add .
   git commit -m "Setup Ngerti Finansial Cloud Auto-Post Pipeline"
   git branch -M main
   git remote add origin https://github.com/<username>/ngerti-finansial-studio.git
   git push -u origin main
   ```
3. Buka repository Anda di GitHub → **Settings → Secrets and variables → Actions**:
   - Di tab **Secrets**, klik **New repository secret** dan masukkan:
     - `GEMINI_API_KEY`
     - `GOOGLE_DRIVE_FOLDER_ID`
     - `GOOGLE_SHEET_ID`
     - `YT_CLIENT_ID`
     - `YT_CLIENT_SECRET`
     - `YT_REFRESH_TOKEN`
     - `IG_USER_ID`
     - `IG_ACCESS_TOKEN`
     - `FB_PAGE_ID`
     - `FB_PAGE_ACCESS_TOKEN`
     - `TT_CLIENT_KEY`
     - `TT_CLIENT_SECRET`
     - `TT_REFRESH_TOKEN`
   - *(Opsional)* Di tab **Variables**, atur toggle bila ingin mematikan salah satu platform atau ubah privasi tanpa edit kode:
     - `YT_PRIVACY_STATUS` (`public` / `unlisted` / `private`)
     - `ENABLE_YT_POST`, `ENABLE_IG_POST`, `ENABLE_FB_POST`, `ENABLE_TT_POST` (`true` / `false`)
     - `TT_POST_MODE` (`direct` / `inbox`), `TT_PRIVACY_LEVEL` (`SELF_ONLY` / `PUBLIC_TO_EVERYONE`)
4. Buka tab **Actions → Ngerti Finansial Hourly Auto-Post**:
   - Klik **Run workflow** (coba `dry_run = true` dulu, lalu `false`) untuk memastikan jalan mulus di server Ubuntu GitHub.
   - Selanjutnya, workflow otomatis berjalan **setiap jam (`0 * * * *`)**.

---

## Cara Operasional Harian Anda

Setelah aktif di cloud, tugas Anda hanya **1 hal**:
- Buka Google Sheets tab **`Queue`**, tambahkan baris baru cukup mengisi 3 kolom:
  - `topic_id`: misal `JB-05` atau `MM-06`
  - `topic_title`: misal `JEBAKAN: Kenapa Promo Beli 1 Gratis 1 Lebih Menarik daripada Diskon 50%?`
  - `status`: **`Pending`**
- *(Kolom `title_yt`, `caption_ig`, `caption_fb`, `caption_tiktok` boleh dikosongkan agar diisi otomatis oleh Gemini, atau diisi manual jika Anda ingin teks kustom!)*
- Jika tidak ada baris berstatus `Pending`, cron setiap 1 jam akan langsung **berhenti bersih** dalam beberapa detik tanpa biaya API Gemini/upload.

---

## Troubleshooting Cepat

| Gejala / Error | Penyebab Umum & Solusi |
|---|---|
| `invalid_grant` pada Google/YouTube | OAuth Consent Screen masih berstatus *Testing* (>7 hari) → klik **Publish App** di Google Cloud Console lalu jalankan ulang `npm run auth:google`. |
| Instagram gagal tarik video (`ERROR` saat polling) | Pastikan file MP4 di Google Drive < 100 MB (video 60 detik biasanya 15–25 MB) dan izin `anyone (reader)` aktif. |
| Facebook Reels error permission | Pastikan `FB_PAGE_ACCESS_TOKEN` adalah **Page Access Token** (hasil query `me/accounts`), bukan User Access Token biasa. |
| TikTok error `unaudited_client_can_only_post_to_private_accounts` | App TikTok belum lulus audit → set `TT_PRIVACY_LEVEL=SELF_ONLY` atau `TT_POST_MODE=inbox` sampai audit disetujui. |
| YouTube error `quotaExceeded` | Kuota default YouTube Data API v3 = 10.000 unit/hari (~6 upload/hari). Jangan isi terlalu banyak topik `Pending` melebihi 6/hari sebelum mengajukan kenaikan kuota di Google Cloud Console. |
