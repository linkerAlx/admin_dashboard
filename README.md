# Admin Dashboard

A modern, clean admin dashboard built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- **Sidebar Navigation**: Fixed left sidebar with user profile and navigation menu
- **Stat Cards**: Four metric cards displaying Earning, Share, Likes, and Rating
- **Interactive Charts**: 
  - Bar chart showing comparative data (2019 vs 2020)
  - Area chart with gradient fills
  - Donut chart with percentage display
- **Calendar**: Monthly calendar view with highlighted dates
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **Modern UI**: Clean and professional design matching the provided mockup

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Recharts** - Charting library for data visualization
- **Lucide React** - Icon library

## Getting Started

### Installation

1. **Create a new Next.js project** (or use this existing one):
```bash
npx create-next-app@latest my-admin-dashboard --typescript --tailwind --app
```

2. **Initialize shadcn/ui**:
```bash
npx shadcn@latest init
```
Answer the prompts (see `SHADCN_SETUP.md` for detailed instructions).

3. **Install dependencies**:
```bash
npm install
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react recharts
npm install -D tailwindcss-animate
```

4. **Add shadcn/ui components**:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

**For a complete step-by-step guide, see `QUICK_START.md`**

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the dashboard.

### Build

Create a production build:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles and Tailwind CSS
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── charts/             # Chart components
│   │   ├── area-chart.tsx
│   │   ├── bar-chart.tsx
│   │   └── donut-chart.tsx
│   ├── calendar-card.tsx   # Calendar component
│   ├── sidebar.tsx         # Sidebar navigation
│   └── stat-card.tsx       # Statistic card component
└── lib/
    └── utils.ts            # Utility functions (cn helper)
```

## Components Overview

### Sidebar
Fixed left sidebar with user profile section and navigation menu items.

### Stat Cards
Display key metrics with icons. Supports two variants: dark (blue background) and default (white background).

### Charts
- **Bar Chart**: Comparative data visualization with tooltips and legend
- **Area Chart**: Trend visualization with gradient fills
- **Donut Chart**: Percentage-based circular chart

### Calendar
Monthly calendar view with date highlighting for special events.

## Customization

You can easily customize colors, data, and layout by modifying:
- `app/globals.css` - Color scheme and global styles
- Chart components in `components/charts/` - Data and styling
- `components/sidebar.tsx` - Navigation items and user info
- `components/stat-card.tsx` - Stat card values and icons

## License

MIT
