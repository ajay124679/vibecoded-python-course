// Chapter 14: Modern Python
chapter({
  id: "modern",
  title: "Modern Python",
  blurb: "Type hints, dataclasses, iterators, regular expressions and testing, then a final multi-file project.",
  items: [
    {
      id: "type-hints",
      title: "Type hints",
      intro: `
        <p>Type hints label what a function expects and returns: <code>def greet(name: str, times: int = 1) -> str:</code>. Python itself ignores them when running your code, but editors and checking tools such as mypy use them to catch mistakes before you run anything, and they make code much easier to read.</p>
        <p>Collections say what they hold: <code>list[int]</code>, <code>dict[str, float]</code>, <code>tuple[int, int]</code>. When something might be missing, write <code>int | None</code>. Variables can be hinted too: <code>scores: list[int] = []</code>.</p>
        <p>The hints are stored on the function, in <code>func.__annotations__</code>.</p>`,
      example: py`
        def describe(name: str, age: int) -> str:
            return f"{name} is {age}"

        def lookup(ages: dict[str, int], name: str) -> int | None:
            return ages.get(name)

        print(describe("Ana", 15))
        print(lookup({"Ana": 15}, "Ben"))
        print(describe.__annotations__)

        print(describe("Ana", "fifteen"))   # runs anyway: hints aren't enforced
      `,
      task: `
        <p>Write these with full type hints on every parameter and return value:</p>
        <ul>
          <li><code>average(nums: list[float]) -> float</code>, returning 0.0 for an empty list</li>
          <li><code>greet(name: str, times: int = 1) -> str</code>, returning <code>"Hi Ana!"</code> repeated <code>times</code> times with spaces between</li>
          <li><code>find_index(items: list[str], target: str) -> int | None</code>, returning the position of <code>target</code>, or <code>None</code> if it isn't there</li>
        </ul>`,
      starter: py`
        def average(nums):
            return sum(nums) / len(nums)

      `,
      hint: [`<p>Hints go after each parameter (<code>nums: list[float]</code>) and after the closing bracket (<code>-&gt; float</code>). They don't change how the code runs, so get each function working first, then make sure every parameter and return has a hint.</p>`, `<p>For <code>greet</code>: <code>" ".join([f"Hi {name}!"] * times)</code>. For <code>find_index</code>, check <code>if target in items</code> before using <code>items.index(target)</code>.</p>`],
      solution: py`
        def average(nums: list[float]) -> float:
            if not nums:
                return 0.0
            return sum(nums) / len(nums)


        def greet(name: str, times: int = 1) -> str:
            return " ".join([f"Hi {name}!"] * times)


        def find_index(items: list[str], target: str) -> int | None:
            if target in items:
                return items.index(target)
            return None


        print(average([2, 4]), greet("Ana", 2), find_index(["a", "b"], "b"), find_index([], "z"))
      `,
      tests: [
        { label: "Everything is type-hinted", code: py`
          for _f, _params in [(average, ["nums"]), (greet, ["name", "times"]), (find_index, ["items", "target"])]:
              _a = getattr(_f, "__annotations__", {})
              for _p in _params + ["return"]:
                  assert _p in _a, f"Add a type hint for {'the return value' if _p == 'return' else _p} in {_f.__name__}."
          assert average.__annotations__["nums"] == list[float] and greet.__annotations__["return"] is str, "Use list[float] for nums and -> str for greet."
          assert "None" in str(find_index.__annotations__["return"]), "find_index can return None, so its return hint should be int | None."
        ` },
        { label: "The functions work", code: py`
          assert average([2, 4]) == 3 and average([]) == 0.0, "average([2, 4]) should be 3.0 and average([]) 0.0."
          assert greet("Ana") == "Hi Ana!" and greet("Bo", 3) == "Hi Bo! Hi Bo! Hi Bo!", f"greet('Bo', 3) should be 'Hi Bo! Hi Bo! Hi Bo!'. Got {greet('Bo', 3)!r}."
          assert find_index(["x", "y"], "y") == 1 and find_index(["x"], "z") is None, "find_index(['x', 'y'], 'y') should be 1, and None when missing."
        ` },
      ],
    },

    {
      id: "dataclasses",
      title: "Dataclasses",
      intro: `
        <p>Many classes are mostly bags of data, and writing <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for them is repetitive. The <code>@dataclass</code> decorator writes those for you from a list of type-hinted fields.</p>
        <p>Fields can have defaults, and fields with defaults must come after ones without. For a mutable default like a list, use <code>field(default_factory=list)</code>, so each object gets its own fresh list. You can still add ordinary methods.</p>`,
      example: py`
        from dataclasses import dataclass, field

        @dataclass
        class Track:
            title: str
            seconds: int
            liked: bool = False

            def minutes(self) -> str:
                return f"{self.seconds // 60}:{self.seconds % 60:02}"

        @dataclass
        class Album:
            name: str
            tracks: list[Track] = field(default_factory=list)

        t = Track("Skyline", 215)
        print(t)                              # automatic repr
        print(t == Track("Skyline", 215))     # automatic ==
        a = Album("Night Drive")
        a.tracks.append(t)
        print(a.tracks[0].minutes())
      `,
      task: `
        <ul>
          <li>a dataclass <code>Book</code> with <code>title: str</code>, <code>author: str</code>, <code>pages: int</code> and <code>read: bool = False</code></li>
          <li>a dataclass <code>Shelf</code> with <code>owner: str</code> and <code>books: list[Book]</code> defaulting to a new empty list via <code>field(default_factory=list)</code></li>
          <li><code>Shelf</code> methods: <code>add(book)</code>, <code>unread()</code> returning the titles of unread books, and <code>total_pages()</code></li>
        </ul>`,
      starter: py`
        from dataclasses import dataclass, field

      `,
      hint: [`<p>With <code>@dataclass</code>, you list the fields and their types in the class body, and Python writes <code>__init__</code> for you. A list default needs <code>field(default_factory=list)</code>.</p>`, `<p>Fields are just hinted names in the class body: <code>title: str</code>. The shelf's list: <code>books: list[Book] = field(default_factory=list)</code>. Methods work the same as in any class.</p>`],
      solution: py`
        from dataclasses import dataclass, field


        @dataclass
        class Book:
            title: str
            author: str
            pages: int
            read: bool = False


        @dataclass
        class Shelf:
            owner: str
            books: list[Book] = field(default_factory=list)

            def add(self, book: Book) -> None:
                self.books.append(book)

            def unread(self) -> list[str]:
                return [b.title for b in self.books if not b.read]

            def total_pages(self) -> int:
                return sum(b.pages for b in self.books)


        shelf = Shelf("Ana")
        shelf.add(Book("Dune", "Frank Herbert", 412))
        shelf.add(Book("Matilda", "Roald Dahl", 240, read=True))
        print(shelf.unread(), shelf.total_pages())
      `,
      tests: [
        { label: "`Book` is a dataclass", code: py`
          from dataclasses import is_dataclass as _isdc
          assert _isdc(Book), "Decorate Book with @dataclass."
          _b = Book("Dune", "Frank Herbert", 412)
          assert _b.read is False and _b == Book("Dune", "Frank Herbert", 412), "Book should have read=False by default, and == should compare fields."
          assert "Dune" in repr(_b), "A dataclass gives Book a readable repr automatically."
        ` },
        { label: "Each `Shelf` gets its own list", code: py`
          from dataclasses import is_dataclass as _isdc
          assert _isdc(Shelf), "Decorate Shelf with @dataclass."
          _a, _b = Shelf("Ana"), Shelf("Ben")
          _a.add(Book("X", "Y", 10))
          assert _b.books == [], "Adding to one shelf changed another. Use field(default_factory=list)."
        ` },
        { label: "`unread` and `total_pages`", code: py`
          _s = Shelf("Cai")
          _s.add(Book("Dune", "Frank Herbert", 412))
          _s.add(Book("Matilda", "Roald Dahl", 240, read=True))
          _s.add(Book("Holes", "Louis Sachar", 233))
          assert _s.unread() == ["Dune", "Holes"], f"unread() should be ['Dune', 'Holes']. Got {_s.unread()}."
          assert _s.total_pages() == 885, f"total_pages() should be 885. Got {_s.total_pages()!r}."
        ` },
      ],
    },

    {
      id: "iterators",
      title: "Iterators",
      intro: `
        <p>A <code>for</code> loop works on anything <em>iterable</em>. Under the hood it calls <code>iter(thing)</code> to get an <em>iterator</em>, then calls <code>next()</code> on it again and again until it raises <code>StopIteration</code>. You can do that by hand too.</p>
        <p>Your own classes can join in. Give a class an <code>__iter__</code> method that returns an iterator (often just <code>self</code>) and a <code>__next__</code> method that returns the next value or raises <code>StopIteration</code> when finished. (A generator function is usually the shorter way to get the same result.)</p>`,
      example: py`
        letters = iter(["a", "b", "c"])
        print(next(letters))          # a
        print(next(letters))          # b
        print(list(letters))          # ['c']: whatever's left

        class Squares:
            def __init__(self, limit):
                self.n = 0
                self.limit = limit

            def __iter__(self):
                return self

            def __next__(self):
                if self.n >= self.limit:
                    raise StopIteration
                self.n += 1
                return self.n ** 2

        print(list(Squares(4)))       # [1, 4, 9, 16]
      `,
      task: `
        <ul>
          <li>using <code>iter()</code> and <code>next()</code> on <code>queue</code>, set <code>first</code> and <code>second</code> to its first two items and <code>rest</code> to a list of the remaining ones</li>
          <li>write a class <code>Countdown(start)</code> that can be looped over, giving <code>start</code>, <code>start - 1</code>, … down to 1</li>
          <li>write a class <code>Cycle(items, times)</code> that loops through <code>items</code> over and over, <code>times</code> rounds in total: <code>list(Cycle("ab", 3))</code> is <code>["a", "b", "a", "b", "a", "b"]</code></li>
        </ul>`,
      starter: py`
        queue = ["Ana", "Ben", "Cai", "Dee"]

        it = iter(queue)

      `,
      hint: [`<p>A class can be looped over when <code>__iter__</code> returns an object with a <code>__next__</code> method. <code>__next__</code> returns the next value, or raises <code>StopIteration</code> when there's nothing left.</p>`, `<p>Countdown: store <code>self.current = start</code>; <code>__next__</code> raises <code>StopIteration</code> when it reaches 0, otherwise returns the current value and subtracts 1. For <code>Cycle</code>, keep a position counter and use <code>pos % len(items)</code> to pick each item, stopping once <code>pos</code> reaches <code>len(items) * times</code>.</p>`],
      solution: py`
        queue = ["Ana", "Ben", "Cai", "Dee"]

        it = iter(queue)
        first = next(it)
        second = next(it)
        rest = list(it)


        class Countdown:
            def __init__(self, start):
                self.current = start

            def __iter__(self):
                return self

            def __next__(self):
                if self.current <= 0:
                    raise StopIteration
                value = self.current
                self.current -= 1
                return value


        class Cycle:
            def __init__(self, items, times):
                self.items = list(items)
                self.total = len(self.items) * times
                self.pos = 0

            def __iter__(self):
                return self

            def __next__(self):
                if self.pos >= self.total:
                    raise StopIteration
                value = self.items[self.pos % len(self.items)]
                self.pos += 1
                return value


        print(first, second, rest, list(Countdown(3)), list(Cycle("ab", 3)))
      `,
      tests: [
        { label: "`first`, `second` and `rest` use next()", code: py`
          assert (first, second, rest) == ("Ana", "Ben", ["Cai", "Dee"]), f"Expected 'Ana', 'Ben' and ['Cai', 'Dee']. Got {first!r}, {second!r}, {rest!r}."
          assert __calls__(__source__, "next"), "Use next(it)."
        ` },
        { label: "`Countdown` is iterable", code: py`
          assert hasattr(Countdown, "__next__") and hasattr(Countdown, "__iter__"), "Give Countdown __iter__ and __next__ methods."
          assert list(Countdown(3)) == [3, 2, 1] and list(Countdown(0)) == [], f"list(Countdown(3)) should be [3, 2, 1]. Got {list(Countdown(3))}."
          _total = 0
          for _n in Countdown(4):
              _total += _n
          assert _total == 10, "A for loop over Countdown(4) should see 4, 3, 2, 1."
        ` },
        { label: "`Cycle` repeats its items", code: py`
          assert list(Cycle("ab", 3)) == ["a", "b", "a", "b", "a", "b"], f"list(Cycle('ab', 3)) should be a, b three times. Got {list(Cycle('ab', 3))}."
          assert list(Cycle([1, 2, 3], 1)) == [1, 2, 3] and list(Cycle([1], 0)) == [], "Cycle([1, 2, 3], 1) should give 1, 2, 3 once."
        ` },
      ],
    },

    {
      id: "regex",
      title: "Regular expressions",
      intro: `
        <p>Regular expressions ("regex") are a mini-language for describing text patterns, used through the <code>re</code> module. Write patterns as raw strings, <code>r"..."</code>, so backslashes stay as they are.</p>
        <ul>
          <li><code>\\d</code> is a digit, <code>\\w</code> a letter, digit or underscore, <code>\\s</code> whitespace, and <code>.</code> any character</li>
          <li><code>+</code> means one or more, <code>*</code> zero or more, <code>?</code> optional, and <code>{4}</code> exactly four</li>
          <li><code>[a-z]</code> is any character in a range, and round brackets <code>( )</code> capture part of a match</li>
        </ul>
        <p>Main functions: <code>re.findall(p, text)</code> lists every match, <code>re.search(p, text)</code> finds the first (or <code>None</code>), <code>re.fullmatch(p, text)</code> checks the whole string fits, and <code>re.sub(p, new, text)</code> replaces matches.</p>`,
      example: py`
        import re

        text = "Order 66 shipped on 2027-04-12, order 7 on 2027-05-01."
        print(re.findall(r"\d+", text))                  # every number
        print(re.findall(r"\d{4}-\d{2}-\d{2}", text))    # dates

        m = re.search(r"(\d{4})-(\d{2})", text)
        print(m.group(1), m.group(2))                   # captured parts

        print(bool(re.fullmatch(r"[A-Z]{2}\d{3}", "AB123")))
        print(re.sub(r"\s+", " ", "too    many   spaces"))
      `,
      task: `
        <ul>
          <li><code>hashtags(text)</code>: a list of every hashtag, like <code>["#python", "#code_club"]</code> (a <code>#</code> followed by word characters)</li>
          <li><code>valid_username(name)</code>: <code>True</code> if the whole name is 3 to 16 characters, starts with a lowercase letter, and contains only lowercase letters, digits and underscores</li>
          <li><code>hide_digits(text)</code>: the text with every digit replaced by <code>*</code></li>
          <li><code>parse_time(text)</code>: for text like <code>"14:05"</code>, the tuple <code>(14, 5)</code> as ints, or <code>None</code> if the text isn't exactly two digits, a colon and two digits</li>
        </ul>`,
      starter: py`
        import re

      `,
      hint: [`<p><code>\\d</code> matches a digit, <code>\\w</code> a letter, digit or underscore, and <code>+</code> means one or more. <code>findall</code> finds every match, <code>fullmatch</code> tests the whole string and <code>sub</code> replaces matches.</p>`, `<p>Patterns: <code>r"#\\w+"</code>, <code>r"[a-z][a-z0-9_]{2,15}"</code> with <code>re.fullmatch</code>, <code>r"\\d"</code> with <code>re.sub</code>, and <code>r"(\\d{2}):(\\d{2})"</code> with <code>re.fullmatch</code>, then <code>int(m.group(1))</code>.</p>`],
      solution: py`
        import re


        def hashtags(text):
            return re.findall(r"#\w+", text)


        def valid_username(name):
            return re.fullmatch(r"[a-z][a-z0-9_]{2,15}", name) is not None


        def hide_digits(text):
            return re.sub(r"\d", "*", text)


        def parse_time(text):
            m = re.fullmatch(r"(\d{2}):(\d{2})", text)
            if m is None:
                return None
            return int(m.group(1)), int(m.group(2))


        print(hashtags("Loving #python at #code_club!"), valid_username("ada_99"))
        print(hide_digits("Call 0123 456"), parse_time("14:05"))
      `,
      tests: [
        { label: "`hashtags` finds every tag", code: py`
          assert hashtags("Loving #python at #code_club! #2027") == ["#python", "#code_club", "#2027"], f"Got {hashtags('Loving #python at #code_club! #2027')}."
          assert hashtags("no tags here") == [], "Text with no hashtags should give []."
        ` },
        { label: "`valid_username` checks the whole name", code: py`
          for _n, _w in [("ada_99", True), ("abc", True), ("ab", False), ("9lives", False), ("Ada", False), ("way_too_long_username", False), ("has space", False), ("a" * 16, True)]:
              assert valid_username(_n) is _w, f"valid_username({_n!r}) should be {_w}."
        ` },
        { label: "`hide_digits` and `parse_time`", code: py`
          assert hide_digits("PIN 4821, room 7") == "PIN ****, room *", f"Got {hide_digits('PIN 4821, room 7')!r}."
          assert parse_time("14:05") == (14, 5) and parse_time("09:30") == (9, 30), f"parse_time('14:05') should be (14, 5). Got {parse_time('14:05')!r}."
          for _bad in ["1:05", "14:5", "14-05", "14:05pm", ""]:
              assert parse_time(_bad) is None, f"parse_time({_bad!r}) should be None."
          assert __calls__(__source__, "findall") and __calls__(__source__, "sub"), "Use the re module's functions."
        ` },
      ],
    },

    {
      id: "testing",
      title: "Testing your code",
      intro: `
        <p>Professional programmers write code that checks their code. The simplest tool is <code>assert</code>: <code>assert condition, "message"</code> does nothing when the condition is true and raises an <code>AssertionError</code> with the message when it's false.</p>
        <p>A test function calls the real function with chosen inputs and asserts the answers. Good tests cover the normal cases, the edges (zero, empty, the boundaries in your rules) and the tricky cases. Tools like <code>pytest</code> find and run every function whose name starts with <code>test_</code>.</p>
        <p>A test is only useful if it <em>fails</em> when the code is wrong. That's exactly what the checker will measure here: it will swap in broken versions of your function and see whether your test catches them.</p>`,
      example: py`
        def shipping_cost(weight):
            if weight <= 1:
                return 3
            return 3 + (weight - 1) * 2


        def test_shipping_cost():
            assert shipping_cost(0.5) == 3, "light parcels cost 3"
            assert shipping_cost(1) == 3, "exactly 1 kg is still 3"
            assert shipping_cost(3) == 7, "each extra kg adds 2"


        test_shipping_cost()
        print("All tests passed")
      `,
      task: `
        <p>A year is a leap year if it's divisible by 4, <em>except</em> years divisible by 100, which aren't, <em>except</em> years divisible by 400, which are. So 2024 and 2000 are leap years but 1900 and 2027 aren't.</p>
        <ul>
          <li>write <code>is_leap(year)</code></li>
          <li>write <code>test_is_leap()</code>, using <code>assert</code> statements that would catch any mistake in those three rules</li>
          <li>call <code>test_is_leap()</code> at the bottom and print <code>All tests passed</code></li>
        </ul>`,
      starter: py`
        def is_leap(year):
            return year % 4 == 0


        def test_is_leap():
            assert is_leap(2024)


        test_is_leap()
        print("All tests passed")
      `,
      hint: [`<p>Get <code>is_leap</code> right before writing the test. Then pick one year for each rule in the task, and assert the answer you expect for it.</p>`, `<p>One way: <code>return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)</code>. Your test needs at least one year for each rule: a normal leap year (2024), a non-leap year (2027), a century that isn't a leap year (1900) and one that is (2000). Assert the right answer for each, using <code>not</code> for the false ones.</p>`],
      solution: py`
        def is_leap(year):
            return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)


        def test_is_leap():
            assert is_leap(2024), "divisible by 4"
            assert not is_leap(2027), "not divisible by 4"
            assert not is_leap(1900), "centuries aren't leap years"
            assert is_leap(2000), "unless divisible by 400"


        test_is_leap()
        print("All tests passed")
      `,
      tests: [
        { label: "`is_leap` follows all three rules", code: py`
          for _y, _w in [(2024, True), (2027, False), (1900, False), (2000, True), (2100, False), (2400, True)]:
              assert is_leap(_y) is _w, f"is_leap({_y}) should be {_w}."
        ` },
        { label: "Your test passes on your correct code", code: py`
          test_is_leap()
          assert "All tests passed" in __output__, "Call test_is_leap() and then print 'All tests passed'."
        ` },
        { label: "Your test catches broken versions", code: py`
          _real = is_leap
          _broken = {
              "ignores the century rule": lambda y: y % 4 == 0,
              "forgets the 400 rule": lambda y: y % 4 == 0 and y % 100 != 0,
              "says every year is a leap year": lambda y: True,
              "says no year is a leap year": lambda y: False,
          }
          try:
              for _why, _fake in _broken.items():
                  globals()["is_leap"] = _fake
                  try:
                      test_is_leap()
                  except AssertionError:
                      continue
                  raise AssertionError(f"Your test passed a broken is_leap that {_why}. Add an assert that would catch it.")
          finally:
              globals()["is_leap"] = _real
        ` },
      ],
    },

    {
      id: "text-adventure",
      kind: "project",
      title: "Final project: text adventure",
      intro: `
        <p>The capstone: a small text adventure split across three files. <code>rooms.py</code> describes the world with a dataclass, <code>game.py</code> holds the game logic in a class, and <code>main.py</code> reads commands with a <code>match</code> statement. To win, find the key and unlock the vault.</p>
        <p>The map: the <strong>Hall</strong> has exits north to the <strong>Library</strong> and east to the <strong>Kitchen</strong>. The Library (exit south) holds a <code>key</code>. The Kitchen has exits west to the Hall and down to the <strong>Vault</strong>, and holds a <code>lamp</code>. The Vault's only exit is up.</p>`,
      input: "look\ngo north\ntake key\ngo south\ngo east\ngo down",
      checkInput: "quit",
      files: {
        "main.py": py`
          import game
          import rooms

          # Step 4: create a Game from rooms.build_world(), then the command loop

        `,
        "game.py": py`
          class Game:
              def __init__(self, world, start="Hall"):
                  self.world = world
                  self.current = world[start]
                  self.inventory = []

        `,
        "rooms.py": py`
          from dataclasses import dataclass, field

          # Step 1: the Room dataclass and build_world()

        `,
      },
      steps: [
        {
          title: "Build the world",
          task: `<p>In <code>rooms.py</code>, write a dataclass <code>Room</code> with <code>name</code>, <code>description</code>, <code>exits</code> (a dict of direction → room name, defaulting to empty) and <code>items</code> (a list, defaulting to empty). Then write <code>build_world()</code> returning a dict of name → <code>Room</code> for the four rooms on the map. Descriptions: <code>"A dusty entrance hall."</code>, <code>"Shelves of crumbling books."</code>, <code>"It smells of old soup."</code> and <code>"Gold glitters everywhere."</code></p>`,
          hint: `<p><code>exits: dict[str, str] = field(default_factory=dict)</code>. Then, for example, <code>"Hall": Room("Hall", "A dusty entrance hall.", {"north": "Library", "east": "Kitchen"})</code>.</p>`,
          tests: [
            { label: "Room is a dataclass with safe defaults", code: py`
              from dataclasses import is_dataclass as _isdc
              from rooms import Room as _R
              assert _isdc(_R), "Make Room a @dataclass."
              _a, _b = _R("A", "a"), _R("B", "b")
              assert _a.exits == {} and _a.items == [] and _a.items is not _b.items, "exits and items should default to new empty containers via default_factory."
            ` },
            { label: "build_world matches the map", code: py`
              from rooms import build_world as _bw
              _w = _bw()
              assert sorted(_w) == ["Hall", "Kitchen", "Library", "Vault"], f"The world should have Hall, Kitchen, Library and Vault. It has {sorted(_w)}."
              assert _w["Hall"].exits == {"north": "Library", "east": "Kitchen"}, f"Hall's exits are wrong: {_w['Hall'].exits}."
              assert _w["Library"].items == ["key"] and _w["Kitchen"].items == ["lamp"], "The key is in the Library and the lamp in the Kitchen."
              assert _w["Kitchen"].exits == {"west": "Hall", "down": "Vault"} and _w["Vault"].exits == {"up": "Kitchen"}, "Check the Kitchen and Vault exits."
              assert _w["Hall"].description == "A dusty entrance hall.", "Use the descriptions from the task."
            ` },
          ],
        },
        {
          title: "Look and move",
          task: `<p>In <code>game.py</code>, add <code>look()</code> returning <code>"Hall: A dusty entrance hall. Exits: east, north."</code> (exits sorted), plus <code>" You see: key."</code> on the end when the room has items. Add <code>move(direction)</code>: if there's an exit that way, move there and return <code>look()</code>; otherwise return <code>"You can't go that way."</code></p>`,
          hint: `<p><code>", ".join(sorted(self.current.exits))</code> lists the exits. In <code>move</code>, <code>self.current = self.world[self.current.exits[direction]]</code>.</p>`,
          tests: [
            { label: "look describes the room", code: py`
              from game import Game as _G
              from rooms import build_world as _bw
              _g = _G(_bw())
              assert _g.look() == "Hall: A dusty entrance hall. Exits: east, north.", f"Got {_g.look()!r}."
            ` },
            { label: "move changes room or refuses", code: py`
              from game import Game as _G
              from rooms import build_world as _bw
              _g = _G(_bw())
              assert _g.move("west") == "You can't go that way." and _g.current.name == "Hall", "Moving where there's no exit should refuse and stay put."
              assert _g.move("north") == "Library: Shelves of crumbling books. Exits: south. You see: key.", f"Got {_G(_bw()).move('north')!r}."
              assert _g.current.name == "Library", "After moving north, the current room should be the Library."
            ` },
          ],
        },
        {
          title: "Take things",
          task: `<p>Add <code>take(item)</code>: if the item is in the current room, move it into <code>self.inventory</code> and return <code>"Taken: key."</code>; otherwise return <code>"There's no key here."</code> Add <code>inventory_text()</code> returning <code>"You carry: key, lamp."</code> or <code>"You carry nothing."</code></p>`,
          hint: `<p><code>self.current.items.remove(item)</code> then <code>self.inventory.append(item)</code>.</p>`,
          tests: [
            { label: "take and inventory_text", code: py`
              from game import Game as _G
              from rooms import build_world as _bw
              _g = _G(_bw())
              assert _g.inventory_text() == "You carry nothing.", "With nothing taken, inventory_text() should be 'You carry nothing.'"
              assert _g.take("key") == "There's no key here.", "There's no key in the Hall."
              _g.move("north")
              assert _g.take("key") == "Taken: key." and _g.current.items == [], "Taking the key should remove it from the Library."
              assert _g.inventory_text() == "You carry: key.", f"Got {_g.inventory_text()!r}."
            ` },
          ],
        },
        {
          title: "Lock the vault and play",
          task: `<p>In <code>move</code>, refuse to enter the Vault without the key: return <code>"The vault is locked. You need a key."</code> and stay put. Then write the loop in <code>main.py</code>: create a <code>Game(build_world())</code>, print <code>look()</code>, then read commands with <code>input("&gt; ")</code> and use <code>match command.lower().split():</code></p>
            <ul>
              <li><code>go &lt;direction&gt;</code> and <code>take &lt;item&gt;</code> print the result</li>
              <li><code>look</code> prints the room, <code>inventory</code> or <code>i</code> prints the inventory</li>
              <li><code>quit</code> stops; anything else prints <code>I don't understand.</code></li>
              <li>after a move into the Vault, print <code>You unlock the vault. You win!</code> and stop</li>
            </ul>`,
          hint: `<p>Patterns can capture words: <code>case ["go", direction]:</code> and <code>case ["inventory"] | ["i"]:</code>. After a <code>go</code>, check <code>if game.current.name == "Vault":</code>.</p>`,
          tests: [
            { label: "The vault needs the key", code: py`
              from game import Game as _G
              from rooms import build_world as _bw
              _g = _G(_bw())
              _g.move("east")
              assert _g.move("down") == "The vault is locked. You need a key." and _g.current.name == "Kitchen", "Without the key, going down should be refused."
            ` },
            { label: "You can play to the end", code: py`
              _out = __run_main__("look\ninventory\ngo north\ntake key\ndance\ngo south\ngo east\ngo down\n")
              for _w in ["Hall: A dusty entrance hall.", "You carry nothing.", "Taken: key.", "I don't understand.", "You unlock the vault. You win!"]:
                  assert _w in _out, f"The game should print {_w!r}. It printed:\n{_out}"
            ` },
            { label: "quit stops the game", code: py`
              _out = __run_main__("go east\ngo down\nquit\n")
              assert "The vault is locked" in _out, "Going down without the key should print the locked message."
              assert "win" not in _out.lower(), "You shouldn't win without the key."
            ` },
          ],
        },
      ],
      solution: {
        "main.py": py`
          from game import Game
          from rooms import build_world

          game = Game(build_world())
          print(game.look())

          while True:
              command = input("> ")
              match command.lower().split():
                  case ["go", direction]:
                      print(game.move(direction))
                      if game.current.name == "Vault":
                          print("You unlock the vault. You win!")
                          break
                  case ["take", item]:
                      print(game.take(item))
                  case ["look"]:
                      print(game.look())
                  case ["inventory"] | ["i"]:
                      print(game.inventory_text())
                  case ["quit"]:
                      break
                  case _:
                      print("I don't understand.")
        `,
        "game.py": py`
          class Game:
              def __init__(self, world, start="Hall"):
                  self.world = world
                  self.current = world[start]
                  self.inventory = []

              def look(self):
                  room = self.current
                  text = f"{room.name}: {room.description} Exits: {', '.join(sorted(room.exits))}."
                  if room.items:
                      text += f" You see: {', '.join(room.items)}."
                  return text

              def move(self, direction):
                  if direction not in self.current.exits:
                      return "You can't go that way."
                  target = self.current.exits[direction]
                  if target == "Vault" and "key" not in self.inventory:
                      return "The vault is locked. You need a key."
                  self.current = self.world[target]
                  return self.look()

              def take(self, item):
                  if item not in self.current.items:
                      return f"There's no {item} here."
                  self.current.items.remove(item)
                  self.inventory.append(item)
                  return f"Taken: {item}."

              def inventory_text(self):
                  if not self.inventory:
                      return "You carry nothing."
                  return f"You carry: {', '.join(self.inventory)}."
        `,
        "rooms.py": py`
          from dataclasses import dataclass, field


          @dataclass
          class Room:
              name: str
              description: str
              exits: dict[str, str] = field(default_factory=dict)
              items: list[str] = field(default_factory=list)


          def build_world():
              return {
                  "Hall": Room("Hall", "A dusty entrance hall.", {"north": "Library", "east": "Kitchen"}),
                  "Library": Room("Library", "Shelves of crumbling books.", {"south": "Hall"}, ["key"]),
                  "Kitchen": Room("Kitchen", "It smells of old soup.", {"west": "Hall", "down": "Vault"}, ["lamp"]),
                  "Vault": Room("Vault", "Gold glitters everywhere.", {"up": "Kitchen"}),
              }
        `,
      },
    },
  ],
  cards: [
    { id: "c-hints", q: "Do type hints stop Python from running `greet(42)` when `name: str`?", a: "No. Python ignores hints at run time. Editors and tools like mypy use them to warn you before you run." },
    { id: "c-optional", q: "How do you hint a function that returns an int or nothing?", aCode: py`def find(...) -> int | None:` },
    { id: "c-dataclass", q: "What does `@dataclass` write for you?", a: "`__init__`, `__repr__` and `__eq__`, built from the class's type-hinted fields." },
    { id: "c-factory", q: "In a dataclass, how do you give a field a default empty list?", aCode: py`items: list[str] = field(default_factory=list)`, a: "Each object then gets its own new list." },
    { id: "c-stopiter", q: "How does a `for` loop know an iterator has finished?", a: "The iterator's `__next__` raises `StopIteration`, and the loop stops quietly." },
    { id: "c-regex", q: "What does `re.findall(r\"\\d+\", \"a1b22c333\")` return?", a: "`['1', '22', '333']`. `\\d+` means one or more digits in a row." },
    { id: "c-assert", q: "What does `assert x > 0, \"x must be positive\"` do?", a: "Nothing if `x > 0`. Otherwise it raises `AssertionError` with that message." },
  ],
});
