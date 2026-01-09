# Quick Start Guide - Follow Along

This is a simplified step-by-step guide. Follow this to recreate the project yourself!

## Prerequisites
- Node.js 18+ installed ([Download here](https://nodejs.org/))
- A code editor (VS Code recommended)
- Basic terminal/command prompt knowledge

---

## Step 1: Create the Project (5 minutes)

> **Important Notes:**
> - This guide works with **Next.js 16+** (latest version)
> - When you run `create-next-app@latest`, it automatically uses the latest Next.js
> - Next.js 16 uses **React 19** (all code examples work the same!)
> - **shadcn/ui init will configure most files automatically** - you'll mostly verify, not replace!

### 1.1 Open Terminal/PowerShell
Navigate to where you want to create the project:
```bash
cd Desktop
```

### 1.2 Create Next.js App
```bash
npx create-next-app@latest my-admin-dashboard --typescript --tailwind --app
```

**Questions it will ask:**
- Would you like to use `App Router`? → **Yes** (default)
- Would you like to use TypeScript? → **Yes** (default)
- Would you like to use ESLint? → **Yes** (default)
- Would you like to use Tailwind CSS? → **Yes** (default)
- Would you like to use `src/` directory? → **No** (we'll use `app/` directly)
- What import alias would you like configured? → **Just press Enter** (uses `@/*`)

**Important:** This command will create Next.js 16.0.1 automatically (the latest version). It uses React 19, but all our code examples work exactly the same!

### 1.3 Navigate into Project
```bash
cd my-admin-dashboard
```

### 1.4 Open in VS Code
```bash
code .
```

---

## Step 2: Install Dependencies (2 minutes)

In your terminal (still in the project folder), run:

```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react recharts
npm install -D tailwindcss-animate
```

**What you just installed:**
- UI component libraries
- Icon library (lucide-react)
- Chart library (recharts)
- Utility functions

**Note:** These packages are compatible with Next.js 16.0.1 and React 19. Your project will work perfectly!

---

## Step 2.5: Initialize shadcn/ui (2 minutes)

**This is the official way to set up shadcn/ui!** It configures everything automatically.

### Run the init command:
```bash
npx shadcn@latest init
```

**Questions it will ask (with recommended answers):**

1. **Would you like to use TypeScript?** → **Yes** ✅
2. **Which style would you like to use?** → **Default** (press Enter) ✅
3. **Which color would you like to use as base color?** → **Slate** (press Enter) ✅
4. **Where is your global CSS file?** → **app/globals.css** (press Enter if it shows this) ✅
5. **Would you like to use CSS variables for colors?** → **Yes** ✅
6. **Are you using a custom tailwind prefix (e.g. tw-)?** → **No** (just press Enter) ✅
7. **Where is your tailwind.config.js located?** → **tailwind.config.ts** (press Enter if it shows this) ✅
8. **Configure the import alias for components?** → **@/components** (press Enter) ✅
9. **Configure the import alias for utils?** → **@/lib/utils** (press Enter) ✅
10. **Are you using React Server Components?** → **Yes** ✅

**What this does:**
- Creates `components.json` configuration file
- **Automatically configures `tailwind.config.ts`** - adds colors, plugins, etc.
- **Automatically updates `app/globals.css`** - adds CSS variables
- **Creates `lib/utils.ts`** if it doesn't exist
- Sets up import aliases automatically
- Prepares your project to use shadcn/ui components

**After running this, you'll have:**
- `components.json` in your project root
- `tailwind.config.ts` already configured ✅
- `app/globals.css` already configured ✅
- `lib/utils.ts` created ✅

**That's why Steps 6 & 7 are just verification steps - shadcn/ui already did the work!**

---

## Step 3: Set Up Project Structure (3 minutes)

### 3.1 Create Folders
Create these folders in VS Code:
- `components` folder
- `components/ui` folder
- `components/charts` folder
- `lib` folder

**In VS Code:** Right-click in explorer → New Folder

### 3.2 Verify Your Structure Looks Like:
```
my-admin-dashboard/
├── app/
├── components/
│   ├── ui/
│   └── charts/
├── lib/
├── public/
└── package.json
```

---

## Step 4: Verify Utility Function (1 minute)

**Good news!** If you ran `npx shadcn@latest init` in Step 2.5, the utility function should already be created.

### 4.1 Check if `lib/utils.ts` exists
If it doesn't exist, create it:

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**What this does:** Combines CSS classes intelligently. You'll use this everywhere. shadcn/ui init may have created this automatically!

---

## Step 5: Add shadcn/ui Components (5 minutes)

**Instead of manually creating components, let's use shadcn/ui's official way!**

### 5.1 Add Button Component
Run this command:
```bash
npx shadcn@latest add button
```

**What happens:**
- Creates `components/ui/button.tsx` automatically
- Copies the official shadcn/ui button component
- You now own the code (you can edit it!)

### 5.2 Add Card Component
Run this command:
```bash
npx shadcn@latest add card
```

**What happens:**
- Creates `components/ui/card.tsx` automatically
- Includes all card sub-components (CardHeader, CardTitle, CardContent, etc.)

**That's it!** The components are now in your project. You can find them in `components/ui/button.tsx` and `components/ui/card.tsx`.

**Note:** shadcn/ui copies the component code into your project, so you own it and can modify it however you want!

---

### 5.3 (Optional) Skip shadcn/ui Add Commands?

If you prefer to create components manually instead of using `npx shadcn@latest add`, you can copy the code from your existing project files or create them manually:

Create `components/ui/button.tsx`:

```typescript
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

Create `components/ui/card.tsx`:

```typescript
import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
```

**Note:** Don't worry about understanding every line yet. These are reusable building blocks.

---

## Step 6: Verify Tailwind Config (1 minute)

**Good news!** If you ran `npx shadcn@latest init` in Step 2.5, your `tailwind.config.ts` should already be configured correctly.

### 6.1 Check `tailwind.config.ts`

Open `tailwind.config.ts` and verify it has these key parts:

✅ **Should have:**
- `darkMode: ["class"]`
- `content` array with `"./components/**/*.{ts,tsx}"` and `"./app/**/*.{ts,tsx}"`
- `colors` object with `border`, `background`, `primary`, etc. using `hsl(var(--...))`
- `plugins: [require("tailwindcss-animate")]`

### 6.2 If the file doesn't exist or is missing these:

**Create or update `tailwind.config.ts`:**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

**Note:** Most likely, shadcn/ui init already did this for you! Just verify it's correct.

---

## Step 7: Verify Global CSS (1 minute)

**Good news!** If you ran `npx shadcn@latest init` in Step 2.5, your `app/globals.css` should already be configured correctly.

### 7.1 Check `app/globals.css`

Open `app/globals.css` and verify it has:

✅ **Should have at the top:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

✅ **Should have CSS variables in `:root`:**
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... more variables ... */
}
```

### 7.2 If the file is missing these or incomplete:

**Update `app/globals.css` to include:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

---

## Step 8: Build Sidebar Component (10 minutes)

### 8.1 Create `components/sidebar.tsx`
Copy this code:

```typescript
"use client";

import { Home, FileText, Mail, Bell, MapPin, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { icon: Home, label: "home" },
  { icon: FileText, label: "file" },
  { icon: Mail, label: "messages" },
  { icon: Bell, label: "notification" },
  { icon: MapPin, label: "location" },
  { icon: BarChart3, label: "graph" },
];

export function Sidebar() {
  return (
    <aside className="h-screen w-64 bg-[#1e3a8a] text-white flex flex-col fixed left-0 top-0">
      {/* User Profile Section */}
      <div className="p-6 border-b border-blue-600">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
            <svg
              className="w-10 h-10 text-[#1e3a8a]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-lg">JOHN DON</h3>
            <p className="text-blue-300 text-sm">johndon@company.com</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href="#"
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg",
                "hover:bg-blue-700 transition-colors",
                "text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
```

**Key things to notice:**
- `"use client"` at top (needed for interactive components)
- Array of navigation items
- `.map()` to create menu items
- Tailwind classes for styling

---

## Step 9: Build Stat Card Component (5 minutes)

### 9.1 Create `components/stat-card.tsx`
```typescript
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variant?: "default" | "dark";
}

export function StatCard({ title, value, icon: Icon, variant = "default" }: StatCardProps) {
  return (
    <Card
      className={cn(
        variant === "dark"
          ? "bg-[#1e3a8a] text-white border-0"
          : "bg-white text-gray-900"
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className={cn(
              "text-sm font-medium mb-2",
              variant === "dark" ? "text-blue-200" : "text-gray-600"
            )}>
              {title}
            </p>
            <p className={cn(
              "text-3xl font-bold",
              variant === "dark" ? "text-white" : "text-gray-900"
            )}>
              {value}
            </p>
          </div>
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center",
            variant === "dark" ? "bg-blue-700" : "bg-orange-100"
          )}>
            <Icon className={cn(
              "w-6 h-6",
              variant === "dark" ? "text-white" : "text-orange-600"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

**Learning points:**
- `interface` defines what props this component accepts
- `variant?` means it's optional (has default value)
- Conditional styling with `variant === "dark"`

---

## Step 10: Build Chart Components (15 minutes)

### 10.1 Create `components/charts/bar-chart.tsx`
```typescript
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "JAN", "2019": 15, "2020": 20 },
  { month: "FEB", "2019": 18, "2020": 22 },
  { month: "MAR", "2019": 22, "2020": 25 },
  { month: "APR", "2019": 20, "2020": 24 },
  { month: "MAY", "2019": 25, "2020": 28 },
  { month: "JUN", "2019": 24, "2020": 29 },
  { month: "JUL", "2019": 26, "2020": 30 },
  { month: "AUG", "2019": 28, "2020": 32 },
  { month: "SEP", "2019": 30, "2020": 35 },
];

export function ResultBarChart() {
  return (
    <Card className="bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-semibold text-gray-900">Result</CardTitle>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          Check Now
        </Button>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#6b7280" }}
              tickLine={{ stroke: "#9ca3af" }}
            />
            <YAxis
              domain={[10, 50]}
              tick={{ fill: "#6b7280" }}
              tickLine={{ stroke: "#9ca3af" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="square"
            />
            <Bar
              dataKey="2019"
              fill="#f97316"
              radius={[8, 8, 0, 0]}
              name="2019"
            />
            <Bar
              dataKey="2020"
              fill="#1e3a8a"
              radius={[8, 8, 0, 0]}
              name="2020"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
```

**Take your time:** This uses Recharts library. The data array drives the chart.

### 10.2 Create `components/charts/area-chart.tsx`
```typescript
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const areaData = [
  { name: "Jan", lorem: 10, dolor: 8 },
  { name: "Feb", lorem: 15, dolor: 12 },
  { name: "Mar", lorem: 20, dolor: 18 },
  { name: "Apr", lorem: 18, dolor: 15 },
  { name: "May", lorem: 25, dolor: 22 },
  { name: "Jun", lorem: 22, dolor: 20 },
];

export function AreaChartCard() {
  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-sm text-gray-600">Lorem ipsum</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#1e3a8a]"></div>
            <span className="text-sm text-gray-600">Dolor Amet</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={areaData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLorem" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorDolor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="lorem"
              stroke="#f97316"
              fillOpacity={1}
              fill="url(#colorLorem)"
            />
            <Area
              type="monotone"
              dataKey="dolor"
              stroke="#1e3a8a"
              fillOpacity={1}
              fill="url(#colorDolor)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
```

### 10.3 Create `components/charts/donut-chart.tsx`
```typescript
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const donutData = [
  { name: "Active", value: 45, color: "#1e3a8a" },
  { name: "Inactive", value: 55, color: "#f97316" },
];

export function DonutChartCard() {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-2xl font-bold fill-[#1e3a8a]"
              >
                45%
              </text>
              <Legend
                wrapperStyle={{ paddingTop: "10px" }}
                iconType="square"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <p key={i} className="text-sm text-gray-600">
              Lorem ipsum
            </p>
          ))}
        </div>

        <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white w-full">
          Check Now
        </Button>
      </CardContent>
    </Card>
  );
}
```

---

## Step 11: Build Calendar Component (5 minutes)

### 11.1 Create `components/calendar-card.tsx`
```typescript
"use client";

import { Card, CardContent } from "@/components/ui/card";

const calendarDays = ["S", "M", "T", "W", "T", "F", "S"];
const calendarDates = [
  [1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19, 20, 21],
  [22, 23, 24, 25, 26, 27, 28],
  [29, 30],
];

const highlightedOrange = [12, 24];
const highlightedBlue = [10, 17];

export function CalendarCard() {
  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-7 gap-2 text-center">
            {calendarDays.map((day, index) => (
              <div key={index} className="text-sm font-medium text-gray-600">
                {day}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {calendarDates.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-cols-7 gap-2 text-center">
                {week.map((date) => {
                  const isOrange = highlightedOrange.includes(date);
                  const isBlue = highlightedBlue.includes(date);
                  return (
                    <div
                      key={date}
                      className={`
                        text-sm py-2 rounded
                        ${
                          isOrange
                            ? "bg-orange-500 text-white font-semibold"
                            : isBlue
                            ? "bg-[#1e3a8a] text-white font-semibold"
                            : "text-gray-700 hover:bg-gray-100"
                        }
                      `}
                    >
                      {date}
                    </div>
                  );
                })}
                {week.length < 7 &&
                  Array.from({ length: 7 - week.length }).map((_, i) => (
                    <div key={`empty-${i}`}></div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

**Learning:** Nested `.map()` - one for weeks, one for dates in each week.

---

## Step 12: Build Main Page (10 minutes)

### 12.1 Open `app/page.tsx`
Replace everything with:

```typescript
"use client";

import { Sidebar } from "@/components/sidebar";
import { StatCard } from "@/components/stat-card";
import { ResultBarChart } from "@/components/charts/bar-chart";
import { AreaChartCard } from "@/components/charts/area-chart";
import { CalendarCard } from "@/components/calendar-card";
import { DonutChartCard } from "@/components/charts/donut-chart";
import { DollarSign, Share2, ThumbsUp, Star } from "lucide-react";
import { Menu } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard User</h1>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Stat Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Earning"
            value="$ 628"
            icon={DollarSign}
            variant="dark"
          />
          <StatCard
            title="Share"
            value="2434"
            icon={Share2}
            variant="default"
          />
          <StatCard
            title="Likes"
            value="1259"
            icon={ThumbsUp}
            variant="default"
          />
          <StatCard
            title="Rating"
            value="8,5"
            icon={Star}
            variant="default"
          />
        </div>

        {/* Bar Chart */}
        <div className="mb-8">
          <ResultBarChart />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AreaChartCard />
          <CalendarCard />
          <DonutChartCard />
        </div>
      </main>
    </div>
  );
}
```

**Key concepts:**
- Import all components
- Layout with flexbox
- Grid for responsive cards
- Components are reusable

---

## Step 13: Test It! (2 minutes)

### 13.1 Start Development Server
```bash
npm run dev
```

### 13.2 Open Browser
Go to: http://localhost:3000

**You should see:**
- Blue sidebar on the left
- White cards with statistics
- Charts displaying data
- Calendar with highlighted dates

---

## Step 14: Understand What You Built

### Component Tree:
```
Dashboard (page.tsx)
├── Sidebar
│   ├── User Profile
│   └── Navigation Items
└── Main Content
    ├── Header
    ├── Stat Cards (4x)
    ├── Bar Chart
    └── Bottom Row
        ├── Area Chart
        ├── Calendar
        └── Donut Chart
```

### Data Flow:
1. **Props**: Parent passes data to child components
   - `<StatCard title="Earning" value="$628" />`
   
2. **Reusable Components**: Same component, different props
   - All 4 stat cards use `<StatCard />` with different data

3. **Styling**: Tailwind classes control appearance
   - `bg-blue-500` = background color
   - `p-4` = padding
   - `flex` = flexbox layout

---

## Common Issues & Solutions

### Issue: "Module not found"
**Solution:** Make sure you installed all dependencies:
```bash
npm install
```

### Issue: "Cannot find module '@/lib/utils'"
**Solution:** Check `tsconfig.json` has:
```json
"paths": {
  "@/*": ["./*"]
}
```

### Issue: Charts not showing
**Solution:** Make sure you have `"use client"` at the top of chart components

### Issue: Styles not working
**Solution:** Check `app/globals.css` has Tailwind directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## Next Steps to Learn

1. **Modify Colors**: Change `bg-[#1e3a8a]` to different colors
2. **Add Interactions**: Make cards clickable
3. **Add Real Data**: Replace hardcoded data with API calls
4. **Add More Charts**: Create line charts, pie charts
5. **Make Responsive**: Adjust sidebar for mobile

---

## Congratulations! 🎉

You've built a complete admin dashboard! Now read `TUTORIAL.md` to understand the logic behind each decision.

