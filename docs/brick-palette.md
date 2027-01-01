# Brick palette and typography

Shared by Lodestar, Nuthatch and cargopete.com. Use [brick-tokens.css](brick-tokens.css) unchanged: it is the source, this table describes it. The reference is bloodrust.dev (graphite ground, panels, white ink, type); the accent is the Lodestar mark's brick, `#D0704F`, in place of bloodrust's crimson. There is no olive or sage.

Dark is the default. `data-olive-theme="day"` on `<html>` selects the light theme (the attribute name is kept so saved choices keep working).

Ratios are WCAG relative luminance of the token against its contrast pair, dark then light. Text pairs meet 4.5:1 and UI boundaries 3:1. `border`, the washes' edges and `shadow` are decorative and carry no requirement.

| Token | Dark | Light | Role | Pair | Dark ratio | Light ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `--bg` | #16161A | #F8F5F3 | Page ground (dark grey) | `--text` | 18.04 | 15.78 |
| `--bg-elev` | #1C1C22 | #FFFFFF | Cards, panels, tooltips | `--text` | 16.95 | 17.13 |
| `--bg-code` | #23232A | #EFE9E6 | Code blocks and tracks | `--text` | 15.61 | 14.25 |
| `--bg-inset` | #23232A | #EFE9E6 | Inputs, chips, hover rows | `--text` | 15.61 | 14.25 |
| `--border` | #34343E | #DCD1CC | Decorative hairlines | `--bg` | decorative | decorative |
| `--border-hi` | #73737F | #83756E | Control and hover boundaries | `--bg-inset` | 3.34 | 3.69 |
| `--text` | #FFFFFF | #1C1B1F | Body and headings | `--bg` | 18.04 | 15.78 |
| `--text-muted` | #BDBBC5 | #4F4A50 | Secondary copy | `--bg-elev` | 8.94 | 8.65 |
| `--text-faint` | #9A9AAA | #625C64 | Tertiary copy | `--bg-inset` | 5.63 | 5.40 |
| `--brick` | #D0704F | #D0704F | Logo colour, the source of the accent | `--bg` | 5.25 | 3.17 |
| `--brick-deep` | #8F4631 | #8F4631 | Illustration fills only | `--bg` | decorative | decorative |
| `--accent` | #D0704F | #9B452B | Links, buttons, focus, progress, chart series 1 | `--bg` | 5.25 | 5.90 |
| `--accent-ink` | #F2B49C | #763220 | Text on a selected wash | `--pale-accent-bg` | 8.79 | 7.53 |
| `--on-accent` | #16161A | #FFFFFF | Text on a solid accent fill | `--accent` | 5.25 | 6.40 |
| `--gold` | #E29070 | #8F3F27 | Eyebrows and labels (terracotta) | `--bg` | 7.27 | 6.65 |
| `--gold-hi` | #F2B49C | #763220 | Label hover | `--bg` | 10.13 | 8.61 |
| `--ok` | #DCCDB4 | #5C4D36 | Positive values, A grade (sand) | `--pale-green-bg` | 9.00 | 6.65 |
| `--warn` | #E8A84C | #7F4F00 | Caution, C grade (ochre) | `--pale-warn-bg` | 6.67 | 5.90 |
| `--bad` | #FF7385 | #A81F3A | Negative values (red rose) | `--pale-bad-bg` | 5.62 | 5.90 |
| `--bad-ink` | #FFB3BD | #831530 | Error copy, D grade | `--pale-bad-bg` | 8.69 | 8.15 |
| `--pale-accent-bg` | #2E201D | #F6E3DB | Selected rows, B grade | `--accent-ink` | 8.79 | 7.53 |
| `--pale-bad-bg` | #38222A | #FBE3E6 | Error and greedy-cut wash | `--bad-ink` | 8.69 | 8.15 |
| `--pale-warn-bg` | #362B1D | #F8EBD3 | Warning wash | `--warn` | 6.67 | 5.90 |
| `--pale-green-bg` | #2E2B28 | #EEE7DA | Positive wash | `--ok` | 9.00 | 6.65 |
| `--series-2` | #DCCDB4 | #5C4D36 | Chart series 2 (sand) | `--bg-elev` | 10.85 | 8.17 |
| `--series-3` | #8E8E9E | #77727F | Chart series 3, comparison (grey) | `--bg-elev` | 5.26 | 4.67 |
| `--series-4` | #E8A84C | #9A6400 | Chart series 4 (ochre) | `--bg-elev` | 8.18 | 5.00 |
| `--series-5` | #F2B49C | #763220 | Chart series 5 (light terracotta) | `--bg-elev` | 9.51 | 9.34 |
| `--shadow` | #000000 | #000000 | Modal scrims and shadows | `--text` | decorative | decorative |

`--brick` is the logo and does not change between themes; in the light theme use `--accent` (a darker brick) for anything that must be read.

`--brick-hsl` is the same brick as an HSL triplet for libraries that want one.

## Type

After bloodrust.dev.

- Headlines, `--display`: `Didot, "Bodoni 72", "Bodoni Moda", "Noto Serif Display", Georgia, "Times New Roman", serif`. Bodoni Moda is self-hosted: copy `public/fonts/bodoni-moda-latin-wght.woff2` (variable, 400 to 900, the file bloodrust.dev serves) and `OFL-Bodoni-Moda.txt` to `/fonts/`. No `local()` inside `@font-face`, which makes browsers fake the bold.
- Body, `--sans`: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`, applied with `--body` (400, 16px/1.55).
- Labels and code, `--mono`: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Labels use `--label` (600, 12px/1.6), uppercase, `--label-spacing` 0.14em.
- `h1`: `--headline` (800, clamp(40px, 4.8vw, 64px)/0.99; 40px at 768px and below, 35px at 480px and below), `--headline-spacing` -0.015em. Hero headlines only.
- `h2` and page titles: `--heading` (800, 28px/1.15; 23px at 768px and below), `--heading-spacing` -0.005em.
- `h3`: `--sans` 700, line height 1.25, letter spacing -0.012em.

A site's logo wordmark keeps its own face.
