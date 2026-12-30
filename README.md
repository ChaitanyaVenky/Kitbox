# Kitbox — Every Tool. In One Box.

**One unified codebase** for **Web (Vercel / PWA)**, **GitHub Pages**, **Windows Desktop (Electron `.exe`)**, and **Android (Capacitor `.apk`)** — featuring **83 privacy-first, 100% offline local tools** across **12 studios**.

- **GitHub Repository:** https://github.com/ChaitanyaVenky/Kitbox
- **GitHub Pages:** https://chaitanyavenky.github.io/Kitbox/
- **Live Web App (Vercel):** https://kitbox-studio.vercel.app
- **Latest Release & Downloads (`v3.1.0`):** https://github.com/ChaitanyaVenky/Kitbox/releases/tag/v3.1.0
  - **Windows Desktop Installer (`.exe`):** [Download Kitbox-Setup-3.1.0.exe](https://github.com/ChaitanyaVenky/Kitbox/releases/download/v3.1.0/Kitbox-Setup-3.1.0.exe)
  - **Android App (`.apk`):** [Download Kitbox-v3.1.0-Android.apk](https://github.com/ChaitanyaVenky/Kitbox/releases/download/v3.1.0/Kitbox-v3.1.0-Android.apk)

---

## Why Kitbox?
- **Original Identity & Icon:** Isometric open toolkit cube with teal-emerald & amber-gold faces, crisp ivory flaps, and a rising coral spark on an obsidian-slate squircle — across Web, Windows `.exe`, Android Adaptive Launcher, and Splash Screens.
- **Zero Uploads & Zero Cloud:** Every PDF, Image, Audio, Video, Data, Archive, and AES-256 Crypto operation runs strictly in your device's local RAM.
- **Zero API Keys & 100% Free:** No cloud API keys, no backend servers, no tracking, no sign-ups.
- **Hard Offline Firewall (Windows Desktop):** `electron/main.cjs` blocks all external outbound network requests at the Electron session layer.
- **Warm Obsidian & Coral-Amber Aesthetic:** Dark (`#09090b`) and Warm Paper Light (`#f7f5f2`) themes with self-hosted `Bricolage Grotesque`, `Instrument Serif`, `Plus Jakarta Sans`, and `Fira Code` fonts.

---

## All 12 Studios (83 Offline Tools)

| Studio | Tools | Highlights |
| :--- | :---: | :--- |
| **Images** | 15 | Compress, Convert (PNG/JPG/WebP), Resize, Crop & Circle Avatar, Rotate/Flip, Filters, Solid Background Remover, Watermark, Strip EXIF, Palette Extractor, Favicon Maker, Base64, Screenshot Frame Studio |
| **PDF** | 12 | Merge, Split/Extract, Images to PDF, PDF to Images, PDF to Text, Rotate/Reverse, Watermark, Page Numbers, Compress, Metadata Editor/Stripper, Text to PDF, **Sign PDF (Draw Signature)** |
| **Developer** | 14 | JSON Studio, Regex Tester, Diff Checker, JWT Decoder, Base64, URL Parser/UTM Cleaner, YAML ⇄ JSON, SQL Formatter, Hex/Binary/HTML/Morse, UUID v4/v7 & NanoID, Unix Timestamp, Cron Helper, CIDR & `chmod`, Sandboxed HTML/CSS/JS |
| **Text** | 7 | Markdown Studio (XSS-sanitized), Word & Text Analyzer, Case & Slug Converter, Line Sorter/Deduper, Extract Emails/URLs/Numbers, Fancy Unicode Text, Lorem Ipsum |
| **Utilities** | 7 | QR Code Generator, Camera/Image QR Scanner, Universal Unit Converter, Scientific & Aspect Calculator, **Vector Barcode Generator (SVG)**, **Pomodoro Focus Timer**, **Date Diff & Age Calculator** |
| **Security** | 6 | **AES-256-GCM File Vault**, **AES-256-GCM Text Encryptor**, **PII & Secret Log Redactor**, **2FA / TOTP Code Generator**, SHA-1/256/384/512 Hasher, CSPRNG Password Lab |
| **Data** | 5 | CSV Studio & Analyzer, CSV ⇄ JSON, Delimiter Switcher (CSV/TSV/Pipe), Statistics & Percentiles, CSV/JSON to SQL `INSERT` |
| **Design** | 5 | Color Picker & WCAG Contrast, Palette & Scale Generator, CSS Gradient & Glassmorphism, `clamp()` & `px ⇄ rem`, SVG Viewer/Minifier/PNG |
| **Media** | 4 | Web Audio Trimmer & Pitch/Speed WAV Export, Video Frame Extractor, **Screen & Voice Recorder (WebM)**, **SRT / WebVTT Subtitle Shifter** |
| **Files** | 3 | ZIP Creator & Extractor, File Inspector & Hex Viewer (Magic Bytes + SHA-256), Duplicate File Finder |
| **Social** | 3 | Meme & Caption Maker, UTM Link Builder/Cleaner, **1200×630 Open Graph & Social Card Maker** |
| **Business** | 2 | Local PDF Invoice Builder, Margin / GST / Loan EMI Calculator |

---

## Development & Build Commands

```bash
# Install & run dev server
npm install
npm run dev

# Build production web bundle
npm run build

# Build Windows desktop installer (outputs dist-electron/Kitbox-Setup-<version>.exe)
npm run electron:build

# Sync Android web assets (APK is built automatically by GitHub Actions on push to main)
npm run cap:sync
```

For full project handoff notes when moving/renaming your local folder, see [KITBOX_HANDOFF.md](KITBOX_HANDOFF.md).
