# MayankK Air Pro — Immersive 3D Product Experience

Interactive 3D product storytelling and demonstration ecommerce experience for **MayankK Air Pro** (*"Beyond Sound. Beyond Ordinary."*).

## Tech Stack

- **React 19 + Vite**
- **Tailwind CSS v4**
- **Three.js + React Three Fiber + Drei** (procedural beveled pebble charging case, articulated rear hinge, recessed tray & metallic contacts, removable asymmetrical earbuds, internal acoustic driver, fine perforated speaker mesh, silicone ear tips, USB-C port, and front LED)
- **GSAP + ScrollTrigger** (single persistent scroll-choreographed 3D timeline across Scenes 01–06 + mode switching for Scene 07 Playground and Scene 11 Finale)
- **Framer Motion** (UI micro-interactions, staggered editorial typography, cart & checkout transitions)
- **React Router DOM** (`/`, `/product`, `/specifications`, `/experience/*`)
- **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates the optimized static bundle inside `dist/` (including `dist/.htaccess`, `dist/images/*`, and chunked JS/CSS assets).

## Hostinger Shared Hosting Deployment

1. Run `npm run build` locally.
2. Log in to Hostinger **hPanel** → **File Manager** (or connect via FTP/SFTP).
3. Open `public_html/` (or your domain's document root).
4. Upload **all contents inside `dist/`** directly into `public_html/` (ensure `index.html`, `.htaccess`, `assets/`, and `images/` sit at the root of `public_html/`).
5. **Nested Routes Fallback**: `public/.htaccess` is automatically copied into `dist/.htaccess` during build. It enables Apache `mod_rewrite` so refreshing routes like `/product` or `/specifications` resolves cleanly to `index.html`.
6. **Subfolder Deployments** (optional): If deploying inside a subfolder such as `public_html/mayankk/`, build with:
   ```bash
   VITE_BASE_PATH=/mayankk/ npm run build
   ```
   and update `RewriteBase /mayankk/` in `public/.htaccess`.

## Demo Notice

All product specifications, pricing (`₹4,999` / `₹6,999`), cart totals, and checkout flows are illustrative demonstration experiences only. No real payments or orders are processed.
