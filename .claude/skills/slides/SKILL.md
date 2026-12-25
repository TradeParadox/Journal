---
name: slides
description: Make or edit SJ Trades lesson slides and presentations, such as Phases of Price and later modules.
---
1. Run `bash studio/setup.sh`. Run the `reference` skill on any PDF or chart first.
2. To edit a deck he has already made, ask for its link, read the live version and change only what he asked. He edits slides by hand, so never overwrite his version with an older copy.
3. For a new deck, use the Slides artifact type if this session offers it. Otherwise build an HTML deck folder: `deck.json` (`{"order": [...]}`) and `slides/<id>.html`.
4. One idea per slide: a small eyebrow, a title, at most 4 bullets, one chart. Text is 24px or larger. Use `studio/slides/deck.css` and change the footer words in `section::before` to the module name.
5. Charts: `python3 studio/slides.py chart DATA --marks marks.json`. Put sequence text inside the chart frame.
6. Background logo from slide 2 on: `slides.py logo corner|lotus|emblem`. Do not repeat a style on neighbouring slides. Skip it on slides that already show a large logo.
7. Run `slides.py check FOLDER` until it reports 0 problems, then look at every slide.
8. For Figma, send the rendered PNGs and the chart SVGs in a zip. A native `.fig` file cannot be made here.
