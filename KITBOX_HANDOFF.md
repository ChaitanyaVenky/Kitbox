# Kitbox — Complete Project Handoff & Context File

> **How to use this file later:**
> After you delete the old folder, clone `https://github.com/ChaitanyaVenky/Kitbox.git` (or rename your folder to `Kitbox`), open it in a new chat, and say:
> **"Read `KITBOX_HANDOFF.md` to catch up on this project."**

---

## 1. Identity & Brand
- **App Name:** `Kitbox`
- **Tagline:** `Every tool. In one box.`
- **Version:** `3.1.0`
- **Package Name:** `kitbox`
- **Desktop App ID:** `app.kitbox.studio`
- **Android `applicationId`:** `app.localforge.toolkit` *(kept intact so existing Android installs upgrade smoothly; `app_name` and `title_activity_main` are `Kitbox`, `custom_url_scheme` is `app.kitbox.studio`)*
- **Electron Preload Global:** `window.kitboxDesktop`
- **Primary Button CSS Class:** `.btn-kitbox`
- **Brand History:** Originally `LocalForge` → `PrismKit` → `Trove` (briefly) → **`Kitbox`** (final chosen brand).

## 2. Visual Theme & Icon Design
- **Icon:** Isometric 3D **open toolkit cube** inside a rounded obsidian-slate squircle (`#141918` → `#090B0B`):
  - Left face: Teal-emerald gradient (`#2DD4BF` → `#0F766E`)
  - Right face: Burnished amber-gold gradient (`#FBBF24` → `#D97706`)
  - Open top flaps: Crisp mint-ivory & cream-ivory
  - Rising center mark: Warm coral 4-point diamond spark (`#FF8A5B` → `#EA580C`)
- **Icon Asset Locations:**
  - `public/favicon.svg` (source vector)
  - `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` (Web/PWA)
  - `build/icon.png`, `build/icon.ico` (Windows Electron EXE & installer)
  - `android/app/src/main/res/mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}/ic_launcher*.png` (Android launcher, round, adaptive foreground)
  - `android/app/src/main/res/drawable*/splash.png` (Android splash screens)
  - `android/app/src/main/res/values/ic_launcher_background.xml` (`#090B0B`)
- **Color Palette (`src/index.css`):**
  - **Dark ("Obsidian Dark"):** `#09090b` canvas, warm dark glass cards, `#ff6b35` primary coral-amber accent, `#2dd4bf` mint-teal secondary accent
  - **Light ("Warm Paper"):** `#f7f5f2` canvas, white glass cards, `#ea580c` / `#0d9488` accents
- **Fonts (100% self-hosted via `@fontsource`):** `Bricolage Grotesque`, `Instrument Serif`, `Plus Jakarta Sans`, `Fira Code`.

## 3. Repository, URLs & Releases
- **GitHub Repo:** `https://github.com/ChaitanyaVenky/Kitbox`
- **GitHub Pages URL:** `https://chaitanyavenky.github.io/Kitbox/` *(deployed by `.github/workflows/deploy.yml` on push to `main`)*
- **Vercel Production URL:** `https://prismkit-one.vercel.app` *(optional: rename project in Vercel dashboard if you want a `kitbox.vercel.app` URL)*
- **Latest Release:** `v3.1.0` → `https://github.com/ChaitanyaVenky/Kitbox/releases/tag/v3.1.0`
  - Windows Installer: `Kitbox-Setup-3.1.0.exe`
  - Android APK: `Kitbox-v3.1.0-Android.apk` *(built automatically by `.github/workflows/android-apk.yml` on push to `main`)*

## 4. Architecture & Key Files
```
Kitbox/
├── .github/workflows/
│   ├── deploy.yml              # GitHub Pages auto-deploy
│   └── android-apk.yml         # Android APK CI build (Java 21 + Gradle)
├── android/                    # Capacitor Android shell + Kitbox icons/splashes
├── build/                      # Windows icon.png & icon.ico
├── electron/
│   ├── main.cjs                # Electron shell + strict offline firewall
│   └── preload.cjs             # window.kitboxDesktop bridge
├── public/                     # favicon.svg, PWA PNG icons
├── src/
│   ├── App.tsx                 # View routing, theme, localStorage, Ctrl+K, drag-drop router
│   ├── index.css               # Design tokens, Tailwind v4, .btn-kitbox, glass utilities
│   ├── main.tsx                # Font imports + native SW cleanup
│   ├── types/tool.ts           # CategoryId, EngineId, ToolDefinition, DroppedPayload
│   ├── data/
│   │   ├── categories.ts       # 12 studio categories
│   │   └── tools.ts            # 83 offline tool definitions
│   ├── components/             # TopBar, Dashboard, CategoryView, ToolWorkspace, CommandPalette, SettingsModal, MobileBottomDock, Sidebar, CategoryIcon, UniversalDropzone
│   └── engines/                # 10 lazy-loaded offline engines:
│       ├── DataEngine.tsx
│       ├── DesignEngine.tsx
│       ├── DeveloperEngine.tsx
│       ├── FileEngine.tsx
│       ├── ImageEngine.tsx
│       ├── MediaEngine.tsx
│       ├── PdfEngine.tsx
│       ├── SecurityEngine.tsx
│       ├── TextEngine.tsx
│       └── UtilityEngine.tsx
├── capacitor.config.ts
├── index.html
├── package.json
├── README.md
├── KITBOX_HANDOFF.md           # This file
├── vercel.json
└── vite.config.ts
```

## 5. Technical Stack
- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4, `vite-plugin-pwa`, `lucide-react`
- **Desktop:** Electron 45 + `electron-builder` 26 (NSIS x64 one-click installer)
- **Mobile:** Capacitor 7 (Android)
- **Local Processing Libraries:** `pdf-lib`, `pdfjs-dist`, `jszip`, `papaparse`, `js-yaml`, `sql-formatter`, `diff`, `marked`, `dompurify`, `qrcode`, `jsqr`
- **Local Storage Keys:** `lf_theme`, `lf_favorites`, `lf_recent`

## 6. Build & Deploy Commands (Windows PowerShell)
> Note: On Windows with restricted PowerShell execution policies, use `npm.cmd`, `npx.cmd`, and `vercel.cmd`.

```powershell
# Fresh clone into a folder named Kitbox
git clone https://github.com/ChaitanyaVenky/Kitbox.git
cd Kitbox
npm.cmd install

# Local dev server
npm.cmd run dev

# Build web bundle (dist/)
npm.cmd run build

# Sync web bundle into Android project
npx.cmd cap sync android

# Build Windows desktop installer (outputs dist-electron/Kitbox-Setup-<version>.exe)
npx.cmd electron-builder --win

# Deploy to Vercel production
vercel.cmd --prod --yes

# Push changes (auto-deploys GitHub Pages & builds Android APK)
git add -A
git commit -m "Describe change"
git push origin main
```

## 7. Security / Offline Notes
- `electron/main.cjs` intercepts `session.defaultSession.webRequest.onBeforeRequest` and cancels any request outside `file://`, `devtools://`, `data:`, `blob:`, `http://localhost:`, and `http://127.0.0.1:`.
- Zero cloud APIs, zero telemetry, zero API keys required.

## 8. Suggested Future Tasks
- Optionally rename the Vercel project from `prismkit` to `kitbox` in the Vercel dashboard (`Settings → General → Project Name`) for a `kitbox.vercel.app` URL.
- Optionally update Android `applicationId` to `app.kitbox.studio` (and Java package path) if you want a separate app package instead of upgrading over `app.localforge.toolkit`.
- Upgrade GitHub Actions `actions/checkout`, `actions/setup-java`, `actions/setup-node`, `actions/upload-artifact` to Node 24-native versions when convenient.
