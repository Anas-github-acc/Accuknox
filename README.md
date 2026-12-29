# CNAPP Dashboard

A dynamic Cloud-Native Application Protection Platform (CNAPP) dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Zustand**, **Beautiful UI** (`beautifului.dev`), and **21st.dev** component patterns (`21st.dev/inspiration`).

## Features Implemented

1. **Dynamic JSON-Driven Dashboard (`data/dashboard.json`)**
   - Categories (`CSPM Executive Dashboard`, `CWPP Dashboard:`, `Registry Scan`, `Ticket`) and their widgets are rendered dynamically from structured JSON.
2. **Add & Remove Widgets Dynamically (Zustand Store)**
   - Local state management with **Zustand** (`store/useDashboardStore.ts`) + `localStorage` persistence (`cnapp-dashboard-store-v1`).
   - Click **`+ Add Widget`** (in the top toolbar or inside any category section) to open the slide-over **`Add Widget`** drawer pre-selected to that category.
   - Enter a **Widget Name** and **Widget Text** to add a new custom widget directly into the selected category.
3. **Two Ways to Remove Widgets**
   - Click the **`×`** cross button in the top-right corner of any widget card to remove it from that category.
   - Or open **`Add Widget`** -> select the category tab (`CSPM`, `CWPP`, `Image`, `Ticket`) -> uncheck any widget -> click **`Confirm`**.
4. **Global Widget Search**
   - Use **`Search anything...`** in the top navbar to search across all widgets in all categories (both via the live dropdown directory and filtered dashboard view), locate/jump to widgets, or toggle visibility.
5. **Design System & Components**
   - **Beautiful UI (`beautifului.dev`)**: `foundation.css` design tokens, `Button`, `GlideMenu`, `ValuePill`, `Switch`, `SegmentedControl`, `SearchList`.
   - **21st.dev (`21st.dev`)**: Donut `StatCard` visualization (`Cloud Accounts`, `Cloud Account Risk Assessment`), proportional `PartitionBar` segmented bar (`Image Risk Assessment`, `Image Security Issues`), and slide-over `Sheet` drawer (`AddWidgetDrawer`).

## Steps to Run the Application Locally

### Prerequisites
- **Node.js** v18.18+ (tested with Node v26)
- **npm** v9+

### 1. Clone the repository
```bash
git clone git@github.com:Anas-github-acc/Accuknox.git
cd Accuknox
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build (optional)
```bash
npm run build
npm run start
```

### 5. Lint & Typecheck
```bash
npx tsc --noEmit
npm run lint
```

## Project Structure

- `data/dashboard.json` — Initial JSON configuration of categories and widgets
- `types/dashboard.ts` — TypeScript definitions for categories, widgets, and chart segments
- `store/useDashboardStore.ts` — Zustand store with `persist` middleware
- `components/dashboard/` — `CnappDashboard`, `TopNavbar`, `DashboardToolbar`, `CategorySection`, `WidgetCard`, `AddWidgetDrawer`
- `components/widgets/` — `DonutStatCard`, `PartitionBarCard`, `EmptyGraphCard`, `CustomWidgetCard`
- `components/atoms/` & `components/primitives/` — Beautiful UI registry primitives
- `app/beautifui/foundation.css` — Beautiful UI theme tokens and utility styles
