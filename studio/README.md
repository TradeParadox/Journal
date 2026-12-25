# Studio

| Tool | Makes |
|---|---|
| `make_reel.py SPEC [--preview] [--at SECONDS]` | 1080x1920 reel with sound, subtitles and `.srt` |
| `make_thumb.py --line1 --line2 ...` | YouTube, Shorts and post thumbnails |
| `read_chart.py FILE ...` | Candles from a PDF page or screenshot |
| `slides.py chart / logo / check` | Slide charts, background logos and a slide checker |

Output goes to `studio/out/`. Run any tool with `--help` for its options.

## Reel spec
See `specs/example-reel.json`. Top level: `name`, `tag` (small text, top right), `voice` (optional audio file), `music` and `subtitles` (default true), `scenes`.

Every scene has `type`, optional `dur` (seconds), and `say` (the exact words spoken, used for subtitles and timing).

| type | fields |
|---|---|
| `hook` | `kicker`, `lines` (1 or 2 short lines) |
| `chart` | `title`, `data` (CSV or JSON), `start`/`stop` (candle range), `build` (share of the scene spent drawing), `levels`, `zones`, `labels` |
| `points` | `title`, `points` (3 or 4) |
| `stats` | `title`, `items`: `label`, `value`, `tone: "loss"` |
| `image` | `title`, `src` |
| `outro` | `title`, `sub`, `cta` |

Chart marks. Candles count from 0. `at` is when the mark appears, as a share of the scene (0 to 1).
- `levels`: `price` (a number, or `"low@17"`), `from`, `to`, `text`, `side`, `kind: "fvg"`
- `zones`: `from`, `to`, `low`, `high`, `kind: "fvg"`
- `labels`: `i`, `text`, `side` (`above`/`below`), `focus: true` (camera moves in), `span` (candles in view), `kind: "plain"`

With `voice`, scene lengths come from the recording: each scene gets time in proportion to its `say` text, then snaps to the nearest pause. If a cut is early or late, set `"end": seconds` on that scene.

`data/example-candles.csv` is made-up data for testing.
