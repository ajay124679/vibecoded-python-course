// Chapter 10: Modules and the standard library
chapter({
  id: "modules",
  title: "Modules and the standard library",
  blurb: "Importing Python's built-in toolkits (math, random, collections, datetime) and splitting your own code into files.",
  items: [
    {
      id: "imports",
      title: "Importing modules",
      intro: `
        <p>Python ships with a huge standard library of <em>modules</em>: ready-made code for maths, dates, randomness, files, the web and much more. You load one with <code>import</code>.</p>
        <p>There are a few styles. <code>import math</code> loads the module and you use its contents with a dot: <code>math.sqrt(16)</code>. <code>from math import sqrt, pi</code> pulls specific names in so you can use them directly. <code>import statistics as stats</code> gives the module a shorter nickname.</p>
        <p>Imports go at the top of a file by convention. The <code>math</code> module has <code>sqrt</code>, <code>pi</code>, <code>ceil</code> (round up), <code>floor</code> (round down), <code>factorial</code>, <code>gcd</code> and trigonometry.</p>`,
      example: py`
        import math
        from math import pi, gcd
        import statistics as stats

        print(math.sqrt(81))         # 9.0
        print(math.ceil(4.1), math.floor(4.9))   # 5 4
        print(round(pi, 3), gcd(12, 18))
        print(stats.median([3, 1, 4, 1, 5]))
      `,
      task: `
        <ul>
          <li><code>import math</code>, and write <code>hypotenuse(a, b)</code> returning the long side of a right-angled triangle, √(a² + b²), using <code>math.sqrt</code></li>
          <li>write <code>circle_area(r)</code> using <code>math.pi</code>, rounded to 2 places</li>
          <li>write <code>pages_needed(items, per_page)</code>: how many pages are needed to show every item, using <code>math.ceil</code></li>
          <li>use <code>from math import factorial</code> and set <code>line_ups</code> to the number of ways 5 runners can finish, <code>factorial(5)</code></li>
        </ul>`,
      starter: py`
        import math

      `,
      hint: [`<p>After <code>import math</code>, you reach everything as <code>math.something</code>. Which function rounds <em>up</em> to a whole number? With <code>from math import factorial</code>, you call it without the <code>math.</code> part.</p>`, `<p><code>math.sqrt(a ** 2 + b ** 2)</code>. Pages: <code>math.ceil(items / per_page)</code>, because 21 items at 10 per page need 3 pages, not 2.1.</p>`],
      solution: py`
        import math
        from math import factorial


        def hypotenuse(a, b):
            return math.sqrt(a ** 2 + b ** 2)


        def circle_area(r):
            return round(math.pi * r ** 2, 2)


        def pages_needed(items, per_page):
            return math.ceil(items / per_page)


        line_ups = factorial(5)

        print(hypotenuse(3, 4), circle_area(2), pages_needed(21, 10), line_ups)
      `,
      tests: [
        { label: "`hypotenuse` uses math.sqrt", code: py`
          assert hypotenuse(3, 4) == 5.0 and hypotenuse(5, 12) == 13.0, f"hypotenuse(3, 4) should be 5.0, but returned {hypotenuse(3, 4)!r}."
          assert __calls__(__source__, "sqrt"), "Use math.sqrt()."
        ` },
        { label: "`circle_area` uses math.pi", code: py`
          assert circle_area(2) == 12.57 and circle_area(1) == 3.14, f"circle_area(2) should be 12.57, but returned {circle_area(2)!r}."
          assert "pi" in __source__, "Use math.pi rather than typing 3.14."
        ` },
        { label: "`pages_needed` rounds up", code: py`
          for _i, _p, _w in [(21, 10, 3), (20, 10, 2), (1, 10, 1), (0, 10, 0)]:
              assert pages_needed(_i, _p) == _w, f"pages_needed({_i}, {_p}) should be {_w}, but returned {pages_needed(_i, _p)!r}."
        ` },
        { label: "`line_ups` uses from ... import", code: py`
          assert line_ups == 120, f"~line_ups~ should be 120, but it's {line_ups!r}."
          assert "from math import" in __source__ and "factorial" in __source__, "Use from math import factorial."
        ` },
      ],
    },

    {
      id: "random",
      title: "Randomness",
      intro: `
        <p>The <code>random</code> module makes games and simulations possible. <code>random.randint(1, 6)</code> gives a whole number from 1 to 6 <em>including</em> both ends. <code>random.random()</code> gives a float from 0 up to 1. <code>random.choice(items)</code> picks one item, <code>random.sample(items, k)</code> picks <code>k</code> different ones, and <code>random.shuffle(items)</code> shuffles a list in place.</p>
        <p>Computers can't really be random; these are <em>pseudo-random</em> numbers from a formula. <code>random.seed(42)</code> sets the starting point, so the same seed always gives the same sequence. That's very handy for testing.</p>`,
      example: py`
        import random

        print(random.randint(1, 6))
        print(random.choice(["rock", "paper", "scissors"]))
        print(random.sample(range(1, 50), 6))

        deck = ["A", "K", "Q", "J"]
        random.shuffle(deck)
        print(deck)

        random.seed(7)
        first = random.randint(1, 100)
        random.seed(7)
        print(first == random.randint(1, 100))    # True: same seed
      `,
      task: `
        <ul>
          <li><code>roll_dice(n)</code> returns a list of <code>n</code> rolls of a 6-sided die</li>
          <li><code>pick_winner(names)</code> returns one random name, using <code>random.choice</code></li>
          <li><code>shuffled(items)</code> returns a shuffled <em>copy</em> of a list, leaving the original unchanged</li>
          <li><code>coin_flips(n)</code> returns how many of <code>n</code> flips came up heads, where a flip is heads when <code>random.random() &lt; 0.5</code></li>
        </ul>`,
      starter: py`
        import random

      `,
      hint: [`<p>Each bullet uses a different function from <code>random</code>. Careful: <code>shuffle</code> changes the list you give it, so give it a copy.</p>`, `<p><code>[random.randint(1, 6) for _ in range(n)]</code>. For <code>shuffled</code>, copy first with <code>items.copy()</code>, shuffle the copy, return it. <code>sum(random.random() &lt; 0.5 for _ in range(n))</code> counts the Trues.</p>`],
      solution: py`
        import random


        def roll_dice(n):
            return [random.randint(1, 6) for _ in range(n)]


        def pick_winner(names):
            return random.choice(names)


        def shuffled(items):
            copy = items.copy()
            random.shuffle(copy)
            return copy


        def coin_flips(n):
            return sum(random.random() < 0.5 for _ in range(n))


        print(roll_dice(5), pick_winner(["Ana", "Ben"]), shuffled([1, 2, 3]), coin_flips(10))
      `,
      tests: [
        { label: "`roll_dice` returns n rolls from 1 to 6", code: py`
          _r = roll_dice(600)
          assert isinstance(_r, list) and len(_r) == 600, "roll_dice(600) should return a list of 600 rolls."
          assert set(_r) == {1, 2, 3, 4, 5, 6}, f"600 rolls should include every number from 1 to 6 and nothing else. Got {sorted(set(_r))}."
          assert roll_dice(0) == [], "roll_dice(0) should be []."
        ` },
        { label: "`pick_winner` uses random.choice", code: py`
          _names = ["Ana", "Ben", "Cai"]
          _picks = {pick_winner(_names) for _ in range(200)}
          assert _picks == set(_names), f"Over 200 picks, every name should win sometimes. Got {_picks}."
          assert __calls__(__source__, "choice"), "Use random.choice()."
        ` },
        { label: "`shuffled` leaves the original alone", code: py`
          _orig = list(range(20))
          _s = shuffled(_orig)
          assert _orig == list(range(20)), "shuffled() changed the original list. Shuffle a copy."
          assert sorted(_s) == _orig and _s != _orig, "shuffled() should return the same items in a new random order."
        ` },
        { label: "`coin_flips` counts heads", code: py`
          _h = coin_flips(1000)
          assert isinstance(_h, int) and 400 < _h < 600, f"About half of 1000 flips should be heads. Got {_h!r}."
          assert coin_flips(0) == 0, "coin_flips(0) should be 0."
        ` },
      ],
    },

    {
      id: "collections",
      title: "Counter and defaultdict",
      intro: `
        <p>The <code>collections</code> module has souped-up containers. <code>Counter</code> counts things for you: <code>Counter("banana")</code> gives <code>{'a': 3, 'n': 2, 'b': 1}</code>, and <code>.most_common(2)</code> lists the top two as (item, count) pairs. Missing items count as 0 instead of raising <code>KeyError</code>.</p>
        <p><code>defaultdict(list)</code> is a dictionary that creates an empty list the first time you touch a missing key, so grouping needs no "is it there yet?" check: <code>groups[key].append(x)</code> just works. <code>defaultdict(int)</code> starts missing keys at 0.</p>`,
      example: py`
        from collections import Counter, defaultdict

        votes = Counter(["red", "blue", "red", "green", "red", "blue"])
        print(votes)
        print(votes.most_common(1))      # [('red', 3)]
        print(votes["purple"])           # 0, no KeyError

        by_length = defaultdict(list)
        for word in ["hi", "hello", "yo", "howdy"]:
            by_length[len(word)].append(word)
        print(dict(by_length))           # {2: ['hi', 'yo'], 5: ['hello', 'howdy']}
      `,
      task: `
        <ul>
          <li><code>word_counts</code>: a <code>Counter</code> of the words in <code>text</code></li>
          <li><code>top_two</code>: the two most common words with their counts, using <code>.most_common()</code></li>
          <li><code>letter_counts</code>: a <code>Counter</code> of the letters in <code>text</code>, ignoring spaces</li>
          <li><code>by_letter</code>: a <code>defaultdict(list)</code> grouping <code>animals</code> by their first letter</li>
        </ul>`,
      starter: py`
        text = "the cat and the dog and the bird"
        animals = ["cat", "cow", "dog", "duck", "eel", "crab"]

      `,
      hint: [`<p><code>Counter</code> counts whatever you pass it: a list of words, or the letters of a string. A <code>defaultdict(list)</code> creates an empty list the first time you use a new key.</p>`, `<p><code>Counter(text.split())</code> and <code>Counter(text.replace(" ", ""))</code>. For grouping: <code>by_letter = defaultdict(list)</code>, then <code>by_letter[a[0]].append(a)</code> in a loop.</p>`],
      solution: py`
        from collections import Counter, defaultdict

        text = "the cat and the dog and the bird"
        animals = ["cat", "cow", "dog", "duck", "eel", "crab"]

        word_counts = Counter(text.split())
        top_two = word_counts.most_common(2)
        letter_counts = Counter(text.replace(" ", ""))

        by_letter = defaultdict(list)
        for animal in animals:
            by_letter[animal[0]].append(animal)

        print(word_counts, top_two, letter_counts.most_common(3), dict(by_letter), sep="\n")
      `,
      tests: [
        { label: "`word_counts` and `top_two`", code: py`
          from collections import Counter as _C
          assert isinstance(word_counts, _C), "~word_counts~ should be a Counter."
          assert word_counts["the"] == 3 and word_counts["and"] == 2, f"'the' should be counted 3 times and 'and' twice. Got {word_counts}."
          assert top_two == [("the", 3), ("and", 2)], f"~top_two~ should be [('the', 3), ('and', 2)], but it's {top_two}."
        ` },
        { label: "`letter_counts` ignores spaces", code: py`
          assert letter_counts[" "] == 0, "Remove the spaces before counting letters."
          assert letter_counts["t"] == 4 and letter_counts["d"] == 4, f"'t' and 'd' should each appear 4 times. Got t={letter_counts['t']}, d={letter_counts['d']}."
        ` },
        { label: "`by_letter` is a defaultdict of lists", code: py`
          from collections import defaultdict as _dd
          assert isinstance(by_letter, _dd), "~by_letter~ should be a defaultdict(list)."
          assert dict(by_letter) == {"c": ["cat", "cow", "crab"], "d": ["dog", "duck"], "e": ["eel"]}, f"~by_letter~ is {dict(by_letter)}."
        ` },
      ],
    },

    {
      id: "datetime",
      title: "Dates and times",
      intro: `
        <p>The <code>datetime</code> module handles calendars so you don't have to. <code>date(2026, 12, 25)</code> makes a date. Subtracting two dates gives a <code>timedelta</code>, whose <code>.days</code> is the gap; adding a <code>timedelta(days=10)</code> to a date moves it.</p>
        <p>Dates know their <code>.year</code>, <code>.month</code> and <code>.day</code>, and <code>.strftime()</code> formats them using codes: <code>%A</code> weekday name, <code>%d</code> day, <code>%b</code> short month, <code>%B</code> full month, <code>%Y</code> year. <code>date.today()</code> gives today, but code that depends on today is hard to test, so the functions here take dates as parameters.</p>`,
      example: py`
        from datetime import date, timedelta

        launch = date(2027, 3, 14)
        print(launch.strftime("%A %d %B %Y"))

        start = date(2027, 1, 1)
        gap = launch - start
        print(gap.days, "days")

        print(launch + timedelta(days=30))
        print(launch.year, launch.month, launch.day)
        print(date(2027, 2, 1) < launch)           # dates compare
      `,
      task: `
        <ul>
          <li><code>days_between(a, b)</code>: the number of days from date <code>a</code> to date <code>b</code></li>
          <li><code>weekday_name(d)</code>: the full weekday name, like <code>"Sunday"</code></li>
          <li><code>pretty(d)</code>: text like <code>"05 Mar 2027"</code></li>
          <li><code>next_birthday(today, month, day)</code>: the date of the next birthday on or after <code>today</code>. If this year's has already passed, it's next year's</li>
        </ul>`,
      starter: py`
        from datetime import date, timedelta

      `,
      hint: [`<p>Subtracting one date from another gives a <code>timedelta</code>, and its <code>.days</code> is the number of days. For the birthday, build this year's date first, then check whether it has already passed.</p>`, `<p><code>(b - a).days</code>. <code>d.strftime("%A")</code> and <code>d.strftime("%d %b %Y")</code>. For the birthday, make <code>date(today.year, month, day)</code>; if it's earlier than <code>today</code>, use <code>today.year + 1</code> instead.</p>`],
      solution: py`
        from datetime import date, timedelta


        def days_between(a, b):
            return (b - a).days


        def weekday_name(d):
            return d.strftime("%A")


        def pretty(d):
            return d.strftime("%d %b %Y")


        def next_birthday(today, month, day):
            this_year = date(today.year, month, day)
            if this_year < today:
                return date(today.year + 1, month, day)
            return this_year


        print(days_between(date(2027, 1, 1), date(2027, 3, 1)), weekday_name(date(2027, 3, 14)))
        print(pretty(date(2027, 3, 5)), next_birthday(date(2027, 6, 1), 2, 10))
      `,
      tests: [
        { label: "`days_between` counts days", code: py`
          from datetime import date as _d
          assert days_between(_d(2027, 1, 1), _d(2027, 3, 1)) == 59, "From 1 Jan to 1 Mar 2027 is 59 days."
          assert days_between(_d(2028, 1, 1), _d(2028, 3, 1)) == 60, "2028 is a leap year, so that's 60 days."
        ` },
        { label: "`weekday_name` and `pretty` format dates", code: py`
          from datetime import date as _d
          assert weekday_name(_d(2027, 3, 14)) == "Sunday", f"14 March 2027 is a Sunday, but weekday_name gave {weekday_name(_d(2027, 3, 14))!r}."
          assert pretty(_d(2027, 3, 5)) == "05 Mar 2027", f"pretty(date(2027, 3, 5)) should be '05 Mar 2027', got {pretty(_d(2027, 3, 5))!r}."
        ` },
        { label: "`next_birthday` rolls into next year", code: py`
          from datetime import date as _d
          assert next_birthday(_d(2027, 6, 1), 9, 20) == _d(2027, 9, 20), "A birthday later this year should be this year."
          assert next_birthday(_d(2027, 6, 1), 2, 10) == _d(2028, 2, 10), "A birthday that has passed should be next year."
          assert next_birthday(_d(2027, 6, 1), 6, 1) == _d(2027, 6, 1), "A birthday today should be today."
        ` },
      ],
    },

    {
      id: "own-modules",
      title: "Your own modules",
      intro: `
        <p>Any <code>.py</code> file is a module. When a program grows, split it into files by topic, and <code>import</code> one from another using the file name without <code>.py</code>. This lesson has two files: switch between them with the tabs above the editor.</p>
        <p>Every module has a <code>__name__</code>. It's <code>"__main__"</code> for the file you actually ran, and the module's own name when it's imported. So code under <code>if __name__ == "__main__":</code> runs when you run the file directly but <em>not</em> when another file imports it. It's the usual place for quick demos and self-tests.</p>`,
      example: py`
        # Imagine this is greetings.py:
        def hello(name):
            return f"Hello, {name}!"

        if __name__ == "__main__":
            print("Testing greetings:", hello("you"))

        # and in main.py you'd write:
        # from greetings import hello
        # print(hello("Ada"))
        print("__name__ here is", __name__)
      `,
      task: `
        <p>In <code>shapes.py</code>:</p>
        <ul>
          <li>write <code>rectangle_area(w, h)</code>, <code>perimeter(w, h)</code> and <code>circle_area(r)</code> (using <code>math.pi</code>, rounded to 2 places)</li>
          <li>add an <code>if __name__ == "__main__":</code> block that prints <code>shapes self-test</code>, so it only shows when <code>shapes.py</code> is run directly</li>
        </ul>
        <p>In <code>main.py</code>, use <code>from shapes import circle_area</code> and print <code>Area: 12.57</code> for a radius of 2. Running <code>main.py</code> must not print the self-test line.</p>`,
      files: {
        "main.py": py`
          import shapes

          # Use circle_area from shapes here
        `,
        "shapes.py": py`
          import math

          # Write rectangle_area, perimeter and circle_area here

        `,
      },
      hint: [`<p>Each file is a module named after the file. The self-test line should print only when <code>shapes.py</code> is the file being run, which is what checking <code>__name__</code> is for.</p>`, `<p>In <code>shapes.py</code>, put the functions at the top level and the <code>if __name__ == "__main__":</code> block at the bottom. In <code>main.py</code>: <code>from shapes import circle_area</code> then <code>print("Area:", circle_area(2))</code>.</p>`],
      solution: {
        "main.py": py`
          from shapes import circle_area

          print("Area:", circle_area(2))
        `,
        "shapes.py": py`
          import math


          def rectangle_area(w, h):
              return w * h


          def perimeter(w, h):
              return 2 * (w + h)


          def circle_area(r):
              return round(math.pi * r ** 2, 2)


          if __name__ == "__main__":
              print("shapes self-test")
              print(rectangle_area(2, 3), perimeter(2, 3), circle_area(1))
        `,
      },
      tests: [
        { label: "shapes.py has the three functions", code: py`
          import shapes as _s
          assert _s.rectangle_area(3, 4) == 12 and _s.perimeter(3, 4) == 14, "rectangle_area(3, 4) should be 12 and perimeter(3, 4) should be 14."
          assert _s.circle_area(2) == 12.57, f"circle_area(2) should be 12.57, got {_s.circle_area(2)!r}."
        ` },
        { label: "shapes.py has a __main__ block", code: py`
          assert "__name__" in __files__["shapes.py"] and "shapes self-test" in __files__["shapes.py"], "Add if __name__ == '__main__': print('shapes self-test') to shapes.py."
          assert "shapes self-test" not in __output__, "The self-test line printed when main.py imported shapes. Put it under if __name__ == '__main__':."
        ` },
        { label: "main.py imports circle_area and prints the area", code: py`
          assert "from shapes import" in __files__["main.py"] and "circle_area" in __files__["main.py"], "In main.py, use from shapes import circle_area."
          assert "Area: 12.57" in __output__, f"main.py should print 'Area: 12.57'. It printed:\n{__output__}"
        ` },
      ],
    },

    {
      id: "dice-toolkit",
      kind: "project",
      title: "Dice toolkit",
      intro: `
        <p>Board-game designers want to know how dice behave. Build a reusable <code>dice.py</code> module with rolling and statistics tools, then use it from <code>main.py</code> to simulate thousands of rolls and draw a text histogram. Two dice add up to 7 far more often than 2 or 12, and your histogram will show it.</p>`,
      files: {
        "main.py": py`
          import random
          from collections import Counter

          import dice

          random.seed(1)
          # Step 4: simulate two-dice totals and print a histogram

        `,
        "dice.py": py`
          import random
          from collections import Counter

          # Step 1: roll and roll_many

        `,
      },
      steps: [
        {
          title: "Rolling",
          task: `<p>In <code>dice.py</code>, write <code>roll(sides=6)</code> returning one random roll, and <code>roll_many(n, sides=6)</code> returning a list of <code>n</code> rolls.</p>`,
          hint: `<p><code>random.randint(1, sides)</code>. <code>roll_many</code> can call <code>roll</code> in a list comprehension.</p>`,
          tests: [
            { label: "roll and roll_many give valid rolls", code: py`
              import dice as _d
              assert {_d.roll() for _ in range(300)} == {1, 2, 3, 4, 5, 6}, "roll() should give every number from 1 to 6."
              _r = _d.roll_many(500, 20)
              assert len(_r) == 500 and min(_r) >= 1 and max(_r) <= 20 and len(set(_r)) > 15, "roll_many(500, 20) should give 500 rolls between 1 and 20."
            ` },
          ],
        },
        {
          title: "Statistics",
          task: `<p>In <code>dice.py</code>, write <code>stats(rolls)</code> returning a dictionary with <code>"min"</code>, <code>"max"</code>, <code>"mean"</code> (rounded to 2 places) and <code>"most_common"</code> (the value rolled most often, using <code>Counter</code>).</p>`,
          hint: `<p><code>Counter(rolls).most_common(1)[0][0]</code> is the most common value.</p>`,
          tests: [
            { label: "stats summarises rolls", code: py`
              import dice as _d
              _s = _d.stats([2, 5, 5, 1, 6, 5, 3])
              assert _s == {"min": 1, "max": 6, "mean": 3.86, "most_common": 5}, f"stats([2, 5, 5, 1, 6, 5, 3]) should be {{'min': 1, 'max': 6, 'mean': 3.86, 'most_common': 5}}. Got {_s}."
            ` },
          ],
        },
        {
          title: "Histogram",
          task: `<p>In <code>dice.py</code>, write <code>histogram(counts, scale=1)</code>. Given a dictionary or Counter of value → count, return one line per value in ascending order, the value right-aligned in 2 characters, then <code>": "</code>, then one <code>#</code> per <code>scale</code> counts (rounded down): <code>" 7: ######"</code>.</p>`,
          hint: `<p><code>[f"{v:&gt;2}: " + "#" * (counts[v] // scale) for v in sorted(counts)]</code>.</p>`,
          tests: [
            { label: "histogram draws sorted bars", code: py`
              import dice as _d
              assert _d.histogram({3: 2, 1: 4}) == [" 1: ####", " 3: ##"], f"histogram({{3: 2, 1: 4}}) should be [' 1: ####', ' 3: ##']. Got {_d.histogram({3: 2, 1: 4})}."
              assert _d.histogram({12: 25, 2: 10}, scale=5) == [" 2: ##", "12: #####"], "With scale=5, 25 counts make 5 #s."
            ` },
          ],
        },
        {
          title: "Simulate",
          task: `<p>In <code>main.py</code>, roll two dice 3,600 times using <code>dice.roll()</code>, count the totals with a <code>Counter</code>, and print <code>dice.histogram(totals, scale=20)</code> one line at a time. Totals 2 to 12 should all appear, with 7 the longest bar.</p>`,
          hint: `<p><code>totals = Counter(dice.roll() + dice.roll() for _ in range(3600))</code>, then loop over the histogram lines and print each.</p>`,
          tests: [
            { label: "Prints a two-dice histogram", code: py`
              import re as _re
              _bars = {int(m.group(1)): len(m.group(2)) for m in _re.finditer(r"^\s?(\d+): (#*)$", __output__, _re.M)}
              assert sorted(_bars) == list(range(2, 13)), f"The histogram should have a line for every total from 2 to 12. Found: {sorted(_bars)}."
              assert max(_bars, key=_bars.get) in (6, 7, 8), "7 (or a neighbour) should have the longest bar."
              assert 7 * 20 * 6 < 3600 * 2 and 120 < sum(_bars.values()) * 20 <= 3600, "Roll 3,600 times and use scale=20."
            ` },
          ],
        },
      ],
      solution: {
        "main.py": py`
          import random
          from collections import Counter

          import dice

          random.seed(1)
          totals = Counter(dice.roll() + dice.roll() for _ in range(3600))
          for line in dice.histogram(totals, scale=20):
              print(line)
        `,
        "dice.py": py`
          import random
          from collections import Counter


          def roll(sides=6):
              return random.randint(1, sides)


          def roll_many(n, sides=6):
              return [roll(sides) for _ in range(n)]


          def stats(rolls):
              return {
                  "min": min(rolls),
                  "max": max(rolls),
                  "mean": round(sum(rolls) / len(rolls), 2),
                  "most_common": Counter(rolls).most_common(1)[0][0],
              }


          def histogram(counts, scale=1):
              return [f"{v:>2}: " + "#" * (counts[v] // scale) for v in sorted(counts)]
        `,
      },
    },
  ],
  cards: [
    { id: "c-import", q: "What's the difference between `import math` and `from math import sqrt`?", a: "`import math` loads the module, so you write `math.sqrt(9)`. `from math import sqrt` brings the name in directly, so you write `sqrt(9)`." },
    { id: "c-randint", q: "Can `random.randint(1, 6)` return 6?", a: "Yes. Unlike `range()`, `randint` includes both ends." },
    { id: "c-seed", q: "What does `random.seed(42)` do?", a: "Sets the starting point of the pseudo-random sequence, so the same seed always produces the same \"random\" numbers. That makes tests repeatable." },
    { id: "c-counter", q: "What does this print?", qCode: py`
        from collections import Counter
        print(Counter("hello").most_common(1))`, a: "`[('l', 2)]`. `most_common(n)` gives the top n (item, count) pairs." },
    { id: "c-mainguard", q: "What is `if __name__ == \"__main__\":` for?", a: "Code under it runs only when the file is run directly, not when another file imports it." },
    { id: "c-timedelta", q: "How do you find the date 30 days after `d`?", aCode: py`
        from datetime import timedelta
        later = d + timedelta(days=30)` },
  ],
});
