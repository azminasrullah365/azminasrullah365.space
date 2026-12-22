# Portrait in Three Pieces

A React, TypeScript, Tailwind CSS and Framer Motion hero section built around a user-provided stippled portrait. The knit beanie, tinted glasses and portrait are separate layers so each can follow the scroll at a different rate.

## Run locally

```sh
pnpm install
pnpm dev
```

## Motion controls

The hero is 180vh tall with a sticky stage. Its normalized scroll progress feeds `useSpring` and then `useTransform`, so the pieces move with the scroll and return to their starting positions when scrolling up. The Floaty and Snappy controls use the presets in `src/App.tsx`. Reduced motion holds the layers still.

## Replace the artwork

Replace `public/assets/beanie.png` and `public/assets/glasses.png` with transparent Blender/Cycles PNG renders. Keep each object in its own file and preserve the transparent background; the beanie and glasses positions and sizes are set independently in `src/App.tsx` and `src/styles.css`. `public/assets/portrait.webp` is the portrait supplied for this build.

