# Indent

A free, interactive Python course that runs entirely in the browser. You read a short explanation, write real Python in an editor next to it, and press **Check my work** to have your code tested. There's nothing to install and no account to create. Python runs inside the page through [Pyodide](https://pyodide.org), so your code is never sent to a server.

**Try it:** <https://ajay124679.github.io/vibecoded-python-course/>

## What's in it

- **14 chapters, 60 lessons and 14 projects and puzzles.** Every chapter ends with something to build, such as a bill splitter, a number guessing game, a bank system or a text adventure split across three files.
- **Checks that explain themselves.** Each task has hidden tests. A failed check says what was expected and what your code did, in plain English. Errors are shown as the line that failed plus a short explanation, not a raw traceback. Typos get a "did you mean `level`?" suggestion.
- **A small IDE.** The editor has file tabs, line numbers, syntax highlighting, auto-indent and bracket closing. It also has an Input box for programs that call `input()`, and the output console marks the line an error came from.
- **Hints in stages.** The first hint is a nudge about the idea, the next one is close to code, and after that there's the full solution.
- **Projects in steps.** Each step of a project has its own checks, so you can see progress before the whole program works.
- **Flashcards with spaced repetition.** There are 84 cards using Leitner boxes, rated Again, Hard, Good or Easy, and a chapter's cards join your deck once you complete something in it.
- **XP, 12 levels and 20 badges**, plus a daily streak.
- **A Playground** for free experimenting, and a search palette (`Ctrl` + `K`).
- Dark and light themes, keyboard shortcuts (press `?`), and a layout that works on phones.

Progress, your code and flashcard history are saved in your browser's `localStorage` and never leave it.

## Curriculum

| # | Chapter | Covers | Ends with |
|---|---|---|---|
| 1 | Python basics | `print`, comments, variables, numbers, `input()` and type conversion | Bill splitter |
| 2 | Strings | escape characters, indexing and slicing, string methods, f-strings | Name badge maker |
| 3 | Making decisions | booleans, `if`/`elif`/`else`, truthiness, `match` | Cinema ticket pricer (puzzle) |
| 4 | Lists and tuples | list methods, sorting and copying, unpacking | High score table |
| 5 | Loops | `for`, `range`, `while`, `break`/`continue`/`else`, `enumerate`, `zip`, nested loops | Number guessing game |
| 6 | Functions | return values, default and keyword arguments, `*args`/`**kwargs`, scope, `lambda` | Unit converter |
| 7 | Dictionaries and sets | lookups, counting, nested data, set operations | Gradebook |
| 8 | Comprehensions | list, dict and set comprehensions, `any`/`all`, sorting by key | Clean up the sensor data (puzzle) |
| 9 | Errors and exceptions | `try`/`except`, `raise`, `else`/`finally`, custom exceptions | Safe calculator |
| 10 | Modules and the standard library | `math`, `random`, `collections`, `datetime`, your own modules | Dice toolkit |
| 11 | Files and data | text files, appending, CSV, JSON | Notes keeper |
| 12 | Classes and objects | methods and state, special methods, inheritance, properties | Bank system |
| 13 | Functions, levelled up | recursion, closures, decorators, generators | Recursion puzzles |
| 14 | Modern Python | type hints, dataclasses, iterators, regular expressions, testing | Final project: text adventure |

All lessons, exercises and projects are original.

## Running it

There's no build step. Serve the folder with any static file server and open it in a browser:

```
python -m http.server 8000
```

Then go to <http://localhost:8000>.

The first visit needs an internet connection: Pyodide (about 10 MB) is loaded from the jsDelivr CDN, and the fonts come from Google Fonts. The browser caches them after that.

To publish your own copy, any static host works. The live version above is GitHub Pages serving the `main` branch root.

## How it works

- `index.html` contains the whole app: the styles, the page shell, the JavaScript that renders the map, lessons and flashcards, and the Python test harness.
- The harness is a block of Python in a `<script type="text/x-python">` tag. Pyodide loads it once. Each Run or Check then gets a fresh namespace and its own temporary folder, so nothing carries over between attempts, and files your code writes stay private to that run.
- `print()` output is captured and shown in the console. `input()` reads lines from the Input box, and falls back to a pop-up when they run out.
- Code that runs longer than 3 seconds is stopped with a trace function, so an endless `while True:` can't freeze the tab.
- Each check is a few lines of Python that run against your code's namespace. An `AssertionError` becomes the message you see. Any other exception becomes a plain-English explanation.

## Project layout

```
index.html          the app: styles, UI, editor, Pyodide loader and test harness
content/            one file per chapter, loaded in order by index.html
  01-basics.js
  ...
  14-modern.js
DESIGN.md           colours, type, spacing and component rules for the UI
```

## Writing a lesson

Each chapter file calls `chapter({...})` with an `id`, a `title`, a `blurb`, a list of `items` and a list of flashcards. A lesson looks like this:

```js
{
  id: "numbers",
  title: "Numbers and maths",
  intro: `<p>Explanation, as HTML.</p>`,
  example: py`
    print(17 // 5, 17 % 5)
  `,
  task: `<p>What the learner should build.</p>`,
  starter: py`
    people = 7
  `,
  hint: [`<p>A nudge about the idea.</p>`, `<p>A hint that's close to code.</p>`],
  solution: py`
    people = 7
    slices = 3 * 8
  `,
  tests: [
    { label: "`slices` is 24", code: py`
      assert slices == 24, f"~slices~ should be 24, but it's {slices!r}."
    ` },
  ],
}
```

- `py` is a tagged template that keeps backslashes as they are and removes the shared indentation, so you can indent Python naturally inside the JavaScript. Don't use backticks or `${` inside it.
- Test messages use `~name~` to show code. Inside a test, `__source__` is the learner's code, `__output__` is what it printed, `__count__(src, "For")` counts syntax nodes, and `__calls__(src, "len")` checks that a function is called.
- Programs that read input set `program: true` and test it with `__run_main__("line 1\nline 2")`, which runs `main.py` again with that input and returns what it printed.
- Projects use `kind: "project"` or `kind: "puzzle"` and a `steps` list. Each step has its own `title`, `task`, `hint` and `tests`. Use `files: { "main.py": ..., "helper.py": ... }` for more than one file. Non-Python files such as `scores.csv` appear as tabs too.

After changing a lesson, run its solution through **Check my work** to confirm every check passes, and run the starter code to confirm it doesn't.

## Built with

- [Pyodide](https://pyodide.org) 0.26.4, CPython compiled to WebAssembly
- [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Plain HTML, CSS and JavaScript, with no frameworks and no dependencies to install
