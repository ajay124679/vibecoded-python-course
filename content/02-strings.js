// Chapter 2: Strings
chapter({
  id: "strings",
  title: "Strings",
  blurb: "Building, slicing, cleaning and formatting text.",
  items: [
    {
      id: "text",
      title: "Working with text",
      intro: `
        <p>Strings can use single or double quotes, which makes it easy to put one kind inside the other: <code>"it's"</code>. Inside a string, a backslash starts an <em>escape sequence</em>: <code>\\n</code> is a new line, <code>\\t</code> is a tab, and <code>\\"</code> is a quote that doesn't end the string. Triple quotes (<code>"""</code>) make a string that can span several lines.</p>
        <p>Strings can be joined with <code>+</code> and repeated with <code>*</code>, so <code>"ha" * 3</code> is <code>"hahaha"</code>. <code>len()</code> counts the characters, and <code>in</code> checks whether one string appears inside another.</p>`,
      example: py`
        quote = "She said \"hi\" and left."
        print(quote)
        print("Name:\tAda\nRole:\tEngineer")

        poem = """Roses are red,
        Python is neat,
        indents matter,
        so mind your feet."""
        print(poem)

        print("=" * 20)
        print("Py" + "thon", len("Python"), "th" in "Python")
      `,
      task: `
        <p>Create these variables:</p>
        <ul>
          <li><code>menu</code>: one ordinary string (not triple-quoted) that prints as three lines, <code>Soup</code>, <code>Pasta</code> and <code>Cake</code>, using <code>\\n</code></li>
          <li><code>border</code>: 12 equals signs, made with <code>*</code></li>
          <li><code>title</code>: the text <code>Weekend plan</code>, and <code>shout</code>: <code>title</code> followed by three exclamation marks, made with <code>+</code> and <code>*</code></li>
          <li><code>length</code>: the number of characters in <code>title</code></li>
          <li><code>has_plan</code>: whether the word <code>"plan"</code> appears in <code>title</code>, using <code>in</code></li>
        </ul>`,
      starter: py`
        menu = "Soup"
        border = ""

      `,
      hint: [`<p><code>\\n</code> inside a string starts a new line. Strings also work with <code>*</code> (repeat) and <code>+</code> (join), and <code>len()</code> counts characters.</p>`, `<p><code>menu = "Soup\\nPasta\\nCake"</code>. For <code>shout</code>, multiply a single <code>"!"</code> by 3 and add it on: <code>title + "!" * 3</code>.</p>`],
      solution: py`
        menu = "Soup\nPasta\nCake"
        border = "=" * 12
        title = "Weekend plan"
        shout = title + "!" * 3
        length = len(title)
        has_plan = "plan" in title

        print(border)
        print(menu)
        print(shout, length, has_plan)
      `,
      tests: [
        { label: "`menu` has three lines made with \\n", code: py`
          assert menu == "Soup\nPasta\nCake", f"~menu~ should print as Soup, Pasta and Cake on three lines. Yours is {menu!r}."
          assert '"""' not in __source__ and "'''" not in __source__, "Use \\n inside an ordinary string here, not triple quotes."
        ` },
        { label: "`border` is 12 equals signs, made with *", code: py`
          assert border == "=" * 12, f"~border~ should be 12 equals signs, but it's {border!r}."
          assert __count__(__source__, "Mult") > 0, "Make ~border~ with *, like '=' * 12."
        ` },
        { label: "`shout` is the title plus !!!", code: py`
          assert title == "Weekend plan", f"~title~ should be 'Weekend plan', but it's {title!r}."
          assert shout == "Weekend plan!!!", f"~shout~ should be 'Weekend plan!!!', but it's {shout!r}."
        ` },
        { label: "`length` and `has_plan` are worked out", code: py`
          assert length == 12, f"~length~ should be len(title), which is 12. Yours is {length!r}."
          assert has_plan is True, f"~has_plan~ should be True, using \"plan\" in title. Yours is {has_plan!r}."
          assert __calls__(__source__, "len"), "Use len() to get ~length~."
        ` },
      ],
    },

    {
      id: "slicing",
      title: "Indexing and slicing",
      intro: `
        <p>Every character in a string has a position, starting at 0. <code>word[0]</code> is the first character, and negative indexes count back from the end, so <code>word[-1]</code> is the last.</p>
        <p>A slice takes a chunk: <code>word[2:5]</code> gives positions 2, 3 and 4. The stop position is never included. Leave out the start to begin at the beginning, or the stop to run to the end. A third number sets the step: <code>word[::2]</code> takes every second character and <code>word[::-1]</code> reverses the whole string.</p>
        <p>Slicing never crashes for being out of range; it just gives you what's there. Asking for a single index that doesn't exist does raise an <code>IndexError</code>.</p>`,
      example: py`
        word = "keyboard"
        print(word[0], word[-1])    # k d
        print(word[3:6])            # boa
        print(word[:3], word[5:])   # key ard
        print(word[::2])            # kybad
        print(word[::-1])           # draobyek
        print(word[2:100])          # yboard: slices don't mind
      `,
      task: `
        <p>A ticket code looks like <code>"PY-2026-XK7"</code>. Using indexing and slicing on <code>code</code>, create:</p>
        <ul>
          <li><code>prefix</code>: the first two characters, <code>"PY"</code></li>
          <li><code>year</code>: the four digits in the middle, as an <em>int</em></li>
          <li><code>suffix</code>: the last three characters, using a negative index</li>
          <li><code>backwards</code>: the whole code reversed</li>
          <li><code>every_other</code>: every second character, starting with the first</li>
        </ul>`,
      starter: py`
        code = "PY-2026-XK7"

      `,
      hint: [`<p>Write the code out and number each character from 0. A slice <code>[start:stop]</code> stops just <em>before</em> <code>stop</code>, negative numbers count from the end, and a step of -1 goes backwards.</p>`, `<p>Count the positions: P is 0, Y is 1, the dash is 2, so the year runs from 3 up to (not including) 7: <code>int(code[3:7])</code>. The suffix is <code>code[-3:]</code>.</p>`],
      solution: py`
        code = "PY-2026-XK7"

        prefix = code[:2]
        year = int(code[3:7])
        suffix = code[-3:]
        backwards = code[::-1]
        every_other = code[::2]

        print(prefix, year, suffix, backwards, every_other)
      `,
      tests: [
        { label: "`prefix` is \"PY\"", code: py`
          assert prefix == "PY", f"~prefix~ should be 'PY', but it's {prefix!r}."
        ` },
        { label: "`year` is the int 2026", code: py`
          assert type(year) is int, f"~year~ should be an int. Wrap the slice in int()."
          assert year == 2026, f"~year~ should be 2026, but it's {year!r}."
        ` },
        { label: "`suffix` uses a negative index", code: py`
          assert suffix == "XK7", f"~suffix~ should be 'XK7', but it's {suffix!r}."
          assert "[-3:]" in __source__.replace(" ", ""), "Get ~suffix~ with a negative slice: code[-3:]."
        ` },
        { label: "`backwards` and `every_other` use a step", code: py`
          assert backwards == "7KX-6202-YP", f"~backwards~ should be '7KX-6202-YP', but it's {backwards!r}."
          assert every_other == "P-06X7", f"~every_other~ should be 'P-06X7', but it's {every_other!r}."
          assert "code" in __source__ and "::" in __source__, "Use slices with a step, like code[::-1]."
        ` },
      ],
    },

    {
      id: "string-methods",
      title: "String methods",
      intro: `
        <p>Strings come with dozens of built-in methods, called with a dot. Some favourites:</p>
        <ul>
          <li><code>.upper()</code>, <code>.lower()</code>, <code>.title()</code> and <code>.capitalize()</code> change capitals</li>
          <li><code>.strip()</code> trims spaces from both ends</li>
          <li><code>.replace(old, new)</code> swaps every match</li>
          <li><code>.split(",")</code> breaks a string into a list, and <code>", ".join(items)</code> glues a list back together</li>
          <li><code>.count(x)</code>, <code>.find(x)</code>, <code>.startswith(x)</code> and <code>.endswith(x)</code> search</li>
          <li><code>.isdigit()</code> checks whether every character is a digit</li>
        </ul>
        <p>Strings can't be changed in place, so every method returns a <em>new</em> string. Methods can be chained, as in <code>text.strip().lower()</code>.</p>`,
      example: py`
        raw = "  Hello, World  "
        print(raw.strip())                  # 'Hello, World'
        print(raw.strip().lower())          # 'hello, world'
        print(raw.replace("World", "Py"))

        parts = "red,green,blue".split(",")
        print(parts)                        # ['red', 'green', 'blue']
        print(" + ".join(parts))            # red + green + blue

        print("banana".count("a"), "banana".find("n"))   # 3 2
        print("2026".isdigit(), "file.py".endswith(".py"))
      `,
      task: `
        <p>A form gives you a messy list of interests in <code>raw</code>. Create:</p>
        <ul>
          <li><code>cleaned</code>: <code>raw</code> in lowercase with every space removed, giving <code>"python,games,art,music"</code></li>
          <li><code>tags</code>: <code>cleaned</code> split into a list at the commas</li>
          <li><code>tag_line</code>: the tags joined with <code>" | "</code></li>
          <li><code>starts_py</code>: whether <code>raw</code>, once stripped, starts with <code>"Py"</code></li>
          <li><code>a_count</code>: how many times the letter <code>a</code> appears in <code>raw</code>, ignoring capitals</li>
        </ul>`,
      starter: py`
        raw = "  Python, games ,ART,  music  "

      `,
      hint: [`<p>Every string method returns a new string, so you can call another method straight after it. Which method swaps one piece of text for another? Which one breaks a string apart, and which glues a list back together?</p>`, `<p>Chain the methods: <code>raw.lower().replace(" ", "")</code>. Then <code>cleaned.split(",")</code> and <code>" | ".join(tags)</code>. For the count, lowercase first: <code>raw.lower().count("a")</code>.</p>`],
      solution: py`
        raw = "  Python, games ,ART,  music  "

        cleaned = raw.lower().replace(" ", "")
        tags = cleaned.split(",")
        tag_line = " | ".join(tags)
        starts_py = raw.strip().startswith("Py")
        a_count = raw.lower().count("a")

        print(tags)
        print(tag_line)
        print(starts_py, a_count)
      `,
      tests: [
        { label: "`cleaned` is lowercase with no spaces", code: py`
          assert cleaned == "python,games,art,music", f"~cleaned~ should be 'python,games,art,music', but it's {cleaned!r}."
          assert raw == "  Python, games ,ART,  music  ", "Leave ~raw~ as it is and build new variables from it."
        ` },
        { label: "`tags` is a list made with .split()", code: py`
          assert tags == ["python", "games", "art", "music"], f"~tags~ should be ['python', 'games', 'art', 'music'], but it's {tags!r}."
          assert __calls__(__source__, "split"), "Make ~tags~ with .split(',')."
        ` },
        { label: "`tag_line` is made with .join()", code: py`
          assert tag_line == "python | games | art | music", f"~tag_line~ should be 'python | games | art | music', but it's {tag_line!r}."
          assert __calls__(__source__, "join"), "Make ~tag_line~ with ' | '.join(tags)."
        ` },
        { label: "`starts_py` and `a_count` are right", code: py`
          assert starts_py is True, f"~starts_py~ should be True. Strip raw first, then use .startswith('Py'). Yours is {starts_py!r}."
          assert a_count == 2, f"~a_count~ should be 2 (one in 'games', one in 'ART'). Yours is {a_count!r}."
        ` },
      ],
    },

    {
      id: "fstrings",
      title: "f-strings and formatting",
      intro: `
        <p>An f-string has an <code>f</code> before the opening quote, and any expression inside curly braces is worked out and dropped in: <code>f"{name} has {n * 2} points"</code>.</p>
        <p>After the expression you can add a colon and a <em>format spec</em> to control how it looks:</p>
        <ul>
          <li><code>{price:.2f}</code> shows exactly 2 decimal places</li>
          <li><code>{n:,}</code> adds thousands separators</li>
          <li><code>{ratio:.1%}</code> shows a fraction as a percentage</li>
          <li><code>{name:&lt;10}</code>, <code>{name:&gt;10}</code> and <code>{name:^10}</code> pad to 10 characters, aligned left, right or centre</li>
          <li><code>{n:03}</code> pads a number with zeros to 3 digits</li>
        </ul>`,
      example: py`
        item = "Headphones"
        price = 49.5
        stock = 1250
        sold = 0.375

        print(f"{item} cost {price:.2f}")
        print(f"In stock: {stock:,}")
        print(f"Sold: {sold:.1%}")
        print(f"[{item:<12}]")
        print(f"[{item:>12}]")
        print(f"[{item:^12}]")
        print(f"Order #{7:04}")
      `,
      task: `
        <p>Make a line for a game's scoreboard. Using the variables you're given, create these strings with f-strings:</p>
        <ul>
          <li><code>row</code>: the player name left-aligned in 6 characters, a <code>|</code>, then the score right-aligned in 10 characters with 2 decimal places, giving <code>"Rin   |   1234.57"</code></li>
          <li><code>accuracy_text</code>: <code>"Accuracy: 87.5%"</code>, from <code>accuracy</code> with 1 decimal place</li>
          <li><code>rank_text</code>: <code>"Rank #003"</code>, with <code>rank</code> padded to 3 digits</li>
          <li><code>coins_text</code>: <code>"Coins: 1,500,000"</code>, from <code>coins</code> with thousands separators</li>
        </ul>`,
      starter: py`
        player = "Rin"
        score = 1234.5678
        accuracy = 0.875
        rank = 3
        coins = 1500000

      `,
      hint: [`<p>Everything after the colon inside <code>{}</code> controls the formatting. Build each spec in pieces: alignment and width first, then decimal places, padding or separators.</p>`, `<p>Specs can combine width and precision: <code>{score:&gt;10.2f}</code> means "right-aligned, 10 wide, 2 decimal places". So <code>row = f"{player:&lt;6}|{score:&gt;10.2f}"</code>.</p>`],
      solution: py`
        player = "Rin"
        score = 1234.5678
        accuracy = 0.875
        rank = 3
        coins = 1500000

        row = f"{player:<6}|{score:>10.2f}"
        accuracy_text = f"Accuracy: {accuracy:.1%}"
        rank_text = f"Rank #{rank:03}"
        coins_text = f"Coins: {coins:,}"

        print(row)
        print(accuracy_text, rank_text, coins_text, sep="\n")
      `,
      tests: [
        { label: "`row` is aligned and rounded", code: py`
          assert row == "Rin   |   1234.57", f"~row~ should be 'Rin   |   1234.57', but it's {row!r}."
        ` },
        { label: "`accuracy_text` shows a percentage", code: py`
          assert accuracy_text == "Accuracy: 87.5%", f"~accuracy_text~ should be 'Accuracy: 87.5%', but it's {accuracy_text!r}."
        ` },
        { label: "`rank_text` pads with zeros", code: py`
          assert rank_text == "Rank #003", f"~rank_text~ should be 'Rank #003', but it's {rank_text!r}."
        ` },
        { label: "`coins_text` has thousands separators", code: py`
          assert coins_text == "Coins: 1,500,000", f"~coins_text~ should be 'Coins: 1,500,000', but it's {coins_text!r}."
        ` },
        { label: "Everything is built with f-strings from the variables", code: py`
          assert __count__(__source__, "JoinedStr") >= 4, "Build all four strings with f-strings."
          assert "1234.57" not in __source__ and "87.5" not in __source__, "Format the variables instead of typing the finished numbers."
        ` },
      ],
    },

    {
      id: "badge-maker",
      kind: "project",
      title: "Name badge maker",
      intro: `
        <p>Event organisers type names into a sign-up form, and people type them every way imaginable. Build a program that tidies up a name and job title and prints a neat framed badge.</p>`,
      input: "  maya \nOKAFOR\n  developer ",
      program: true,
      starter: py`
        first = input("First name: ")
        last = input("Last name: ")
        job = input("Job: ")

      `,
      steps: [
        {
          title: "Tidy the name",
          task: `<p>Strip the spaces from all three answers and give each word a capital first letter (so <code>"  maya "</code> becomes <code>Maya</code> and <code>OKAFOR</code> becomes <code>Okafor</code>). Print <code>Name: Maya Okafor</code>.</p>`,
          hint: `<p><code>.strip().capitalize()</code> does both jobs. Then <code>print("Name:", first + " " + last)</code> or an f-string.</p>`,
          tests: [
            { label: "Prints the tidied full name", code: py`
              for _f, _l, _want in [("  maya ", "OKAFOR", "Maya Okafor"), ("LEO", "  park", "Leo Park")]:
                  _out = __run_main__(f"{_f}\n{_l}\nchef")
                  assert f"Name: {_want}" in _out, f"For {_f!r} and {_l!r}, print 'Name: {_want}'. Your program printed:\n{_out}"
            ` },
          ],
        },
        {
          title: "Make a username",
          task: `<p>Print <code>Username: </code> followed by the first name in lowercase, a dot, and the first three letters of the last name in lowercase: <code>Username: maya.oka</code>.</p>`,
          hint: `<p>Slice the tidied last name with <code>[:3]</code> and lowercase both parts with <code>.lower()</code>.</p>`,
          tests: [
            { label: "Prints a username", code: py`
              for _f, _l, _want in [("  maya ", "OKAFOR", "maya.oka"), ("LEO", "  park", "leo.par")]:
                  _out = __run_main__(f"{_f}\n{_l}\nchef")
                  assert f"Username: {_want}" in _out, f"For {_f.strip()} {_l.strip()}, print 'Username: {_want}'. Your program printed:\n{_out}"
            ` },
          ],
        },
        {
          title: "Print the badge",
          task: `<p>Finish with a framed badge 20 characters wide inside the frame. The name and job are centred with <code>.center(20)</code>:</p>
            <div class="codeblock"><pre><code>+--------------------+
|    Maya Okafor     |
|     Developer      |
+--------------------+</code></pre></div>`,
          hint: `<p>The border is <code>"+" + "-" * 20 + "+"</code>. Each middle line is <code>"|" + text.center(20) + "|"</code>.</p>`,
          tests: [
            { label: "Prints a framed, centred badge", code: py`
              for _f, _l, _j in [("  maya ", "OKAFOR", "  developer "), ("LEO", "  park", "CHEF")]:
                  _name = _f.strip().capitalize() + " " + _l.strip().capitalize()
                  _job = _j.strip().capitalize()
                  _want = ["+" + "-" * 20 + "+", "|" + _name.center(20) + "|", "|" + _job.center(20) + "|", "+" + "-" * 20 + "+"]
                  _out = __run_main__(f"{_f}\n{_l}\n{_j}")
                  _lines = _out.splitlines()
                  assert _lines[-4:] == _want, "The last four lines should be the badge:\n" + "\n".join(_want) + "\n\nYours were:\n" + "\n".join(_lines[-4:])
            ` },
          ],
        },
      ],
      solution: py`
        first = input("First name: ").strip().capitalize()
        last = input("Last name: ").strip().capitalize()
        job = input("Job: ").strip().capitalize()

        full_name = first + " " + last
        print("Name:", full_name)

        username = first.lower() + "." + last[:3].lower()
        print("Username:", username)

        border = "+" + "-" * 20 + "+"
        print(border)
        print("|" + full_name.center(20) + "|")
        print("|" + job.center(20) + "|")
        print(border)
      `,
    },
  ],
  cards: [
    { id: "c-slice", q: "What does this print?", qCode: py`
        word = "keyboard"
        print(word[3:6])`, a: "`boa`. The slice starts at index 3 and stops before index 6." },
    { id: "c-reverse", q: "How do you reverse a string `s`?", aCode: py`s[::-1]`, a: "A step of -1 walks backwards through the whole string." },
    { id: "c-immut", q: "Why doesn't `name.upper()` on a line by itself change `name`?", a: "Strings can't be changed in place. `.upper()` returns a new string, so store it: `name = name.upper()`." },
    { id: "c-split", q: "What does this print?", qCode: py`
        parts = "red,green,blue".split(",")
        print("-".join(parts))`, a: "`red-green-blue`. `split` breaks a string into a list; `join` glues a list back into one string." },
    { id: "c-fmt2", q: "How do you show `price` with exactly 2 decimal places in an f-string?", aCode: py`f"{price:.2f}"`, a: "`.2f` means fixed-point with 2 decimals. `{n:,}` adds thousands separators." },
    { id: "c-escape", q: "What do `\\n` and `\\t` mean inside a string?", a: "`\\n` is a new line and `\\t` is a tab. A backslash starts an escape sequence." },
  ],
});
