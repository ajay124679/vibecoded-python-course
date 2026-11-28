// Chapter 5: Loops
chapter({
  id: "loops",
  title: "Loops",
  blurb: "Repeating work with for and while, controlling loops, and looping over several things at once.",
  items: [
    {
      id: "for-loops",
      title: "for loops and range()",
      intro: `
        <p>A <code>for</code> loop runs a block once for each item in a sequence: a list, a string, or a <code>range()</code>. The loop variable takes each value in turn.</p>
        <p><code>range(5)</code> gives 0 to 4, <code>range(1, 6)</code> gives 1 to 5, and <code>range(0, 10, 2)</code> counts in twos. As with slices, the stop number is never included.</p>
        <p>A very common pattern is the <em>accumulator</em>: start a variable at 0 (or an empty list) before the loop, then add to it on every pass.</p>`,
      example: py`
        for planet in ["Mercury", "Venus", "Earth"]:
            print("Hello,", planet)

        for n in range(1, 6):
            print(n, "squared is", n * n)

        for letter in "hey":
            print(letter.upper())

        total = 0
        for price in [2.5, 4.0, 1.5]:
            total += price             # the accumulator pattern
        print("Total:", total)
      `,
      task: `
        <p>A fitness tracker recorded a week of step counts in <code>steps</code>. Using <code>for</code> loops, create:</p>
        <ul>
          <li><code>total</code>: the week's total (no <code>sum()</code> this time)</li>
          <li><code>thousands</code>: a new list with each day in whole thousands, so 8100 becomes 8 (use <code>//</code>)</li>
          <li><code>evens</code>: the even numbers from 2 to 20 inclusive, built with <code>range()</code> and a step</li>
        </ul>`,
      starter: py`
        steps = [4200, 8100, 6500, 12000, 3900, 9800, 7300]

        total = 0

      `,
      hint: [`<p>For a total, set a variable to 0 before the loop and add to it on each pass. For a new list, start with <code>[]</code> and append. <code>range()</code> stops before its stop value.</p>`, `<p>For <code>thousands</code>, start with <code>[]</code> and <code>.append(day // 1000)</code> inside the loop. For <code>evens</code>, loop over <code>range(2, 21, 2)</code>: the stop has to be 21 so that 20 is included.</p>`],
      solution: py`
        steps = [4200, 8100, 6500, 12000, 3900, 9800, 7300]

        total = 0
        for day in steps:
            total += day

        thousands = []
        for day in steps:
            thousands.append(day // 1000)

        evens = []
        for n in range(2, 21, 2):
            evens.append(n)

        print(total, thousands, evens)
      `,
      tests: [
        { label: "`total` is added up with a for loop", code: py`
          assert not __calls__(__source__, "sum"), "Add up ~total~ with a loop instead of sum()."
          assert __count__(__source__, "For") > 0, "Use a for loop."
          assert total == 51800, f"~total~ should be 51800, but it's {total!r}."
        ` },
        { label: "`thousands` holds whole thousands", code: py`
          assert thousands == [4, 8, 6, 12, 3, 9, 7], f"~thousands~ should be [4, 8, 6, 12, 3, 9, 7], but it's {thousands}."
        ` },
        { label: "`evens` comes from range() with a step", code: py`
          assert evens == list(range(2, 21, 2)), f"~evens~ should be [2, 4, ..., 20], but it's {evens}."
          assert __calls__(__source__, "range"), "Use range(start, stop, step)."
        ` },
      ],
    },

    {
      id: "while-loops",
      title: "while loops",
      intro: `
        <p>A <code>while</code> loop keeps going for as long as its condition is true. It suits situations where you don't know in advance how many passes you'll need, like reading input until the user types "done".</p>
        <p>Something inside the loop has to move towards ending it, or it runs forever. (On this site, runaway loops are stopped after 3 seconds.) A common shape is <code>while True:</code> with a <code>break</code> inside, which you'll meet properly in the next lesson.</p>`,
      example: py`
        fuel = 10
        while fuel > 0:
            print("Fuel:", fuel)
            fuel -= 3
        print("Out of fuel")

        word = input("Say 'stop' to stop: ")
        while word != "stop":
            print("You said", word)
            word = input("Say 'stop' to stop: ")
        print("Stopped")
      `,
      exampleInput: "hello\nagain\nstop",
      task: `
        <p>Write a program that keeps reading numbers with <code>input("Number: ")</code> until the user types <code>done</code>. Then print two lines:</p>
        <div class="codeblock"><pre><code>Count: 3
Total: 20</code></pre></div>
        <p>(That's for the inputs 4, 10, 6 and done.) If the first thing typed is <code>done</code>, both should be 0.</p>`,
      input: "4\n10\n6\ndone",
      program: true,
      starter: py`
        count = 0
        total = 0

        entry = input("Number: ")

      `,
      hint: [`<p>Read the first entry <em>before</em> the loop so the condition has something to test. What has to happen at the end of every pass so the loop can eventually stop?</p>`, `<p>Loop with <code>while entry != "done":</code>. Inside: add <code>int(entry)</code> to the total, add 1 to the count, then read the next entry with <code>input()</code> again. Without that last line the loop never ends.</p>`],
      solution: py`
        count = 0
        total = 0

        entry = input("Number: ")
        while entry != "done":
            total += int(entry)
            count += 1
            entry = input("Number: ")

        print("Count:", count)
        print("Total:", total)
      `,
      tests: [
        { label: "Uses a while loop", code: py`
          assert __count__(__source__, "While") > 0, "Use a while loop."
        ` },
        { label: "Counts and totals the numbers", code: py`
          for _inp, _c, _t in [("4\n10\n6\ndone", 3, 20), ("7\ndone", 1, 7), ("1\n2\n3\n4\n5\ndone", 5, 15)]:
              _out = __run_main__(_inp)
              assert f"Count: {_c}" in _out and f"Total: {_t}" in _out, f"For the inputs {_inp.split()} it should print 'Count: {_c}' and 'Total: {_t}'. Your program printed:\n{_out}"
        ` },
        { label: "Handles done straight away", code: py`
          _out = __run_main__("done")
          assert "Count: 0" in _out and "Total: 0" in _out, f"If the first input is done, print 'Count: 0' and 'Total: 0'. Your program printed:\n{_out}"
        ` },
      ],
    },

    {
      id: "break-continue",
      title: "break, continue and else",
      intro: `
        <p>Two keywords change a loop's flow. <code>break</code> leaves the loop immediately. <code>continue</code> skips the rest of the current pass and jumps to the next one.</p>
        <p>Loops can also have an <code>else</code> block, which runs only if the loop finished <em>without</em> hitting <code>break</code>. That's perfect for searches: break when you find what you want, and use <code>else</code> for "not found".</p>`,
      example: py`
        for n in range(1, 10):
            if n % 2 == 0:
                continue          # skip even numbers
            if n > 7:
                break             # stop completely
            print(n)              # 1 3 5 7

        for word in ["sun", "moon", "star"]:
            if word.startswith("x"):
                print("Found", word)
                break
        else:
            print("No word starts with x")
      `,
      task: `
        <ul>
          <li>build <code>valid</code> from <code>codes</code>, skipping any code that contains a <code>0</code>, using <code>continue</code></li>
          <li>search <code>numbers</code> for the first multiple of 7. Stop with <code>break</code> when you find it and set <code>message</code> to <code>"Found 21"</code> (with whichever number it is). Use a loop <code>else</code> to set <code>message</code> to <code>"None found"</code> if there isn't one</li>
        </ul>`,
      starter: py`
        codes = ["A12", "B07", "X00", "C33", "D41", "E50"]
        numbers = [4, 9, 15, 21, 28, 30]

        valid = []

      `,
      hint: [`<p><code>continue</code> skips the rest of this pass and moves to the next item; <code>break</code> leaves the loop. A loop's <code>else</code> runs only if the loop never hit <code>break</code>.</p>`, `<p>Inside the first loop: <code>if "0" in code: continue</code>, then append. For the search, the <code>else:</code> lines up with the <code>for</code>, not with the <code>if</code>.</p>`],
      solution: py`
        codes = ["A12", "B07", "X00", "C33", "D41", "E50"]
        numbers = [4, 9, 15, 21, 28, 30]

        valid = []
        for code in codes:
            if "0" in code:
                continue
            valid.append(code)

        for n in numbers:
            if n % 7 == 0:
                message = f"Found {n}"
                break
        else:
            message = "None found"

        print(valid, message)
      `,
      tests: [
        { label: "`valid` skips codes with a 0, using continue", code: py`
          assert valid == ["A12", "C33", "D41"], f"~valid~ should be ['A12', 'C33', 'D41'], but it's {valid}."
          assert __count__(__source__, "Continue") > 0, "Skip codes with continue."
        ` },
        { label: "The search uses break", code: py`
          assert message == "Found 21", f"~message~ should be 'Found 21', but it's {message!r}."
          assert __count__(__source__, "Break") > 0, "Stop the search with break."
        ` },
        { label: "A loop else handles 'not found'", code: py`
          import ast as _ast
          assert any(isinstance(_n, (_ast.For, _ast.While)) and _n.orelse for _n in _ast.walk(_ast.parse(__source__))), "Add an else: block to the for loop (lined up with the for) that sets message to 'None found'."
          _src = __source__.replace("[4, 9, 15, 21, 28, 30]", "[4, 9, 15, 22, 29, 30]")
          _ns = {}
          exec(_src, _ns)
          assert _ns.get("message") == "None found", "When no number is a multiple of 7, ~message~ should be 'None found'."
        ` },
      ],
    },

    {
      id: "enumerate-zip",
      title: "enumerate() and zip()",
      intro: `
        <p>Two built-ins make loops much neater. <code>enumerate(items)</code> gives you each item together with its position, so you don't need a separate counter. Add <code>start=1</code> to count from 1.</p>
        <p><code>zip(a, b)</code> walks through two (or more) sequences side by side, giving you one item from each per pass. It stops at the end of the shortest one.</p>
        <p>Both hand you a tuple each time, which you unpack straight in the <code>for</code> line.</p>`,
      example: py`
        runners = ["Ana", "Ben", "Cai"]
        for place, name in enumerate(runners, start=1):
            print(place, name)

        times = [41.2, 43.8, 44.1]
        for name, time in zip(runners, times):
            print(f"{name} finished in {time}s")

        print(list(zip("abc", [1, 2, 3])))
      `,
      task: `
        <ul>
          <li>build <code>report</code>: a list of strings like <code>"1. Ana: 82"</code>, one per student, using <code>enumerate()</code> (counting from 1) and <code>zip()</code> together</li>
          <li>build <code>pairs</code>: a list of <code>(name, score)</code> tuples, made with <code>list(zip(...))</code></li>
          <li>find <code>best_name</code>: the name with the highest score, by looping over the zipped pairs</li>
        </ul>`,
      starter: py`
        names = ["Ana", "Ben", "Cai", "Dee"]
        scores = [82, 91, 77, 88]

        report = []

      `,
      hint: [`<p><code>zip()</code> pairs up items from two lists, and <code>enumerate()</code> numbers whatever you give it. You can wrap one around the other.</p>`, `<p>You can nest them: <code>for i, (name, score) in enumerate(zip(names, scores), start=1):</code>. The brackets around <code>(name, score)</code> unpack the inner tuple.</p>`],
      solution: py`
        names = ["Ana", "Ben", "Cai", "Dee"]
        scores = [82, 91, 77, 88]

        report = []
        for i, (name, score) in enumerate(zip(names, scores), start=1):
            report.append(f"{i}. {name}: {score}")

        pairs = list(zip(names, scores))

        best_name = None
        best_score = -1
        for name, score in pairs:
            if score > best_score:
                best_name, best_score = name, score

        print(report, pairs, best_name, sep="\n")
      `,
      tests: [
        { label: "`report` is numbered from 1", code: py`
          _want = ["1. Ana: 82", "2. Ben: 91", "3. Cai: 77", "4. Dee: 88"]
          assert report == _want, f"~report~ should be {_want}, but it's {report}."
          assert __calls__(__source__, "enumerate") and __calls__(__source__, "zip"), "Use enumerate() and zip()."
        ` },
        { label: "`pairs` is a list of tuples", code: py`
          assert pairs == [("Ana", 82), ("Ben", 91), ("Cai", 77), ("Dee", 88)], f"~pairs~ should be a list of (name, score) tuples, but it's {pairs}."
        ` },
        { label: "`best_name` is the top scorer", code: py`
          assert best_name == "Ben", f"~best_name~ should be 'Ben', but it's {best_name!r}."
        ` },
      ],
    },

    {
      id: "nested-loops",
      title: "Nested loops",
      intro: `
        <p>A loop can sit inside another loop. The inner loop runs completely, from start to finish, on every pass of the outer loop. Nested loops are how you work with grids, tables and every pair of things from two lists.</p>
        <p>A list of lists makes a simple grid: <code>grid[row][col]</code> picks one cell. Building one usually means creating an empty row in the outer loop, filling it in the inner loop, and appending it.</p>`,
      example: py`
        for row in range(1, 4):
            line = ""
            for col in range(1, 4):
                line += f"{row * col:4}"
            print(line)

        grid = []
        for r in range(3):
            row = []
            for c in range(4):
                row.append(".")
            grid.append(row)
        grid[1][2] = "#"
        for row in grid:
            print("".join(row))
      `,
      task: `
        <ul>
          <li>build <code>table</code>: a 5 × 5 times table as a list of lists, so <code>table[0]</code> is <code>[1, 2, 3, 4, 5]</code> and <code>table[2][3]</code> is <code>12</code></li>
          <li>count <code>pairs_to_ten</code>: how many pairs, one number from <code>a</code> and one from <code>b</code>, add up to exactly 10</li>
          <li>build <code>triangle</code>: a list of strings <code>["*", "**", "***", "****"]</code> using a nested loop (no <code>*</code> on strings this time)</li>
        </ul>`,
      starter: py`
        a = [1, 3, 5, 7, 9]
        b = [9, 7, 2, 5, 1, 3]

        table = []

      `,
      hint: [`<p>The inner loop runs all the way through for every pass of the outer loop. For the table, the outer loop makes one row and the inner loop fills it.</p>`, `<p>Times table: for each <code>r</code> in <code>range(1, 6)</code>, make <code>row = []</code>, append <code>r * c</code> for each <code>c</code> in <code>range(1, 6)</code>, then append <code>row</code> to <code>table</code>. For the triangle, the inner loop adds <code>"*"</code> to a string <code>i</code> times.</p>`],
      solution: py`
        a = [1, 3, 5, 7, 9]
        b = [9, 7, 2, 5, 1, 3]

        table = []
        for r in range(1, 6):
            row = []
            for c in range(1, 6):
                row.append(r * c)
            table.append(row)

        pairs_to_ten = 0
        for x in a:
            for y in b:
                if x + y == 10:
                    pairs_to_ten += 1

        triangle = []
        for i in range(1, 5):
            line = ""
            for _ in range(i):
                line += "*"
            triangle.append(line)

        print(table, pairs_to_ten, triangle, sep="\n")
      `,
      tests: [
        { label: "`table` is a 5 × 5 times table", code: py`
          assert table == [[r * c for c in range(1, 6)] for r in range(1, 6)], f"~table~ isn't right yet. table[0] should be [1, 2, 3, 4, 5]. Yours is {table[:1]}."
        ` },
        { label: "`pairs_to_ten` counts every pair", code: py`
          assert pairs_to_ten == 5, f"~pairs_to_ten~ should be 5 (1+9, 3+7, 5+5, 7+3, 9+1), but it's {pairs_to_ten!r}."
        ` },
        { label: "`triangle` is built with a nested loop", code: py`
          assert triangle == ["*", "**", "***", "****"], f"~triangle~ should be ['*', '**', '***', '****'], but it's {triangle}."
          import ast as _ast
          _nested = any(isinstance(_n, _ast.For) and any(isinstance(_m, _ast.For) for _m in _ast.walk(_n) if _m is not _n) for _n in _ast.walk(_ast.parse(__source__)))
          assert _nested, "Use loops inside loops."
        ` },
      ],
    },

    {
      id: "guessing-game",
      kind: "project",
      title: "Number guessing game",
      intro: `
        <p>Build the classic: the computer picks a secret number from 1 to 100 and the player keeps guessing, with a hint after each wrong guess. The starter already picks the secret for you with Python's <code>random</code> module (you'll learn modules properly in chapter 10).</p>
        <p>Play it by typing guesses in the Input box, or clear the box and answer the pop-ups. The checker plays it with a fixed secret, so keep the <code>secret = ...</code> line as it is.</p>`,
      input: "50\n25\n37",
      program: true,
      starter: py`
        import random

        secret = random.randint(1, 100)

        guess = int(input("Guess: "))

      `,
      steps: [
        {
          title: "Give a hint",
          task: `<p>Compare the guess with the secret and print <code>Too high</code>, <code>Too low</code> or <code>Correct!</code>.</p>`,
          hint: `<p><code>if guess &gt; secret:</code> / <code>elif guess &lt; secret:</code> / <code>else:</code>.</p>`,
          tests: [
            { label: "Says too high, too low or correct", code: py`
              import random as _r
              _r.seed(11); _s = _r.randint(1, 100)
              _hi, _lo = (_s + 1, _s - 1)
              assert "Too high" in __run_main__(f"{_hi}\n{_s}\n" * 3, seed=11), f"When the guess ({_hi}) is above the secret ({_s}), print 'Too high'."
              assert "Too low" in __run_main__(f"{_lo}\n{_s}\n" * 3, seed=11), f"When the guess ({_lo}) is below the secret ({_s}), print 'Too low'."
              assert "Correct!" in __run_main__(f"{_s}\n", seed=11), "When the guess matches the secret, print 'Correct!'."
            ` },
          ],
        },
        {
          title: "Keep guessing",
          task: `<p>Wrap the guessing in a loop so the player keeps going until they get it right. The program should stop asking once they're correct.</p>`,
          hint: `<p><code>while True:</code> around the input and the hint, with <code>break</code> after printing <code>Correct!</code>.</p>`,
          tests: [
            { label: "Loops until the right answer", code: py`
              import random as _r
              _r.seed(5); _s = _r.randint(1, 100)
              _out = __run_main__(f"{_s + 3}\n{_s - 2}\n{_s + 1}\n{_s}\n", seed=5)
              assert _out.count("Too high") == 2 and _out.count("Too low") == 1, f"Four guesses (high, low, high, right) should give two 'Too high' and one 'Too low'. Your program printed:\n{_out}"
              assert "Correct!" in _out, "Print 'Correct!' when they get it."
            ` },
          ],
        },
        {
          title: "Count the guesses",
          task: `<p>After <code>Correct!</code>, print <code>You got it in 4 guesses.</code> (with the real count). Use <code>guess</code> instead of <code>guesses</code> when it took exactly one.</p>`,
          hint: `<p>Start <code>tries = 0</code> before the loop and add 1 each time you read a guess. A conditional expression picks the word.</p>`,
          tests: [
            { label: "Reports the number of guesses", code: py`
              import random as _r
              _r.seed(5); _s = _r.randint(1, 100)
              _out = __run_main__(f"{_s + 3}\n{_s - 2}\n{_s + 1}\n{_s}\n", seed=5)
              assert "You got it in 4 guesses." in _out, f"After four guesses, print 'You got it in 4 guesses.' Your program printed:\n{_out}"
              _out = __run_main__(f"{_s}\n", seed=5)
              assert "You got it in 1 guess." in _out, "After one guess, print 'You got it in 1 guess.' (singular)."
            ` },
          ],
        },
        {
          title: "Ignore typos",
          task: `<p>If the player types something that isn't a number, print <code>Please type a number.</code> and ask again. It shouldn't count as a guess or crash the game.</p>`,
          hint: `<p>Read the answer as text first: <code>answer = input("Guess: ")</code>. If <code>not answer.isdigit()</code>, print the message and <code>continue</code>. Only then convert with <code>int()</code>.</p>`,
          tests: [
            { label: "Handles answers that aren't numbers", code: py`
              import random as _r
              _r.seed(5); _s = _r.randint(1, 100)
              _out = __run_main__(f"abc\n{_s + 1}\nten\n{_s}\n", seed=5)
              assert _out.count("Please type a number.") == 2, f"Each non-number should print 'Please type a number.' Your program printed:\n{_out}"
              assert "You got it in 2 guesses." in _out, "Non-numbers shouldn't count as guesses: two real guesses means 'You got it in 2 guesses.'"
            ` },
          ],
        },
      ],
      solution: py`
        import random

        secret = random.randint(1, 100)
        tries = 0

        while True:
            answer = input("Guess: ")
            if not answer.isdigit():
                print("Please type a number.")
                continue
            guess = int(answer)
            tries += 1
            if guess > secret:
                print("Too high")
            elif guess < secret:
                print("Too low")
            else:
                print("Correct!")
                break

        word = "guess" if tries == 1 else "guesses"
        print(f"You got it in {tries} {word}.")
      `,
    },
  ],
  cards: [
    { id: "c-range", q: "What does this print?", qCode: py`print(list(range(2, 11, 3)))`, a: "`[2, 5, 8]`. Start at 2, step by 3, and stop before 11." },
    { id: "c-break", q: "In a loop, what's the difference between `break` and `continue`?", a: "`break` leaves the loop completely. `continue` skips the rest of the current pass and jumps to the next one." },
    { id: "c-loopelse", q: "When does a loop's `else` block run?", a: "Only when the loop finishes normally, without hitting `break`. Handy for \"not found\" after a search." },
    { id: "c-enum", q: "How do you loop over a list and get each item's position too?", aCode: py`
        for i, item in enumerate(items):
            print(i, item)`, a: "`enumerate` hands you (index, item) pairs. Add `start=1` to count from 1." },
    { id: "c-zip", q: "What does this print?", qCode: py`print(list(zip("ab", [1, 2, 3])))`, a: "`[('a', 1), ('b', 2)]`. `zip` pairs items up and stops at the shortest sequence." },
    { id: "c-whiletrue", q: "How do you stop a `while True:` loop?", a: "With `break` inside it, usually after an `if` that checks whether you're done." },
  ],
});
