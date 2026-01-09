# Complete shadcn/ui Setup Guide

This guide explains how to properly set up and use shadcn/ui with Next.js 16.

---

## What is shadcn/ui?

**shadcn/ui is NOT a component library** - it's a collection of **re-usable components** that you can copy and paste into your apps.

**Key Differences:**
- ❌ NOT installed via npm (no `npm install shadcn-ui`)
- ✅ Components are **copied** into your project
- ✅ You **own the code** - can modify anything
- ✅ Built on **Radix UI** primitives
- ✅ Styled with **Tailwind CSS**

---

## Setup Process

### Step 1: Initialize shadcn/ui

Run this command in your Next.js project:

```bash
npx shadcn@latest init
```

**What this does:**
- Creates `components.json` configuration file
- Configures Tailwind CSS automatically
- Sets up import aliases
- Prepares your project structure

### Step 2: Answer the Questions

When you run `npx shadcn@latest init`, you'll see interactive prompts:

#### Question 1: TypeScript?
```
Would you like to use TypeScript? (y/N)
```
**Answer:** `y` (Yes) ✅

#### Question 2: Style
```
Which style would you like to use? › Default
  ❯ Default
    New York
```
**Answer:** `Default` (press Enter) ✅

**Explanation:**
- **Default**: Rounded corners, more padding
- **New York**: Sharper corners, less padding

#### Question 3: Base Color
```
Which color would you like to use as base color? › Slate
  ❯ Slate
    Gray
    Zinc
    Neutral
    Stone
    Red
    Rose
    Orange
    Green
    Blue
    Yellow
    Violet
```
**Answer:** `Slate` (press Enter) ✅

**Explanation:** This sets your default color scheme. You can change it later.

#### Question 4: Global CSS File
```
Where is your global CSS file? › app/globals.css
```
**Answer:** `app/globals.css` (press Enter if correct) ✅

#### Question 5: CSS Variables
```
Would you like to use CSS variables for colors? › (y/N)
```
**Answer:** `y` (Yes) ✅

**Explanation:** CSS variables make theming easier. Allows dynamic color changes.

#### Question 6: Tailwind Prefix
```
Are you using a custom tailwind prefix (e.g. tw-)? › (y/N)
```
**Answer:** `N` (No, press Enter) ✅

**Explanation:** Only use if you have a custom Tailwind prefix like `tw-`.

#### Question 7: Tailwind Config Location
```
Where is your tailwind.config.js located? › tailwind.config.ts
```
**Answer:** `tailwind.config.ts` (press Enter if correct) ✅

#### Question 8: Import Alias for Components
```
Configure the import alias for components? › @/components
```
**Answer:** `@/components` (press Enter) ✅

**Explanation:** How you'll import components: `import { Button } from "@/components/ui/button"`

#### Question 9: Import Alias for Utils
```
Configure the import alias for utils? › @/lib/utils
```
**Answer:** `@/lib/utils` (press Enter) ✅

**Explanation:** Where your utility functions live.

#### Question 10: React Server Components
```
Are you using React Server Components? › (y/N)
```
**Answer:** `y` (Yes) ✅

**Explanation:** Next.js 13+ uses React Server Components by default.

---

## What Gets Created?

### 1. `components.json` File

This file stores your configuration:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

### 2. `lib/utils.ts` (if it doesn't exist)

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**This is the utility function** that combines CSS classes intelligently.

### 3. Updated `tailwind.config.ts`

shadcn/ui adds color variables to your Tailwind config:

```typescript
colors: {
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  // ... etc
}
```

### 4. Updated `app/globals.css`

shadcn/ui adds CSS variables:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... etc */
}
```

---

## Adding Components

### Method: Official CLI (Recommended)

To add a component, use:

```bash
npx shadcn@latest add button
```

**What happens:**
1. Downloads the component code
2. Copies it to `components/ui/button.tsx`
3. Installs any missing dependencies
4. You now own the code!

### Adding Multiple Components

You can add multiple at once:

```bash
npx shadcn@latest add button card input
```

### Available Components

See all available components:
```bash
npx shadcn@latest add
```

This shows an interactive list where you can select components.

---

## Project Structure After Setup

```
my-project/
├── components.json          ← shadcn/ui config
├── lib/
│   └── utils.ts            ← cn() utility function
├── components/
│   └── ui/
│       ├── button.tsx      ← Added via CLI
│       └── card.tsx        ← Added via CLI
├── app/
│   └── globals.css         ← Updated with CSS variables
└── tailwind.config.ts      ← Updated with color system
```

---

## Using Components

After adding a component, use it like this:

```typescript
import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>Click me</Button>;
}
```

**Important:** These are regular React components - modify them however you want!

---

## Customizing Components

### 1. Direct Modification

Since components are in your codebase, you can edit them directly:

```typescript
// components/ui/button.tsx
const buttonVariants = cva(
  "your-custom-classes",  // ← Change this
  // ...
);
```

### 2. Using Variants

Most components support variants:

```typescript
<Button variant="outline" size="lg">
  Custom Button
</Button>
```

### 3. Extending Styles

Use the `className` prop to add custom styles:

```typescript
<Button className="bg-purple-500 hover:bg-purple-600">
  Purple Button
</Button>
```

---

## Updating Components

To update a component to the latest version:

```bash
npx shadcn@latest add button --overwrite
```

**Warning:** This overwrites your customizations!

**Better approach:** Check the [shadcn/ui website](https://ui.shadcn.com) for updates and manually merge changes if needed.

---

## Troubleshooting

### Issue: "Cannot find module '@/lib/utils'"

**Solution:** Make sure `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Issue: CSS variables not working

**Solution:** Make sure `app/globals.css` is imported in `app/layout.tsx`:
```typescript
import "./globals.css";
```

### Issue: Components not styling correctly

**Solution:** Verify `tailwind.config.ts` includes all paths:
```typescript
content: [
  "./components/**/*.{ts,tsx}",
  "./app/**/*.{ts,tsx}",
]
```

### Issue: Type errors

**Solution:** Make sure all dependencies are installed:
```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge
```

---

## Best Practices

1. **Don't modify components.json manually** unless you know what you're doing
2. **Version control your components** - they're part of your codebase now
3. **Read component source** - learn how they're built
4. **Use TypeScript** - better autocomplete and error catching
5. **Keep components updated** - but merge carefully if you've customized them

---

## Summary

**Setup Process:**
1. Run `npx shadcn@latest init`
2. Answer the questions
3. Add components with `npx shadcn@latest add [component]`
4. Use components in your code

**Key Points:**
- ✅ Components are copied, not installed
- ✅ You own and can modify all code
- ✅ Built on Radix UI + Tailwind CSS
- ✅ TypeScript-first
- ✅ Accessible by default

**Next Steps:**
- Browse components: https://ui.shadcn.com/docs/components
- Read documentation: https://ui.shadcn.com/docs
- Follow `QUICK_START.md` to build the dashboard
