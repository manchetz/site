# INVERSE Landing Page

**Clean Next.js 15 build - should actually work!**

## Setup (First Time)

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## What's Different

- **Next.js 15.1.3** (not 16 - more stable)
- **Tailwind 3.4.17** (fully compatible)
- **Inter font** (matches INVERSE brand)
- **Simple structure** (easier to debug)

## If It Still Breaks

1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Run `npm run dev`

## Project Structure

```
inverse-clean/
├── app/
│   ├── layout.tsx    # Root layout with Inter font
│   ├── page.tsx      # Landing page
│   └── globals.css   # Tailwind styles
├── package.json
├── tailwind.config.js
└── next.config.ts
```

This is a **simplified test version** to make sure everything works before adding the full landing page content.
