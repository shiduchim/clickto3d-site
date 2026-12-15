# clickto3d.com — project notes for Claude

## What this is
Website for three free Revit add-ins (Revit 2024–2027), all published on the Autodesk App Store and shown as **equal main products** on the home page: **ClickTo3D** (plan → 3D), **ClickToSection** (plan → section, live since Nov 26, 2026) and **ClickPrint** (sheets/views → PDF or DWG, on the home page since Dec 8, 2026). Site/brand name stays ClickTo3D.
Owner: Eliyahu (BIM designer, builds Revit tools). Support / contact email on the site: info@clickto3d.com (changed Dec 9, 2026; Google account for sheet, Search Console etc. is still clickto3d@gmail.com).

## Hosting
- GitHub Pages, repo `shiduchim/clickto3d-site`, branch `main`, folder `/ (root)`, "Deploy from a branch".
- Custom domain `clickto3d.com` (file `CNAME`). DNS check successful, HTTPS enforced.
- DNS is at Jetserver (jetserver.co.il), managed by the owner:
  - A `@` → 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
  - CNAME `www` → shiduchim.github.io
  - Keep the TXT `google-site-verification=...` record (Google Search Console uses it).
- Google Search Console: domain property verified, `sitemap.xml` submitted, indexing requested.
- Old Google Sites page is retired (don't link to it).

## Files
- `index.html` — the whole home page (inline CSS, light + dark mode via `prefers-color-scheme`).
- `privacy-policy/index.html` — official ClickTo3D privacy policy, served at `/privacy-policy`. This URL is in the Autodesk App Store listing — never change it.
- `privacy.html` — privacy list page at `/privacy` (the single footer "Privacy" link). Links to each app policy: `/privacy-policy` (ClickTo3D), `/clicktosection/privacy-policy`, `/clickprint/privacy-policy`, `/clicktopng/privacy-policy`, `/clickmarkup/privacy-policy`. These policy URLs are in Autodesk listings — never change them.
- `images/clickto3d-2d-to-3d.jpg` — main 2D→3D graphic (title cropped off, equal margins top/bottom).
- `images/clicktosection-2d-to-section.jpg` — ClickToSection plan→section graphic, cropped from `clicktosection-og.jpg` the same way.
- `images/clickprint-main.jpg` — ClickPrint steps graphic (Select views → Click Print → Done), shown whole, 1400×910; the white icon strip at the bottom is built into the image (cursor + shield icons copied from the ClickToSection graphic, Inter Medium 22px). `images/clickprint-icon.png` — ClickPrint ribbon icon (3× size).
- ClickPrint Autodesk listing: https://marketplace.autodesk.com/apps/9d1ca4ef-8762-41ce-8172-5057254da8eb
- `clicktosection/privacy-policy/index.html`, `clickprint/privacy-policy/index.html`, `clicktopng/privacy-policy/index.html` — other add-ins' policies (same shell; URLs in their Autodesk listings).
- `favicon.svg`, `sitemap.xml`, `robots.txt`, `CNAME`.
- `shabbat.js` — closed-days screen on every page (script tag in each `<head>`; any new page must include `<script src="/shabbat.js"></script>`). Israel time + Israel dates (Hebrew calendar via `Intl`, no external data). Shabbat: Fri 12:00 → Sat 24:00. Yom Tov (RH ×2, YK, Sukkot, Shemini Atzeret, Pesach 1st+7th, Shavuot): 12:00 the day before → 24:00. Whole day: Chol Hamoed Sukkot/Pesach, Purim (14 Adar / Adar II), Shushan Purim (15 Adar), Tisha B'Av (moves to Sunday when on Shabbat). Shabbat/Yom Tov = always-dark screen with two classic plain silver candlesticks (white candles, modeled on the owner's photo); days melacha is allowed = white page, black text, no candles; Purim/Shushan Purim = colourful letters, tilt only (no up/down shifts — fonts differ); Tisha B'Av = Western Wall photo `images/western-wall.jpg` (public domain, Commons `Jerusalem_Western_Wall_BW_3.JPG`, cropped to stones only, loaded only that day). Greetings: שבת שלום / שנה טובה / גמר חתימה טובה / חג שמח + "Good Yom Tov. The site is closed for [holiday]." / מועדים לשמחה / פורים שמח / שושן פורים שמח / תשעה באב. Crawlers see the normal page. Preview: `?shabbat=1|rh|yk|sukkot|shemini|pesach|shavuot|cmsukkot|cmpesach|purim|shushan|tishabav`.
- `chanukah.js` — Chanukah banner at the top of every page (`<script src="/chanukah.js" defer></script>` after shabbat.js in each `<head>`; new pages must add it). Navy bar #1F3A68: "חנוכה שמח" in Noto Sans Hebrew Black (letters-only subset embedded in the JS, OFL), all one warm yellow #FFD54A with soft glow, text only (no stars/snow) / small "HAPPY CHANUKAH!", Chabad-style menorah (SVG) with the right number of lights by Israel date/time: shows from 24 Kislev (erev Chanukah); new candle lit at 17:00 Israel time; hidden after the 8th day ends at 17:00. Small dreidel (נ ג ה ש — shin, Israel style) on the menorah's ground line: SVG drawn by JS projection (no CSS 3D — it blurred the letters), solid square body whose sides curve to one point. Dreidel 26.4×35.2px. Spins on load always (fast, long slow finish ~4.2s, stops facing front on a random letter); tap/click/Enter spins again, also while spinning (pointerdown on the SVG, drawing has pointer-events:none; focus outline only for keyboard). Small phones: heading one line, left-aligned (26px <380px, 22px <340px); dreidel shown on every size. Preview: `?chanukah=0..8` (lights tonight).
- `_config.yml` — Jekyll `exclude: [CLAUDE.md]` so this file is not published (clickto3d.com/CLAUDE.html = 404). Never add `.nojekyll` (it would publish `_project/`).
- ClickToSection Autodesk listing: https://marketplace.autodesk.com/apps/6b952ef1-09b6-43fa-8c2a-86a231e1e734?priceId=ba0c6133-6d43-480c-9b76-529bf7c9b9df
- ClickTo3D Autodesk listing: https://marketplace.autodesk.com/apps/c0fd3725-27a5-4e44-8148-366f50634eae?priceId=07099ece-b33a-4eb6-adb0-7833f87040a1

## Design rules (approved — don't change without asking)
- Follows the owner's ClickTo3D settings-window style: Revit neutral greys, Segoe UI, thin borders (#C3C8CF), 4px corners on small boxes (app cards 8px), slate-blue accent, no gradients.
  - Light: bg #F0F0F0, bar #F9F9F9, text #1B1B1B, secondary #5F6368, lines #E1E1E1, card #FFFFFF, accent #5D75A5.
  - Dark: bg #2B2B2B, bar #323232, text #E6E6E6, secondary #A8A8A8, lines #3C3C3C, card #323232, accent #8EA3CF.
  - Main button: filled slate #4F6596, white text.
- Logo: inline SVG hexagon star. Light = original colors; dark mode = "brighter blue" set (#8FB0FF outline, #6F87C2 spokes, #7D95CC fill, #DCE6FF strokes).
- Header: logo + "ClickTo3D" on the left, small grey "ב״ה" on the right. All sections share max-width 1280px so edges line up.
- Keep text minimal: no marketing fluff, no FAQ, no settings section, no ↗ arrows on buttons.
- Hero: "Plan to 3D. / One click.", one sentence ("ClickTo3D is a free Revit add-in. Click any spot in a plan and a focused 3D view opens right there."), "Get it free on Autodesk App Store" button, "Approved by Autodesk · Autodesk App Store" badge, "Free · Revit 2024 · 2025 · 2026 · 2027".
- ClickToSection section (below ClickTo3D, own card, same layout and same filled button): "Plan to section." / "Click and pull." (68px so it stays on one line; 44px on phones, 40px under 380px), "ClickToSection is a free Revit add-in. Click a point in a plan, pull the mouse the way you want to look, and a section opens right there.", "Get it free on Autodesk App Store", Approved badge, "Free · Revit 2024 · 2025 · 2026 · 2027"; ribbon bar: "Launch from the Add-Ins ribbon. Esc or right-click cancels. / In Settings you can change the section size, units and the direction marker."
- ClickPrint section (`#clickprint`, below ClickToSection, own card, same layout): "Sheets to PDF." / "One click.", "ClickPrint is a free Revit add-in. Select sheets or views in the Project Browser, click Click Print, and your PDF or DWG files are saved right away. No print dialogs, no print setup.", same button/badge/versions line. Ribbon bar: ClickPrint icon + "ClickPrint" + ▾ (not clickable), text only "Three switches set the output:" then three lines Joined ⇄ Separate / Picked ⇄ Sheets / PDF ⇄ DWG (⇄ in accent). Owner rejected: boxed chip buttons (cluttered), a dropdown with the "Three switches" graphic, a Settings line, the Launch line.
- App cards (Dec 15): each app (ClickTo3D, ClickToSection, ClickPrint) sits in its own card: `.app-wrap` > `.app` (card bg, #C3C8CF border, 8px corners) > `.app-bar` (thin grey title bar, app name only, 14px semibold, no icon — the icon is already in the ribbon box) + `section.app-body`. No thin lines between apps. Owner rejected: a big blue icon+name label above the heading (doubled the name), tabs.
- Under the graphic: boxed bar with the real-proportion ribbon button (icon, "ClickTo3D", small centered ▼) + text: "Launch from the Add-Ins ribbon, a hotkey, or a programmed mouse button. In Settings you can change the default box size and 3D view name."
- "Get notified about new apps": heading, email box and button grouped together on the left.
- Footer: © 2026 ClickTo3D · info@clickto3d.com · Autodesk App Store (publisher profile) · one "Privacy" link → `/privacy`.
- SEO: home has JSON-LD (Organization, WebSite, one SoftwareApplication per add-in) + og:site_name; each page has its own description, self-canonical with trailing slash for folder pages (`/privacy-policy/`), sitemap uses the same. Update sitemap `lastmod` when a page changes.
- Privacy section 5 says only: we collect the email you enter; unsubscribe by writing to info@clickto3d.com. Never mention Google Sheets or who can access data.

## Email sign-up ("Notify me")
- Frontend posts to a Google Apps Script web app (URL in `index.html`, `SIGNUP_URL`).
- Backend: Apps Script bound to a private Google Sheet in clickto3d@gmail.com, tab "Signups" (Date, Email, Source, Status, Submission ID). Web app, Execute as Me, Access: Anyone. Endpoint can only add a sign-up and confirm one ID — never returns data.
- After editing the script: Deploy → Manage deployments → Edit → New version (keeps the same URL).
- Lessons from the owner's earlier survey project (keep):
  - Never host user-facing pages on Apps Script (multi-Google-account "Sorry, unable to open the file" error).
  - POST with `text/plain` body and `credentials: 'omit'`; read the real response.
  - Unique ID per submission, reused on retry → no duplicates.
  - Backend writes values as plain text with a fixed Source — never put raw request values into the sheet.
  - Show success only after the server confirms; bounded `?check=ID` fallback; separate "unknown" from "failed".
  - Opening the /exec URL directly in a multi-account browser can fail — expected, doesn't affect the site.

## Working agreement
- Show a preview/screenshot and get the owner's OK before committing anything that goes live.
- Once the owner approves a preview, commit and push straight to `main` so it goes live (no PR, no separate branch).
- The owner prefers step-by-step instructions, one step at a time.

## Full handoff
- `_project/HANDOFF.md` — full handoff (accounts, DNS table, files, design tokens, sign-up system, to-dos).
- `_project/HISTORY.md` — every design round and decision, and why.
- `_project/` also has logos, screenshots, settings-window images, the Apps Script backend code, the UI style guide, and all design mockups. Folders starting with `_` are not published by GitHub Pages, but the repo is public: never commit passwords, the Google Sheet link/ID, or contact lists.

## Related
The ClickCRM project (GitHub Pages + Apps Script/Sheets, Google Sign-In token check) has its own handoff doc in the ClickTo3D Project.
