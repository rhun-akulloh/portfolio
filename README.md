# Rhun Akulloh · Portfolio

React + TypeScript + Vite, built from the Figma design (light and dark themes, desktop / tablet / mobile).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Edit the content

All copy is in `src/data/content.ts`:

- `site.email` and `site.location`: used by the "Draft an email" button and the contact section.
- `background`: education entries; `site.linkedin`: LinkedIn link.
- hero text, practice areas, about, skills and contact copy.

The portrait is `public/images/portrait.jpg`. Replace it with a higher resolution photo of the same proportions (432 × 452 ratio, ideally 2x) for sharper results on retina screens.

## Structure

```
src/
  App.tsx                    page sections and interactions
  styles.css                 design tokens (light/dark) and responsive styles
  components/Icons.tsx       SVG icons and hero column motif
  data/content.ts            all text content
  hooks/useTheme.ts          light/dark toggle, remembers choice, follows system preference
```
