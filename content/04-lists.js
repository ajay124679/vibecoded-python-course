// Chapter 4: Lists and tuples
chapter({
  id: "lists",
  title: "Lists and tuples",
  blurb: "Storing many values in order, changing them, sorting them and unpacking them.",
  items: [
    {
      id: "lists-intro",
      title: "Making lists",
      intro: `
        <p>A list holds several values in order, written in square brackets and separated by commas: <code>[3, 1, 4]</code>. A list can hold any types, even a mix, and can be empty: <code>[]</code>.</p>
        <p>Lists use the same indexing as strings: <code>items[0]</code> is the first item and <code>items[-1]</code> the last. <code>len()</code> counts the items and <code>in</code> checks whether a value is there.</p>
        <p>The big difference from strings is that lists are <em>mutable</em>: you can change them after they're made. Assigning to an index replaces that item, as in <code>items[1] = "new"</code>.</p>`,
      example: py`
        backpack = ["water", "map", "snacks"]
        print(backpack[0], backpack[-1])   # water snacks
        print(len(backpack))               # 3
        print("map" in backpack)           # True

        backpack[1] = "compass"            # replace an item
        print(backpack)

        mixed = [42, "hello", True, 3.5]
        empty = []
        print(len(mixed), len(empty))
      `,
      task: `
        <p>Starting from the <code>planets</code> list:</p>
        <ul>
          <li>create <code>first</code> and <code>last</code> using indexes (a negative one for <code>last</code>)</li>
          <li>replace <code>"Earth"</code> with <code>"Home"</code> by assigning to its index</li>
          <li>create <code>count</code> with <code>len()</code> and <code>has_mars</code> with <code>in</code></li>
        </ul>`,
      starter: py`
        planets = ["Mercury", "Venus", "Earth", "Mars"]

      `,
      hint: [`<p>Indexes start at 0, and <code>-1</code> is always the last item. You can assign to an index the same way you assign to a variable.</p>`, `<p>Earth is the third item, so its index is 2: <code>planets[2] = "Home"</code>.</p>`],
      solution: py`
        planets = ["Mercury", "Venus", "Earth", "Mars"]

        first = planets[0]
        last = planets[-1]
        planets[2] = "Home"
        count = len(planets)
        has_mars = "Mars" in planets

        print(planets, first, last, count, has_mars)
      `,
      tests: [
        { label: "`first` and `last` come from indexes", code: py`
          assert first == "Mercury", f"~first~ should be 'Mercury', but it's {first!r}."
          assert last == "Mars", f"~last~ should be 'Mars', but it's {last!r}."
          assert "[-1]" in __source__.replace(" ", ""), "Use a negative index for ~last~: planets[-1]."
        ` },
        { label: "Earth is replaced by assigning to an index", code: py`
          assert planets == ["Mercury", "Venus", "Home", "Mars"], f"~planets~ should be ['Mercury', 'Venus', 'Home', 'Mars'], but it's {planets}."
          assert "planets[2]=" in __source__.replace(" ", ""), "Replace Earth with planets[2] = 'Home'."
        ` },
        { label: "`count` and `has_mars` are right", code: py`
          assert count == 4, f"~count~ should be 4, but it's {count!r}."
          assert has_mars is True, f"~has_mars~ should be True, but it's {has_mars!r}."
          assert __calls__(__source__, "len"), "Use len(planets) for ~count~."
        ` },
      ],
    },

    {
      id: "list-methods",
      title: "List methods",
      intro: `
        <p>Lists have methods that change them in place:</p>
        <ul>
          <li><code>.append(x)</code> adds to the end, and <code>.extend(other)</code> adds every item from another list</li>
          <li><code>.insert(i, x)</code> puts an item at position <code>i</code></li>
          <li><code>.remove(x)</code> deletes the first matching value, and <code>.pop()</code> removes and returns the last item (or <code>.pop(i)</code> for position <code>i</code>)</li>
          <li><code>.index(x)</code> finds where a value is, and <code>.count(x)</code> counts it</li>
        </ul>
        <p>These methods change the list and return <code>None</code>, so don't write <code>items = items.append(x)</code>: that throws your list away.</p>`,
      example: py`
        queue = ["Ana", "Ben"]
        queue.append("Cai")             # ['Ana', 'Ben', 'Cai']
        queue.insert(0, "Dev")          # ['Dev', 'Ana', 'Ben', 'Cai']
        queue.extend(["Eli", "Fay"])
        queue.remove("Ben")
        served = queue.pop(0)           # takes 'Dev' off the front

        print(served, queue)
        print(queue.index("Cai"), queue.count("Ana"))
      `,
      task: `
        <p>Edit the <code>playlist</code> using list methods (don't retype the list):</p>
        <ul>
          <li>add <code>"Afterglow"</code> to the end</li>
          <li>remove <code>"Rainfall"</code></li>
          <li>put <code>"Overture"</code> at the very start</li>
          <li>take the last song off with <code>.pop()</code> and store it in <code>removed</code></li>
        </ul>
        <p>The finished playlist should be <code>["Overture", "Intro", "Skyline", "Echoes"]</code>.</p>`,
      starter: py`
        playlist = ["Intro", "Skyline", "Rainfall", "Echoes"]

      `,
      hint: [`<p>There's one list method for each bullet: add to the end, remove a value, insert at a position, take the last item off. Do them in the order listed, because the final list depends on it.</p>`, `<p>Do the steps in order: <code>playlist.append("Afterglow")</code>, <code>playlist.remove("Rainfall")</code>, <code>playlist.insert(0, "Overture")</code>, then <code>removed = playlist.pop()</code>, which takes "Afterglow" back off.</p>`],
      solution: py`
        playlist = ["Intro", "Skyline", "Rainfall", "Echoes"]

        playlist.append("Afterglow")
        playlist.remove("Rainfall")
        playlist.insert(0, "Overture")
        removed = playlist.pop()

        print(playlist, removed)
      `,
      tests: [
        { label: "Uses append, remove, insert and pop", code: py`
          for _m in ("append", "remove", "insert", "pop"):
              assert __calls__(__source__, _m), f"Use .{_m}() to change the list."
        ` },
        { label: "`playlist` ends up right", code: py`
          assert playlist == ["Overture", "Intro", "Skyline", "Echoes"], f"~playlist~ should end as ['Overture', 'Intro', 'Skyline', 'Echoes'], but it's {playlist}."
        ` },
        { label: "`removed` is the popped song", code: py`
          assert removed == "Afterglow", f"~removed~ should be 'Afterglow' (the last song when you pop), but it's {removed!r}."
        ` },
      ],
    },

    {
      id: "sorting",
      title: "Slicing, sorting and copying",
      intro: `
        <p>Slices work on lists exactly as on strings: <code>nums[1:4]</code>, <code>nums[:3]</code>, <code>nums[::-1]</code>. A slice is always a new list.</p>
        <p>There are two ways to sort. <code>nums.sort()</code> reorders the list itself and returns <code>None</code>. <code>sorted(nums)</code> leaves the original alone and returns a new sorted list. Both accept <code>reverse=True</code>. The built-ins <code>min()</code>, <code>max()</code> and <code>sum()</code> work on any list of numbers.</p>
        <p>Careful with copying: <code>b = a</code> doesn't copy a list, it gives the <em>same</em> list a second name, so changing <code>b</code> changes <code>a</code>. Use <code>a.copy()</code> or <code>a[:]</code> for a real copy.</p>`,
      example: py`
        nums = [5, 2, 9, 1]
        print(sorted(nums), nums)       # new list; nums unchanged
        nums.sort(reverse=True)
        print(nums)                     # [9, 5, 2, 1]

        print(min(nums), max(nums), sum(nums))

        alias = nums
        alias.append(0)
        print(nums)                     # changed too: same list!

        real_copy = nums.copy()
        real_copy.append(99)
        print(nums, real_copy)          # nums unaffected
      `,
      task: `
        <p>Using <code>scores</code>:</p>
        <ul>
          <li><code>top_three</code>: the three highest scores, highest first, using <code>sorted()</code> and a slice</li>
          <li><code>backup</code>: a real copy of the original list. Then sort <code>scores</code> itself from lowest to highest with <code>.sort()</code>. The backup must stay in the original order</li>
          <li><code>middle</code>: the sorted scores without the lowest and highest, using a slice</li>
          <li><code>spread</code>: the highest minus the lowest, and <code>average</code>: the mean, rounded to 1 place</li>
        </ul>`,
      starter: py`
        scores = [72, 95, 58, 88, 95, 61]

      `,
      hint: [`<p><code>sorted()</code> makes a new list; <code>.sort()</code> changes the list itself. Which one would spoil your backup if you ran it before copying?</p>`, `<p><code>sorted(scores, reverse=True)[:3]</code> gives the top three. Make the copy <em>before</em> sorting: <code>backup = scores.copy()</code>. Then <code>middle = scores[1:-1]</code>, and <code>round(sum(scores) / len(scores), 1)</code>.</p>`],
      solution: py`
        scores = [72, 95, 58, 88, 95, 61]

        top_three = sorted(scores, reverse=True)[:3]
        backup = scores.copy()
        scores.sort()
        middle = scores[1:-1]
        spread = max(scores) - min(scores)
        average = round(sum(scores) / len(scores), 1)

        print(top_three, backup, scores, middle, spread, average)
      `,
      tests: [
        { label: "`top_three` uses sorted() and a slice", code: py`
          assert top_three == [95, 95, 88], f"~top_three~ should be [95, 95, 88], but it's {top_three}."
          assert __calls__(__source__, "sorted"), "Use sorted(scores, reverse=True) for ~top_three~."
        ` },
        { label: "`backup` is a real copy and `scores` is sorted", code: py`
          assert scores == [58, 61, 72, 88, 95, 95], f"~scores~ should be sorted lowest first, but it's {scores}."
          assert backup == [72, 95, 58, 88, 95, 61], f"~backup~ should keep the original order, but it's {backup}. Copy the list before sorting, with .copy()."
          assert backup is not scores, "~backup~ is the same list as ~scores~. Use scores.copy() to make a separate copy."
        ` },
        { label: "`middle` drops the lowest and highest", code: py`
          assert middle == [61, 72, 88, 95], f"~middle~ should be [61, 72, 88, 95], but it's {middle}."
        ` },
        { label: "`spread` and `average` are right", code: py`
          assert spread == 37, f"~spread~ should be 95 - 58 = 37, but it's {spread!r}."
          assert average == 78.2, f"~average~ should be 78.2, but it's {average!r}."
        ` },
      ],
    },

    {
      id: "tuples",
      title: "Tuples and unpacking",
      intro: `
        <p>A tuple is like a list that can't be changed. Write it with round brackets: <code>point = (3, 7)</code>. Tuples suit small, fixed groups of values that belong together, like coordinates or an RGB colour.</p>
        <p><em>Unpacking</em> pulls a sequence apart into separate variables in one line: <code>x, y = point</code>. The number of names must match the number of items, unless you use a starred name to collect "the rest": <code>first, *others = scores</code>.</p>
        <p>Unpacking gives Python its famous one-line swap, <code>a, b = b, a</code>, and lets functions hand back several values at once, as <code>divmod(17, 5)</code> does with <code>(3, 2)</code>.</p>`,
      example: py`
        point = (3, 7)
        x, y = point
        print(x, y)

        a, b = 1, 2
        a, b = b, a           # swap
        print(a, b)           # 2 1

        first, *others = ["gold", "silver", "bronze"]
        print(first, others)

        weeks, days = divmod(17, 7)
        print(weeks, "weeks and", days, "days")
      `,
      task: `
        <ul>
          <li>unpack <code>colour</code> into <code>red</code>, <code>green</code> and <code>blue</code></li>
          <li>swap the values of <code>left</code> and <code>right</code> in a single line</li>
          <li>unpack <code>finishers</code> so <code>winner</code> holds the first name and <code>rest</code> holds a list of the others</li>
          <li>use <code>divmod()</code> to split <code>200</code> minutes into <code>hours</code> and <code>minutes</code></li>
        </ul>`,
      starter: py`
        colour = (255, 128, 0)
        left = "L"
        right = "R"
        finishers = ["Ivy", "Max", "Noor", "Oz"]

      `,
      hint: [`<p>Unpacking puts one name on the left for each value on the right. A <code>*</code> in front of a name collects whatever is left over, and <code>divmod()</code> returns two values at once.</p>`, `<p><code>red, green, blue = colour</code>. Swap: <code>left, right = right, left</code>. Collect the rest: <code>winner, *rest = finishers</code>. And <code>hours, minutes = divmod(200, 60)</code>.</p>`],
      solution: py`
        colour = (255, 128, 0)
        left = "L"
        right = "R"
        finishers = ["Ivy", "Max", "Noor", "Oz"]

        red, green, blue = colour
        left, right = right, left
        winner, *rest = finishers
        hours, minutes = divmod(200, 60)

        print(red, green, blue, left, right, winner, rest, hours, minutes)
      `,
      tests: [
        { label: "The colour is unpacked", code: py`
          assert (red, green, blue) == (255, 128, 0), "Unpack colour with red, green, blue = colour."
        ` },
        { label: "`left` and `right` are swapped in one line", code: py`
          assert (left, right) == ("R", "L"), f"After swapping, left should be 'R' and right 'L'. You have {left!r} and {right!r}."
          assert "left,right=right,left" in __source__.replace(" ", ""), "Swap them in one line: left, right = right, left."
        ` },
        { label: "`winner` and `rest` use a starred name", code: py`
          assert winner == "Ivy" and rest == ["Max", "Noor", "Oz"], f"~winner~ should be 'Ivy' and ~rest~ ['Max', 'Noor', 'Oz']. You have {winner!r} and {rest!r}."
          assert __count__(__source__, "Starred") > 0, "Use a starred name: winner, *rest = finishers."
        ` },
        { label: "`hours` and `minutes` come from divmod()", code: py`
          assert (hours, minutes) == (3, 20), f"200 minutes is 3 hours and 20 minutes. You have {hours!r} and {minutes!r}."
          assert __calls__(__source__, "divmod"), "Use divmod(200, 60)."
        ` },
      ],
    },

    {
      id: "high-scores",
      kind: "project",
      title: "High score table",
      intro: `
        <p>Arcade machines keep a short table of the best scores. Build one: add new scores, keep only the top five, summarise them, and print a podium. Each step builds on the one before, so work down the list.</p>`,
      starter: py`
        scores = [340, 120, 560, 410]

        # Step 1: add the new scores

      `,
      steps: [
        {
          title: "Add the new scores",
          task: `<p>Add <code>275</code> with <code>.append()</code>, then add <code>610</code> and <code>90</code> in a single <code>.extend()</code> call.</p>`,
          hint: `<p><code>scores.extend([610, 90])</code>.</p>`,
          tests: [
            { label: "Uses append and extend", code: py`
              assert __calls__(__source__, "append") and __calls__(__source__, "extend"), "Use .append(275) and .extend([610, 90])."
              assert sorted(scores) == sorted([340, 120, 560, 410, 275, 610, 90]) or len(scores) == 5, "~scores~ should contain all seven scores after step 1."
            ` },
          ],
        },
        {
          title: "Keep the top five",
          task: `<p>Sort <code>scores</code> from highest to lowest in place, then keep only the first five by assigning a slice back to <code>scores</code>.</p>`,
          hint: `<p><code>scores.sort(reverse=True)</code>, then <code>scores = scores[:5]</code>.</p>`,
          tests: [
            { label: "`scores` is the top five, highest first", code: py`
              assert scores == [610, 560, 410, 340, 275], f"~scores~ should be [610, 560, 410, 340, 275], but it's {scores}."
            ` },
          ],
        },
        {
          title: "Summarise",
          task: `<p>Make a tuple <code>stats</code> holding the best score, the worst score in the table and the average rounded to 1 place. Then unpack it into <code>best</code>, <code>worst</code> and <code>average</code>.</p>`,
          hint: `<p><code>stats = (max(scores), min(scores), round(sum(scores) / len(scores), 1))</code>, then <code>best, worst, average = stats</code>.</p>`,
          tests: [
            { label: "`stats` is a tuple, unpacked into three names", code: py`
              assert isinstance(stats, tuple), f"~stats~ should be a tuple, in round brackets. It's a {type(stats).__name__}."
              assert stats == (610, 275, 439.0), f"~stats~ should be (610, 275, 439.0), but it's {stats}."
              assert (best, worst, average) == stats, "Unpack it: best, worst, average = stats."
            ` },
          ],
        },
        {
          title: "Print the podium",
          task: `<p>Print the top three as the last three lines of output, using indexes:</p>
            <div class="codeblock"><pre><code>1st: 610
2nd: 560
3rd: 410</code></pre></div>`,
          hint: `<p><code>print("1st:", scores[0])</code> and so on.</p>`,
          tests: [
            { label: "Prints the podium", code: py`
              _lines = __output__.strip().splitlines()[-3:]
              assert _lines == ["1st: 610", "2nd: 560", "3rd: 410"], "The last three lines should be '1st: 610', '2nd: 560' and '3rd: 410'. Yours are:\n" + "\n".join(_lines)
            ` },
          ],
        },
      ],
      solution: py`
        scores = [340, 120, 560, 410]

        scores.append(275)
        scores.extend([610, 90])

        scores.sort(reverse=True)
        scores = scores[:5]

        stats = (max(scores), min(scores), round(sum(scores) / len(scores), 1))
        best, worst, average = stats

        print("1st:", scores[0])
        print("2nd:", scores[1])
        print("3rd:", scores[2])
      `,
    },
  ],
  cards: [
    { id: "c-append", q: "What's the difference between `a.append([4, 5])` and `a.extend([4, 5])`?", a: "`append` adds the whole list as one item, so you get a list inside a list. `extend` adds 4 and 5 as two separate items." },
    { id: "c-sort", q: "What's the difference between `nums.sort()` and `sorted(nums)`?", a: "`nums.sort()` reorders the list itself and returns `None`. `sorted(nums)` leaves the original alone and returns a new list." },
    { id: "c-alias", q: "What does this print?", qCode: py`
        a = [1, 2]
        b = a
        b.append(3)
        print(a)`, a: "`[1, 2, 3]`. `b = a` doesn't copy; both names point at the same list. Use `a.copy()` for a copy." },
    { id: "c-swap", q: "Swap the values of `x` and `y` in one line.", aCode: py`x, y = y, x`, a: "Tuple unpacking makes the swap a one-liner." },
    { id: "c-star", q: "What are `head` and `tail` after this?", qCode: py`head, *tail = [10, 20, 30]`, a: "`head` is `10` and `tail` is `[20, 30]`. The starred name collects everything left over, as a list." },
    { id: "c-tuple", q: "What's the main difference between a list and a tuple?", a: "Lists can be changed after they're made (mutable); tuples can't (immutable). Tuples suit fixed groups like coordinates." },
  ],
});
