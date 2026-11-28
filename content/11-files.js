// Chapter 11: Files and data
chapter({
  id: "files",
  title: "Files and data",
  blurb: "Reading and writing text files, CSV spreadsheets and JSON.",
  items: [
    {
      id: "file-basics",
      title: "Writing and reading files",
      intro: `
        <p><code>open(name, mode)</code> opens a file. Mode <code>"w"</code> writes (creating the file, or wiping an existing one), <code>"r"</code> reads (the default), and <code>"a"</code> appends to the end.</p>
        <p>Always open files with a <code>with</code> block. It closes the file automatically when the block ends, even if an error happens: <code>with open("notes.txt", "w") as f:</code>. Inside, <code>f.write(text)</code> writes text (add <code>"\\n"</code> yourself for new lines) and <code>f.read()</code> reads the whole file as one string.</p>
        <p>On this site each run gets its own private folder, so files your code writes are there for the rest of that run, and the checker can open them too.</p>`,
      example: py`
        with open("greeting.txt", "w") as f:
            f.write("Hello!\n")
            f.write("This is line two.\n")

        with open("greeting.txt") as f:
            text = f.read()

        print(text)
        print(len(text.splitlines()), "lines")
      `,
      task: `
        <ul>
          <li>using a <code>with</code> block, write <code>diary.txt</code> containing three lines: <code>Woke up early</code>, <code>Learned about files</code> and <code>Went for a run</code></li>
          <li>in a second <code>with</code> block, read the whole file into <code>content</code></li>
          <li>set <code>line_count</code> to the number of lines in <code>content</code></li>
        </ul>`,
      starter: py`
        # Write diary.txt, then read it back

      `,
      hint: [`<p><code>with open(name, "w") as f:</code> opens a file for writing and closes it when the block ends. <code>f.write()</code> doesn't add new lines for you.</p>`, `<p>Each <code>f.write()</code> needs its own <code>"\\n"</code>. Reading: <code>with open("diary.txt") as f: content = f.read()</code>. Then <code>len(content.splitlines())</code>.</p>`],
      solution: py`
        with open("diary.txt", "w") as f:
            f.write("Woke up early\n")
            f.write("Learned about files\n")
            f.write("Went for a run\n")

        with open("diary.txt") as f:
            content = f.read()

        line_count = len(content.splitlines())
        print(content, line_count)
      `,
      tests: [
        { label: "diary.txt has the three lines", code: py`
          import os as _os
          assert _os.path.exists("diary.txt"), "Write a file called diary.txt."
          with open("diary.txt") as _f:
              _lines = _f.read().splitlines()
          assert _lines == ["Woke up early", "Learned about files", "Went for a run"], f"diary.txt should hold the three lines, one each. It has {_lines}."
        ` },
        { label: "Files are opened with with", code: py`
          assert __count__(__source__, "With") >= 2, "Use a with block for writing and another for reading."
        ` },
        { label: "`content` and `line_count`", code: py`
          assert content.splitlines() == ["Woke up early", "Learned about files", "Went for a run"], f"~content~ should be the whole file. It's {content!r}."
          assert line_count == 3, f"~line_count~ should be 3, but it's {line_count!r}."
        ` },
      ],
    },

    {
      id: "file-lines",
      title: "Lines and appending",
      intro: `
        <p>Looping over an open file gives you one line at a time, which works even for files too big to read in one go: <code>for line in f:</code>. Each line still ends with <code>"\\n"</code>, so <code>.strip()</code> it.</p>
        <p>Mode <code>"a"</code> appends: it adds to the end without wiping what's there. This lesson comes with a data file, <code>todo.txt</code>. Open its tab to see it, and try editing it.</p>`,
      example: py`
        with open("shopping.txt", "w") as f:
            f.write("eggs\nflour\n")

        with open("shopping.txt", "a") as f:
            f.write("sugar\n")

        with open("shopping.txt") as f:
            for number, line in enumerate(f, start=1):
                print(number, line.strip())
      `,
      task: `
        <ul>
          <li>read <code>todo.txt</code> line by line into <code>tasks</code>: a list of stripped lines, skipping blank ones</li>
          <li>make <code>urgent</code>: the tasks ending in <code>!</code></li>
          <li>append the line <code>Water plants</code> to <code>todo.txt</code> using mode <code>"a"</code></li>
          <li>read the file again and set <code>count_after</code> to the number of non-blank lines</li>
        </ul>`,
      files: {
        "main.py": py`
          tasks = []

        `,
        "todo.txt": "Buy milk\nFix bike!\nCall Grandma\n\nFinish essay!\n",
      },
      hint: [`<p>Looping over an open file gives you one line at a time, each ending in <code>\\n</code>. Strip each line and skip it if nothing is left. Mode <code>"a"</code> adds to the end of a file.</p>`, `<p>Inside <code>for line in f:</code>, do <code>line = line.strip()</code> and only append it <code>if line:</code>. When appending, write <code>"Water plants\\n"</code>.</p>`],
      solution: {
        "main.py": py`
          tasks = []
          with open("todo.txt") as f:
              for line in f:
                  line = line.strip()
                  if line:
                      tasks.append(line)

          urgent = [t for t in tasks if t.endswith("!")]

          with open("todo.txt", "a") as f:
              f.write("Water plants\n")

          with open("todo.txt") as f:
              count_after = len([line for line in f if line.strip()])

          print(tasks, urgent, count_after, sep="\n")
        `,
      },
      tests: [
        { label: "`tasks` holds the stripped, non-blank lines", code: py`
          assert tasks == ["Buy milk", "Fix bike!", "Call Grandma", "Finish essay!"], f"~tasks~ should be ['Buy milk', 'Fix bike!', 'Call Grandma', 'Finish essay!'], but it's {tasks}."
        ` },
        { label: "`urgent` picks tasks ending in !", code: py`
          assert urgent == ["Fix bike!", "Finish essay!"], f"~urgent~ should be ['Fix bike!', 'Finish essay!'], but it's {urgent}."
        ` },
        { label: "Water plants is appended", code: py`
          with open("todo.txt") as _f:
              _text = _f.read()
          assert _text.startswith("Buy milk\nFix bike!"), "The original tasks were wiped. Use mode 'a' to append, not 'w'."
          assert _text.rstrip("\n").endswith("Water plants"), "The file should end with the line 'Water plants'."
          assert count_after == 5, f"~count_after~ should be 5, but it's {count_after!r}."
        ` },
      ],
    },

    {
      id: "csv",
      title: "CSV files",
      intro: `
        <p>CSV (comma-separated values) is the plain-text format spreadsheets use: one row per line, values separated by commas, usually with a header row first. The <code>csv</code> module handles the fiddly parts like quoted commas.</p>
        <p><code>csv.DictReader(f)</code> reads each row as a dictionary keyed by the header, so <code>row["maths"]</code> works. Every value comes in as a string, so convert numbers yourself. To write, use <code>csv.writer(f)</code> and <code>.writerow([...])</code>. Open files for CSV writing with <code>newline=""</code> to avoid blank lines on some systems.</p>`,
      example: py`
        import csv

        with open("pets.csv", "w", newline="") as f:
            writer = csv.writer(f)
            writer.writerow(["name", "age"])
            writer.writerow(["Biscuit", 3])
            writer.writerow(["Mochi", 5])

        with open("pets.csv") as f:
            for row in csv.DictReader(f):
                print(row["name"], "is", int(row["age"]) * 7, "in dog years")
      `,
      task: `
        <p><code>scores.csv</code> holds each student's marks in three subjects. Using the <code>csv</code> module:</p>
        <ul>
          <li>read it with <code>csv.DictReader</code> and build <code>averages</code>: a dictionary of name → mean of the three marks, rounded to 1 place</li>
          <li>write <code>report.csv</code> with a header row <code>name,average</code> followed by one row per student, highest average first</li>
        </ul>`,
      files: {
        "main.py": py`
          import csv

          averages = {}

        `,
        "scores.csv": "name,maths,science,art\nAna,82,91,77\nBen,68,74,90\nCai,95,88,61\n",
      },
      hint: [`<p><code>csv.DictReader</code> gives you each row as a dictionary keyed by the header names, and every value is a string. Convert the marks to numbers before averaging.</p>`, `<p>For each row: <code>marks = [int(row["maths"]), int(row["science"]), int(row["art"])]</code>. To write in order, loop over <code>sorted(averages, key=averages.get, reverse=True)</code>.</p>`],
      solution: {
        "main.py": py`
          import csv

          averages = {}
          with open("scores.csv") as f:
              for row in csv.DictReader(f):
                  marks = [int(row["maths"]), int(row["science"]), int(row["art"])]
                  averages[row["name"]] = round(sum(marks) / len(marks), 1)

          with open("report.csv", "w", newline="") as f:
              writer = csv.writer(f)
              writer.writerow(["name", "average"])
              for name in sorted(averages, key=averages.get, reverse=True):
                  writer.writerow([name, averages[name]])

          print(averages)
        `,
      },
      tests: [
        { label: "`averages` is read with DictReader", code: py`
          assert averages == {"Ana": 83.3, "Ben": 77.3, "Cai": 81.3}, f"~averages~ should be {{'Ana': 83.3, 'Ben': 77.3, 'Cai': 81.3}}, but it's {averages}."
          assert __calls__(__source__, "DictReader"), "Read the file with csv.DictReader."
        ` },
        { label: "report.csv is written, best first", code: py`
          import csv as _csv, os as _os
          assert _os.path.exists("report.csv"), "Write a file called report.csv."
          with open("report.csv", newline="") as _f:
              _rows = list(_csv.reader(_f))
          assert _rows == [["name", "average"], ["Ana", "83.3"], ["Cai", "81.3"], ["Ben", "77.3"]], f"report.csv should have a header then Ana, Cai, Ben with their averages. It has {_rows}."
        ` },
      ],
    },

    {
      id: "json",
      title: "JSON",
      intro: `
        <p>JSON is the most common format for saving structured data and sending it around the web. It looks almost exactly like Python dictionaries and lists, which makes the <code>json</code> module very easy to use.</p>
        <p><code>json.dumps(data)</code> turns Python data into a JSON string, and <code>json.loads(text)</code> turns a string back. With files, use <code>json.dump(data, f)</code> and <code>json.load(f)</code> (no "s": the s stands for "string"). Add <code>indent=2</code> for human-friendly formatting.</p>
        <p>JSON supports dicts, lists, strings, numbers, <code>True</code>/<code>False</code> (written <code>true</code>/<code>false</code>) and <code>None</code> (<code>null</code>). Tuples come back as lists, and dictionary keys always become strings.</p>`,
      example: py`
        import json

        player = {"name": "Rin", "level": 7, "items": ["map", "torch"], "online": False}

        text = json.dumps(player)
        print(text)
        print(json.loads(text)["items"][1])

        with open("save.json", "w") as f:
            json.dump(player, f, indent=2)

        with open("save.json") as f:
            print(f.read())
      `,
      task: `
        <ul>
          <li>save <code>settings</code> to <code>settings.json</code> with <code>json.dump</code> and <code>indent=2</code></li>
          <li>load it back into <code>loaded</code> with <code>json.load</code></li>
          <li>set <code>loaded["volume"]</code> to 3 and save <code>loaded</code> back to the same file</li>
          <li>set <code>as_text</code> to <code>settings</code> as a compact JSON string, and <code>parsed</code> to the result of <code>json.loads</code> on <code>incoming</code></li>
        </ul>`,
      starter: py`
        import json

        settings = {"theme": "dark", "volume": 7, "shortcuts": ["ctrl+s", "ctrl+z"], "beta": True}
        incoming = '{"user": "kai", "scores": [3, 9, 4]}'

      `,
      hint: [`<p><code>json.dump</code> and <code>json.load</code> work with files; <code>json.dumps</code> and <code>json.loads</code> work with strings. The extra s stands for string.</p>`, `<p><code>with open("settings.json", "w") as f: json.dump(settings, f, indent=2)</code>. Reading: <code>with open("settings.json") as f: loaded = json.load(f)</code>.</p>`],
      solution: py`
        import json

        settings = {"theme": "dark", "volume": 7, "shortcuts": ["ctrl+s", "ctrl+z"], "beta": True}
        incoming = '{"user": "kai", "scores": [3, 9, 4]}'

        with open("settings.json", "w") as f:
            json.dump(settings, f, indent=2)

        with open("settings.json") as f:
            loaded = json.load(f)

        loaded["volume"] = 3
        with open("settings.json", "w") as f:
            json.dump(loaded, f, indent=2)

        as_text = json.dumps(settings)
        parsed = json.loads(incoming)
        print(loaded, as_text, parsed, sep="\n")
      `,
      tests: [
        { label: "settings.json is saved with indent=2", code: py`
          import os as _os
          assert _os.path.exists("settings.json"), "Save settings to a file called settings.json with json.dump."
          with open("settings.json") as _f:
              _text = _f.read()
          assert '\n  "theme"' in _text, "Save with indent=2 so each key sits on its own indented line."
        ` },
        { label: "`loaded` comes back and the file has volume 3", code: py`
          import json as _j
          assert isinstance(loaded, dict) and loaded["theme"] == "dark" and loaded["shortcuts"] == ["ctrl+s", "ctrl+z"], "Load settings.json back into ~loaded~ with json.load."
          with open("settings.json") as _f:
              assert _j.load(_f)["volume"] == 3, "Save loaded (with volume 3) back to settings.json."
          assert settings["volume"] == 7, "Change ~loaded~, not ~settings~."
        ` },
        { label: "`as_text` and `parsed`", code: py`
          assert as_text == '{"theme": "dark", "volume": 7, "shortcuts": ["ctrl+s", "ctrl+z"], "beta": true}', f"~as_text~ should be json.dumps(settings). It's {as_text!r}."
          assert parsed == {"user": "kai", "scores": [3, 9, 4]}, f"~parsed~ should be json.loads(incoming). It's {parsed!r}."
        ` },
      ],
    },

    {
      id: "notes-keeper",
      kind: "project",
      title: "Notes keeper",
      intro: `
        <p>Build the storage layer for a note-taking app. Notes live in <code>notes.json</code> as a list of dictionaries, and a set of functions loads, saves, adds, searches and deletes them. The checker deletes <code>notes.json</code> before each test, so your functions must cope with the file not existing yet.</p>`,
      starter: py`
        import json

        NOTES_FILE = "notes.json"

        # Step 1: load_notes and save_notes

      `,
      steps: [
        {
          title: "Load and save",
          task: `<p>Write <code>load_notes()</code> returning the list stored in <code>NOTES_FILE</code>, or an empty list if the file doesn't exist (catch <code>FileNotFoundError</code>). Write <code>save_notes(notes)</code> that saves the list with <code>indent=2</code>.</p>`,
          hint: `<p><code>try: with open(NOTES_FILE) as f: return json.load(f)</code> / <code>except FileNotFoundError: return []</code>.</p>`,
          tests: [
            { label: "Loads [] when there's no file, and round-trips", code: py`
              import os as _os
              if _os.path.exists("notes.json"):
                  _os.remove("notes.json")
              assert load_notes() == [], "With no notes.json yet, load_notes() should return []."
              save_notes([{"id": 1, "text": "hi", "tags": []}])
              assert _os.path.exists("notes.json"), "save_notes should write notes.json."
              assert load_notes() == [{"id": 1, "text": "hi", "tags": []}], "load_notes() should return what save_notes() saved."
            ` },
          ],
        },
        {
          title: "Add notes",
          task: `<p>Write <code>add_note(text, tags=None)</code>. It loads the notes, creates <code>{"id": ..., "text": text, "tags": tags or []}</code> where the id is one more than the highest existing id (1 for the first note), saves, and returns the new note. Store tags in lowercase.</p>`,
          hint: `<p><code>next_id = max((n["id"] for n in notes), default=0) + 1</code>.</p>`,
          tests: [
            { label: "Adds notes with increasing ids", code: py`
              import os as _os
              if _os.path.exists("notes.json"):
                  _os.remove("notes.json")
              _a = add_note("Buy paint", ["Art", "shopping"])
              _b = add_note("Call Ben")
              assert _a == {"id": 1, "text": "Buy paint", "tags": ["art", "shopping"]}, f"The first note should be {{'id': 1, 'text': 'Buy paint', 'tags': ['art', 'shopping']}}. Got {_a}."
              assert _b["id"] == 2 and _b["tags"] == [], f"The second note should have id 2 and no tags. Got {_b}."
              assert len(load_notes()) == 2, "Both notes should be saved in notes.json."
            ` },
          ],
        },
        {
          title: "Search",
          task: `<p>Write <code>search(word)</code> returning the notes whose text contains the word (ignoring capitals) or whose tags include it.</p>`,
          hint: `<p>Lowercase the word once, then keep notes where <code>word in note["text"].lower() or word in note["tags"]</code>.</p>`,
          tests: [
            { label: "Finds notes by text or tag", code: py`
              import os as _os
              if _os.path.exists("notes.json"):
                  _os.remove("notes.json")
              add_note("Buy paint", ["art"])
              add_note("Paint the fence")
              add_note("Gallery visit", ["ART", "trip"])
              assert [n["id"] for n in search("paint")] == [1, 2], "search('paint') should find notes 1 and 2."
              assert [n["id"] for n in search("Art")] == [1, 3], "search('Art') should find notes 1 and 3 by tag."
              assert search("zebra") == [], "search('zebra') should find nothing."
            ` },
          ],
        },
        {
          title: "Delete",
          task: `<p>Write <code>delete_note(note_id)</code> that removes the note with that id, saves, and returns <code>True</code>, or returns <code>False</code> if there's no such note.</p>`,
          hint: `<p>Build a new list without that id. If it's the same length as before, nothing was deleted.</p>`,
          tests: [
            { label: "Deletes by id", code: py`
              import os as _os
              if _os.path.exists("notes.json"):
                  _os.remove("notes.json")
              add_note("one"); add_note("two"); add_note("three")
              assert delete_note(2) is True, "delete_note(2) should return True."
              assert [n["id"] for n in load_notes()] == [1, 3], "After deleting note 2, notes 1 and 3 should remain."
              assert delete_note(99) is False, "delete_note(99) should return False."
              assert add_note("four")["id"] == 4, "New ids should keep counting up from the highest id."
            ` },
          ],
        },
      ],
      solution: py`
        import json

        NOTES_FILE = "notes.json"


        def load_notes():
            try:
                with open(NOTES_FILE) as f:
                    return json.load(f)
            except FileNotFoundError:
                return []


        def save_notes(notes):
            with open(NOTES_FILE, "w") as f:
                json.dump(notes, f, indent=2)


        def add_note(text, tags=None):
            notes = load_notes()
            next_id = max((n["id"] for n in notes), default=0) + 1
            note = {"id": next_id, "text": text, "tags": [t.lower() for t in (tags or [])]}
            notes.append(note)
            save_notes(notes)
            return note


        def search(word):
            word = word.lower()
            return [n for n in load_notes() if word in n["text"].lower() or word in n["tags"]]


        def delete_note(note_id):
            notes = load_notes()
            kept = [n for n in notes if n["id"] != note_id]
            if len(kept) == len(notes):
                return False
            save_notes(kept)
            return True


        add_note("Try the notes keeper", ["python"])
        print(search("python"))
      `,
    },
  ],
  cards: [
    { id: "c-with", q: "Why open files with `with open(...) as f:`?", a: "The file is closed automatically when the block ends, even if an error happens." },
    { id: "c-modes", q: "What do the file modes `\"r\"`, `\"w\"` and `\"a\"` do?", a: "`r` reads (the default). `w` writes, wiping the file first. `a` appends to the end." },
    { id: "c-lines", q: "Why does `line.strip()` usually appear when looping over a file?", a: "Each line still ends with its `\\n` new-line character; `.strip()` removes it (and any spaces)." },
    { id: "c-dumps", q: "What's the difference between `json.dump` and `json.dumps`?", a: "`json.dump(data, f)` writes to a file. `json.dumps(data)` returns a string (the s is for string). Same for `load` and `loads`." },
    { id: "c-csvstr", q: "Reading a CSV with `csv.DictReader`, what type is `row[\"age\"]`?", a: "Always a string. Convert numbers yourself with `int()` or `float()`." },
  ],
});
