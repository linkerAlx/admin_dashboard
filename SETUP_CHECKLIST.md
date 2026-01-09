# Setup Checklist - Quick Reference

Use this checklist to ensure everything is set up correctly for Next.js 16+ with shadcn/ui.

## ✅ Pre-Setup Checklist

- [ ] Node.js 18+ installed
- [ ] Code editor (VS Code) ready
- [ ] Terminal/command prompt ready

## ✅ Step 1: Create Project

- [ ] Ran `npx create-next-app@latest my-admin-dashboard --typescript --tailwind --app`
- [ ] Answered prompts correctly (TypeScript: Yes, Tailwind: Yes, etc.)
- [ ] Navigated to project folder: `cd my-admin-dashboard`
- [ ] Opened in VS Code: `code .`

## ✅ Step 2: Install Dependencies

- [ ] Ran: `npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react recharts`
- [ ] Ran: `npm install -D tailwindcss-animate`
- [ ] All packages installed successfully (no errors)

## ✅ Step 2.5: Initialize shadcn/ui (CRITICAL!)

- [ ] Ran: `npx shadcn@latest init`
- [ ] Answered all prompts correctly:
  - [ ] TypeScript: Yes
  - [ ] Style: Default
  - [ ] Base color: Slate
  - [ ] Global CSS: app/globals.css
  - [ ] CSS variables: Yes
  - [ ] Tailwind prefix: No
  - [ ] Tailwind config: tailwind.config.ts
  - [ ] Components alias: @/components
  - [ ] Utils alias: @/lib/utils
  - [ ] React Server Components: Yes
- [ ] `components.json` file exists in project root
- [ ] `lib/utils.ts` file exists
- [ ] `tailwind.config.ts` exists and is configured
- [ ] `app/globals.css` has CSS variables

## ✅ Step 3: Project Structure

- [ ] `components` folder exists
- [ ] `components/ui` folder exists
- [ ] `components/charts` folder exists
- [ ] `lib` folder exists

## ✅ Step 4: Verify Utils

- [ ] `lib/utils.ts` exists
- [ ] Contains `cn()` function
- [ ] Imports `clsx` and `tailwind-merge`

## ✅ Step 5: Add Components

- [ ] Ran: `npx shadcn@latest add button`
- [ ] Ran: `npx shadcn@latest add card`
- [ ] `components/ui/button.tsx` exists
- [ ] `components/ui/card.tsx` exists

## ✅ Step 6: Verify Tailwind Config

- [ ] `tailwind.config.ts` file exists
- [ ] Has `darkMode: ["class"]`
- [ ] Has `content` array with `"./components/**/*.{ts,tsx}"` and `"./app/**/*.{ts,tsx}"`
- [ ] Has `colors` with `hsl(var(--...))` format
- [ ] Has `plugins: [require("tailwindcss-animate")]`
- [ ] If missing anything, manually added it

## ✅ Step 7: Verify Global CSS

- [ ] `app/globals.css` exists
- [ ] Has `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`
- [ ] Has `:root` with CSS variables
- [ ] Has `--background`, `--foreground`, `--primary`, etc.
- [ ] If missing anything, manually added it

## ✅ Step 8-12: Build Components

- [ ] Sidebar component created
- [ ] Stat card component created
- [ ] Chart components created
- [ ] Calendar component created
- [ ] Main page assembled

## ✅ Final Check

- [ ] Run `npm run dev`
- [ ] Project starts without errors
- [ ] Dashboard displays in browser at http://localhost:3000
- [ ] No console errors
- [ ] All components render correctly

## 🚨 Common Issues

### Issue: "tailwind.config.ts doesn't exist"
**Check:**
1. Did you run `npx shadcn@latest init`? (It should create this)
2. Check if it's named `tailwind.config.js` instead
3. If missing, create it manually (see Step 6.2 in QUICK_START.md)

### Issue: "components.json doesn't exist"
**Check:**
1. Did you run `npx shadcn@latest init`? (It creates this file)
2. If missing, shadcn/ui init didn't complete - run it again

### Issue: "lib/utils.ts not found"
**Check:**
1. Did you run `npx shadcn@latest init`? (It should create this)
2. If missing, create it manually (see Step 4 in QUICK_START.md)

### Issue: "Module not found errors"
**Check:**
1. Did you run `npm install`?
2. Did you install all required packages (Step 2)?
3. Check `package.json` for correct dependencies

### Issue: "CSS not working"
**Check:**
1. Is `app/globals.css` imported in `app/layout.tsx`?
2. Does `globals.css` have `@tailwind` directives?
3. Does `tailwind.config.ts` have correct `content` paths?

## 📝 Notes

- **shadcn/ui init does most of the work** - you mainly verify, not replace
- If files are already configured by shadcn/ui init, just verify they're correct
- Don't replace files unnecessarily - check first, then add if missing
- All components work with Next.js 16+ and React 19

## 🎯 Quick Command Reference

```bash
# Create project
npx create-next-app@latest my-admin-dashboard --typescript --tailwind --app

# Install dependencies
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react recharts
npm install -D tailwindcss-animate

# Initialize shadcn/ui (IMPORTANT!)
npx shadcn@latest init

# Add components
npx shadcn@latest add button
npx shadcn@latest add card

# Run dev server
npm run dev
```

---

**Remember:** Most setup happens automatically with `npx shadcn@latest init`. Just verify the files exist and are configured correctly!
