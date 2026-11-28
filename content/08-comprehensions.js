// Chapter 8: Comprehensions and iteration
chapter({
  id: "comprehensions",
  title: "Comprehensions",
  blurb: "One-line ways to build lists, dictionaries and sets, plus any(), all() and sorting by a key.",
  items: [
    {
      id: "list-comps",
      title: "List comprehensions",
      intro: `
        <p>Building a new list from an old one is so common that Python has a one-line form for it. <code>[n * 2 for n in nums]</code> means "for each <code>n</code> in <code>nums</code>, put <code>n * 2</code> in the new list". It does exactly what a loop with <code>.append()</code> does, in less space.</p>
        <p>Add an <code>if</code> at the end to keep only some items: <code>[n for n in nums if n &gt; 0]</code>. The part at the front can be any expression (a method call, an f-string, a calculation), and the part after <code>in</code> can be any sequence, including <code>range()</code> or a string.</p>
        <p>Comprehensions are best when they stay short. If one gets hard to read, a normal loop is the better choice.</p>`,
      example: py`
        nums = [3, 8, 1, 6, 10]

        doubled = []                      # the long way
        for n in nums:
            doubled.append(n * 2)

        doubled = [n * 2 for n in nums]   # same result

        big = [n for n in nums if n > 5]
        tags = [f"#{n}" for n in range(1, 4)]
        vowels = [c for c in "comprehension" if c in "aeiou"]
        print(doubled, big, tags, vowels, sep="\n")
      `,
      task: `
        <p>Using <code>words</code>, write each of these as a single list comprehension:</p>
        <ul>
          <li><code>lengths</code>: the length of every word</li>
          <li><code>long_words</code>: words with more than 4 letters, in capitals</li>
          <li><code>even_squares</code>: the square of every even number from 1 to 20</li>
          <li><code>initials</code>: the first letter of every word, as one joined string <code>"oscnsg"</code> (use <code>"".join(...)</code> around a comprehension)</li>
        </ul>`,
      starter: py`
        words = ["orbit", "sky", "comet", "nebula", "star", "galaxy"]

        lengths = []
        long_words = []
        even_squares = []
        initials = ""
      `,
      hint: [`<p>Read a comprehension as "EXPRESSION for each ITEM in SEQUENCE, if CONDITION". Work out the expression and the condition for each bullet before you write it.</p>`, `<p>The pattern is <code>[expression for item in sequence if condition]</code>. <code>[w.upper() for w in words if len(w) &gt; 4]</code>. <code>[n * n for n in range(1, 21) if n % 2 == 0]</code>. <code>"".join([w[0] for w in words])</code>.</p>`],
      solution: py`
        words = ["orbit", "sky", "comet", "nebula", "star", "galaxy"]

        lengths = [len(w) for w in words]
        long_words = [w.upper() for w in words if len(w) > 4]
        even_squares = [n * n for n in range(1, 21) if n % 2 == 0]
        initials = "".join([w[0] for w in words])

        print(lengths, long_words, even_squares, initials, sep="\n")
      `,
      tests: [
        { label: "`lengths` and `long_words`", code: py`
          assert lengths == [5, 3, 5, 6, 4, 6], f"~lengths~ should be [5, 3, 5, 6, 4, 6], but it's {lengths}."
          assert long_words == ["ORBIT", "COMET", "NEBULA", "GALAXY"], f"~long_words~ should be ['ORBIT', 'COMET', 'NEBULA', 'GALAXY'], but it's {long_words}."
        ` },
        { label: "`even_squares` and `initials`", code: py`
          assert even_squares == [n * n for n in range(2, 21, 2)], f"~even_squares~ should be [4, 16, ..., 400], but it's {even_squares}."
          assert initials == "oscnsg", f"~initials~ should be 'oscnsg', but it's {initials!r}."
        ` },
        { label: "All four use comprehensions", code: py`
          _n = __count__(__source__, "ListComp", "GeneratorExp")
          assert _n >= 4, f"Write all four with comprehensions. You've written {_n}."
          assert __count__(__source__, "For") == 0, "No for loops this time: comprehensions only."
        ` },
      ],
    },

    {
      id: "dict-comps",
      title: "Dictionary and set comprehensions",
      intro: `
        <p>Curly braces turn a comprehension into a dictionary or a set. A dictionary comprehension has <code>key: value</code> at the front: <code>{w: len(w) for w in words}</code>. A set comprehension has a single expression: <code>{w[0] for w in words}</code>, which drops duplicates automatically.</p>
        <p>To build a dictionary from an existing one, loop over <code>.items()</code>: <code>{name: score + 5 for name, score in scores.items()}</code>. Swapping <code>key: value</code> to <code>value: key</code> inverts a dictionary.</p>`,
      example: py`
        words = ["sun", "moon", "stars", "sky"]

        sizes = {w: len(w) for w in words}
        print(sizes)

        letters = {w[0] for w in words}
        print(sorted(letters))           # ['m', 's']

        prices = {"tea": 2.0, "cake": 3.5}
        doubled = {item: p * 2 for item, p in prices.items()}
        flipped = {p: item for item, p in prices.items()}
        print(doubled, flipped)
      `,
      task: `
        <ul>
          <li><code>with_tax</code>: each price plus 20% tax, rounded to 2 places, as a dictionary comprehension</li>
          <li><code>cheap</code>: only the items under 3.00 (before tax), as a dictionary comprehension with an <code>if</code></li>
          <li><code>code_to_item</code>: the <code>codes</code> dictionary inverted, so codes map to item names</li>
          <li><code>first_letters</code>: the set of first letters of every item, as a set comprehension</li>
        </ul>`,
      starter: py`
        prices = {"tea": 2.0, "cake": 3.5, "toast": 1.25, "soup": 4.8}
        codes = {"tea": "T1", "cake": "C7", "toast": "T2", "soup": "S4"}

      `,
      hint: [`<p>A dictionary comprehension starts with <code>key: value</code>, and <code>.items()</code> gives you both to work with. To invert a dictionary, swap which one goes before the colon.</p>`, `<p><code>{item: round(p * 1.2, 2) for item, p in prices.items()}</code>. Add <code>if p &lt; 3</code> at the end for <code>cheap</code>. Invert with <code>{code: item for item, code in codes.items()}</code>.</p>`],
      solution: py`
        prices = {"tea": 2.0, "cake": 3.5, "toast": 1.25, "soup": 4.8}
        codes = {"tea": "T1", "cake": "C7", "toast": "T2", "soup": "S4"}

        with_tax = {item: round(p * 1.2, 2) for item, p in prices.items()}
        cheap = {item: p for item, p in prices.items() if p < 3}
        code_to_item = {code: item for item, code in codes.items()}
        first_letters = {item[0] for item in prices}

        print(with_tax, cheap, code_to_item, first_letters, sep="\n")
      `,
      tests: [
        { label: "`with_tax` adds 20%", code: py`
          assert with_tax == {"tea": 2.4, "cake": 4.2, "toast": 1.5, "soup": 5.76}, f"~with_tax~ should be {{'tea': 2.4, 'cake': 4.2, 'toast': 1.5, 'soup': 5.76}}, but it's {with_tax}."
        ` },
        { label: "`cheap` filters with if", code: py`
          assert cheap == {"tea": 2.0, "toast": 1.25}, f"~cheap~ should be {{'tea': 2.0, 'toast': 1.25}}, but it's {cheap}."
        ` },
        { label: "`code_to_item` inverts the codes", code: py`
          assert code_to_item == {"T1": "tea", "C7": "cake", "T2": "toast", "S4": "soup"}, f"~code_to_item~ is {code_to_item}."
        ` },
        { label: "`first_letters` is a set", code: py`
          assert first_letters == {"t", "c", "s"}, f"~first_letters~ should be the set {{'t', 'c', 's'}}, but it's {first_letters!r}."
          assert __count__(__source__, "DictComp") >= 3 and __count__(__source__, "SetComp") >= 1, "Use three dictionary comprehensions and one set comprehension."
        ` },
      ],
    },

    {
      id: "any-all-sorted",
      title: "any(), all() and sorting by key",
      intro: `
        <p>Drop the square brackets from a comprehension and you get a <em>generator expression</em>, which produces values one at a time instead of building a whole list. They're ideal inside functions that consume a sequence: <code>sum(p * q for p, q in items)</code>.</p>
        <p><code>any()</code> is true if at least one value is truthy; <code>all()</code> is true only if every value is. Paired with a generator they read almost like English: <code>all(s &gt;= 50 for s in scores)</code>.</p>
        <p><code>sorted()</code>, <code>min()</code> and <code>max()</code> take a <code>key=</code> function, which is how you sort records by one field: <code>sorted(players, key=lambda p: p["score"], reverse=True)</code>.</p>`,
      example: py`
        scores = [72, 55, 90, 48]
        print(any(s > 85 for s in scores))     # True
        print(all(s >= 50 for s in scores))    # False

        basket = [("apple", 0.5, 6), ("melon", 2.0, 1)]
        print(sum(price * qty for _, price, qty in basket))   # 5.0

        people = [{"name": "Zoe", "age": 15}, {"name": "Amir", "age": 13}]
        print(sorted(people, key=lambda p: p["age"]))
        print(min(people, key=lambda p: p["name"])["name"])
      `,
      task: `
        <ul>
          <li><code>strong(password)</code> returns <code>True</code> if the password is at least 8 characters, has any digit and has any capital letter. Use <code>any()</code> with generator expressions (<code>c.isdigit()</code>, <code>c.isupper()</code>)</li>
          <li><code>all_passed</code>: whether every player's score is at least 50, using <code>all()</code></li>
          <li><code>total_points</code>: the sum of every score, using <code>sum()</code> with a generator expression</li>
          <li><code>ranked</code>: the player names, highest score first, using <code>sorted()</code> with a key</li>
        </ul>`,
      starter: py`
        players = [
            {"name": "Ivy", "score": 74},
            {"name": "Max", "score": 91},
            {"name": "Noor", "score": 58},
            {"name": "Oz", "score": 83},
        ]

      `,
      hint: [`<p><code>any()</code> and <code>all()</code> take a generator expression, like <code>any(... for c in password)</code>. <code>sorted()</code> takes <code>key=</code>: a function that says what each dictionary is ranked by.</p>`, `<p><code>any(c.isdigit() for c in password)</code>. <code>all(p["score"] &gt;= 50 for p in players)</code>. Sort the dictionaries first, then pull out names: <code>[p["name"] for p in sorted(players, key=lambda p: p["score"], reverse=True)]</code>.</p>`],
      solution: py`
        players = [
            {"name": "Ivy", "score": 74},
            {"name": "Max", "score": 91},
            {"name": "Noor", "score": 58},
            {"name": "Oz", "score": 83},
        ]


        def strong(password):
            return (len(password) >= 8
                    and any(c.isdigit() for c in password)
                    and any(c.isupper() for c in password))


        all_passed = all(p["score"] >= 50 for p in players)
        total_points = sum(p["score"] for p in players)
        ranked = [p["name"] for p in sorted(players, key=lambda p: p["score"], reverse=True)]

        print(strong("Tr0mbone"), all_passed, total_points, ranked)
      `,
      tests: [
        { label: "`strong` checks length, digits and capitals", code: py`
          for _pw, _w in [("Tr0mbone", True), ("trombone1", False), ("TROMBONE", False), ("T1short", False), ("Longer1Password", True)]:
              assert strong(_pw) is _w, f"strong({_pw!r}) should be {_w}."
          assert __calls__(__source__, "any"), "Use any() for the digit and capital checks."
        ` },
        { label: "`all_passed` and `total_points`", code: py`
          assert all_passed is True, f"~all_passed~ should be True. Yours is {all_passed!r}."
          assert total_points == 306, f"~total_points~ should be 306, but it's {total_points!r}."
          assert __calls__(__source__, "all") and __count__(__source__, "GeneratorExp") >= 3, "Use all() and sum() with generator expressions."
        ` },
        { label: "`ranked` is sorted by score", code: py`
          assert ranked == ["Max", "Oz", "Ivy", "Noor"], f"~ranked~ should be ['Max', 'Oz', 'Ivy', 'Noor'], but it's {ranked}."
        ` },
      ],
    },

    {
      id: "sensor-cleanup",
      kind: "puzzle",
      title: "Clean up the sensor data",
      intro: `
        <p>A weather station sends readings as messy strings like <code>"temp: 21.5"</code>. Some are broken (<code>"temp:ERR"</code>), some have stray spaces or capitals, and some aren't readings at all. Turn the mess into clean numbers and summarise them. Comprehensions make this short, but any approach that passes is fine.</p>`,
      starter: py`
        raw = ["temp: 21.5", "humid:40", "TEMP:23.0", "temp:ERR", "wind: 12.5 ",
               "humid: 38.5", "noise", "temp: 19.25", "wind:n/a", "Humid:41"]

      `,
      steps: [{
        title: "Clean and summarise",
        task: `
          <ul>
            <li><code>is_number(text)</code>: <code>True</code> if the text (once stripped) is a valid decimal number like <code>"12.5"</code> or <code>"40"</code>. Hint: remove one <code>"."</code> and check <code>.isdigit()</code></li>
            <li><code>clean(readings)</code>: returns a dictionary of sensor name (lowercase) → list of float values, in order, skipping anything without a <code>:</code> or with a bad number</li>
            <li><code>summary(cleaned)</code>: returns a dictionary of sensor → <code>(lowest, highest, average)</code>, with the average rounded to 2 places</li>
          </ul>`,
        hint: [`<p>Write and test the three functions one at a time, in order. Print what <code>clean()</code> returns for a few sample readings before you start on <code>summary</code>.</p>`, `<p>In <code>clean</code>, split each reading with <code>.split(":", 1)</code>, then strip and lowercase the name and strip the value. A dictionary-of-lists pattern collects the values. <code>summary</code> is a single dictionary comprehension over <code>cleaned.items()</code>.</p>`],
        tests: [
          { label: "`is_number` accepts decimals only", code: py`
            for _t, _w in [("12.5", True), ("40", True), (" 7 ", True), ("ERR", False), ("n/a", False), ("1.2.3", False), ("", False), ("-", False)]:
                assert is_number(_t) is _w, f"is_number({_t!r}) should be {_w}."
          ` },
          { label: "`clean` groups good readings", code: py`
            _c = clean(raw)
            _want = {"temp": [21.5, 23.0, 19.25], "humid": [40.0, 38.5, 41.0], "wind": [12.5]}
            assert _c == _want, f"clean(raw) should be {_want}, but returned {_c}."
            assert clean([]) == {} and clean(["junk", "x:y"]) == {}, "Nothing valid should give an empty dictionary."
          ` },
          { label: "`summary` gives min, max and average", code: py`
            _s = summary(clean(raw))
            _want = {"temp": (19.25, 23.0, 21.25), "humid": (38.5, 41.0, 39.83), "wind": (12.5, 12.5, 12.5)}
            assert _s == _want, f"summary should be {_want}, but returned {_s}."
          ` },
        ],
      }],
      solution: py`
        raw = ["temp: 21.5", "humid:40", "TEMP:23.0", "temp:ERR", "wind: 12.5 ",
               "humid: 38.5", "noise", "temp: 19.25", "wind:n/a", "Humid:41"]


        def is_number(text):
            return text.strip().replace(".", "", 1).isdigit()


        def clean(readings):
            result = {}
            pairs = [r.split(":", 1) for r in readings if ":" in r]
            for name, value in pairs:
                if is_number(value):
                    result.setdefault(name.strip().lower(), []).append(float(value))
            return result


        def summary(cleaned):
            return {name: (min(v), max(v), round(sum(v) / len(v), 2)) for name, v in cleaned.items()}


        print(summary(clean(raw)))
      `,
    },
  ],
  cards: [
    { id: "c-listcomp", q: "Rewrite as a list comprehension:", qCode: py`
        result = []
        for n in nums:
            if n > 0:
                result.append(n * 10)`, aCode: py`result = [n * 10 for n in nums if n > 0]`, a: "Expression first, then the `for`, then an optional `if` filter." },
    { id: "c-dictcomp", q: "Make a dictionary that maps each word in `words` to its length.", aCode: py`{w: len(w) for w in words}` },
    { id: "c-setcomp", q: "What's the difference between `[x % 3 for x in nums]` and `{x % 3 for x in nums}`?", a: "Square brackets build a list (duplicates kept, in order). Curly braces with a single expression build a set (no duplicates, no order)." },
    { id: "c-anyall", q: "What do `any()` and `all()` return for an empty list?", a: "`any([])` is `False` (nothing is true) and `all([])` is `True` (nothing is false)." },
    { id: "c-genexp", q: "Why write `sum(x * x for x in nums)` without square brackets?", a: "It's a generator expression: values are produced one at a time, without building a whole list first." },
    { id: "c-sortkey", q: "Sort a list of dictionaries `people` by their `\"age\"` key, oldest first.", aCode: py`sorted(people, key=lambda p: p["age"], reverse=True)` },
  ],
});
