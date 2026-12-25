---
name: website
description: Change or add features to the SJ Trades website and members page.
---
1. Read the page you will change, plus `theme.css`, `theme.js` and `README.md`. It is a static site with no build step; keep it that way unless he agrees to a change.
2. Never edit `config.js`. Database changes go in a new SQL file, with instructions for him to run it in Supabase.
3. Work on a branch. Serve it locally (`python3 -m http.server`) and take screenshots at 1440px and 390px wide, in light and dark, at several scroll positions.
4. Animation: use `transform` and `opacity` only, keep scrolling smooth on a phone, respect `prefers-reduced-motion`, and never put moving art behind text.
5. Show him the screenshots and get a clear yes before anything goes to `main`, because `main` is the live site.
