// Chapter 7: Dictionaries and sets
chapter({
  id: "dicts",
  title: "Dictionaries and sets",
  blurb: "Looking things up by name, counting, grouping nested data, and working with unique values.",
  items: [
    {
      id: "dict-basics",
      title: "Dictionaries",
      intro: `
        <p>A dictionary stores pairs: each <em>key</em> maps to a <em>value</em>. Write them in curly braces, <code>{"gold": 30, "gems": 2}</code>, and look a value up by its key with square brackets: <code>bag["gold"]</code>. Keys are usually strings, and each key appears only once.</p>
        <p>Assigning to a key adds the pair if it's new and replaces the value if it isn't. <code>del d[key]</code> removes a pair. Looking up a missing key with <code>d[key]</code> raises a <code>KeyError</code>, so when a key might not exist, use <code>d.get(key, default)</code>, which hands back the default instead.</p>
        <p><code>in</code> checks whether a <em>key</em> exists, and <code>len()</code> counts the pairs.</p>`,
      example: py`
        capitals = {"France": "Paris", "Japan": "Tokyo"}

        capitals["Kenya"] = "Nairobi"           # add
        capitals["Japan"] = "Tokyo (東京)"       # replace
        print(capitals["France"])
        print(capitals.get("Peru", "unknown"))  # no KeyError

        del capitals["France"]
        print("France" in capitals, len(capitals))
        print(capitals)
      `,
      task: `
        <p>Here's a player's profile as a dictionary. Using dictionary operations (don't retype it):</p>
        <ul>
          <li>change <code>level</code> to 8</li>
          <li>add a <code>"guild"</code> key with the value <code>"Night Owls"</code></li>
          <li>remove the <code>"temp_token"</code> key with <code>del</code></li>
          <li>create <code>title</code> from the profile's <code>"title"</code> key, falling back to <code>"Novice"</code> because the key doesn't exist, using <code>.get()</code></li>
          <li>create <code>has_email</code> with <code>in</code></li>
        </ul>`,
      starter: py`
        profile = {"name": "Rin", "level": 7, "temp_token": "x91", "email": "rin@example.com"}

      `,
      hint: [`<p>Each bullet is one dictionary operation: assign to a key, <code>del</code> a key, <code>.get()</code> with a fallback, and <code>in</code> to test whether a key exists.</p>`, `<p><code>profile["level"] = 8</code>, <code>profile["guild"] = "Night Owls"</code>, <code>del profile["temp_token"]</code>, <code>profile.get("title", "Novice")</code> and <code>"email" in profile</code>.</p>`],
      solution: py`
        profile = {"name": "Rin", "level": 7, "temp_token": "x91", "email": "rin@example.com"}

        profile["level"] = 8
        profile["guild"] = "Night Owls"
        del profile["temp_token"]
        title = profile.get("title", "Novice")
        has_email = "email" in profile

        print(profile, title, has_email)
      `,
      tests: [
        { label: "The profile is updated", code: py`
          assert profile == {"name": "Rin", "level": 8, "email": "rin@example.com", "guild": "Night Owls"}, f"~profile~ should end up as name, level 8, email and guild. It's {profile}."
          assert __count__(__source__, "Delete") > 0, "Remove temp_token with del profile['temp_token']."
        ` },
        { label: "`title` uses .get() with a default", code: py`
          assert title == "Novice", f"~title~ should be 'Novice', but it's {title!r}."
          assert __calls__(__source__, "get"), "Use profile.get('title', 'Novice')."
        ` },
        { label: "`has_email` uses in", code: py`
          assert has_email is True, f"~has_email~ should be True, but it's {has_email!r}."
        ` },
      ],
    },

    {
      id: "dict-loops",
      title: "Looping and counting",
      intro: `
        <p>Looping over a dictionary gives you its keys. Usually you want both halves, so loop over <code>d.items()</code> and unpack each pair: <code>for name, score in scores.items():</code>. There's also <code>d.keys()</code> and <code>d.values()</code>.</p>
        <p>Dictionaries are perfect for counting. The pattern <code>counts[x] = counts.get(x, 0) + 1</code> adds one to x's count, starting from 0 the first time it's seen.</p>
        <p>Other useful methods: <code>.update(other)</code> merges in another dictionary, <code>.pop(key)</code> removes a key and returns its value, and <code>sorted(d)</code> gives the keys in order.</p>`,
      example: py`
        stock = {"apples": 4, "pears": 0, "plums": 9}

        for fruit, qty in stock.items():
            print(f"{fruit}: {qty}")

        print(sum(stock.values()))

        votes = {}
        for pick in ["red", "blue", "red", "green", "red"]:
            votes[pick] = votes.get(pick, 0) + 1
        print(votes)                 # {'red': 3, 'blue': 1, 'green': 1}

        winner = max(votes, key=votes.get)
        print(winner)
      `,
      task: `
        <p>Write three functions for an adventure game's inventory:</p>
        <ul>
          <li><code>add_item(inventory, item, qty=1)</code> adds <code>qty</code> to the item's count, creating it if it's new, and returns the same dictionary</li>
          <li><code>total_items(inventory)</code> returns the total of all the quantities</li>
          <li><code>count_words(text)</code> returns a dictionary of how often each word appears, ignoring capitals: <code>count_words("Go go GO")</code> is <code>{"go": 3}</code></li>
        </ul>`,
      starter: py`
        def add_item(inventory, item, qty=1):
            pass

      `,
      hint: [`<p>Counting needs "the current count, or 0 if this item isn't there yet". Which dictionary method gives you a fallback value?</p>`, `<p><code>inventory[item] = inventory.get(item, 0) + qty</code>. For <code>count_words</code>, loop over <code>text.lower().split()</code> and use the same trick on a new dictionary.</p>`],
      solution: py`
        def add_item(inventory, item, qty=1):
            inventory[item] = inventory.get(item, 0) + qty
            return inventory


        def total_items(inventory):
            total = 0
            for qty in inventory.values():
                total += qty
            return total


        def count_words(text):
            counts = {}
            for word in text.lower().split():
                counts[word] = counts.get(word, 0) + 1
            return counts


        bag = {"rope": 1}
        add_item(bag, "torch")
        add_item(bag, "rope", 2)
        print(bag, total_items(bag))
        print(count_words("the cat and the hat"))
      `,
      tests: [
        { label: "`add_item` adds and creates items", code: py`
          _inv = {"rope": 1}
          _back = add_item(_inv, "rope", 2)
          assert _inv == {"rope": 3}, f"add_item(inv, 'rope', 2) on {{'rope': 1}} should make rope 3. Got {_inv}."
          add_item(_inv, "torch")
          assert _inv == {"rope": 3, "torch": 1}, f"add_item(inv, 'torch') should add a torch with quantity 1. Got {_inv}."
          assert _back is _inv, "add_item should return the same dictionary it was given."
        ` },
        { label: "`total_items` adds up quantities", code: py`
          assert total_items({"gem": 2, "key": 5, "map": 1}) == 8, "total_items({'gem': 2, 'key': 5, 'map': 1}) should be 8."
          assert total_items({}) == 0, "total_items({}) should be 0."
        ` },
        { label: "`count_words` counts, ignoring capitals", code: py`
          _r = count_words("the cat and the hat")
          assert _r == {"the": 2, "cat": 1, "and": 1, "hat": 1}, f"count_words('the cat and the hat') returned {_r}."
          assert count_words("Go go GO") == {"go": 3}, "count_words('Go go GO') should be {'go': 3}."
          assert count_words("") == {}, "count_words('') should be an empty dictionary."
        ` },
      ],
    },

    {
      id: "nested-data",
      title: "Nested data",
      intro: `
        <p>Real data is rarely flat. A list of dictionaries is the classic shape for records, one dictionary per thing: <code>[{"name": "Ana", "scores": [80, 92]}, ...]</code>. A dictionary of lists groups things: <code>{"red": ["Ana", "Cai"], "blue": ["Ben"]}</code>.</p>
        <p>To reach inside, chain the lookups: <code>students[0]["scores"][1]</code> means "the first student, their scores, the second one". Read it left to right, one step at a time.</p>
        <p>To build a dictionary of lists, check whether the key exists yet; if not, start it with an empty list, then append.</p>`,
      example: py`
        pets = [
            {"name": "Biscuit", "kind": "dog", "age": 3},
            {"name": "Mochi", "kind": "cat", "age": 5},
            {"name": "Pip", "kind": "dog", "age": 1},
        ]

        print(pets[1]["name"])            # Mochi

        by_kind = {}
        for pet in pets:
            kind = pet["kind"]
            if kind not in by_kind:
                by_kind[kind] = []
            by_kind[kind].append(pet["name"])
        print(by_kind)                    # {'dog': ['Biscuit', 'Pip'], 'cat': ['Mochi']}
      `,
      task: `
        <p>Each student has a name, a house and a list of scores. Write:</p>
        <ul>
          <li><code>average_of(student)</code>: the student's mean score, rounded to 1 place</li>
          <li><code>best_student(students)</code>: the <em>name</em> of the student with the highest average</li>
          <li><code>by_house(students)</code>: a dictionary of house → list of names, in the original order</li>
        </ul>`,
      starter: py`
        students = [
            {"name": "Ana", "house": "Oak", "scores": [80, 92, 77]},
            {"name": "Ben", "house": "Ash", "scores": [68, 74, 90]},
            {"name": "Cai", "house": "Oak", "scores": [95, 88, 91]},
            {"name": "Dee", "house": "Elm", "scores": [70, 65, 82]},
        ]

      `,
      hint: [`<p>Each student is a dictionary, so <code>student["scores"]</code> is a list. Get <code>average_of</code> working for one student first, then reuse it in the other two functions.</p>`, `<p><code>round(sum(student["scores"]) / len(student["scores"]), 1)</code>. For the best, <code>max(students, key=average_of)</code> gives the whole dictionary, so take its <code>["name"]</code>.</p>`],
      solution: py`
        students = [
            {"name": "Ana", "house": "Oak", "scores": [80, 92, 77]},
            {"name": "Ben", "house": "Ash", "scores": [68, 74, 90]},
            {"name": "Cai", "house": "Oak", "scores": [95, 88, 91]},
            {"name": "Dee", "house": "Elm", "scores": [70, 65, 82]},
        ]


        def average_of(student):
            scores = student["scores"]
            return round(sum(scores) / len(scores), 1)


        def best_student(students):
            return max(students, key=average_of)["name"]


        def by_house(students):
            houses = {}
            for s in students:
                if s["house"] not in houses:
                    houses[s["house"]] = []
                houses[s["house"]].append(s["name"])
            return houses


        print(average_of(students[0]), best_student(students), by_house(students))
      `,
      tests: [
        { label: "`average_of` works on one student", code: py`
          assert average_of(students[0]) == 83.0, f"Ana's average should be 83.0, but average_of gave {average_of(students[0])!r}."
          assert average_of({"name": "X", "house": "Y", "scores": [1, 2]}) == 1.5, "The average of [1, 2] should be 1.5."
        ` },
        { label: "`best_student` returns a name", code: py`
          assert best_student(students) == "Cai", f"best_student should return 'Cai', but returned {best_student(students)!r}."
          assert best_student(students[:2]) == "Ana", "Among just Ana and Ben, the best is Ana."
        ` },
        { label: "`by_house` groups names", code: py`
          _r = by_house(students)
          assert _r == {"Oak": ["Ana", "Cai"], "Ash": ["Ben"], "Elm": ["Dee"]}, f"by_house should return {{'Oak': ['Ana', 'Cai'], 'Ash': ['Ben'], 'Elm': ['Dee']}}, but returned {_r}."
          assert by_house([]) == {}, "by_house([]) should be an empty dictionary."
        ` },
      ],
    },

    {
      id: "sets",
      title: "Sets",
      intro: `
        <p>A set is an unordered collection with no duplicates. Write one with curly braces, <code>{"a", "b"}</code>, or turn any list into a set with <code>set(items)</code>, which removes repeats. (An empty set must be <code>set()</code>, because <code>{}</code> is an empty dictionary.)</p>
        <p>Checking <code>x in my_set</code> is very fast, even for huge sets. Sets also do maths-style operations: <code>a | b</code> is everything in either (union), <code>a &amp; b</code> is what's in both (intersection), <code>a - b</code> is what's in <code>a</code> but not <code>b</code>, and <code>a ^ b</code> is what's in exactly one.</p>
        <p>Sets have no order, so you can't index them. Use <code>sorted(my_set)</code> when you need a predictable list.</p>`,
      example: py`
        visits = ["Rome", "Oslo", "Rome", "Lima", "Oslo"]
        places = set(visits)
        print(len(visits), len(places))      # 5 3

        ana = {"chess", "tennis", "piano"}
        ben = {"tennis", "drums", "chess"}
        print(sorted(ana & ben))             # in both
        print(sorted(ana | ben))             # in either
        print(sorted(ana - ben))             # only Ana's
        print(sorted(ana ^ ben))             # in exactly one

        places.add("Kyiv")
        print("Kyiv" in places)
      `,
      task: `
        <p>Two friends listed the games they own. Create:</p>
        <ul>
          <li><code>both</code>: games they both own, as a sorted list</li>
          <li><code>either</code>: every game either owns, as a sorted list</li>
          <li><code>only_ana</code>: games only Ana owns, as a sorted list</li>
          <li><code>has_duplicates(items)</code>: a function returning <code>True</code> if a list contains any repeated value, by comparing its length with the length of its set</li>
        </ul>`,
      starter: py`
        ana_games = ["Tetra", "Skyward", "Pixel Farm", "Tetra", "Moonbase"]
        ben_games = ["Moonbase", "Kart Rush", "Skyward"]

      `,
      hint: [`<p>Turn each list into a set first. Sets have operators for "in both", "in either" and "in one but not the other". A set drops duplicates, so comparing sizes tells you if there were any.</p>`, `<p>Turn both into sets first: <code>a = set(ana_games)</code>. Then <code>sorted(a &amp; b)</code>, <code>sorted(a | b)</code> and <code>sorted(a - b)</code>. For duplicates: <code>return len(items) != len(set(items))</code>.</p>`],
      solution: py`
        ana_games = ["Tetra", "Skyward", "Pixel Farm", "Tetra", "Moonbase"]
        ben_games = ["Moonbase", "Kart Rush", "Skyward"]

        a = set(ana_games)
        b = set(ben_games)

        both = sorted(a & b)
        either = sorted(a | b)
        only_ana = sorted(a - b)


        def has_duplicates(items):
            return len(items) != len(set(items))


        print(both, either, only_ana, has_duplicates(ana_games))
      `,
      tests: [
        { label: "`both`, `either` and `only_ana` are sorted lists", code: py`
          assert both == ["Moonbase", "Skyward"], f"~both~ should be ['Moonbase', 'Skyward'], but it's {both!r}."
          assert either == ["Kart Rush", "Moonbase", "Pixel Farm", "Skyward", "Tetra"], f"~either~ should list all five games, sorted. It's {either!r}."
          assert only_ana == ["Pixel Farm", "Tetra"], f"~only_ana~ should be ['Pixel Farm', 'Tetra'], but it's {only_ana!r}."
        ` },
        { label: "Uses set operations", code: py`
          assert __calls__(__source__, "set"), "Turn the lists into sets with set()."
          assert __count__(__source__, "BitAnd", "BitOr", "Sub") >= 3 or __calls__(__source__, "intersection"), "Use &, | and - on the sets."
        ` },
        { label: "`has_duplicates` spots repeats", code: py`
          assert has_duplicates([1, 2, 2]) is True and has_duplicates([1, 2, 3]) is False and has_duplicates([]) is False, "has_duplicates([1, 2, 2]) should be True and has_duplicates([1, 2, 3]) False."
        ` },
      ],
    },

    {
      id: "gradebook",
      kind: "project",
      title: "Gradebook",
      intro: `
        <p>A teacher wants a simple gradebook: record scores for each student, work out averages, find the top student, and print a report with letter grades. The gradebook is a dictionary of student name → list of scores.</p>`,
      starter: py`
        book = {}

        # Step 1: add_grade

      `,
      steps: [
        {
          title: "Record grades",
          task: `<p>Write <code>add_grade(book, name, score)</code> that appends the score to that student's list, creating the list for a new student.</p>`,
          hint: `<p>Check <code>if name not in book:</code> and start an empty list, then append. Or use <code>book.setdefault(name, []).append(score)</code>.</p>`,
          tests: [
            { label: "Adds scores to the right student", code: py`
              _b = {}
              add_grade(_b, "Ana", 80)
              add_grade(_b, "Ben", 70)
              add_grade(_b, "Ana", 95)
              assert _b == {"Ana": [80, 95], "Ben": [70]}, f"After adding Ana 80, Ben 70 and Ana 95, the book should be {{'Ana': [80, 95], 'Ben': [70]}}. Got {_b}."
            ` },
          ],
        },
        {
          title: "Averages",
          task: `<p>Write <code>averages(book)</code> returning a new dictionary of name → average, rounded to 1 place.</p>`,
          hint: `<p>Loop over <code>book.items()</code> and fill a new dictionary.</p>`,
          tests: [
            { label: "Returns each student's average", code: py`
              _r = averages({"Ana": [80, 95], "Ben": [70], "Cai": [61, 62, 64]})
              assert _r == {"Ana": 87.5, "Ben": 70.0, "Cai": 62.3}, f"averages should return {{'Ana': 87.5, 'Ben': 70.0, 'Cai': 62.3}}. Got {_r}."
            ` },
          ],
        },
        {
          title: "Top of the class",
          task: `<p>Write <code>top_student(book)</code> returning the name with the highest average, or <code>None</code> for an empty book.</p>`,
          hint: `<p>Get the averages, then <code>max(avgs, key=avgs.get)</code>.</p>`,
          tests: [
            { label: "Finds the top student", code: py`
              assert top_student({"Ana": [80, 95], "Ben": [99], "Cai": [50]}) == "Ben", "With averages 87.5, 99 and 50, the top student is Ben."
              assert top_student({}) is None, "top_student({}) should return None."
            ` },
          ],
        },
        {
          title: "Report card",
          task: `<p>Write <code>report(book)</code> returning a list of lines like <code>"Ana: 87.5 (B)"</code>, sorted by name. Letters: 90 and up is A, 80 and up is B, 70 and up is C, 60 and up is D, anything lower is F. Then fill <code>book</code> with a few grades using <code>add_grade</code> and print the report.</p>`,
          hint: `<p>A small helper <code>letter(avg)</code> with <code>if</code> / <code>elif</code> keeps <code>report</code> tidy. Loop over <code>sorted(avgs)</code> to get names in order.</p>`,
          tests: [
            { label: "Builds a sorted report with letters", code: py`
              _r = report({"Cai": [61, 62, 64], "Ana": [80, 95], "Ben": [90], "Dee": [59], "Eve": [70, 75]})
              _want = ["Ana: 87.5 (B)", "Ben: 90.0 (A)", "Cai: 62.3 (D)", "Dee: 59.0 (F)", "Eve: 72.5 (C)"]
              assert _r == _want, f"report should return {_want}. Got {_r}."
            ` },
            { label: "Prints a report", code: py`
              assert __calls__(__source__, "add_grade") and "(" in __output__, "Add some grades with add_grade() and print the report lines."
            ` },
          ],
        },
      ],
      solution: py`
        book = {}


        def add_grade(book, name, score):
            if name not in book:
                book[name] = []
            book[name].append(score)


        def averages(book):
            result = {}
            for name, scores in book.items():
                result[name] = round(sum(scores) / len(scores), 1)
            return result


        def top_student(book):
            if not book:
                return None
            avgs = averages(book)
            return max(avgs, key=avgs.get)


        def letter(avg):
            if avg >= 90:
                return "A"
            elif avg >= 80:
                return "B"
            elif avg >= 70:
                return "C"
            elif avg >= 60:
                return "D"
            return "F"


        def report(book):
            avgs = averages(book)
            return [f"{name}: {avgs[name]} ({letter(avgs[name])})" for name in sorted(avgs)]


        add_grade(book, "Ana", 80)
        add_grade(book, "Ana", 95)
        add_grade(book, "Ben", 72)
        for line in report(book):
            print(line)
      `,
    },
  ],
  cards: [
    { id: "c-get", q: "What's the difference between `d[\"k\"]` and `d.get(\"k\", 0)`?", a: "`d[\"k\"]` raises a `KeyError` if the key is missing. `d.get(\"k\", 0)` returns `0` instead." },
    { id: "c-dictin", q: "What does this print?", qCode: py`
        ages = {"Ana": 15, "Leo": 16}
        print(15 in ages, "Ana" in ages)`, a: "`False True`. `in` on a dictionary checks the keys, not the values." },
    { id: "c-items", q: "How do you loop through a dictionary's keys and values together?", aCode: py`
        for key, value in scores.items():
            print(key, value)`, a: "`.items()` gives each pair; `.keys()` and `.values()` give one side." },
    { id: "c-count", q: "Write the one-line pattern that counts how often `word` appears, using a dictionary `counts`.", aCode: py`counts[word] = counts.get(word, 0) + 1` },
    { id: "c-emptyset", q: "How do you make an empty set?", aCode: py`items = set()`, a: "Not `{}`: empty curly braces make an empty dictionary." },
    { id: "c-setops", q: "For sets `a` and `b`, what do `a & b`, `a | b` and `a - b` give?", a: "`a & b`: in both. `a | b`: in either. `a - b`: in `a` but not `b`." },
  ],
});
