// Chapter 3: Making decisions
chapter({
  id: "decisions",
  title: "Making decisions",
  blurb: "Booleans, comparisons, if / elif / else, truthiness and match.",
  items: [
    {
      id: "booleans",
      title: "Booleans and comparisons",
      intro: `
        <p>A comparison asks a yes-or-no question and gives back a boolean: <code>True</code> or <code>False</code>. The comparison operators are <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> and <code>&gt;=</code>. They work on text too: <code>"cat" == "cat"</code> is <code>True</code>, and capitals count.</p>
        <p>Combine booleans with the words <code>and</code> (both must be true), <code>or</code> (at least one must be true) and <code>not</code> (flips it). Python also lets you chain comparisons, so <code>13 &lt;= age &lt;= 19</code> reads just like maths.</p>
        <p>Storing a comparison's result in a well-named variable often makes code much easier to read.</p>`,
      example: py`
        score = 72
        lives = 0

        passed = score >= 50
        game_over = lives == 0
        print(passed, game_over)              # True True

        print(score > 90 or lives > 0)        # False
        print(passed and not game_over)       # False
        print(60 <= score < 80)               # True
        print("Cat" == "cat")                 # False: capitals matter
      `,
      task: `
        <p>A theme park ride has rules. Using the variables you're given, create these booleans with comparisons (not by typing <code>True</code> or <code>False</code>):</p>
        <ul>
          <li><code>tall_enough</code>: height is at least 140</li>
          <li><code>can_ride</code>: tall enough, has a ticket, and age is at least 12</li>
          <li><code>is_weekend</code>: the day is <code>"Sat"</code> or <code>"Sun"</code></li>
          <li><code>needs_adult</code>: age is <em>not</em> at least 16, written with <code>not</code></li>
          <li><code>is_teen</code>: age is from 13 to 19 inclusive, as one chained comparison</li>
        </ul>`,
      starter: py`
        age = 14
        height = 152
        has_ticket = True
        day = "Sat"

      `,
      hint: [`<p>A comparison like <code>height &gt;= 140</code> already <em>is</em> True or False, so you can store it straight in a variable. Combine conditions with <code>and</code>, <code>or</code> and <code>not</code>.</p>`, `<p><code>can_ride = tall_enough and has_ticket and age &gt;= 12</code>. For the weekend you need two full comparisons: <code>day == "Sat" or day == "Sun"</code>. Chained: <code>13 &lt;= age &lt;= 19</code>.</p>`],
      solution: py`
        age = 14
        height = 152
        has_ticket = True
        day = "Sat"

        tall_enough = height >= 140
        can_ride = tall_enough and has_ticket and age >= 12
        is_weekend = day == "Sat" or day == "Sun"
        needs_adult = not age >= 16
        is_teen = 13 <= age <= 19

        print(tall_enough, can_ride, is_weekend, needs_adult, is_teen)
      `,
      tests: [
        { label: "The booleans are calculated, not typed in", code: py`
          import ast as _ast
          _names = {"tall_enough", "can_ride", "is_weekend", "needs_adult", "is_teen"}
          for _n in _ast.walk(_ast.parse(__source__)):
              if isinstance(_n, _ast.Assign) and isinstance(_n.value, _ast.Constant):
                  for _t in _n.targets:
                      if getattr(_t, "id", None) in _names:
                          raise AssertionError(f"Work out ~{_t.id}~ with a comparison instead of typing {_n.value.value!r}.")
        ` },
        { label: "`tall_enough` and `can_ride` are right", code: py`
          assert tall_enough is True, f"~tall_enough~ should be True for a height of 152. Yours is {tall_enough!r}."
          assert can_ride is True, f"~can_ride~ should be True. Yours is {can_ride!r}."
          assert __count__(__source__, "And") > 0, "Combine the conditions for ~can_ride~ with and."
        ` },
        { label: "`is_weekend` uses or", code: py`
          assert is_weekend is True, f"~is_weekend~ should be True when day is 'Sat'. Yours is {is_weekend!r}."
          assert __count__(__source__, "Or") > 0, "Use or: day == 'Sat' or day == 'Sun'."
        ` },
        { label: "`needs_adult` uses not", code: py`
          assert needs_adult is True, f"~needs_adult~ should be True for a 14-year-old. Yours is {needs_adult!r}."
          assert __count__(__source__, "Not") > 0, "Write ~needs_adult~ with not."
        ` },
        { label: "`is_teen` is one chained comparison", code: py`
          assert is_teen is True, f"~is_teen~ should be True for age 14. Yours is {is_teen!r}."
          import ast as _ast
          assert any(isinstance(_n, _ast.Compare) and len(_n.ops) == 2 for _n in _ast.walk(_ast.parse(__source__))), "Write ~is_teen~ as a chained comparison like 13 <= age <= 19."
        ` },
      ],
    },

    {
      id: "if-else",
      title: "if, elif and else",
      intro: `
        <p><code>if</code> runs a block of code only when its condition is true. The block is the indented lines under the line ending in a colon. Add <code>elif</code> ("else if") branches to test more conditions in turn, and an optional <code>else</code> to catch everything left over.</p>
        <p>Python checks the branches top to bottom and runs only the <em>first</em> one that matches, then skips the rest. That means order matters: test the most specific or extreme cases first, and later branches can rely on the earlier ones having failed.</p>`,
      example: py`
        battery = int(input("Battery %: "))

        if battery < 5:
            print("Shutting down")
        elif battery < 20:
            print("Low battery, plug in soon")
        elif battery == 100:
            print("Fully charged")
        else:
            print("All good")

        print("Done checking")      # not indented: always runs
      `,
      exampleInput: "12",
      task: `
        <p>Write a program that reads a temperature in °C with <code>int(input("Temperature: "))</code> and prints one word:</p>
        <ul>
          <li>0 or below: <code>freezing</code></li>
          <li>above 0 but below 10: <code>cold</code></li>
          <li>10 up to (not including) 20: <code>mild</code></li>
          <li>20 up to (not including) 30: <code>warm</code></li>
          <li>30 or more: <code>hot</code></li>
        </ul>
        <p>Try it with different numbers in the Input box. The checker will try every band, including the edges.</p>`,
      input: "24",
      program: true,
      starter: py`
        temp = int(input("Temperature: "))

      `,
      hint: [`<p>Put the bands in order, coldest first. Python runs only the first branch whose condition is true, so each test only needs an upper limit.</p>`, `<p>Start with the coldest: <code>if temp &lt;= 0:</code>, then <code>elif temp &lt; 10:</code>, <code>elif temp &lt; 20:</code>, <code>elif temp &lt; 30:</code> and finally <code>else:</code>. Because each <code>elif</code> only runs if the ones above failed, you never need to repeat the lower limit.</p>`],
      solution: py`
        temp = int(input("Temperature: "))

        if temp <= 0:
            print("freezing")
        elif temp < 10:
            print("cold")
        elif temp < 20:
            print("mild")
        elif temp < 30:
            print("warm")
        else:
            print("hot")
      `,
      tests: [
        { label: "Uses if / elif / else", code: py`
          assert __count__(__source__, "If") >= 2, "Use if with elif branches and an else."
        ` },
        { label: "Every temperature band gets the right word", code: py`
          for _t, _w in [(-4, "freezing"), (0, "freezing"), (1, "cold"), (9, "cold"), (10, "mild"), (19, "mild"), (20, "warm"), (29, "warm"), (30, "hot"), (41, "hot")]:
              _out = __run_main__(str(_t)).strip().splitlines()
              _last = _out[-1].replace("Temperature: ", "").strip() if _out else ""
              assert _last == _w, f"{_t}°C should print '{_w}', but your program printed '{_last}'."
        ` },
      ],
    },

    {
      id: "truthiness",
      title: "Truthiness and one-line ifs",
      intro: `
        <p>Any value can be used as a condition, not just booleans. Zero, empty strings, empty lists and <code>None</code> count as false ("falsy"); almost everything else counts as true ("truthy"). So <code>if name:</code> is a short way to ask "is this string non-empty?"</p>
        <p>When you just need to choose between two values, a <em>conditional expression</em> fits on one line: <code>value_if_true if condition else value_if_false</code>. It's handy inside f-strings and assignments.</p>
        <p><code>in</code> works as a condition too: <code>if "@" in email:</code>.</p>`,
      example: py`
        name = input("Name: ").strip()

        if name:
            print("Welcome back,", name)
        else:
            print("You didn't type a name")

        lives = 1
        print(f"{lives} {'life' if lives == 1 else 'lives'} left")

        email = "kai@example.com"
        print("Looks like an email" if "@" in email else "Hmm")
      `,
      exampleInput: "Ari",
      task: `
        <p>Write a program that asks for <code>"Name: "</code> and then <code>"Items: "</code> (an int). Then:</p>
        <ul>
          <li>print <code>Hello, Ari!</code> using their name, or <code>Hello, stranger!</code> if they left it blank (spaces only counts as blank). Use the name's truthiness, not <code>== ""</code></li>
          <li>print <code>You have 3 items</code>, but with <code>item</code> instead of <code>items</code> when the count is exactly 1. Choose the word with a conditional expression</li>
        </ul>`,
      input: "Ari\n3",
      program: true,
      starter: py`
        name = input("Name: ").strip()
        count = int(input("Items: "))

      `,
      hint: [`<p>An empty string counts as False in an <code>if</code>. Which string method turns <code>"   "</code> into an empty string? For the plural, a conditional expression looks like <code>a if condition else b</code>.</p>`, `<p><code>if name:</code> is true for any non-empty string. For the plural: <code>word = "item" if count == 1 else "items"</code>, then <code>print(f"You have {count} {word}")</code>.</p>`],
      solution: py`
        name = input("Name: ").strip()
        count = int(input("Items: "))

        if name:
            print(f"Hello, {name}!")
        else:
            print("Hello, stranger!")

        word = "item" if count == 1 else "items"
        print(f"You have {count} {word}")
      `,
      tests: [
        { label: "Greets by name, or as stranger when blank", code: py`
          assert "Hello, Ari!" in __run_main__("Ari\n2"), "With the name Ari, print 'Hello, Ari!'."
          assert "Hello, stranger!" in __run_main__("\n2"), "With a blank name, print 'Hello, stranger!'."
          assert "Hello, stranger!" in __run_main__("   \n2"), "A name made only of spaces should count as blank too. Strip it first."
          assert '== ""' not in __source__ and "== ''" not in __source__, "Use the name's truthiness (if name:) rather than comparing it with an empty string."
        ` },
        { label: "Says item or items correctly", code: py`
          for _n, _w in [(1, "You have 1 item"), (3, "You have 3 items"), (0, "You have 0 items")]:
              _out = __run_main__(f"Ari\n{_n}").strip().splitlines()
              assert _out and _out[-1].strip() == _w, f"With {_n} items, the last line should be '{_w}'. Yours is {(_out or [''])[-1]!r}."
        ` },
        { label: "Uses a conditional expression", code: py`
          assert __count__(__source__, "IfExp") > 0, "Pick the word with a one-line conditional: 'item' if count == 1 else 'items'."
        ` },
      ],
    },

    {
      id: "match",
      title: "The match statement",
      intro: `
        <p>When one value could be any of several options, <code>match</code> can be tidier than a long <code>if</code> / <code>elif</code> chain. Each <code>case</code> lists a pattern; the first one that fits runs.</p>
        <p>A <code>|</code> between patterns means "or", so <code>case "y" | "yes":</code> matches either. The special pattern <code>case _:</code> matches anything, so put it last as a catch-all, like <code>else</code>.</p>
        <p><code>match</code> can do far more, such as pulling apart lists and objects, but matching plain values is where most people start. It arrived in Python 3.10.</p>`,
      example: py`
        answer = input("Continue? ").strip().lower()

        match answer:
            case "y" | "yes":
                print("Carrying on")
            case "n" | "no":
                print("Stopping here")
            case "":
                print("You didn't answer")
            case _:
                print("Please answer yes or no")
      `,
      exampleInput: "YES",
      task: `
        <p>Build the command reader for a text adventure. Read a command with <code>input("&gt; ")</code>, strip it and make it lowercase, then use <code>match</code> to print:</p>
        <ul>
          <li><code>north</code> or <code>n</code>: <code>You walk north.</code></li>
          <li><code>south</code> or <code>s</code>: <code>You walk south.</code></li>
          <li><code>look</code>: <code>A quiet forest clearing.</code></li>
          <li><code>quit</code> or <code>exit</code>: <code>Goodbye!</code></li>
          <li>anything else: <code>I don't understand that.</code></li>
        </ul>`,
      input: "N",
      program: true,
      starter: py`
        command = input("> ").strip().lower()

      `,
      hint: [`<p>After <code>match command:</code>, each <code>case</code> is a pattern to compare against. One <code>case</code> can accept two words joined with <code>|</code>. Which pattern catches everything else?</p>`, `<p>Structure: <code>match command:</code>, then indented <code>case "north" | "n":</code> lines, each with an indented <code>print()</code> under it. Finish with <code>case _:</code>.</p>`],
      solution: py`
        command = input("> ").strip().lower()

        match command:
            case "north" | "n":
                print("You walk north.")
            case "south" | "s":
                print("You walk south.")
            case "look":
                print("A quiet forest clearing.")
            case "quit" | "exit":
                print("Goodbye!")
            case _:
                print("I don't understand that.")
      `,
      tests: [
        { label: "Uses match / case", code: py`
          assert __count__(__source__, "Match") > 0, "Use a match statement with case branches."
        ` },
        { label: "Every command gets the right reply", code: py`
          _cases = [("north", "You walk north."), ("N", "You walk north."), ("  south ", "You walk south."), ("s", "You walk south."),
                    ("LOOK", "A quiet forest clearing."), ("quit", "Goodbye!"), ("exit", "Goodbye!"), ("dance", "I don't understand that."), ("", "I don't understand that.")]
          for _cmd, _want in _cases:
              _out = __run_main__(_cmd + "\n").strip().splitlines()
              _last = _out[-1].replace(">", "", 1).strip() if _out else ""
              assert _last.endswith(_want), f"The command {_cmd!r} should print {_want!r}. Your program printed {_last!r}."
        ` },
      ],
    },

    {
      id: "ticket-pricer",
      kind: "puzzle",
      title: "Cinema ticket pricer",
      intro: `
        <p>A cinema's pricing rules have grown complicated, and the staff want a program to work prices out. Read three answers and print the price. This is a puzzle: one task, lots of edge cases, and the checker tries plenty of combinations.</p>`,
      input: "16\nTuesday\ny",
      program: true,
      steps: [{
        title: "Work out the price",
        task: `
          <p>Ask for <code>"Age: "</code> (an int), <code>"Day: "</code> and <code>"Student? (y/n): "</code>. Then apply these rules, in this order:</p>
          <ul>
            <li>Under 3 is free. Ages 3 to 12 cost 6.00. Ages 65 and over cost 7.00. Everyone else pays 11.00</li>
            <li>Students aged 13 to 25 who answer <code>y</code> (any capitals) get 2.00 off</li>
            <li>On Tuesday (any capitals, spaces ignored), every price is halved</li>
          </ul>
          <p>Print the price with two decimal places, like <code>Price: 4.50</code>.</p>`,
        hint: [`<p>Work in stages: a base price from the age, then the student discount, then the Tuesday half price. Clean up the day and the student answer (strip them, lowercase them) before you compare.</p>`, `<p>Work out a base price with <code>if</code> / <code>elif</code> / <code>else</code> into a variable, then adjust it: <code>if is_student and 13 &lt;= age &lt;= 25: price -= 2</code>, then <code>if day == "tuesday": price /= 2</code>. Print with <code>f"Price: {price:.2f}"</code>.</p>`],
        tests: [
          { label: "Base prices by age", code: py`
            def _ask(a, d="Monday", s="n"):
                _o = __run_main__(f"{a}\n{d}\n{s}")
                _l = [l for l in _o.splitlines() if "Price:" in l]
                assert _l, f"Print a line like 'Price: 6.00'. For age {a} your program printed:\n{_o}"
                return _l[-1].split("Price:", 1)[1].strip()
            for _a, _w in [(2, "0.00"), (3, "6.00"), (12, "6.00"), (13, "11.00"), (40, "11.00"), (64, "11.00"), (65, "7.00"), (90, "7.00")]:
                _got = _ask(_a)
                assert _got == _w, f"On a Monday, a non-student aged {_a} should pay {_w}, but your program says {_got}."
          ` },
          { label: "Student discount for ages 13 to 25", code: py`
            def _ask(a, d="Monday", s="n"):
                _o = __run_main__(f"{a}\n{d}\n{s}")
                _l = [l for l in _o.splitlines() if "Price:" in l]
                assert _l, f"Print a line like 'Price: 6.00'. Your program printed:\n{_o}"
                return _l[-1].split("Price:", 1)[1].strip()
            for _a, _s, _w in [(16, "y", "9.00"), (25, "Y", "9.00"), (13, "y", "9.00"), (26, "y", "11.00"), (12, "y", "6.00"), (20, "n", "11.00")]:
                _got = _ask(_a, "Monday", _s)
                assert _got == _w, f"Age {_a}, student answer {_s!r}, on a Monday: should be {_w}, but your program says {_got}."
          ` },
          { label: "Half price on Tuesdays", code: py`
            def _ask(a, d="Monday", s="n"):
                _o = __run_main__(f"{a}\n{d}\n{s}")
                _l = [l for l in _o.splitlines() if "Price:" in l]
                assert _l, f"Print a line like 'Price: 6.00'. Your program printed:\n{_o}"
                return _l[-1].split("Price:", 1)[1].strip()
            for _a, _d, _s, _w in [(40, "Tuesday", "n", "5.50"), (16, "tuesday", "y", "4.50"), (70, " TUESDAY ", "n", "3.50"), (2, "Tuesday", "n", "0.00"), (40, "Wednesday", "n", "11.00")]:
                _got = _ask(_a, _d, _s)
                assert _got == _w, f"Age {_a} on {_d.strip()!r} (student: {_s}) should pay {_w}, but your program says {_got}."
          ` },
        ],
      }],
      starter: py`
        age = int(input("Age: "))
        day = input("Day: ")
        student = input("Student? (y/n): ")

      `,
      solution: py`
        age = int(input("Age: "))
        day = input("Day: ").strip().lower()
        student = input("Student? (y/n): ").strip().lower() == "y"

        if age < 3:
            price = 0
        elif age <= 12:
            price = 6
        elif age >= 65:
            price = 7
        else:
            price = 11

        if student and 13 <= age <= 25:
            price -= 2

        if day == "tuesday":
            price /= 2

        print(f"Price: {price:.2f}")
      `,
    },
  ],
  cards: [
    { id: "c-truthy", q: "What does this print?", qCode: py`print(bool(""), bool([]), bool("0"), bool(0.1))`, a: "`False False True True`. Empty strings, empty lists, `0` and `None` are falsy. Almost everything else is truthy, including the string `\"0\"`." },
    { id: "c-chain", q: "Check that `x` is between 1 and 10 inclusive, in one comparison.", aCode: py`1 <= x <= 10`, a: "Python lets you chain comparisons, so this means `1 <= x and x <= 10`." },
    { id: "c-elif", q: "If several `elif` conditions are true, which branches run?", a: "Only the first one that's true. Python skips every branch after the one that matched." },
    { id: "c-ifexp", q: "Write a one-line expression that gives `\"even\"` or `\"odd\"` for a number `n`.", aCode: py`"even" if n % 2 == 0 else "odd"`, a: "A conditional expression: `a if condition else b`." },
    { id: "c-match", q: "In a `match` statement, what does `case _:` do?", a: "It matches anything, so it works as the catch-all at the end, like `else`." },
    { id: "c-andor", q: "What does this print?", qCode: py`print(True and not False, False or False)`, a: "`True False`. `not` flips a boolean; `or` needs at least one side to be true." },
  ],
});
