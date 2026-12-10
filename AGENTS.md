# Ngerti Finansial Studio — Workspace Rules (SOP v2.1)

When working in this workspace (`ngerti-finansial-studio`), always follow these project rules:

1. **Three Flagship Series (`JEBAKAN`, `MENDING MANA`, & `BONGKAR BISNIS`):**
   - **`JEBAKAN`** (`seriesType="jebakan"`, `JB-` / `Jebakan:`): header `JEBAKAN #X` / `KASUS: ...`, 50–65s.
   - **`MENDING MANA`** (`seriesType="mending-mana"`, `MM-` / `vs`): header `MENDING MANA #X` / `DUEL: A vs B`, 55–65s.
   - **`BONGKAR BISNIS`** (`seriesType="bongkar-bisnis"`, `BB-` / `Bongkar`): header `BONGKAR BISNIS #X` / `BISNIS: <NAMA>`, **75–88s (max 90s for IG/FB/YT/TikTok API compatibility)**, following the strict 7-beat structure (`Hook 2 Angka -> Modal 1 Set -> Masalah #1 + Upgrade -> Masalah #2 + Upgrade -> Twist Sampingan -> [X-RAY] Biaya Tersembunyi -> BEP + Verdict 2 Sisi`) and 15-point Cheat Sheet.
   - All three series use the **official NF Speech-Bubble Logo** (`public/brand/nf_logo.jpg` + `NFLogoBadge`), matching brand palette (`#FFFFFF` grid `#E8ECEF`, `#0B0F17` dark ink, `#0A2540` navy, `#FFD600` gold-yellow, `#00C853` green, `#FF3B30` red, `#06182C` X-Ray), and tagline **`BIAR NGGAK CUMA DENGAR, TAPI NGERTI.`** as documented in [BRAND_PLAYBOOK.md](./BRAND_PLAYBOOK.md).
2. **Zero-Overflow Layout Guardrail:**
   - Never use raw unbounded SVG `<text>` for variable-length titles, quotes, card values, or labels. Always wrap variable text inside bounded `<foreignObject>` containers with CSS wrapping/clamping so text **never crosses borders, `VS` badges, or frame edges**.
3. **Mandatory Rich Illustrations & Reaction Icons (No Plain Text-Only Scenes):**
   - Every video scene MUST include a topic-relevant editorial illustration from `src/shared/EditorialIllustrations.tsx` plus expressive reaction icons (`arrow_up`, `arrow_down`, `emoji_smile`, `emoji_cry`, `emoji_shock`, `warning`, tilted red stamp).
4. **Mandatory Outro CTA:**
   - Every episode MUST close with `NFOutro` (3.5–4s) displaying the official NF logo, tagline `BIAR NGGAK CUMA DENGAR, TAPI NGERTI.`, yellow comment CTA box (`Menurut lo gimana?` / `Kalau lo, tim mana?` + `KOMEN DI BAWAH ↓` or `KOMEN BISNIS APA LAGI? ↓`), `FOLLOW FOR MORE`, plus spoken VO & subtitle CTA.
5. **Mandatory Cover Thumbnail (`@kalbotau` Layout + NF Brand):**
   - Every episode (local & cloud pipeline) MUST also produce a `1080×1920` PNG Cover Thumbnail (`AutoCover` / `CoverPosters`) using the `@kalbotau`-inspired high-CTR composition. In cloud mode, upload cover PNG to Google Drive, save `cover_url` in Google Sheets, and attach it to IG Reels / YT / FB posts.
6. **Unified Audio Default:** Use `gemini-3.8-flash-tts` (with `gemini-3.8-flash-lite-tts` fallback) with voice `id-id-podcaster-1` in the **confident, punchy ~1.05x Indonesian finfluencer style**, `<SignatureBGM />` (`public/bgm/nf_signature_bgm.wav`), plus synced procedural SFX.
7. **Windows PowerShell Execution:** Prepend `$env:USERPROFILE\.local\node` to `$env:Path` and call `node.exe`, `npm.cmd`, or `.\node_modules\.bin\remotion.cmd` (never `.ps1` shims).
8. **Preview Verification Before Full Render:** Always render scene & cover stills using `node.exe scripts/render-previews.mjs ...` and visually inspect every PNG with `read_file` to confirm zero border overflow and rich illustrations.
