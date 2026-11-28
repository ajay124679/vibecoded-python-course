// Chapter 1: Python basics
chapter({
  id: "basics",
  title: "Python basics",
  blurb: "Printing, comments, variables, numbers and reading what the user types.",
  items: [
    {
      id: "print",
      title: "Printing and comments",
      intro: `
        <p>A Python program is a list of instructions that run from top to bottom. The first one almost everyone learns is <code>print()</code>, which shows a value in the output panel. Text goes in quotes; numbers don't.</p>
        <p>Give <code>print()</code> several values separated by commas and it puts a space between them. Two optional settings change that: <code>sep=</code> picks what goes between the values, and <code>end=</code> picks what goes after the last one. Normally <code>end</code> is a new line, which is why each <code>print()</code> starts a fresh line.</p>
        <p>Anything after a <code>#</code> is a comment. Python ignores comments completely, so they're for notes to yourself and other people reading your code.</p>`,
      example: py`
        # A comment: Python skips everything after the #
        print("Hello from Python!")
        print("Score:", 42)                  # commas put spaces between values
        print("2026", "11", "28", sep="-")   # choose the separator
        print("Loading", end="...")          # choose what goes at the end
        print("done")
      `,
      task: `
        <p>Make the program print exactly these three lines:</p>
        <div class="codeblock"><pre><code>Mission control
fuel/oxygen/power
3...2...1...liftoff!</code></pre></div>
        <ul>
          <li>Print the second line with <em>one</em> <code>print()</code> call, three separate words and <code>sep=</code></li>
          <li>Build the third line from several <code>print()</code> calls that use <code>end=</code></li>
          <li>Add at least one comment</li>
        </ul>`,
      starter: py`
        print("Mission control")

      `,
      hint: [`<p>Each <code>print()</code> normally ends with a new line. One setting changes what goes <em>between</em> the values and another changes what goes at the <em>end</em>. The example uses both.</p>`, `<p>Line two: <code>print("fuel", "oxygen", "power", sep="/")</code>. Line three: <code>print(3, end="...")</code> prints 3 followed by three dots and <em>no</em> new line, so the next print carries on from there. Finish with a normal <code>print("liftoff!")</code>.</p>`],
      solution: py`
        # Countdown display
        print("Mission control")
        print("fuel", "oxygen", "power", sep="/")
        print(3, end="...")
        print(2, end="...")
        print(1, end="...")
        print("liftoff!")
      `,
      tests: [
        { label: "Line 1 is `Mission control`", code: py`
          _lines = __output__.splitlines()
          assert _lines and _lines[0] == "Mission control", f"The first line should be 'Mission control', but it's {(_lines or [''])[0]!r}."
        ` },
        { label: "Line 2 is `fuel/oxygen/power`, printed with `sep=`", code: py`
          _lines = __output__.splitlines()
          assert len(_lines) >= 2 and _lines[1] == "fuel/oxygen/power", f"The second line should be 'fuel/oxygen/power'. Yours is {(_lines + ['', ''])[1]!r}."
          assert "sep=" in __source__.replace(" ", ""), "Print line 2 with one print() and sep='/'."
        ` },
        { label: "Line 3 is `3...2...1...liftoff!`, built with `end=`", code: py`
          _lines = __output__.splitlines()
          assert len(_lines) >= 3 and _lines[2] == "3...2...1...liftoff!", f"The third line should be '3...2...1...liftoff!'. Yours is {(_lines + ['', '', ''])[2]!r}."
          assert "end=" in __source__.replace(" ", ""), "Build line 3 from several print() calls using end='...'."
          assert len(_lines) == 3, f"Print exactly three lines. You printed {len(_lines)}."
        ` },
        { label: "There's at least one comment", code: py`
          assert any(_l.strip().startswith("#") or " #" in _l for _l in __source__.splitlines()), "Add a comment somewhere: a line (or the end of a line) starting with #."
        ` },
      ],
    },

    {
      id: "variables",
      title: "Variables and types",
      intro: `
        <p>A variable is a name attached to a value. You create one by assigning to it with <code>=</code>. There's no <code>let</code>, no <code>var</code> and no type declaration: Python looks at the value and works out its type for you.</p>
        <p>Four types cover most of what you'll write early on: <code>int</code> for whole numbers, <code>float</code> for numbers with a decimal point, <code>str</code> for text in quotes, and <code>bool</code> for <code>True</code> and <code>False</code> (the capitals matter). Call <code>type()</code> on any value to see what it is.</p>
        <p>Names are case-sensitive, can't start with a digit, and by convention use <code>snake_case</code>: lowercase words joined by underscores. You can reassign a variable whenever you like, even using its own old value.</p>`,
      example: py`
        city = "Lisbon"
        population = 545_000        # underscores make big numbers readable
        avg_temp = 17.4
        has_beach = True

        print(city, population)
        print(type(avg_temp))       # <class 'float'>

        population = population + 1000   # reassign using the old value
        print(population)
      `,
      task: `
        <p>You're setting up the stats for a character in a game. Create these variables:</p>
        <ul>
          <li><code>hero</code>: a string holding any name you like</li>
          <li><code>level</code>: the whole number 7</li>
          <li><code>speed</code>: the decimal number 4.5</li>
          <li><code>has_map</code>: the boolean <code>False</code></li>
          <li><code>next_level</code>: worked out from <code>level</code> by adding 1, rather than typed in</li>
        </ul>
        <p>Then print a sentence that includes the hero's name.</p>`,
      starter: py`
        # Create your five variables here


        # Then print a sentence that uses hero
      `,
      hint: [`<p>Ask what type each value is: text, a whole number, a decimal or True/False. Only text gets quotes. <code>next_level</code> should use the name <code>level</code>, not the number 7.</p>`, `<p>Strings need quotes; numbers and booleans don't. <code>"7"</code> is text but <code>7</code> is a number. For <code>next_level</code>, use the variable in a calculation: <code>level + 1</code>.</p>`],
      solution: py`
        hero = "Zara"
        level = 7
        speed = 4.5
        has_map = False
        next_level = level + 1

        print(hero, "is level", level, "and moves at", speed)
      `,
      tests: [
        { label: "`hero` is a string with a name in it", code: py`
          assert isinstance(hero, str), f"~hero~ should be text in quotes, but it's a {type(hero).__name__}."
          assert hero.strip() != "", "~hero~ is an empty string. Put a name between the quotes."
        ` },
        { label: "`level` is the whole number 7", code: py`
          assert type(level) is int, f"~level~ should be an int (no quotes, no decimal point), but it's a {type(level).__name__}."
          assert level == 7, f"~level~ should be 7, but it's {level!r}."
        ` },
        { label: "`speed` is the decimal number 4.5", code: py`
          assert type(speed) is float, f"~speed~ should be a float like 4.5, but it's a {type(speed).__name__}."
          assert speed == 4.5, f"~speed~ should be 4.5, but it's {speed!r}."
        ` },
        { label: "`has_map` is the boolean False", code: py`
          assert has_map is False, f"~has_map~ should be the boolean False (capital F, no quotes), but it's {has_map!r}."
        ` },
        { label: "`next_level` is calculated from `level`", code: py`
          assert next_level == 8, f"~next_level~ should come out as 8, but it's {next_level!r}."
          _src = __source__.replace(" ", "")
          assert "level+1" in _src or "1+level" in _src, "Work out ~next_level~ from ~level~, like next_level = level + 1."
        ` },
        { label: "A printed sentence includes the hero's name", code: py`
          assert hero in __output__, "Print something that includes the hero's name, for example print(hero, 'enters the cave')."
        ` },
      ],
    },

    {
      id: "numbers",
      title: "Numbers and maths",
      intro: `
        <p>Python is a capable calculator. <code>+</code>, <code>-</code> and <code>*</code> do what you'd expect, and <code>**</code> raises to a power, so <code>2 ** 10</code> is 1024. The usual order of operations applies, and brackets override it.</p>
        <p>There are three kinds of division. <code>/</code> always gives a float: <code>7 / 2</code> is <code>3.5</code>. <code>//</code> divides and rounds down to a whole number: <code>7 // 2</code> is <code>3</code>. <code>%</code> gives the remainder: <code>7 % 2</code> is <code>1</code>. Remainders are handier than they look, for example <code>n % 2 == 0</code> tests whether a number is even.</p>
        <p><code>round(x, 2)</code> rounds to 2 decimal places, and <code>abs(x)</code> drops the minus sign. To update a variable in place, use the shortcut operators <code>+=</code>, <code>-=</code>, <code>*=</code> and friends.</p>`,
      example: py`
        print(3 + 4 * 2)        # 11: multiplication first
        print((3 + 4) * 2)      # 14
        print(2 ** 8)           # 256

        print(17 / 5)           # 3.4
        print(17 // 5)          # 3, whole times 5 fits into 17
        print(17 % 5)           # 2, what's left over

        print(round(3.14159, 2), abs(-8))

        coins = 10
        coins += 5              # same as coins = coins + 5
        coins *= 2
        print(coins)            # 30
      `,
      task: `
        <p>Seven friends are sharing three pizzas cut into 8 slices each. Create:</p>
        <ul>
          <li><code>people</code> = 7 and <code>slices</code> = the total number of slices, calculated with <code>*</code></li>
          <li><code>each</code>: how many whole slices each person gets, using <code>//</code></li>
          <li><code>leftover</code>: slices left over, using <code>%</code></li>
          <li><code>area</code>: the area of one 15 cm-radius pizza, <code>3.14159 × radius²</code> using <code>**</code>, rounded to 1 decimal place</li>
          <li><code>cost_each</code>: three pizzas at 12.5 each, split between everyone, rounded to 2 decimal places</li>
        </ul>`,
      starter: py`
        people = 7
        slices = 0   # change this: 3 pizzas with 8 slices each

      `,
      hint: [`<p>The intro has three ways to divide: <code>/</code>, <code>//</code> and <code>%</code>. Which one gives whole slices, and which gives what's left over? For the area, <code>**</code> is the power operator.</p>`, `<p><code>slices = 3 * 8</code>. Then <code>slices // people</code> and <code>slices % people</code>. For the area: <code>round(3.14159 * 15 ** 2, 1)</code>, because <code>**</code> happens before <code>*</code>. The cost is <code>round(3 * 12.5 / people, 2)</code>.</p>`],
      solution: py`
        people = 7
        slices = 3 * 8

        each = slices // people
        leftover = slices % people
        area = round(3.14159 * 15 ** 2, 1)
        cost_each = round(3 * 12.5 / people, 2)

        print(each, "slices each,", leftover, "left over")
        print("Area:", area, "Cost each:", cost_each)
      `,
      tests: [
        { label: "`slices` is 24, calculated with *", code: py`
          assert slices == 24, f"~slices~ should be 3 × 8 = 24, but it's {slices!r}."
          assert people == 7, "Keep ~people~ as 7."
        ` },
        { label: "`each` and `leftover` use // and %", code: py`
          assert each == 3, f"~each~ should be 24 // 7 = 3, but it's {each!r}."
          assert leftover == 3, f"~leftover~ should be 24 % 7 = 3, but it's {leftover!r}."
          assert "//" in __source__ and "%" in __source__, "Use // for ~each~ and % for ~leftover~."
        ` },
        { label: "`area` uses ** and is rounded to 1 place", code: py`
          assert area == 706.9, f"~area~ should be 706.9, but it's {area!r}."
          assert "**" in __source__, "Square the radius with ** 2."
        ` },
        { label: "`cost_each` is rounded to 2 places", code: py`
          assert cost_each == 5.36, f"~cost_each~ should be 37.5 / 7 rounded to 2 places, which is 5.36. Yours is {cost_each!r}."
        ` },
      ],
    },

    {
      id: "input",
      title: "Input and type conversion",
      intro: `
        <p><code>input()</code> pauses your program, shows a prompt and waits for the user to type something. Whatever they type comes back as a <strong>string</strong>, even if it looks like a number. On this site, the Input box under the editor supplies the answers: each line answers one <code>input()</code> call.</p>
        <p>To do maths with what the user typed, convert it first: <code>int("15")</code> gives the number 15 and <code>float("1.72")</code> gives 1.72. Going the other way, <code>str(15)</code> turns a number into text so you can join it to other text with <code>+</code>.</p>
        <p>If the text can't be converted, like <code>int("fifteen")</code>, Python raises a <code>ValueError</code>. You'll learn to handle that gracefully in a later chapter.</p>`,
      example: py`
        name = input("What's your name? ")
        age = int(input("How old are you? "))

        print("Hi " + name + "!")
        print("Next year you'll be", age + 1)
        print("That's " + str(age * 12) + " months old")
      `,
      exampleInput: "Sam\n14",
      task: `
        <p>Write a program that asks two questions, in this order:</p>
        <ul>
          <li>a name, using the prompt <code>"Name: "</code></li>
          <li>an age, using the prompt <code>"Age: "</code>, converted to an int</li>
        </ul>
        <p>Then print two lines. For the name Sam and age 15, they'd be:</p>
        <div class="codeblock"><pre><code>Hi Sam!
In 5 years you'll be 20</code></pre></div>
        <p>Your program should work for any name and age, so the checker will try a few.</p>`,
      input: "Sam\n15",
      program: true,
      starter: py`
        name = input("Name: ")

      `,
      hint: [`<p><code>input()</code> always gives you text. What do you wrap around it before you can do maths with the age? Then work out how to print <code>Sam!</code> with no space before the <code>!</code>.</p>`, `<p>Wrap the second <code>input()</code> in <code>int()</code>: <code>age = int(input("Age: "))</code>. For "Hi Sam!", join the text with <code>+</code> so there's no space before the <code>!</code>: <code>print("Hi " + name + "!")</code>.</p>`],
      solution: py`
        name = input("Name: ")
        age = int(input("Age: "))

        print("Hi " + name + "!")
        print("In 5 years you'll be", age + 5)
      `,
      tests: [
        { label: "It asks for the name, then the age", code: py`
          _out = __run_main__("Sam\n15")
          assert "Name: " in _out and "Age: " in _out, "Ask with input('Name: ') and then input('Age: ')."
          assert _out.index("Name: ") < _out.index("Age: "), "Ask for the name before the age."
        ` },
        { label: "It greets the user by name", code: py`
          for _n, _a in [("Sam", "15"), ("Priya", "12")]:
              _out = __run_main__(f"{_n}\n{_a}")
              assert f"Hi {_n}!" in _out, f"With the name {_n}, the program should print 'Hi {_n}!'. It printed:\n{_out}"
        ` },
        { label: "It does maths with the age", code: py`
          for _n, _a in [("Sam", 15), ("Priya", 12), ("Jo", 40)]:
              _out = __run_main__(f"{_n}\n{_a}")
              assert f"In 5 years you'll be {_a + 5}" in _out, f"With age {_a} the program should print \"In 5 years you'll be {_a + 5}\". It printed:\n{_out}"
        ` },
      ],
    },

    {
      id: "bill-splitter",
      kind: "project",
      title: "Bill splitter",
      intro: `
        <p>Time to put the basics together. You're building a small program for splitting a restaurant bill. It asks for the bill total, the tip percentage and the number of people, then works out what everyone owes.</p>
        <p>Use the Input box to try different numbers while you build, and press <strong>Check my work</strong> whenever you finish a step: each step's checks light up separately.</p>`,
      input: "80\n15\n4",
      program: true,
      starter: py`
        # Bill splitter
        # Step 1: ask for the bill, the tip percent and the number of people

      `,
      steps: [
        {
          title: "Ask for the numbers",
          task: `<p>Ask three questions with exactly these prompts, converting each answer: <code>"Bill total: "</code> (a float), <code>"Tip percent: "</code> (an int) and <code>"People: "</code> (an int).</p>`,
          hint: `<p><code>bill = float(input("Bill total: "))</code>, and the same idea with <code>int()</code> for the other two.</p>`,
          tests: [
            { label: "Asks for the bill, tip and people in order", code: py`
              _out = __run_main__("80\n15\n4")
              for _p in ("Bill total: ", "Tip percent: ", "People: "):
                  assert _p in _out, f"Ask using the prompt {_p!r}."
              assert _out.index("Bill total: ") < _out.index("Tip percent: ") < _out.index("People: "), "Ask the three questions in the order bill, tip, people."
            ` },
          ],
        },
        {
          title: "Work out the tip and total",
          task: `<p>Print two lines: <code>Tip: </code> followed by the tip amount (bill × percent ÷ 100), and <code>Total: </code> followed by the bill plus tip. Round both to 2 decimal places with <code>round()</code>.</p>`,
          hint: `<p><code>tip = bill * tip_percent / 100</code>, then <code>print("Tip:", round(tip, 2))</code>. Commas in <code>print()</code> add the space after the colon for you.</p>`,
          tests: [
            { label: "Prints the tip and the total", code: py`
              def _num(out, label):
                  for _l in out.splitlines():
                      if _l.strip().startswith(label):
                          return float(_l.split(":", 1)[1])
                  raise AssertionError(f"Couldn't find a line starting with '{label}'. Your program printed:\n{out}")
              for _b, _t, _p in [(80, 15, 4), (64.5, 10, 3), (120, 20, 5)]:
                  _out = __run_main__(f"{_b}\n{_t}\n{_p}")
                  _tip = _b * _t / 100
                  assert abs(_num(_out, "Tip:") - _tip) < 0.006, f"For a bill of {_b} with a {_t}% tip, the tip should be {round(_tip, 2)}."
                  assert abs(_num(_out, "Total:") - (_b + _tip)) < 0.006, f"For a bill of {_b} with a {_t}% tip, the total should be {round(_b + _tip, 2)}."
            ` },
          ],
        },
        {
          title: "Split it",
          task: `<p>Finish with a line saying what each person pays, rounded to 2 places: <code>Each person pays: 23.0</code> for a bill of 80 with a 15% tip split 4 ways.</p>`,
          hint: `<p>Divide the total by the number of people: <code>round(total / people, 2)</code>.</p>`,
          tests: [
            { label: "Prints each person's share", code: py`
              for _b, _t, _p in [(80, 15, 4), (64.5, 10, 3), (99.99, 12, 7)]:
                  _out = __run_main__(f"{_b}\n{_t}\n{_p}")
                  _want = (_b + _b * _t / 100) / _p
                  _line = [l for l in _out.splitlines() if l.strip().startswith("Each person pays:")]
                  assert _line, f"Print a line starting with 'Each person pays:'. Your program printed:\n{_out}"
                  _got = float(_line[0].split(":", 1)[1])
                  assert abs(_got - _want) < 0.006, f"For {_b} with {_t}% tip split {_p} ways, each person pays {round(_want, 2)}, but you printed {_got}."
            ` },
          ],
        },
      ],
      solution: py`
        # Bill splitter
        bill = float(input("Bill total: "))
        tip_percent = int(input("Tip percent: "))
        people = int(input("People: "))

        tip = bill * tip_percent / 100
        total = bill + tip

        print("Tip:", round(tip, 2))
        print("Total:", round(total, 2))
        print("Each person pays:", round(total / people, 2))
      `,
    },
  ],
  cards: [
    { id: "c-sepend", q: "What does this print?", qCode: py`
        print("a", "b", "c", sep="-", end="!")
        print("d")`, a: "`a-b-c!d`. `sep` goes between values and `end` replaces the usual new line, so `d` carries on from the same line." },
    { id: "c-floor", q: "What does this print?", qCode: py`print(17 // 5, 17 % 5)`, a: "`3 2`. `//` divides and rounds down; `%` gives the remainder." },
    { id: "c-div", q: "What does this print?", qCode: py`print(type(8 / 2))`, a: "`<class 'float'>`. The `/` operator always gives a float, so `8 / 2` is `4.0`." },
    { id: "c-power", q: "How do you write 3 to the power of 4?", aCode: py`3 ** 4    # 81`, a: "Use `**`. Careful: in Python, `^` is bitwise XOR, so `3 ^ 4` gives 7." },
    { id: "c-inputstr", q: "Why does this crash?", qCode: py`
        age = input("Age: ")
        print(age + 1)`, a: "`input()` always returns a string, and you can't add a number to a string. Convert first: `age = int(input(\"Age: \"))`." },
    { id: "c-eq", q: "What's the difference between `=` and `==`?", a: "`=` assigns a value to a name. `==` compares two values and gives `True` or `False`." },
  ],
});
