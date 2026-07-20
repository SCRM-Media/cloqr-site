# CLOQR — marketing site

The scroll-film marketing site for [CLOQR](../cloqr-app), the operating system for
fashion ownership. Small on purpose: one page, zero build step, zero CDN calls —
everything (GSAP, Lenis, variable Fraunces + Hanken Grotesk) is vendored locally.

## The scroll story

1. **Hero** — “What do I wear?” in giant italic Fraunces; a brass thread stitches
   under the question. Wardrobe polaroids drift in parallax.
2. **Act I · The dressing** — a pinned scene. A croquis figure sketches itself,
   a closet rail slides in, and scrolling literally dresses the figure: tee,
   trousers, camel coat, sneakers, crimson crossbody. Two garments get
   *rejected* on the way (“26° inside — too warm”, “still at the dry cleaner”)
   before the look is stamped **Today’s look — free, every morning**.
3. **Act II · Upload & mint** — scattered wardrobe photos fly into a catalogue
   grid, a crimson beam scans them, AI tags typewrite in, and every item mints
   **+5 ⌾ Threads** into a rolling counter.
4. **Act III · Threads** — the wallet rolls to 1,235 ⌾ and the spend menu slides
   in (try-on 40 · stylist 5 · fresh look 8 · daily outfit always free).
5. **Act IV · Stylist** — chat bubbles from a stylist who has actually seen your
   closet.
6. **Finale** — outlined marquee that speeds up with your scroll velocity,
   “Wake up already dressed.”, waitlist form.

## Run it

Any static server:

```bash
npx serve .        # or: python3 -m http.server 8080
```

Deploys as-is to Vercel/Netlify/GitHub Pages (no build step).

## Notes

- Brand tokens are lifted from the app's `app/globals.css` — warm near-black,
  crimson signal `#b12636`, brass `#c8a35b` reserved for Threads, Fraunces +
  Hanken Grotesk.
- Motion follows the transform/opacity-only rule; `prefers-reduced-motion`
  gets a fully static, un-pinned page with the figure already dressed.
- The waitlist form is front-end only (`js/main.js` → `joinForm`): wire the
  submit handler to your endpoint of choice.
