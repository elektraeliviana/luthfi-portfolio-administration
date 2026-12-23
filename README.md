# Luthfi Fauzan | Administration & Document Control Portfolio V3.0

Standalone single-page Administration & Document Control portfolio styled in a pure crisp white (`#FFFFFF`) editorial system inspired by `omc.com` (editorial serif + italic headlines, geometric uppercase wordmark, and a right-bleeding vermilion-orange `#FF5C28` segmented circular ring), paired with scannable hairline metric blocks, `Context -> Process -> Verified Output` case-study pacing, and an optional Dark Mode toggle (`admin_portfolio_theme` in `localStorage`).

## Folder Contents

- `index.html`: Single-page Administration portfolio covering `01 Overview` (editorial hero + 3-column hairline proof strip), `02 Problem Framing` (`01-05` radial `HOW TO` SVG hub + mobile stack), `03 Real Case Studies` (Empire of Caveine Exhibits A-C, Jamil Industry Exhibit D, and J&T Express waybill/*retur* checks), `04 Admin Dashboards` (3-tier interactive MS Excel views), and `05 Credentials & Contact` (3-stage workflow, formal degrees, EF SET C2, 100 WPM typing, RevoU DAMC, and direct contact links).
- `archive.html`: Clean instant meta-refresh and JavaScript redirect to `index.html#dashboards` so legacy links resolve cleanly to the single-page dashboard section without broken URLs.
- `css/styles.css`: Crisp White (`#FFFFFF`), Warm Alabaster (`#F7F7F5`), Editorial Ink (`#0F1115`), and Vermilion Orange (`#FF5C28`) editorial stylesheet with responsive tablet/mobile rules, optional Dark Mode, and `prefers-reduced-motion` support.
- `js/app.js`: Vanilla JavaScript powering the Portfolio Switcher (live URLs only), light-first theme toggle, subtle GPU scroll-scrub on the hero ring, sticky `01-05` progress strip scrollspy, Chart.js budget variance combo chart with dashed Jul-Aug focus window, 12-month `H/I/A` attendance heatmap, and filterable SOP Revision Register.
- `data/admin-data.json`: Read-only structured dataset synced 1:1 with the three downloadable MS Excel workbooks.
- `assets/excel/`:
  1. `Office_Expense_Monthly_Budget_Tracker.xlsx` (Option B | Strategic Tier)
  2. `Staff_Attendance_Admin_KPI_Matrix_12M.xlsx` (Option D | Analytical Tier)
  3. `Document_Control_SOP_Revision_Register.xlsx` (Option A | Operational Tier)
- `assets/CV-Luthfi-Fauzan-Administration.pdf`: Read-only Administration CV PDF.
- `assets/Portfolio-Administration-Luthfi-Fauzan.pdf`: Companion 10-slide 16:9 widescreen PDF portfolio deck matching the V3.0 Crisp White Editorial system.
- `vercel.json`: Static cache-control header configuration for future standalone deployment.

## Local Preview

Serve this folder locally with any static web server:

```powershell
npx serve .
```

Open `index.html` in your browser (`js/app.js` embeds a 1:1 fallback dataset so all charts and tables also render directly over `file://`).

## Deployment Lock

Keep this folder local until its standalone repository is launched. Only verified live URLs (`https://luthfi-fauzan-portfolio.vercel.app` and `https://luthfi-fauzan-portfolio.vercel.app/portfolio-dossier/`) appear in the Portfolio Switcher.
