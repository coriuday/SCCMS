// ============================================================
// SCCMS — Next.js Frontend
// App Router structure + key files
// Runtime: Bun | Styling: SCSS + Tailwind + ShadCN
// ============================================================

// ─── PROJECT STRUCTURE ────────────────────────────────────────
/*
sccms-frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── complaints/
│   │   │   ├── page.tsx             ← list
│   │   │   ├── new/page.tsx         ← submit form
│   │   │   └── [id]/page.tsx        ← detail + timeline
│   │   ├── admin/
│   │   │   ├── complaints/page.tsx
│   │   │   ├── departments/page.tsx
│   │   │   └── users/page.tsx
│   │   ├── analytics/page.tsx
│   │   └── notifications/page.tsx
│   ├── globals.scss
│   └── layout.tsx
├── components/
│   ├── ui/                          ← ShadCN + custom primitives
│   ├── complaint/
│   │   ├── ComplaintCard.tsx
│   │   ├── ComplaintTimeline.tsx
│   │   ├── SubmitComplaintForm.tsx
│   │   └── StatusBadge.tsx
│   ├── admin/
│   │   ├── ComplaintsTable.tsx
│   │   └── StatusUpdateModal.tsx
│   ├── analytics/
│   │   ├── OverviewCards.tsx
│   │   ├── TrendsChart.tsx
│   │   └── DepartmentChart.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   └── NotificationBell.tsx
│   └── theme/
│       └── ThemeSwitcher.tsx
├── lib/
│   ├── api/
│   │   ├── client.ts
│   │   ├── complaints.ts
│   │   ├── auth.ts
│   │   └── analytics.ts
│   ├── hooks/
│   │   ├── useComplaints.ts
│   │   ├── useWebSocket.ts
│   │   └── useNotifications.ts
│   ├── store/
│   │   ├── authStore.ts
│   │   └── notificationStore.ts
│   └── utils/
│       ├── formatters.ts
│       └── validators.ts
├── styles/
│   ├── _variables.scss
│   ├── _mixins.scss
│   └── _components.scss
├── public/
├── next.config.ts
├── tailwind.config.ts
└── package.json
*/


// ─────────────────────────────────────────────────────────────────
// FILE: package.json
// ─────────────────────────────────────────────────────────────────
const packageJson = {
  "name": "sccms-frontend",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbo",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.2.3",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-toast": "^1.1.5",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "framer-motion": "^11.1.9",
    "recharts": "^2.12.6",
    "react-hook-form": "^7.51.3",
    "@hookform/resolvers": "^3.3.4",
    "zod": "^3.23.4",
    "zustand": "^4.5.2",
    "axios": "^1.6.8",
    "date-fns": "^3.6.0",
    "react-dropzone": "^14.2.3",
    "lucide-react": "^0.378.0",
    "next-themes": "^0.3.0"
  },
  "devDependencies": {
    "@types/node": "^20.12.7",
    "@types/react": "^18.3.1",
    "typescript": "^5.4.5",
    "tailwindcss": "^3.4.3",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "sass": "^1.75.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.3"
  }
};
