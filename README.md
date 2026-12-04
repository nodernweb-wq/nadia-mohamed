# Nadia Mohamed — Next.js 15 + Tailwind
npm i && npm run dev
ALL data lives in ONE file: data/site.js  (read through lib/content.js → ready for a dashboard later).
Already placed: public/images/nadia.webp (hero). Add the rest (no images were created):
- public/brands/<slug>/reels/1.mp4 + 1.webp · ads/1.webp · content/1.webp   (set the counts in data/site.js → brand('Name','slug',reels,ads,content))
- public/reels/<UGC|Brand Stories|Campaign>/1.mp4 + 1.webp   (counts in REEL_SETS)
- public/designs/<BNB|Shocks|Fresh|Colori>/1.webp           (counts in DESIGN_SETS)
- public/docs/<strategy|plan|structure|ads>/...  (modal pages — paths in data/site.js)
- public/og.jpg 1200x630 · app/icon.png 512x512 · app/apple-icon.png 180x180
