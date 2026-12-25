# SJ Trades

Sreejith's trading education brand: website, lesson slides, reels, thumbnails and trade recaps.
Show finished pictures or video, not descriptions of code. Reply in plain, simple English.

## Layout
- Site root: static site, no build step (`index.html`, `members.html`, `theme.*`). Vercel deploys `main` to the live site.
- `studio/`: content tools. `.vercelignore` keeps it off the live site. Details in `studio/README.md`.
- `studio/inbox/`: files he provides. Ignored by git.
- `studio/out/`: finished files. Ignored by git, so send them to him in the chat.

Run `bash studio/setup.sh` once per session before using a studio tool.

## Hard rules
- **The repository is public.** Never commit lesson PDFs, voice recordings, member details, account screenshots or paid lesson content.
- Never change `config.js` (Supabase address and key) and never commit secrets.
- Do not push to `main` unless he asks for the change to go live. Work on a branch and show it first.
- Education only: no signals, no profit promises, no invented results, prices or reviews. Label made-up chart data as an example.
- Lessons draw on ICT, MMXM and GXTrades. Keep the credit; rewrite in his words instead of copying text.

## Brand
- Logo: bilva leaf, damaru and thread (`studio/brand/logo-mark-dark.svg` on dark, `logo-mark.svg` on light). Never redraw or recolour it.
- Colours: ink `#12091a` `#170c1e` `#2a1640`, panel `#1d1026`, line `#3a2748`, text `#f5efe6`, muted `#b8aac2`, lilac `#c3a2d0`, bright `#ecd0fa`, rose `#f6b4c4`.
- Fonts: Hanken Grotesk (500, 600, 800) and Noto Sans Telugu. No letter spacing on Telugu text.
- Feel: cinematic, premium, calm. Glows, thin rings, leaf shapes. Tagline: "Trade. Journal. Improve."

## Charts
- Copy candle structure from his reference exactly; never invent candles when he gave a chart. Use `studio/read_chart.py`, then compare the check picture.
- Bull `#d9a8ee`, bear `#6a3a80`, every wick `#b58bcb`, including the manipulation wick.
- The manipulation wick must be visible, pass through the key level and end inside a light, see-through box.
- Labels are plain text without pills and never sit on candles, lines or each other. "Key level" and "Objective" sit on their dashed line.
- Pointers end beside a candle, not on it. All dashed lines use one style. FVG lines are blue `#8ec5ff` with no text.
- Use the wording in his PDF. Do not add CISD text to charts.
- Sequence text such as "Expansion › Consolidation › Expansion" goes inside the chart frame, under the chart.
- Background logos never sit behind text.

## Before showing anything
Render it and look at it. Check: text off the edge, labels on candles, the same thing said twice, Telugu shaping, empty areas.
