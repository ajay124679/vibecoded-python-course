// Chapter 9: Errors and exceptions
chapter({
  id: "errors",
  title: "Errors and exceptions",
  blurb: "Catching problems with try / except, raising your own errors and defining custom ones.",
  items: [
    {
      id: "try-except",
      title: "try and except",
      intro: `
        <p>When something goes wrong, Python <em>raises an exception</em>, which stops the program unless something catches it. Wrap the risky code in <code>try</code>, and put plan B in an <code>except</code> block naming the error you expect: <code>except ValueError:</code>.</p>
        <p>Name the specific error rather than writing a bare <code>except:</code>. A bare one also swallows typos and bugs you'd want to see. Add <code>as err</code> to get at the error itself, for example to show its message.</p>
        <p>Common ones to catch: <code>ValueError</code> (like <code>int("abc")</code>), <code>ZeroDivisionError</code>, <code>KeyError</code> and <code>IndexError</code>.</p>`,
      example: py`
        def to_number(text):
            try:
                return float(text)
            except ValueError:
                print(f"'{text}' isn't a number")
                return None

        print(to_number("3.7"))
        print(to_number("abc"))

        stock = {"pens": 4}
        try:
            print(stock["rulers"])
        except KeyError as err:
            print("Missing key:", err)
      `,
      task: `
        <ul>
          <li><code>safe_divide(a, b)</code> returns <code>a / b</code>, or <code>None</code> if <code>b</code> is zero. Use <code>try</code> / <code>except ZeroDivisionError</code></li>
          <li><code>safe_int(text, default=0)</code> returns <code>int(text)</code>, or <code>default</code> if the text can't be converted</li>
          <li><code>item_at(items, i)</code> returns <code>items[i]</code>, or the string <code>"nothing there"</code> if the index doesn't exist</li>
        </ul>`,
      starter: py`
        def safe_divide(a, b):
            return a / b


        print(safe_divide(5, 0))
      `,
      hint: [`<p>Put the line that might fail inside <code>try:</code>. Under <code>except</code> plus the error's name, return the fallback. Which error does each risky line raise?</p>`, `<p>Each function has the same shape: <code>try:</code> the risky line with <code>return</code>, then <code>except SomeError:</code> and return the fallback. The errors are <code>ZeroDivisionError</code>, <code>ValueError</code> and <code>IndexError</code>.</p>`],
      solution: py`
        def safe_divide(a, b):
            try:
                return a / b
            except ZeroDivisionError:
                return None


        def safe_int(text, default=0):
            try:
                return int(text)
            except ValueError:
                return default


        def item_at(items, i):
            try:
                return items[i]
            except IndexError:
                return "nothing there"


        print(safe_divide(5, 0), safe_int("12"), safe_int("twelve", -1), item_at([1, 2], 5))
      `,
      tests: [
        { label: "`safe_divide` catches ZeroDivisionError", code: py`
          assert safe_divide(10, 4) == 2.5, "safe_divide(10, 4) should be 2.5."
          try:
              _r = safe_divide(5, 0)
          except ZeroDivisionError:
              raise AssertionError("safe_divide(5, 0) crashed. Catch ZeroDivisionError and return None.")
          assert _r is None, f"safe_divide(5, 0) should return None, but returned {_r!r}."
        ` },
        { label: "`safe_int` falls back to a default", code: py`
          assert safe_int("12") == 12 and safe_int(" 7 ") == 7, "safe_int('12') should return 12."
          assert safe_int("twelve") == 0, "safe_int('twelve') should return 0, the default."
          assert safe_int("3.5", -1) == -1, "safe_int('3.5', -1) should return -1."
        ` },
        { label: "`item_at` catches IndexError", code: py`
          assert item_at(["a", "b"], 1) == "b" and item_at(["a", "b"], -1) == "b", "item_at(['a', 'b'], 1) should return 'b'."
          assert item_at(["a", "b"], 5) == "nothing there", "item_at(['a', 'b'], 5) should return 'nothing there'."
        ` },
        { label: "Uses specific except clauses", code: py`
          import ast as _ast
          _handlers = [_n for _n in _ast.walk(_ast.parse(__source__)) if isinstance(_n, _ast.ExceptHandler)]
          assert len(_handlers) >= 3, "Use try / except in all three functions."
          assert all(_h.type is not None for _h in _handlers), "Name the error in each except, like except ValueError:, instead of a bare except:."
        ` },
      ],
    },

    {
      id: "raise",
      title: "Raising errors",
      intro: `
        <p>Your own code can raise exceptions too. <code>raise ValueError("message")</code> stops the function immediately and sends the error to whoever called it. This is how a function says "I can't do anything sensible with this input", instead of quietly returning a wrong answer.</p>
        <p>Pick the error type that fits: <code>ValueError</code> for a value that's the right type but makes no sense, <code>TypeError</code> for the wrong type entirely. Write a message that says what was wrong.</p>
        <p>The caller decides what to do about it, maybe catching it with <code>try</code> / <code>except</code>, maybe letting it crash the program with a clear message.</p>`,
      example: py`
        def set_volume(level):
            if not 0 <= level <= 10:
                raise ValueError(f"volume must be 0 to 10, not {level}")
            return level

        print(set_volume(7))

        for attempt in [3, 42, -1]:
            try:
                set_volume(attempt)
                print(attempt, "is fine")
            except ValueError as err:
                print("Rejected:", err)
      `,
      task: `
        <ul>
          <li><code>read_age(text)</code> turns text like <code>"15"</code> into an int. If the text isn't a whole number (<code>int()</code> raises <code>ValueError</code> by itself), or the age is below 0 or above 120, it raises a <code>ValueError</code></li>
          <li><code>ages_from(texts)</code> returns a list of the valid ages from a list of strings, skipping any that make <code>read_age</code> raise</li>
        </ul>`,
      starter: py`
        def read_age(text):
            return int(text)


        def ages_from(texts):
            pass
      `,
      hint: [`<p><code>int()</code> already raises <code>ValueError</code> for bad text. For ages out of range, raise one yourself. In <code>ages_from</code>, catch the error so one bad string doesn't stop the whole list.</p>`, `<p>In <code>read_age</code>, after <code>age = int(text)</code>, add <code>if age &lt; 0 or age &gt; 120: raise ValueError("age out of range")</code>. In <code>ages_from</code>, wrap the call in <code>try</code> and use <code>except ValueError: pass</code> (or <code>continue</code>) to skip.</p>`],
      solution: py`
        def read_age(text):
            age = int(text)
            if age < 0 or age > 120:
                raise ValueError("age must be between 0 and 120")
            return age


        def ages_from(texts):
            ages = []
            for text in texts:
                try:
                    ages.append(read_age(text))
                except ValueError:
                    continue
            return ages


        print(ages_from(["12", "x", "130", "40"]))
      `,
      tests: [
        { label: "`read_age` converts valid text", code: py`
          assert read_age("15") == 15 and read_age(" 42 ") == 42, "read_age('15') should return 15."
          assert read_age("0") == 0 and read_age("120") == 120, "0 and 120 are both valid ages."
        ` },
        { label: "`read_age` raises ValueError for bad input", code: py`
          for _bad in ["200", "-1", "abc", "12.5"]:
              try:
                  _got = read_age(_bad)
              except ValueError:
                  pass
              else:
                  raise AssertionError(f"read_age({_bad!r}) should raise a ValueError, but it returned {_got!r}.")
          assert __count__(__source__, "Raise") > 0, "Use raise ValueError(...) for out-of-range ages."
        ` },
        { label: "`ages_from` skips bad values", code: py`
          _r = ages_from(["12", "x", "130", "40", " 7"])
          assert _r == [12, 40, 7], f"ages_from(['12', 'x', '130', '40', ' 7']) should be [12, 40, 7], but returned {_r!r}."
          assert ages_from([]) == [], "ages_from([]) should return []."
        ` },
      ],
    },

    {
      id: "else-finally",
      title: "else, finally and several excepts",
      intro: `
        <p>A <code>try</code> statement can have several <code>except</code> blocks for different errors, checked in order. You can also catch more than one type in a single block: <code>except (ValueError, IndexError):</code>.</p>
        <p>Two optional extras: an <code>else</code> block runs only if the <code>try</code> block raised nothing, which keeps the "success" code separate from the risky part. A <code>finally</code> block runs no matter what, even if an error escapes, so it's the place for tidying up.</p>`,
      example: py`
        def parse_score(text):
            try:
                name, points = text.split("=")
                points = int(points)
            except ValueError:
                print("Bad format:", text)
            else:
                print(f"{name} scored {points}")
            finally:
                print("checked", repr(text))

        parse_score("ana=12")
        parse_score("ben=lots")
        parse_score("no equals sign")
      `,
      task: `
        <p>Write <code>parse_point(text)</code> for text like <code>"3,4"</code>:</p>
        <ul>
          <li>on success, return the tuple <code>(3, 4)</code> as ints, from an <code>else</code> block</li>
          <li>if a part isn't a number, return <code>"not a number"</code></li>
          <li>if there aren't exactly two parts, return <code>"need two values"</code>. Split first, then raise an <code>IndexError</code> yourself when the count is wrong, and catch it in its own <code>except</code></li>
          <li>in a <code>finally</code> block, append the text to the global list <code>log</code> every time, whatever happens</li>
        </ul>`,
      starter: py`
        log = []


        def parse_point(text):
            parts = text.split(",")
            return (int(parts[0]), int(parts[1]))
      `,
      hint: [`<p>Each block has one job: <code>try</code> does the risky work, each <code>except</code> handles one kind of failure, <code>else</code> runs only on success, and <code>finally</code> always runs.</p>`, `<p>Inside <code>try</code>: split, then <code>if len(parts) != 2: raise IndexError</code>, then convert both. Add <code>except ValueError:</code>, <code>except IndexError:</code>, <code>else: return (x, y)</code> and <code>finally: log.append(text)</code>. Appending to a list doesn't need <code>global</code>, because you're changing it, not reassigning it.</p>`],
      solution: py`
        log = []


        def parse_point(text):
            try:
                parts = text.split(",")
                if len(parts) != 2:
                    raise IndexError("wrong number of values")
                x = int(parts[0])
                y = int(parts[1])
            except ValueError:
                return "not a number"
            except IndexError:
                return "need two values"
            else:
                return (x, y)
            finally:
                log.append(text)


        print(parse_point("3,4"), parse_point("3,x"), parse_point("1,2,3"), log)
      `,
      tests: [
        { label: "Returns a tuple on success", code: py`
          assert parse_point("3,4") == (3, 4) and parse_point(" 10 , -2") == (10, -2), f"parse_point('3,4') should return (3, 4), but returned {parse_point('3,4')!r}."
        ` },
        { label: "Handles each kind of bad input", code: py`
          assert parse_point("3,x") == "not a number", f"parse_point('3,x') should return 'not a number', got {parse_point('3,x')!r}."
          assert parse_point("1,2,3") == "need two values", f"parse_point('1,2,3') should return 'need two values', got {parse_point('1,2,3')!r}."
          assert parse_point("7") == "need two values", f"parse_point('7') should return 'need two values', got {parse_point('7')!r}."
        ` },
        { label: "Uses else and finally, and logs every call", code: py`
          import ast as _ast
          _tries = [_n for _n in _ast.walk(_ast.parse(__source__)) if isinstance(_n, _ast.Try)]
          assert any(_t.orelse and _t.finalbody and len(_t.handlers) >= 2 for _t in _tries), "Use one try with two except blocks, an else and a finally."
          log.clear()
          for _t in ["1,2", "a,b", "5"]:
              parse_point(_t)
          assert log == ["1,2", "a,b", "5"], f"Every call should append its text to log in a finally block. log is {log}."
        ` },
      ],
    },

    {
      id: "custom-exceptions",
      title: "Custom exceptions",
      intro: `
        <p>You can define your own exception types. The simplest version is two lines: a class that inherits from <code>Exception</code> (classes get a chapter of their own later). Its name then works with <code>raise</code> and <code>except</code> like any built-in error.</p>
        <p>Custom exceptions make errors self-explanatory and let callers catch exactly your problem and nothing else. Convention: end the name with <code>Error</code>.</p>`,
      example: py`
        class OutOfStockError(Exception):
            pass

        stock = {"pens": 2, "rulers": 0}

        def buy(item):
            if stock.get(item, 0) == 0:
                raise OutOfStockError(f"no {item} left")
            stock[item] -= 1
            return f"bought {item}"

        for item in ["pens", "rulers"]:
            try:
                print(buy(item))
            except OutOfStockError as err:
                print("Sorry:", err)
      `,
      task: `
        <ul>
          <li>define <code>InsufficientFundsError</code>, inheriting from <code>Exception</code></li>
          <li><code>withdraw(balance, amount)</code> returns the new balance. It raises <code>ValueError</code> if the amount isn't positive, and <code>InsufficientFundsError</code> with a message like <code>"need 30 more"</code> if it's more than the balance</li>
          <li><code>try_withdraw(balance, amount)</code> calls <code>withdraw</code> and returns <code>"OK, balance 70"</code> on success, <code>"Declined: need 30 more"</code> for insufficient funds, and <code>"Invalid amount"</code> for a bad amount</li>
        </ul>`,
      starter: py`
        class InsufficientFundsError(Exception):
            pass

      `,
      hint: [`<p>A custom exception is a class that inherits from <code>Exception</code>; its body can be just <code>pass</code>. <code>withdraw</code> raises the errors and <code>try_withdraw</code> catches them and turns each into a message.</p>`, `<p>In <code>withdraw</code>: <code>if amount &lt;= 0: raise ValueError(...)</code>, then <code>if amount &gt; balance: raise InsufficientFundsError(f"need {amount - balance} more")</code>. In <code>try_withdraw</code>, catch each one and use <code>as err</code> to put its message in the reply.</p>`],
      solution: py`
        class InsufficientFundsError(Exception):
            pass


        def withdraw(balance, amount):
            if amount <= 0:
                raise ValueError("amount must be positive")
            if amount > balance:
                raise InsufficientFundsError(f"need {amount - balance} more")
            return balance - amount


        def try_withdraw(balance, amount):
            try:
                new_balance = withdraw(balance, amount)
            except InsufficientFundsError as err:
                return f"Declined: {err}"
            except ValueError:
                return "Invalid amount"
            return f"OK, balance {new_balance}"


        print(try_withdraw(100, 30), try_withdraw(20, 50), try_withdraw(20, -5), sep="\n")
      `,
      tests: [
        { label: "`InsufficientFundsError` is an Exception", code: py`
          assert isinstance(InsufficientFundsError, type) and issubclass(InsufficientFundsError, Exception), "Define class InsufficientFundsError(Exception): pass."
        ` },
        { label: "`withdraw` returns or raises", code: py`
          assert withdraw(100, 30) == 70, "withdraw(100, 30) should return 70."
          try:
              withdraw(20, 50)
          except InsufficientFundsError as _e:
              assert str(_e) == "need 30 more", f"The message should be 'need 30 more', but it's {str(_e)!r}."
          else:
              raise AssertionError("withdraw(20, 50) should raise InsufficientFundsError.")
          for _bad in (0, -5):
              try:
                  withdraw(20, _bad)
              except ValueError:
                  pass
              else:
                  raise AssertionError(f"withdraw(20, {_bad}) should raise ValueError.")
        ` },
        { label: "`try_withdraw` reports each outcome", code: py`
          assert try_withdraw(100, 30) == "OK, balance 70", f"try_withdraw(100, 30) returned {try_withdraw(100, 30)!r}."
          assert try_withdraw(20, 50) == "Declined: need 30 more", f"try_withdraw(20, 50) returned {try_withdraw(20, 50)!r}."
          assert try_withdraw(20, -5) == "Invalid amount", f"try_withdraw(20, -5) returned {try_withdraw(20, -5)!r}."
        ` },
      ],
    },

    {
      id: "safe-calculator",
      kind: "project",
      title: "Safe calculator",
      intro: `
        <p>Build a calculator that reads sums like <code>12 * 4</code>, one per line, until the user types <code>quit</code>, and never crashes, whatever they type. Each part gets its own function so the checker can test it on its own.</p>
        <p>Keep the main loop at the bottom of the file. While checking, the program is run with the input <code>quit</code>, so your loop must stop on that.</p>`,
      input: "12 * 4\n7 / 0\n3 ^ 2\nhello\nquit",
      checkInput: "quit",
      starter: py`
        class CalcError(Exception):
            pass


        # Step 1: calculate(a, op, b)

      `,
      steps: [
        {
          title: "Do the maths",
          task: `<p>Write <code>calculate(a, op, b)</code> for the operators <code>+</code>, <code>-</code>, <code>*</code> and <code>/</code>. Raise <code>CalcError("can't divide by zero")</code> for division by zero and <code>CalcError("unknown operator ^")</code> (with the actual operator) for anything else.</p>`,
          hint: `<p>A <code>match op:</code> works nicely here, with <code>case _:</code> raising the unknown-operator error.</p>`,
          tests: [
            { label: "Calculates with the four operators", code: py`
              for _a, _o, _b, _w in [(6, "+", 2, 8), (6, "-", 2, 4), (6, "*", 2, 12), (6, "/", 4, 1.5)]:
                  assert calculate(_a, _o, _b) == _w, f"calculate({_a}, '{_o}', {_b}) should be {_w}."
            ` },
            { label: "Raises CalcError for bad sums", code: py`
              for _args, _msg in [((1, "/", 0), "can't divide by zero"), ((3, "^", 2), "unknown operator ^"), ((3, "%", 2), "unknown operator %")]:
                  try:
                      calculate(*_args)
                  except CalcError as _e:
                      assert str(_e) == _msg, f"calculate{_args} should raise CalcError({_msg!r}), but the message was {str(_e)!r}."
                  else:
                      raise AssertionError(f"calculate{_args} should raise CalcError.")
            ` },
          ],
        },
        {
          title: "Read a sum",
          task: `<p>Write <code>parse(line)</code> that splits text like <code>"12 * 4"</code> on spaces and returns <code>(12.0, "*", 4.0)</code>. Raise <code>CalcError("use the format: number operator number")</code> if there aren't three parts or a number won't convert.</p>`,
          hint: `<p>Split with <code>line.split()</code>. Convert inside a <code>try</code> and turn a <code>ValueError</code> into your <code>CalcError</code>: <code>except ValueError: raise CalcError(...)</code>.</p>`,
          tests: [
            { label: "Parses good lines", code: py`
              assert parse("12 * 4") == (12.0, "*", 4.0), f"parse('12 * 4') should be (12.0, '*', 4.0), got {parse('12 * 4')!r}."
              assert parse("  2.5 + -1 ") == (2.5, "+", -1.0), "parse('  2.5 + -1 ') should be (2.5, '+', -1.0)."
            ` },
            { label: "Rejects bad lines with CalcError", code: py`
              for _bad in ["hello", "1 +", "a + 2", "1 + 2 + 3"]:
                  try:
                      parse(_bad)
                  except CalcError as _e:
                      assert str(_e) == "use the format: number operator number", f"For {_bad!r} the message should be 'use the format: number operator number'."
                  else:
                      raise AssertionError(f"parse({_bad!r}) should raise CalcError.")
            ` },
          ],
        },
        {
          title: "The main loop",
          task: `<p>At the bottom, loop: read a line with <code>input("&gt; ")</code>, stop on <code>quit</code>, otherwise print <code>= 48.0</code> for a good sum or <code>Error: </code> followed by the message for a <code>CalcError</code>.</p>`,
          hint: `<p><code>while True:</code>, read, <code>if line.strip() == "quit": break</code>, then <code>try:</code> parse and calculate, <code>except CalcError as err: print("Error:", err)</code>.</p>`,
          tests: [
            { label: "Runs a whole session without crashing", code: py`
              _out = __run_main__("12 * 4\n7 / 0\n3 ^ 2\nhello\n10 - 2.5\nquit")
              for _w in ["= 48.0", "Error: can't divide by zero", "Error: unknown operator ^", "Error: use the format: number operator number", "= 7.5"]:
                  assert _w in _out, f"The session should print {_w!r}. Your program printed:\n{_out}"
            ` },
          ],
        },
      ],
      solution: py`
        class CalcError(Exception):
            pass


        def calculate(a, op, b):
            match op:
                case "+":
                    return a + b
                case "-":
                    return a - b
                case "*":
                    return a * b
                case "/":
                    if b == 0:
                        raise CalcError("can't divide by zero")
                    return a / b
                case _:
                    raise CalcError(f"unknown operator {op}")


        def parse(line):
            parts = line.split()
            if len(parts) != 3:
                raise CalcError("use the format: number operator number")
            try:
                return float(parts[0]), parts[1], float(parts[2])
            except ValueError:
                raise CalcError("use the format: number operator number")


        while True:
            line = input("> ")
            if line.strip() == "quit":
                break
            try:
                a, op, b = parse(line)
                print("=", calculate(a, op, b))
            except CalcError as err:
                print("Error:", err)
      `,
    },
  ],
  cards: [
    { id: "c-bare", q: "Why write `except ValueError:` instead of a bare `except:`?", a: "A bare `except` catches every error, including typos and bugs you'd want to see. Naming the error handles only the problem you expected." },
    { id: "c-raise", q: "How do you raise your own error with a message?", aCode: py`raise ValueError("speed can't be negative")`, a: "Pick the error type that fits: `ValueError` means the value makes no sense." },
    { id: "c-finally", q: "In `try` / `except` / `else` / `finally`, when do `else` and `finally` run?", a: "`else` runs only if the `try` block raised nothing. `finally` always runs, error or not." },
    { id: "c-as", q: "How do you get at the error's message inside an `except` block?", aCode: py`
        except ValueError as err:
            print(err)` },
    { id: "c-custom", q: "Define your own exception type called `GameOverError`.", aCode: py`
        class GameOverError(Exception):
            pass` },
    { id: "c-multi", q: "How do you catch two kinds of error in one block?", aCode: py`except (ValueError, KeyError):`, a: "Put the types in a tuple." },
  ],
});
