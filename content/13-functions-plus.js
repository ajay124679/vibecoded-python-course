// Chapter 13: Functions, levelled up
chapter({
  id: "functions-plus",
  title: "Functions, levelled up",
  blurb: "Recursion, closures, decorators and generators: the ideas behind a lot of advanced Python.",
  items: [
    {
      id: "recursion",
      title: "Recursion",
      intro: `
        <p>A recursive function calls itself. It works by solving a big problem in terms of a slightly smaller version of the same problem, until the problem is so small the answer is obvious.</p>
        <p>Every recursive function needs two parts. The <em>base case</em> answers the smallest problem directly, without recursing. The <em>recursive case</em> shrinks the problem and calls itself. Forget the base case, or fail to shrink, and you get a <code>RecursionError</code>.</p>
        <p>Recursion shines for naturally nested things: folders inside folders, lists inside lists, branching paths.</p>`,
      example: py`
        def countdown(n):
            if n == 0:                 # base case
                print("Liftoff!")
                return
            print(n)
            countdown(n - 1)           # smaller problem

        countdown(3)

        def length(items):
            if not items:
                return 0
            return 1 + length(items[1:])

        print(length(["a", "b", "c"]))
      `,
      task: `
        <p>Write these recursively, with no loops:</p>
        <ul>
          <li><code>factorial(n)</code>: n × (n−1) × … × 1, with <code>factorial(0)</code> being 1</li>
          <li><code>sum_digits(n)</code>: the sum of a whole number's digits, so <code>sum_digits(1234)</code> is 10. Hint: <code>n % 10</code> is the last digit and <code>n // 10</code> drops it</li>
          <li><code>power(base, exp)</code>: base to the power exp, for exp ≥ 0, using only multiplication</li>
          <li><code>reverse(text)</code>: the string backwards</li>
        </ul>`,
      starter: py`
        def factorial(n):
            if n == 0:
                return 1

      `,
      hint: [`<p>Every recursive function needs a base case that answers straight away and a recursive case that calls itself on a smaller problem. For each function, what's the smallest input, and how do you make the problem one step smaller?</p>`, `<p>The recursive cases: <code>n * factorial(n - 1)</code>, <code>n % 10 + sum_digits(n // 10)</code> (base case: <code>n &lt; 10</code>), <code>base * power(base, exp - 1)</code> and <code>reverse(text[1:]) + text[0]</code> (base case: an empty string).</p>`],
      solution: py`
        def factorial(n):
            if n == 0:
                return 1
            return n * factorial(n - 1)


        def sum_digits(n):
            if n < 10:
                return n
            return n % 10 + sum_digits(n // 10)


        def power(base, exp):
            if exp == 0:
                return 1
            return base * power(base, exp - 1)


        def reverse(text):
            if text == "":
                return ""
            return reverse(text[1:]) + text[0]


        print(factorial(5), sum_digits(1234), power(2, 10), reverse("stressed"))
      `,
      tests: [
        { label: "No loops", code: py`
          assert __count__(__source__, "For", "While", "comprehension") == 0, "Solve these with recursion only: no for or while loops, and no comprehensions."
        ` },
        { label: "`factorial` and `power`", code: py`
          assert factorial(0) == 1 and factorial(5) == 120 and factorial(10) == 3628800, f"factorial(5) should be 120. Got {factorial(5)!r}."
          assert power(2, 10) == 1024 and power(7, 0) == 1 and power(3, 3) == 27, f"power(2, 10) should be 1024. Got {power(2, 10)!r}."
        ` },
        { label: "`sum_digits`", code: py`
          assert sum_digits(1234) == 10 and sum_digits(7) == 7 and sum_digits(9999) == 36, f"sum_digits(1234) should be 10. Got {sum_digits(1234)!r}."
        ` },
        { label: "`reverse`", code: py`
          assert reverse("stressed") == "desserts" and reverse("") == "" and reverse("a") == "a", f"reverse('stressed') should be 'desserts'. Got {reverse('stressed')!r}."
          assert "[::-1]" not in __source__.replace(" ", ""), "Reverse it recursively rather than with [::-1]."
        ` },
      ],
    },

    {
      id: "closures",
      title: "Closures",
      intro: `
        <p>Functions can be defined inside other functions, and an outer function can <em>return</em> its inner function. The inner function remembers the variables from where it was created, even after the outer function has finished. That remembered package is called a <em>closure</em>.</p>
        <p>Closures are a lightweight way to make customised functions, such as a multiplier that always multiplies by 3, without writing a class.</p>
        <p>To <em>change</em> a remembered variable (not just read it), the inner function must declare it <code>nonlocal</code>, or Python treats it as a new local variable.</p>`,
      example: py`
        def make_greeter(greeting):
            def greet(name):
                return f"{greeting}, {name}!"
            return greet

        hi = make_greeter("Hi")
        hola = make_greeter("Hola")
        print(hi("Sam"), hola("Sam"))

        def make_tally():
            total = 0
            def add(n):
                nonlocal total
                total += n
                return total
            return add

        tally = make_tally()
        tally(5)
        print(tally(3))     # 8: it remembers
      `,
      task: `
        <ul>
          <li><code>make_multiplier(factor)</code> returns a function that multiplies its argument by <code>factor</code></li>
          <li><code>make_counter(start=0)</code> returns a function that, each time it's called, adds 1 and returns the new count. Separate counters must count separately</li>
          <li><code>make_limiter(limit)</code> returns a function that takes no arguments and returns <code>True</code> the first <code>limit</code> times it's called, then <code>False</code> forever after</li>
        </ul>`,
      starter: py`
        def make_multiplier(factor):
            pass

      `,
      hint: [`<p>An inner function can use the variables of the function around it, and keeps them after the outer function has returned. To <em>change</em> one of them, it needs <code>nonlocal</code>.</p>`, `<p>Inside <code>make_counter</code>: <code>count = start</code>, then an inner <code>def increment():</code> that says <code>nonlocal count</code>, adds 1 and returns it. Return <code>increment</code> without brackets.</p>`],
      solution: py`
        def make_multiplier(factor):
            def multiply(x):
                return x * factor
            return multiply


        def make_counter(start=0):
            count = start
            def increment():
                nonlocal count
                count += 1
                return count
            return increment


        def make_limiter(limit):
            used = 0
            def allowed():
                nonlocal used
                if used < limit:
                    used += 1
                    return True
                return False
            return allowed


        triple = make_multiplier(3)
        print(triple(5))
        c = make_counter()
        print(c(), c(), c())
      `,
      tests: [
        { label: "`make_multiplier` returns a function", code: py`
          _t, _d = make_multiplier(3), make_multiplier(2)
          assert callable(_t), "make_multiplier(3) should return a function."
          assert _t(5) == 15 and _d(5) == 10 and _t("ab") == "ababab", "make_multiplier(3)(5) should be 15."
        ` },
        { label: "`make_counter` remembers its count", code: py`
          _a, _b = make_counter(), make_counter(10)
          assert [_a(), _a(), _a()] == [1, 2, 3], "A new counter should return 1, 2, 3 on successive calls."
          assert _b() == 11 and _a() == 4, "Each counter should keep its own count."
          assert "nonlocal" in __source__, "Use nonlocal to update the remembered count."
        ` },
        { label: "`make_limiter` allows a set number of calls", code: py`
          _l = make_limiter(2)
          assert [_l(), _l(), _l(), _l()] == [True, True, False, False], "make_limiter(2) should give True, True, then False forever."
          assert make_limiter(0)() is False, "make_limiter(0) should never allow a call."
        ` },
      ],
    },

    {
      id: "decorators",
      title: "Decorators",
      intro: `
        <p>A decorator is a function that takes a function and returns a new, improved version of it. Writing <code>@shout</code> above a <code>def</code> is shorthand for <code>greet = shout(greet)</code>.</p>
        <p>Inside, a decorator usually defines a <code>wrapper(*args, **kwargs)</code> that does something extra before or after calling the original function, passing all the arguments straight through. Decorators are everywhere in real Python: web frameworks use them for routes, and the standard library has <code>@property</code>, <code>@functools.cache</code> and more. Adding <code>@functools.wraps(func)</code> to the wrapper keeps the original function's name.</p>
        <p>A decorator that takes its own settings, like <code>@repeat(3)</code>, needs one more layer: a function that returns the decorator.</p>`,
      example: py`
        import functools

        def announce(func):
            @functools.wraps(func)
            def wrapper(*args, **kwargs):
                print(f"Calling {func.__name__}{args}")
                result = func(*args, **kwargs)
                print(f"{func.__name__} returned {result}")
                return result
            return wrapper

        @announce
        def add(a, b):
            return a + b

        add(2, 3)
        print(add.__name__)    # still 'add', thanks to wraps
      `,
      task: `
        <ul>
          <li><code>uppercase</code>: a decorator that makes the decorated function's (string) result uppercase</li>
          <li><code>count_calls</code>: a decorator whose wrapper keeps a <code>calls</code> attribute, starting at 0, that goes up by 1 on every call. Hint: set <code>wrapper.calls = 0</code>, and increase <code>wrapper.calls</code> inside the wrapper</li>
          <li><code>repeat(times)</code>: a decorator factory, where <code>@repeat(3)</code> runs the function 3 times and returns a list of the 3 results</li>
        </ul>
        <p>Use <code>*args, **kwargs</code> in every wrapper so they work on any function.</p>`,
      starter: py`
        import functools


        def uppercase(func):
            def wrapper(*args, **kwargs):
                pass
            return wrapper

      `,
      hint: [`<p>A decorator takes a function and returns a new <code>wrapper</code> function that calls the original. <code>@repeat(3)</code> adds a layer on top: <code>repeat(3)</code> has to return the decorator.</p>`, `<p><code>uppercase</code>'s wrapper: <code>return func(*args, **kwargs).upper()</code>. For <code>repeat</code>, three levels: <code>def repeat(times): def decorator(func): def wrapper(*args, **kwargs): return [func(*args, **kwargs) for _ in range(times)]</code>, then return each inner function from the one around it.</p>`],
      solution: py`
        import functools


        def uppercase(func):
            @functools.wraps(func)
            def wrapper(*args, **kwargs):
                return func(*args, **kwargs).upper()
            return wrapper


        def count_calls(func):
            @functools.wraps(func)
            def wrapper(*args, **kwargs):
                wrapper.calls += 1
                return func(*args, **kwargs)
            wrapper.calls = 0
            return wrapper


        def repeat(times):
            def decorator(func):
                @functools.wraps(func)
                def wrapper(*args, **kwargs):
                    return [func(*args, **kwargs) for _ in range(times)]
                return wrapper
            return decorator


        @uppercase
        def greet(name, punctuation="!"):
            return f"hello {name}{punctuation}"


        @count_calls
        def ping():
            return "pong"


        @repeat(3)
        def roll():
            return "rolled"


        print(greet("ada"), ping(), ping(), ping.calls, roll())
      `,
      tests: [
        { label: "`uppercase` changes the result", code: py`
          @uppercase
          def _hi(name, end="!"):
              return f"hi {name}{end}"
          assert _hi("sam") == "HI SAM!" and _hi("jo", end="?") == "HI JO?", "@uppercase should uppercase the result, passing every argument through."
        ` },
        { label: "`count_calls` counts", code: py`
          @count_calls
          def _f(x):
              return x * 2
          assert _f.calls == 0, "Before any calls, .calls should be 0."
          assert _f(4) == 8 and _f(1) == 2, "The decorated function should still return its result."
          assert _f.calls == 2, f"After two calls, .calls should be 2. It's {_f.calls!r}."
        ` },
        { label: "`repeat(n)` runs the function n times", code: py`
          _log = []
          @repeat(3)
          def _g(x):
              _log.append(x)
              return x + 1
          assert _g(1) == [2, 2, 2] and _log == [1, 1, 1], "@repeat(3) should call the function 3 times and return a list of results."
          assert repeat(0)(lambda: 1)() == [], "@repeat(0) should return an empty list."
        ` },
      ],
    },

    {
      id: "generators",
      title: "Generators",
      intro: `
        <p>A function that uses <code>yield</code> instead of <code>return</code> becomes a <em>generator</em>. Calling it doesn't run the body; it gives you a generator object. Each time a loop (or <code>next()</code>) asks for a value, the body runs until the next <code>yield</code>, hands that value out, and pauses right there until asked again.</p>
        <p>Because values are produced one at a time, a generator can describe huge or even infinite sequences without storing them. <code>list(gen)</code> collects everything (don't do that to an infinite one!), and <code>itertools.islice(gen, 5)</code> takes just the first five.</p>`,
      example: py`
        def countdown(n):
            while n > 0:
                yield n
                n -= 1
            yield "Liftoff!"

        for value in countdown(3):
            print(value)

        def squares():
            n = 1
            while True:          # infinite, and that's fine
                yield n * n
                n += 1

        gen = squares()
        print(next(gen), next(gen), next(gen))   # 1 4 9
      `,
      task: `
        <ul>
          <li><code>evens(limit)</code>: a generator yielding the even numbers from 0 up to and including <code>limit</code></li>
          <li><code>fibonacci()</code>: an <em>infinite</em> generator yielding 0, 1, 1, 2, 3, 5, 8, … where each number is the sum of the two before</li>
          <li><code>take(n, iterable)</code>: a generator yielding only the first <code>n</code> items of any iterable, then stopping</li>
          <li><code>first_ten_fib</code>: a list of the first 10 Fibonacci numbers, made with <code>list(take(10, fibonacci()))</code></li>
        </ul>`,
      starter: py`
        def evens(limit):
            pass

      `,
      hint: [`<p>A function containing <code>yield</code> hands back one value each time it's asked, then pauses. An infinite generator is a <code>while True:</code> loop that yields, and <code>return</code> ends a generator.</p>`, `<p>Fibonacci: start with <code>a, b = 0, 1</code>, then loop forever: <code>yield a</code> and <code>a, b = b, a + b</code>. For <code>take</code>, loop over the iterable with <code>enumerate</code> and <code>return</code> (which ends a generator) once you've yielded <code>n</code> items.</p>`],
      solution: py`
        def evens(limit):
            n = 0
            while n <= limit:
                yield n
                n += 2


        def fibonacci():
            a, b = 0, 1
            while True:
                yield a
                a, b = b, a + b


        def take(n, iterable):
            if n <= 0:
                return
            for i, item in enumerate(iterable):
                yield item
                if i + 1 == n:
                    return


        first_ten_fib = list(take(10, fibonacci()))
        print(list(evens(10)), first_ten_fib)
      `,
      tests: [
        { label: "`evens` is a generator", code: py`
          import inspect as _i
          assert _i.isgeneratorfunction(evens), "evens should use yield."
          assert list(evens(10)) == [0, 2, 4, 6, 8, 10] and list(evens(7)) == [0, 2, 4, 6], f"list(evens(10)) should be [0, 2, 4, 6, 8, 10]. Got {list(evens(10))}."
        ` },
        { label: "`fibonacci` goes on forever", code: py`
          import itertools as _it
          assert list(_it.islice(fibonacci(), 12)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89], "fibonacci() should yield 0, 1, 1, 2, 3, 5, 8, ..."
        ` },
        { label: "`take` stops after n items, even on infinite input", code: py`
          assert list(take(3, "abcdef")) == ["a", "b", "c"] and list(take(5, [1, 2])) == [1, 2], "take(3, 'abcdef') should give a, b, c."
          assert list(take(0, fibonacci())) == [], "take(0, ...) should give nothing."
          assert first_ten_fib == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], f"~first_ten_fib~ should be the first ten Fibonacci numbers. It's {first_ten_fib!r}."
        ` },
      ],
    },

    {
      id: "recursion-puzzles",
      kind: "puzzle",
      title: "Recursion puzzles",
      intro: `
        <p>Four classic problems where recursion is the natural fit. Each one has a tiny base case and a way to shrink the problem. Work out those two things for each before you write any code.</p>`,
      starter: py`
        def flatten(items):
            pass

      `,
      steps: [{
        title: "Solve all four",
        task: `
          <ul>
            <li><code>flatten(items)</code>: turn a list containing numbers and nested lists (to any depth) into one flat list: <code>[1, [2, [3, 4]], 5]</code> becomes <code>[1, 2, 3, 4, 5]</code></li>
            <li><code>deep_sum(items)</code>: add up every number in such a nested list, without calling <code>flatten</code></li>
            <li><code>count_paths(rows, cols)</code>: on a grid, how many routes go from the top-left to the bottom-right square moving only right or down? A 1-row or 1-column grid has exactly 1</li>
            <li><code>is_palindrome(text)</code>: does the text read the same backwards, ignoring spaces and capitals? Compare the first and last characters, then recurse on the middle</li>
          </ul>`,
        hint: [`<p>For each function, ask two questions. What's the simplest input you can answer straight away (an empty list, a grid one square wide)? And how does the answer for a bigger input use the answer for a smaller one?</p>`, `<p>For nested lists, <code>isinstance(x, list)</code> tells you whether to recurse into an item. Paths: the number of routes to a square is the routes from above plus the routes from the left, so <code>count_paths(r - 1, c) + count_paths(r, c - 1)</code>.</p>`],
        tests: [
          { label: "`flatten` handles any depth", code: py`
            assert flatten([1, [2, [3, 4]], 5]) == [1, 2, 3, 4, 5], f"flatten([1, [2, [3, 4]], 5]) should be [1, 2, 3, 4, 5]. Got {flatten([1, [2, [3, 4]], 5])}."
            assert flatten([]) == [] and flatten([[[[7]]]]) == [7] and flatten([[], [1], []]) == [1], "Check empty lists and very deep nesting."
          ` },
          { label: "`deep_sum` adds nested numbers", code: py`
            assert deep_sum([1, [2, [3, 4]], 5]) == 15 and deep_sum([]) == 0 and deep_sum([[[]], [10, [-4]]]) == 6, "deep_sum([1, [2, [3, 4]], 5]) should be 15."
            import ast as _ast
            _f = [n for n in _ast.walk(_ast.parse(__source__)) if isinstance(n, _ast.FunctionDef) and n.name == "deep_sum"]
            assert _f and not any(isinstance(c, _ast.Call) and getattr(c.func, "id", "") == "flatten" for c in _ast.walk(_f[0])), "Write deep_sum without calling flatten."
          ` },
          { label: "`count_paths` counts grid routes", code: py`
            for _r, _c, _w in [(1, 1, 1), (1, 5, 1), (2, 2, 2), (3, 3, 6), (3, 4, 10), (5, 5, 70)]:
                assert count_paths(_r, _c) == _w, f"count_paths({_r}, {_c}) should be {_w}. Got {count_paths(_r, _c)!r}."
          ` },
          { label: "`is_palindrome` ignores spaces and capitals", code: py`
            for _t, _w in [("racecar", True), ("Never odd or even", True), ("python", False), ("", True), ("ab", False), ("A", True)]:
                assert is_palindrome(_t) is _w, f"is_palindrome({_t!r}) should be {_w}."
            assert "[::-1]" not in __source__.replace(" ", ""), "Solve it recursively rather than with [::-1]."
          ` },
        ],
      }],
      solution: py`
        def flatten(items):
            result = []
            for item in items:
                if isinstance(item, list):
                    result.extend(flatten(item))
                else:
                    result.append(item)
            return result


        def deep_sum(items):
            total = 0
            for item in items:
                total += deep_sum(item) if isinstance(item, list) else item
            return total


        def count_paths(rows, cols):
            if rows == 1 or cols == 1:
                return 1
            return count_paths(rows - 1, cols) + count_paths(rows, cols - 1)


        def is_palindrome(text):
            text = text.replace(" ", "").lower()
            if len(text) <= 1:
                return True
            if text[0] != text[-1]:
                return False
            return is_palindrome(text[1:-1])


        print(flatten([1, [2, [3, 4]], 5]), deep_sum([1, [2, 3]]), count_paths(3, 3), is_palindrome("Never odd or even"))
      `,
    },
  ],
  cards: [
    { id: "c-basecase", q: "What two parts does every recursive function need?", a: "A base case that answers directly without recursing, and a recursive case that calls itself on a smaller problem." },
    { id: "c-closure", q: "What is a closure?", a: "An inner function that remembers variables from the function it was created in, even after that outer function has finished." },
    { id: "c-nonlocal", q: "When do you need `nonlocal`?", a: "When an inner function needs to change (not just read) a variable from the enclosing function." },
    { id: "c-decorator", q: "What does `@timer` above `def work():` mean?", a: "It's shorthand for `work = timer(work)`: the function is passed to the decorator and replaced by whatever it returns." },
    { id: "c-yield", q: "What happens when you call a function that contains `yield`?", a: "Nothing runs yet: you get a generator object. The body runs bit by bit, pausing at each `yield`, as values are requested." },
    { id: "c-next", q: "What does this print?", qCode: py`
        def g():
            yield 1
            yield 2

        it = g()
        print(next(it), next(it))`, a: "`1 2`. Each `next()` resumes the generator until its next `yield`." },
  ],
});
