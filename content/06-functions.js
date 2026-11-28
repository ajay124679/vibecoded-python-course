// Chapter 6: Functions
chapter({
  id: "functions",
  title: "Functions",
  blurb: "Packaging code into reusable, named pieces: parameters, return values, scope and lambdas.",
  items: [
    {
      id: "def",
      title: "Defining functions",
      intro: `
        <p>A function is a named block of code you can run whenever you like by calling it. Define one with <code>def</code>, a name, brackets holding its <em>parameters</em>, and a colon. The indented body runs each time it's called.</p>
        <p><code>return</code> hands a value back to whoever called the function, and ends it straight away. A function with no <code>return</code> gives back <code>None</code>.</p>
        <p>Returning is not the same as printing. Printed text only appears on screen; a returned value can be stored, compared and passed into other functions. Most functions should return their result and let the caller decide whether to print it.</p>`,
      example: py`
        def area(width, height):
            return width * height

        def greet(name):
            return "Hi, " + name + "!"

        print(area(3, 4))              # 12
        room = area(5, 2) + area(1, 1)
        print(room)                    # 11

        message = greet("Ada")
        print(message.upper())

        def shout(text):
            print(text.upper())        # prints, but returns nothing

        result = shout("hey")
        print(result)                  # None
      `,
      task: `
        <p>Write four functions. Each one should <em>return</em> its answer, not print it.</p>
        <ul>
          <li><code>square(n)</code> returns <code>n</code> times itself</li>
          <li><code>shout(text)</code> returns the text in capitals with <code>"!"</code> on the end</li>
          <li><code>is_even(n)</code> returns <code>True</code> or <code>False</code></li>
          <li><code>describe(name, age)</code> returns text like <code>"Ana is 15 years old"</code></li>
        </ul>`,
      starter: py`
        def square(n):
            pass   # replace this line


        print(square(7))
      `,
      hint: [`<p>Each function should finish with <code>return</code> and its answer. Don't print inside them: the checks call your functions and look at what comes back.</p>`, `<p><code>is_even</code> can return a comparison directly: <code>return n % 2 == 0</code>. No <code>if</code> needed.</p>`],
      solution: py`
        def square(n):
            return n * n


        def shout(text):
            return text.upper() + "!"


        def is_even(n):
            return n % 2 == 0


        def describe(name, age):
            return f"{name} is {age} years old"


        print(square(7), shout("hey"), is_even(4), describe("Ana", 15))
      `,
      tests: [
        { label: "`square` returns the square", code: py`
          assert square(7) is not None, "square(7) gave back None. Use return, not print."
          assert square(7) == 49 and square(-3) == 9 and square(0) == 0, f"square(7) should be 49, but it returned {square(7)!r}."
        ` },
        { label: "`shout` returns capitals and !", code: py`
          assert shout("hey") == "HEY!", f"shout('hey') should return 'HEY!', but returned {shout('hey')!r}."
          assert shout("Go team") == "GO TEAM!", "shout('Go team') should return 'GO TEAM!'."
        ` },
        { label: "`is_even` returns a boolean", code: py`
          for _n, _w in [(4, True), (7, False), (0, True), (-2, True)]:
              _got = is_even(_n)
              assert _got is _w, f"is_even({_n}) should return {_w}, but returned {_got!r}."
        ` },
        { label: "`describe` returns a sentence", code: py`
          assert describe("Ana", 15) == "Ana is 15 years old", f"describe('Ana', 15) should return 'Ana is 15 years old', but returned {describe('Ana', 15)!r}."
          assert describe("Kofi", 9) == "Kofi is 9 years old", "describe('Kofi', 9) should return 'Kofi is 9 years old'."
        ` },
      ],
    },

    {
      id: "defaults",
      title: "Default and keyword arguments",
      intro: `
        <p>Parameters can have default values, written <code>name=value</code> in the definition. Callers can then leave that argument out. Parameters with defaults must come after the ones without.</p>
        <p>When calling, you can pass arguments by position or by name. Named (keyword) arguments make calls easier to read, can go in any order, and let you skip over defaults you're happy with: <code>make_badge("Jo", level=3)</code>.</p>
        <p>One trap: default values are created once, when the function is defined. Never use a list or dictionary as a default. Use <code>None</code> and create a fresh one inside the function.</p>`,
      example: py`
        def greet(name, greeting="Hey", punctuation="!"):
            return f"{greeting}, {name}{punctuation}"

        print(greet("Sam"))                     # Hey, Sam!
        print(greet("Sam", "Morning"))          # Morning, Sam!
        print(greet("Sam", punctuation="?"))    # skip greeting
        print(greet(greeting="Yo", name="Ari")) # any order by name
      `,
      task: `
        <ul>
          <li><code>make_badge(name, role, level)</code>, where <code>role</code> defaults to <code>"Member"</code> and <code>level</code> to <code>1</code>, returns text like <code>"Kai [Member] Lv.1"</code></li>
          <li><code>clamp(value, low, high)</code>, where <code>low</code> defaults to 0 and <code>high</code> to 100, returns <code>value</code> but never less than <code>low</code> or more than <code>high</code>: <code>clamp(150)</code> is 100 and <code>clamp(7, 1, 5)</code> is 5</li>
          <li><code>add_tag(tag, tags)</code>, where <code>tags</code> defaults to <code>None</code>, appends the tag to the list (or to a brand-new list if none was given) and returns the list</li>
        </ul>`,
      starter: py`
        # make_badge, clamp and add_tag

      `,
      hint: [`<p>Defaults go in the <code>def</code> line, like <code>role="Member"</code>. A list is a risky default because the same list gets shared between calls, which is why <code>add_tag</code> uses <code>None</code>.</p>`, `<p>For <code>add_tag</code>: <code>if tags is None: tags = []</code>, then append and return. That way each call without a list gets its own fresh one.</p>`],
      solution: py`
        def make_badge(name, role="Member", level=1):
            return f"{name} [{role}] Lv.{level}"


        def clamp(value, low=0, high=100):
            if value < low:
                return low
            if value > high:
                return high
            return value


        def add_tag(tag, tags=None):
            if tags is None:
                tags = []
            tags.append(tag)
            return tags


        print(make_badge("Kai"), make_badge("Rin", "Captain", 5))
        print(clamp(150), clamp(7, 1, 5))
        print(add_tag("a"), add_tag("b"))
      `,
      tests: [
        { label: "`make_badge` uses its defaults", code: py`
          import inspect as _inspect
          _p = _inspect.signature(make_badge).parameters
          assert list(_p)[:3] == ["name", "role", "level"], f"make_badge should take name, role and level. Yours takes: {', '.join(_p)}."
          assert _p["role"].default == "Member" and _p["level"].default == 1, "Give role a default of 'Member' and level a default of 1."
          for _args, _kw, _w in [(("Kai",), {}, "Kai [Member] Lv.1"), (("Rin", "Captain", 5), {}, "Rin [Captain] Lv.5"), (("Jo",), {"level": 3}, "Jo [Member] Lv.3")]:
              _got = make_badge(*_args, **_kw)
              assert _got == _w, f"make_badge{_args}{' with ' + str(_kw) if _kw else ''} should return {_w!r}, but returned {_got!r}."
        ` },
        { label: "`clamp` keeps values in range", code: py`
          for _args, _w in [((150,), 100), ((-5,), 0), ((42,), 42), ((7, 1, 5), 5), ((0, 1, 5), 1)]:
              _got = clamp(*_args)
              assert _got == _w, f"clamp{_args} should return {_w}, but returned {_got!r}."
          assert clamp(3, high=2) == 2, "clamp(3, high=2) should return 2."
        ` },
        { label: "`add_tag` gives each call a fresh list", code: py`
          assert add_tag("x", ["a"]) == ["a", "x"], "add_tag('x', ['a']) should return ['a', 'x']."
          _one = add_tag("first")
          _two = add_tag("second")
          assert _one == ["first"] and _two == ["second"], f"Calling add_tag twice without a list gave {_one} and {_two}. Each call should get its own new list: default to None, not []."
        ` },
      ],
    },

    {
      id: "args-kwargs",
      title: "*args and **kwargs",
      intro: `
        <p>Sometimes a function should accept any number of arguments, like <code>print()</code> does. Put a star before a parameter, <code>*args</code>, and it collects all the extra positional arguments into a tuple.</p>
        <p>Two stars, <code>**kwargs</code>, collect any extra keyword arguments into a dictionary of name → value. (The names <code>args</code> and <code>kwargs</code> are just conventions; the stars do the work.)</p>
        <p>Stars also work the other way round when <em>calling</em>: <code>f(*my_list)</code> spreads a list out into separate arguments, and <code>f(**my_dict)</code> spreads a dictionary into keyword arguments.</p>`,
      example: py`
        def average(*nums):
            return sum(nums) / len(nums)

        print(average(4, 8))            # 6.0
        print(average(1, 2, 3, 4))      # 2.5

        def order(item, **options):
            extras = ", ".join(f"{k}={v}" for k, v in options.items())
            return f"{item} ({extras})"

        print(order("pizza", size="large", crust="thin"))

        values = [3, 9, 1]
        print(max(*values), average(*values))
      `,
      task: `
        <ul>
          <li><code>total(*nums)</code> returns the sum of however many numbers it's given (0 for none)</li>
          <li><code>biggest(*nums)</code> returns the largest, or <code>None</code> if there are none</li>
          <li><code>make_profile(name, **info)</code> returns a dictionary with a <code>"name"</code> key plus every keyword argument</li>
        </ul>`,
      starter: py`
        def total(*nums):
            pass

      `,
      hint: [`<p>Inside the function, <code>*nums</code> arrives as a tuple and <code>**info</code> as a dictionary. Which built-ins already work on a tuple of numbers, and what should happen when it's empty?</p>`, `<p><code>nums</code> is a tuple, so <code>sum(nums)</code> and <code>max(nums)</code> work on it. Check <code>if not nums:</code> first in <code>biggest</code>. For the profile: <code>profile = {"name": name}</code>, then <code>profile.update(info)</code>.</p>`],
      solution: py`
        def total(*nums):
            return sum(nums)


        def biggest(*nums):
            if not nums:
                return None
            return max(nums)


        def make_profile(name, **info):
            profile = {"name": name}
            profile.update(info)
            return profile


        print(total(1, 2, 3), biggest(4, 9, 2), biggest())
        print(make_profile("Ana", age=15, city="Leeds"))
      `,
      tests: [
        { label: "`total` takes any number of arguments", code: py`
          assert total(1, 2, 3) == 6 and total(10) == 10 and total() == 0, f"total(1, 2, 3) should be 6 and total() should be 0. Yours gave {total(1, 2, 3)!r} and {total()!r}."
          import inspect as _inspect
          assert any(p.kind == p.VAR_POSITIONAL for p in _inspect.signature(total).parameters.values()), "Define it as total(*nums)."
        ` },
        { label: "`biggest` handles no arguments", code: py`
          assert biggest(4, 9, 2) == 9, f"biggest(4, 9, 2) should be 9, but returned {biggest(4, 9, 2)!r}."
          assert biggest() is None, f"biggest() should return None, but returned {biggest()!r}."
        ` },
        { label: "`make_profile` collects keyword arguments", code: py`
          _p = make_profile("Ana", age=15, city="Leeds")
          assert _p == {"name": "Ana", "age": 15, "city": "Leeds"}, f"make_profile('Ana', age=15, city='Leeds') returned {_p}."
          assert make_profile("Bo") == {"name": "Bo"}, "make_profile('Bo') should return {'name': 'Bo'}."
        ` },
      ],
    },

    {
      id: "scope",
      title: "Scope",
      intro: `
        <p>Variables created inside a function are <em>local</em>: they exist only while the function runs, and nothing outside can see them. Two functions can each have their own <code>total</code> without clashing.</p>
        <p>A function can <em>read</em> a variable from outside (a global), but if it assigns to that name anywhere, Python treats the name as local for the whole function. That's why <code>count = count + 1</code> inside a function raises <code>UnboundLocalError</code>.</p>
        <p>There's a <code>global</code> keyword that lets a function change a global, but it makes programs hard to follow. The better habit: pass values in as parameters and <code>return</code> the result.</p>`,
      example: py`
        tax_rate = 0.2                 # global

        def with_tax(price):
            tax = price * tax_rate     # reading a global is fine
            return price + tax         # tax is local

        print(with_tax(50))
        # print(tax)                   # NameError: tax only existed inside

        score = 10
        def add_points(current, points):
            return current + points    # take it in, give it back

        score = add_points(score, 5)
        print(score)                   # 15
      `,
      task: `
        <p>The starter code crashes with an <code>UnboundLocalError</code>. Rewrite it without using <code>global</code>:</p>
        <ul>
          <li><code>add(total, amount)</code> returns the new total</li>
          <li><code>running_totals(amounts)</code> returns a list of the total after each amount, using <code>add()</code>: <code>[5, 3, 2]</code> gives <code>[5, 8, 10]</code></li>
          <li>at the bottom, set <code>balance</code> by calling <code>add(balance, 25)</code> so it becomes 125</li>
        </ul>`,
      starter: py`
        balance = 100

        def add(amount):
            balance = balance + amount   # UnboundLocalError!

        add(25)
        print(balance)
      `,
      hint: [`<p>The crash happens because a function assigns to a variable that lives outside it. Pass the value in as a parameter instead, and send the new value back with <code>return</code>.</p>`, `<p>Give <code>add</code> two parameters and return the sum. In <code>running_totals</code>, keep a local <code>total = 0</code>, and on each pass do <code>total = add(total, amount)</code> and append it. Finally: <code>balance = add(balance, 25)</code>.</p>`],
      solution: py`
        balance = 100

        def add(total, amount):
            return total + amount


        def running_totals(amounts):
            totals = []
            total = 0
            for amount in amounts:
                total = add(total, amount)
                totals.append(total)
            return totals


        balance = add(balance, 25)
        print(balance, running_totals([5, 3, 2]))
      `,
      tests: [
        { label: "No `global` keyword", code: py`
          assert __count__(__source__, "Global") == 0, "Solve it without the global keyword: pass values in and return them."
        ` },
        { label: "`add` returns the new total", code: py`
          assert add(10, 5) == 15 and add(0, 0) == 0, f"add(10, 5) should return 15, but returned {add(10, 5)!r}."
        ` },
        { label: "`running_totals` keeps a running total", code: py`
          assert running_totals([5, 3, 2]) == [5, 8, 10], f"running_totals([5, 3, 2]) should be [5, 8, 10], but returned {running_totals([5, 3, 2])!r}."
          assert running_totals([]) == [], "running_totals([]) should be an empty list."
          assert running_totals([1, 1, 1, 1]) == [1, 2, 3, 4], "running_totals([1, 1, 1, 1]) should be [1, 2, 3, 4]."
        ` },
        { label: "`balance` ends up at 125", code: py`
          assert balance == 125, f"~balance~ should be 125 after balance = add(balance, 25). It's {balance!r}."
        ` },
      ],
    },

    {
      id: "lambda",
      title: "Functions as values and lambda",
      intro: `
        <p>In Python, functions are values like any other. You can store one in a variable, put it in a list, or pass it into another function. Notice the difference: <code>len</code> is the function itself, while <code>len("hi")</code> calls it.</p>
        <p>That's how <code>sorted()</code>, <code>min()</code> and <code>max()</code> accept a <code>key=</code>: a function that says what to compare. <code>sorted(words, key=len)</code> sorts by length.</p>
        <p>For a short throwaway function, write a <code>lambda</code>: <code>lambda w: w[-1]</code> is a function that takes <code>w</code> and returns its last character. <code>map(f, items)</code> applies a function to every item, and <code>filter(f, items)</code> keeps the items where it returns true. Both give back something you can wrap in <code>list()</code>.</p>`,
      example: py`
        def double(n):
            return n * 2

        action = double            # no brackets: the function itself
        print(action(21))          # 42

        words = ["kiwi", "fig", "banana", "plum"]
        print(sorted(words, key=len))
        print(sorted(words, key=lambda w: w[-1]))
        print(max(words, key=len))

        print(list(map(str.upper, words)))
        print(list(filter(lambda w: "i" in w, words)))
      `,
      task: `
        <p>Using <code>words</code>:</p>
        <ul>
          <li><code>by_length</code>: the words sorted shortest first, using <code>key=len</code></li>
          <li><code>by_last_letter</code>: sorted by their last letter, using a <code>lambda</code></li>
          <li><code>lengths</code>: each word's length, using <code>map()</code></li>
          <li><code>short</code>: words of 4 letters or fewer, using <code>filter()</code> with a <code>lambda</code></li>
          <li><code>apply_twice(f, x)</code>: a function that returns <code>f(f(x))</code></li>
        </ul>`,
      starter: py`
        words = ["mango", "fig", "apricot", "kiwi", "pear"]

      `,
      hint: [`<p><code>key=</code> wants a function that takes one item and returns what to sort by. <code>len</code> already is one. For the last letter you'll need a small <code>lambda</code>.</p>`, `<p><code>sorted(words, key=lambda w: w[-1])</code>. <code>list(map(len, words))</code>. <code>list(filter(lambda w: len(w) &lt;= 4, words))</code>. And <code>apply_twice</code> is a one-line <code>return f(f(x))</code>.</p>`],
      solution: py`
        words = ["mango", "fig", "apricot", "kiwi", "pear"]

        by_length = sorted(words, key=len)
        by_last_letter = sorted(words, key=lambda w: w[-1])
        lengths = list(map(len, words))
        short = list(filter(lambda w: len(w) <= 4, words))


        def apply_twice(f, x):
            return f(f(x))


        print(by_length, by_last_letter, lengths, short, sep="\n")
        print(apply_twice(lambda n: n * 3, 2))
      `,
      tests: [
        { label: "`by_length` uses key=len", code: py`
          assert by_length == ["fig", "kiwi", "pear", "mango", "apricot"], f"~by_length~ should be ['fig', 'kiwi', 'pear', 'mango', 'apricot'], but it's {by_length}."
        ` },
        { label: "`by_last_letter` uses a lambda", code: py`
          assert by_last_letter == ["fig", "kiwi", "mango", "pear", "apricot"], f"~by_last_letter~ should be ['fig', 'kiwi', 'mango', 'pear', 'apricot'] (g, i, o, r, t), but it's {by_last_letter}."
          assert __count__(__source__, "Lambda") > 0, "Use a lambda for the key."
        ` },
        { label: "`lengths` uses map() and `short` uses filter()", code: py`
          assert lengths == [5, 3, 7, 4, 4], f"~lengths~ should be [5, 3, 7, 4, 4], but it's {lengths}."
          assert short == ["fig", "kiwi", "pear"], f"~short~ should be ['fig', 'kiwi', 'pear'], but it's {short}."
          assert __calls__(__source__, "map") and __calls__(__source__, "filter"), "Use map() and filter()."
        ` },
        { label: "`apply_twice` calls the function twice", code: py`
          assert apply_twice(lambda n: n + 3, 1) == 7, "apply_twice(lambda n: n + 3, 1) should be 7."
          assert apply_twice(str.upper, "hi") == "HI", "apply_twice(str.upper, 'hi') should be 'HI'."
        ` },
      ],
    },

    {
      id: "unit-converter",
      kind: "project",
      title: "Unit converter",
      intro: `
        <p>Build a small library of conversion functions, then a single <code>convert()</code> function that picks the right one from a dictionary of functions, and finally a helper that prints neat conversion tables.</p>`,
      starter: py`
        # Step 1: temperature functions

      `,
      steps: [
        {
          title: "Temperature",
          task: `<p>Write <code>c_to_f(c)</code> and <code>f_to_c(f)</code>. Fahrenheit is Celsius × 9 ÷ 5 + 32. Both should round to 1 decimal place.</p>`,
          hint: `<p><code>return round(c * 9 / 5 + 32, 1)</code>, and the reverse is <code>(f - 32) * 5 / 9</code>.</p>`,
          tests: [
            { label: "Converts temperatures both ways", code: py`
              for _c, _f in [(0, 32.0), (100, 212.0), (-40, -40.0), (37, 98.6)]:
                  assert c_to_f(_c) == _f, f"c_to_f({_c}) should be {_f}, but returned {c_to_f(_c)!r}."
                  assert f_to_c(_f) == round((_f - 32) * 5 / 9, 1), f"f_to_c({_f}) should be {round((_f - 32) * 5 / 9, 1)}, but returned {f_to_c(_f)!r}."
            ` },
          ],
        },
        {
          title: "Distance, with a default",
          task: `<p>Write <code>km_to_miles(km, places=2)</code> and <code>miles_to_km(miles, places=2)</code>. A kilometre is 0.621371 miles. Round to <code>places</code> decimal places.</p>`,
          hint: `<p><code>round(km * 0.621371, places)</code>, and divide instead of multiplying for the reverse.</p>`,
          tests: [
            { label: "Converts distances, rounding to places", code: py`
              assert km_to_miles(10) == 6.21, f"km_to_miles(10) should be 6.21, but returned {km_to_miles(10)!r}."
              assert km_to_miles(10, 4) == 6.2137, f"km_to_miles(10, 4) should be 6.2137, but returned {km_to_miles(10, 4)!r}."
              assert miles_to_km(26.2) == 42.16, f"miles_to_km(26.2) should be 42.16, but returned {miles_to_km(26.2)!r}."
              assert miles_to_km(1, places=0) == 2.0, "miles_to_km(1, places=0) should be 2.0."
            ` },
          ],
        },
        {
          title: "One function to convert them all",
          task: `<p>Make a dictionary <code>CONVERSIONS</code> whose keys are tuples like <code>("c", "f")</code> and whose values are the functions themselves (no brackets). Then write <code>convert(value, from_unit, to_unit)</code> that looks up the right function and calls it, returning <code>None</code> for a pair it doesn't know. The units are <code>"c"</code>, <code>"f"</code>, <code>"km"</code> and <code>"miles"</code>.</p>`,
          hint: `<p><code>CONVERSIONS = {("c", "f"): c_to_f, ("f", "c"): f_to_c, ...}</code>. Inside <code>convert</code>: <code>func = CONVERSIONS.get((from_unit, to_unit))</code>, then return <code>None</code> if it's missing, otherwise <code>func(value)</code>.</p>`,
          tests: [
            { label: "`CONVERSIONS` maps unit pairs to functions", code: py`
              assert isinstance(CONVERSIONS, dict) and len(CONVERSIONS) == 4, "CONVERSIONS should be a dictionary with four entries."
              assert CONVERSIONS[("c", "f")] is c_to_f and CONVERSIONS[("km", "miles")] is km_to_miles, "Store the functions themselves as values, without calling them: ('c', 'f'): c_to_f."
            ` },
            { label: "`convert` uses the dictionary", code: py`
              assert convert(100, "c", "f") == 212.0, f"convert(100, 'c', 'f') should be 212.0, but returned {convert(100, 'c', 'f')!r}."
              assert convert(5, "miles", "km") == 8.05, f"convert(5, 'miles', 'km') should be 8.05, but returned {convert(5, 'miles', 'km')!r}."
              assert convert(3, "c", "km") is None, "convert(3, 'c', 'km') should return None: that pair makes no sense."
            ` },
          ],
        },
        {
          title: "Conversion tables",
          task: `<p>Write <code>table(values, from_unit, to_unit)</code> that returns a list of lines like <code>"10 km = 6.21 miles"</code>, one per value, using <code>convert()</code>. Then print the table for <code>[5, 10, 21.1]</code> km to miles, one line each.</p>`,
          hint: `<p>Build each line with an f-string: <code>f"{v} {from_unit} = {convert(v, from_unit, to_unit)} {to_unit}"</code>.</p>`,
          tests: [
            { label: "`table` returns formatted lines", code: py`
              _t = table([0, 100], "c", "f")
              assert _t == ["0 c = 32.0 f", "100 c = 212.0 f"], f"table([0, 100], 'c', 'f') should be ['0 c = 32.0 f', '100 c = 212.0 f'], but returned {_t}."
            ` },
            { label: "Prints the km table", code: py`
              for _l in ["5 km = 3.11 miles", "10 km = 6.21 miles", "21.1 km = 13.11 miles"]:
                  assert _l in __output__, f"The output should include the line '{_l}'."
            ` },
          ],
        },
      ],
      solution: py`
        def c_to_f(c):
            return round(c * 9 / 5 + 32, 1)


        def f_to_c(f):
            return round((f - 32) * 5 / 9, 1)


        def km_to_miles(km, places=2):
            return round(km * 0.621371, places)


        def miles_to_km(miles, places=2):
            return round(miles / 0.621371, places)


        CONVERSIONS = {
            ("c", "f"): c_to_f,
            ("f", "c"): f_to_c,
            ("km", "miles"): km_to_miles,
            ("miles", "km"): miles_to_km,
        }


        def convert(value, from_unit, to_unit):
            func = CONVERSIONS.get((from_unit, to_unit))
            if func is None:
                return None
            return func(value)


        def table(values, from_unit, to_unit):
            return [f"{v} {from_unit} = {convert(v, from_unit, to_unit)} {to_unit}" for v in values]


        for line in table([5, 10, 21.1], "km", "miles"):
            print(line)
      `,
    },
  ],
  cards: [
    { id: "c-noreturn", q: "What does this print?", qCode: py`
        def add(a, b):
            total = a + b

        print(add(2, 3))`, a: "`None`. The function never uses `return`, so it hands back `None`." },
    { id: "c-default", q: "Why is `def f(items=[]):` a trap?", a: "The default list is created once and shared between every call, so items pile up. Use `items=None` and create a new list inside." },
    { id: "c-kwargs", q: "What are `*args` and `**kwargs` collected into?", a: "`*args` gathers extra positional arguments into a tuple; `**kwargs` gathers extra keyword arguments into a dictionary." },
    { id: "c-unbound", q: "Why does this raise UnboundLocalError?", qCode: py`
        count = 0
        def bump():
            count = count + 1`, a: "Assigning to `count` anywhere in the function makes it local, so the right-hand `count` is read before it has a value. Pass it in and return it instead." },
    { id: "c-lambda", q: "Sort `people` (a list of names) by their last letter.", aCode: py`sorted(people, key=lambda name: name[-1])`, a: "`key=` takes a function; `lambda` makes a small one inline." },
    { id: "c-fnvalue", q: "What's the difference between `len` and `len(x)`?", a: "`len` is the function itself (a value you can pass around). `len(x)` calls it and gives the result." },
  ],
});
