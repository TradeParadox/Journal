---
name: reference
description: Turn references and data the user provides (PDF pages, chart screenshots, TradingView or MT5 CSV exports, links, videos) into candles, notes and marks for reels, slides and thumbnails.
---
1. Run `bash studio/setup.sh`. Copy the files to `studio/inbox/` (never commit them).
2. **CSV or MT5 export:** use it directly as `data`. Pick the candle range with `start` and `stop`.
3. **Chart in a PDF or picture:** look at it first, then run `read_chart.py` with a tight `--box` that leaves out titles and axes.
   - White and black candles need no colours. For others, sample the body colours and pass `--bull` and `--bear`.
   - If the price axis is readable, pass two `--price PIXEL_Y=PRICE` points. Without them the prices are not real, so never show them as prices.
4. Open the check picture and compare candle by candle: count, direction, wicks. Fix the box or colours until it matches. Tell him if any candle is still uncertain.
5. Read the marks off the original: levels, FVG lines, sweep box, labels, sequence text. Record them by candle number in the wording he uses.
6. **Links and text:** take the ideas, write them in his voice, and keep the credit.
