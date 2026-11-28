# Indent: design system

Indent is a Python course for beginners. It should feel like a
real coding tool that is on your side: calm enough to read for twenty
minutes, sharp enough that the editor feels like the real thing. The look
is "notebook beside an editor": the reading side is quiet paper, the
workspace side is an IDE pane.

The signature motif is the **indent guide**: the thin vertical line a code
editor draws to show nesting. It appears in the logo, down the left edge of
the task box, and as the line that ties each chapter's items together on
the course map. Use it for structure, never as decoration on its own.

All values below live as CSS custom properties at the top of `index.html`.
Pages use the names, never raw values.

## Colour

Two themes. Dark is the default and is neutral black, so saffron is the
only colour that stands out; light is warm paper with green ink. Light
follows `prefers-color-scheme` and the theme button.

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg` | `#0a0a0a` | `#f5f2ea` | Page and reading column |
| `--panel` | `#121212` | `#fffdf8` | Sidebar, cards, step boxes, console |
| `--raised` | `#1e1e1e` | `#ece8dd` | Hover fills, inline code, selected rows |
| `--ide` | `#050505` | `#ebeee6` | Workspace pane behind the editor |
| `--code-bg` | `#000000` | `#fbfaf5` | Editor and code blocks |
| `--line` / `--line-strong` | `#262626` / `#3d3d3d` | `#dcd6c8` / `#bdb4a0` | Borders, dividers, empty nodes |
| `--text` | `#ededed` | `#14302a` | Body text and headings |
| `--muted` | `#a8a8a8` | `#4c695f` | Secondary text, labels |
| `--faint` | `#8a8a8a` | `#536b62` | Meta text, counts, line numbers |
| `--accent` | `#f4b942` | `#f4b942` | Saffron. Primary buttons, progress, current item, the indent guide |
| `--accent-ink` | `#2b1d00` | `#2b1d00` | Text on saffron |
| `--accent-text` | `#f4b942` | `#8a5c00` | Saffron used as text (links, labels) |
| `--project` | `#8ec9ff` | `#1c5fb5` | Projects and puzzles only (category colour, not an action colour) |
| `--ok` | `#7fe0a3` | `#17824a` | Passed checks, completed |
| `--bad` | `#ff9182` | `#c03a28` | Errors, failed checks, "Again" |

Rules: saffron is the only action colour. One primary button per view.
Blue means "this is a project". Green and red only report results.
Every text pair is at least 4.5:1 (checked: muted 8.3:1, faint 5.9:1 on
dark `--bg`; muted 5.4:1 and faint 5.1:1 on light `--bg`).

## Typography

- **Bricolage Grotesque** (700, 800): headings and big numbers only.
- **Atkinson Hyperlegible** (400, 700): everything you read. Chosen for
  letter shapes that don't get confused (l/1/I, O/0), which matters when
  you are learning syntax.
- **JetBrains Mono** (400, 600): code, file names, and the small
  "eyebrow" labels (`CHAPTER 03 · LESSON 2`).

| Token | Size / line height | Use |
|---|---|---|
| `--fs-xs` | 12.5px / 1.4 | Eyebrows, counts, kbd |
| `--fs-sm` | 14px / 1.5 | Meta text, buttons (small), console notes |
| `--fs-md` | 15.5px / 1.5 | Buttons, sidebar rows |
| `--fs-body` | 17px / 1.65 | Body copy |
| `--fs-lg` | 20px / 1.35 | h3, lede |
| `--fs-xl` | 24px / 1.25 | h2 |
| `--fs-2xl` | 34–40px / 1.08 | Lesson h1 (clamped) |
| `--fs-3xl` | 40–56px / 1.02 | Map and flashcard h1 (clamped) |

Reading width is capped at 66ch.

## Spacing

4px base: `--s1` 4, `--s2` 8, `--s3` 12, `--s4` 16, `--s5` 24, `--s6` 32,
`--s7` 48, `--s8` 64. Views pad `--s7` on desktop and `--s4` (18px) on
phones. Sections inside a view are separated by `--s6`.

## Shape and depth

- Radius: `--r-sm` 6px (inline code, kbd, nodes), `--r-md` 10px (buttons,
  inputs, tabs), `--r-lg` 14px (panels, cards), `--r-pill` (chips).
- Depth comes from surface colour, not shadows. One shadow, `--shadow`,
  is used only for things that float: the flashcard and the phone menu.

## Components

- **Buttons**: primary (saffron fill), outline (strong border, used for
  Run), ghost (text only, used for Hint / Solution / Input / Reset). All
  42px tall (32px small), `--r-md`. Hover lightens; focus is a 2px saffron
  ring; disabled is 45% opacity with a not-allowed cursor.
- **Sidebar**: brand, search box, progress bar segmented by chapter, three
  section links (Course map, Flashcards, Playground), collapsible chapters
  with a numbered track. Current item gets a saffron ring.
- **Course map**: hero with the lede, `print()` set as a code chip, and a
  right-hand card: a runnable "try it" editor for first-time visitors, or
  the progress card once they've started. Chapters are rows joined by the
  indent guide, each with a mini progress bar and its lessons as pills. The
  chapter you are on is marked "You are here".
- **Lesson**: reading column on `--bg`; workspace pane on `--ide` holding
  editor (file tabs, gutter), action row, optional Input box, Hint and
  Solution panels, and the output console. Examples get a header bar with
  Copy and Open in Playground.
- **Editor**: brackets and quotes close themselves; a faint band follows
  the caret's line; a red band and red line number mark the line an error
  came from. Ctrl+/ comments lines. On touch screens a row of symbol keys
  sits under the editor.
- **Playground**: free editor with idea chips, an Input box and a sticky
  console. Code is saved in the browser and survives "Reset all progress".
- **Home rail**: on wide screens (main area 1040px or more, via a container
  query) the home page is two columns: course path on the left, a 380px
  rail on the right. Between 700 and 1040px the rail sits under the
  headline in two columns; on phones it's one column and drops the
  activity grid, badges and build list. Returning learners get `you.py`
  (their progress as highlighted Python), Today (daily XP goal ring and a
  20/50/100/150 picker), Quick recall (answer a due flashcard in place),
  the 12-week activity grid and badges. New visitors get `try_me.py`,
  How a lesson works and What you'll build. Boxed cards and open sections
  alternate so the rail doesn't read as a stack of identical cards.
- **Labels**: sentence case in the UI font. No uppercase tracked labels,
  and no "A · B" meta strings except the compact phone top bar.
- **Level card**: top of the sidebar, under search. A saffron square with
  the level number, the level title, XP and XP to go, and a thin XP bar.
  It links to the Achievements page. Phones show `Lv 4 · 6/74 done` in the
  top bar instead.
- **Achievements page**: a level panel (progress ring in a conic
  saffron arc, XP bar, XP breakdown), the 12 levels as a grid with the
  current one ringed in saffron, then badges in five groups. Earned badges
  get a saffron disc and their date; locked ones get a dashed outline and,
  where there's something to count, a mini progress bar.
- **XP chip**: a small saffron pill (`+60 XP`) inside the win panel or the
  checks summary, only when XP was actually gained.
- **Toasts**: bottom-right on desktop, full-width at the bottom on phones.
  One for each new badge and one for a level-up (saffron border). They
  link to the Achievements page and leave after about five seconds.
- **Search palette** (Ctrl+K or /) and **shortcuts sheet** (?): centred
  dialogs on `--panel` over the scrim. The active result gets the saffron
  edge; matches are marked with `--accent-soft`.
- **Project steps**: numbered boxes. The first unpassed step gets a saffron
  edge and a "Next" tag; a passed step turns its number green.
- **Hints**: a ladder. The first rung is a concept nudge with no code; the
  next rung is near-code; after the last rung the panel points to Solution.
  In projects the hint panel opens on the current step.
- **Flashcards**: due count, box chart, one card at a time with a stacked
  deck edge, four grade buttons each with a coloured top edge.
- **Messages**: errors use a red-tinted panel with the line of code; a win
  uses a saffron-tinted panel with the next-step button. Finishing a lesson
  fires a short confetti burst from the win panel; finishing a chapter adds
  a trophy, a larger panel and a bigger burst.

## XP and levels

XP is worked out from saved progress every time, so it never drifts and
only goes up. Lesson 50, puzzle 120, project 150, each project step the
first time it passes 20, first-try bonus 10 (lessons and puzzles, solution
not opened), flashcard reviewed while due 5. Hints are free. Copying a
solution into the editor still completes the item but makes it worth 10.
Twelve levels run from Beginner (0) to Pythonista (5,000), with early ones
close together so a first chapter earns three level-ups.

## Motion

Short and purposeful: check results rise in one after another, the win
panel pops, confetti lasts under three seconds. Entrance animations move
things but never start them invisible, and everything is switched off for
`prefers-reduced-motion`.

## Icons and imagery

One hand-drawn inline SVG set, 1.8–2px strokes, round caps, `currentColor`.
No emoji, no photos, no illustrations: the code is the picture.

## Avoid

Gradients, glass blur, centred marketing sections, identical feature cards,
and decorative shadows. Never colour a heading with saffron just to make it
pop.
