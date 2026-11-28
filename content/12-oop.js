// Chapter 12: Object-oriented Python
chapter({
  id: "oop",
  title: "Classes and objects",
  blurb: "Designing your own types: attributes, methods, special methods, inheritance and properties.",
  items: [
    {
      id: "classes",
      title: "Classes and objects",
      intro: `
        <p>A class is a blueprint for making objects that bundle data and behaviour together. Each object made from it, called an <em>instance</em>, keeps its own copy of the data.</p>
        <p>The special method <code>__init__</code> runs automatically whenever you create an instance, and it's where you set up the starting data. Its first parameter, <code>self</code>, is the new object itself, so <code>self.name = name</code> stores a value on that particular object. Python passes <code>self</code> for you: you write <code>Plant("Fern")</code>, not <code>Plant(self, "Fern")</code>.</p>
        <p>Other methods are functions defined inside the class. They also take <code>self</code> first, so they can read and change the object's attributes. Call them with a dot: <code>fern.water()</code>.</p>`,
      example: py`
        class Plant:
            def __init__(self, name, height=10):
                self.name = name
                self.height = height
                self.watered = False

            def water(self):
                self.watered = True
                self.height += 2

            def report(self):
                return f"{self.name} is {self.height} cm tall"


        fern = Plant("Fern")
        cactus = Plant("Cactus", 4)
        fern.water()
        print(fern.report())
        print(cactus.report())        # unaffected by watering the fern
      `,
      task: `
        <p>Write a <code>Pet</code> class:</p>
        <ul>
          <li><code>__init__(self, name, species)</code> stores both, and sets <code>energy</code> to 10</li>
          <li><code>play(self)</code> lowers energy by 3, but never below 0</li>
          <li><code>sleep(self)</code> sets energy back to 10</li>
          <li><code>describe(self)</code> returns text like <code>"Biscuit the dog (energy 7)"</code></li>
        </ul>`,
      starter: py`
        class Pet:
            def __init__(self, name, species):
                pass


        biscuit = Pet("Biscuit", "dog")
      `,
      hint: [`<p>Inside a method, <code>self</code> is the object itself. Anything the object should remember needs <code>self.</code> in front, and <code>max()</code> can stop a number dropping below 0.</p>`, `<p>Every attribute needs <code>self.</code> in front: <code>self.energy = 10</code>. In <code>play</code>: <code>self.energy = max(0, self.energy - 3)</code>.</p>`],
      solution: py`
        class Pet:
            def __init__(self, name, species):
                self.name = name
                self.species = species
                self.energy = 10

            def play(self):
                self.energy = max(0, self.energy - 3)

            def sleep(self):
                self.energy = 10

            def describe(self):
                return f"{self.name} the {self.species} (energy {self.energy})"


        biscuit = Pet("Biscuit", "dog")
        biscuit.play()
        print(biscuit.describe())
      `,
      tests: [
        { label: "A new pet has a name, species and 10 energy", code: py`
          _p = Pet("Biscuit", "dog")
          for _a in ("name", "species", "energy"):
              assert hasattr(_p, _a), f"Pet('Biscuit', 'dog') has no ~{_a}~ attribute. Set it in __init__ with self.{_a} = ..."
          assert (_p.name, _p.species, _p.energy) == ("Biscuit", "dog", 10), f"Expected name 'Biscuit', species 'dog' and energy 10. Got {_p.name!r}, {_p.species!r}, {_p.energy!r}."
        ` },
        { label: "`play` and `sleep` change energy", code: py`
          _p = Pet("Mochi", "cat")
          _p.play()
          assert _p.energy == 7, f"After one play(), energy should be 7. It's {_p.energy!r}."
          for _ in range(5):
              _p.play()
          assert _p.energy == 0, f"Energy should never drop below 0. It's {_p.energy!r}."
          _p.sleep()
          assert _p.energy == 10, "After sleep(), energy should be 10."
        ` },
        { label: "`describe` returns a sentence, and pets are independent", code: py`
          _a, _b = Pet("Biscuit", "dog"), Pet("Mochi", "cat")
          _a.play()
          assert _a.describe() == "Biscuit the dog (energy 7)", f"describe() should return 'Biscuit the dog (energy 7)'. Got {_a.describe()!r}."
          assert _b.describe() == "Mochi the cat (energy 10)", "Playing with one pet shouldn't tire the other."
        ` },
      ],
    },

    {
      id: "methods-state",
      title: "Methods and state",
      intro: `
        <p>An object's attributes are its <em>state</em>, and its methods are the only things that should change that state. Good methods keep the object valid: a bank balance that can't go negative, a robot that can't move further than its battery allows.</p>
        <p>Methods can return values as well as changing state, and they can call each other through <code>self</code>, as in <code>self.recharge()</code>. Designing a class means deciding what it knows (attributes) and what it can do (methods).</p>`,
      example: py`
        class Counter:
            def __init__(self, limit):
                self.value = 0
                self.limit = limit

            def click(self):
                if self.value < self.limit:
                    self.value += 1
                    return True
                return False             # refused: at the limit

            def reset(self):
                self.value = 0


        c = Counter(2)
        print(c.click(), c.click(), c.click())   # True True False
        print(c.value)
      `,
      task: `
        <p>Finish the <code>Robot</code> class:</p>
        <ul>
          <li><code>__init__(self, name, battery=100)</code> stores <code>name</code> and <code>battery</code>, and sets <code>distance</code> to 0</li>
          <li><code>move(self, steps)</code>: each step uses 1 battery. Move as many steps as the battery allows, add them to <code>distance</code>, and return how many were actually moved</li>
          <li><code>recharge(self)</code> sets the battery back to 100</li>
          <li><code>status(self)</code> returns text like <code>"Bolt: battery 80%, moved 20 steps"</code></li>
        </ul>`,
      starter: py`
        class Robot:
            def __init__(self, name, battery=100):
                pass

      `,
      hint: [`<p>The robot can't move more steps than it has battery left. Which built-in gives you the smaller of two numbers?</p>`, `<p>In <code>move</code>, <code>moved = min(steps, self.battery)</code> is how far the robot can really go. Subtract it from the battery, add it to the distance, return it.</p>`],
      solution: py`
        class Robot:
            def __init__(self, name, battery=100):
                self.name = name
                self.battery = battery
                self.distance = 0

            def move(self, steps):
                moved = min(steps, self.battery)
                self.battery -= moved
                self.distance += moved
                return moved

            def recharge(self):
                self.battery = 100

            def status(self):
                return f"{self.name}: battery {self.battery}%, moved {self.distance} steps"


        bolt = Robot("Bolt")
        bolt.move(20)
        print(bolt.status())
      `,
      tests: [
        { label: "A new robot is set up", code: py`
          _r = Robot("Bolt")
          assert (getattr(_r, "name", None), getattr(_r, "battery", None), getattr(_r, "distance", None)) == ("Bolt", 100, 0), "Robot('Bolt') should have name 'Bolt', battery 100 and distance 0."
          assert Robot("Tiny", 5).battery == 5, "Robot('Tiny', 5) should start with a battery of 5."
        ` },
        { label: "`move` uses battery and stops when it's empty", code: py`
          _r = Robot("Bolt")
          assert _r.move(30) == 30 and (_r.battery, _r.distance) == (70, 30), "After move(30), battery should be 70 and distance 30."
          _t = Robot("Tiny", 5)
          assert _t.move(8) == 5, "Robot('Tiny', 5).move(8) should only manage 5 steps and return 5."
          assert (_t.battery, _t.distance) == (0, 5) and _t.move(3) == 0, "An empty robot should move 0 steps."
        ` },
        { label: "`recharge` and `status` work", code: py`
          _r = Robot("Bolt")
          _r.move(20)
          assert _r.status() == "Bolt: battery 80%, moved 20 steps", f"status() should return 'Bolt: battery 80%, moved 20 steps'. Got {_r.status()!r}."
          _r.recharge()
          assert _r.battery == 100, "recharge() should set the battery to 100."
        ` },
      ],
    },

    {
      id: "dunder",
      title: "Special methods",
      intro: `
        <p>Methods with double underscores on both sides ("dunder" methods) let your objects plug into Python's built-in behaviour. You never call them directly; Python calls them for you.</p>
        <ul>
          <li><code>__str__</code> decides what <code>print(obj)</code> and <code>str(obj)</code> show. <code>__repr__</code> is the developer-facing version shown in lists and the console</li>
          <li><code>__eq__(self, other)</code> decides what <code>==</code> means</li>
          <li><code>__add__(self, other)</code> makes <code>+</code> work</li>
          <li><code>__len__</code> makes <code>len(obj)</code> work, and <code>__contains__</code> makes <code>in</code> work</li>
        </ul>`,
      example: py`
        class Money:
            def __init__(self, pence):
                self.pence = pence

            def __str__(self):
                return f"£{self.pence / 100:.2f}"

            def __add__(self, other):
                return Money(self.pence + other.pence)

            def __eq__(self, other):
                return self.pence == other.pence


        lunch = Money(450) + Money(125)
        print(lunch)                       # £5.75
        print(lunch == Money(575))         # True
      `,
      task: `
        <p>Write a <code>Vector</code> class for 2D maths:</p>
        <ul>
          <li><code>__init__(self, x, y)</code> stores the coordinates</li>
          <li><code>__str__</code> returns <code>"Vector(3, 4)"</code></li>
          <li><code>__add__</code> returns a new <code>Vector</code> with the coordinates added</li>
          <li><code>__eq__</code> is true when both coordinates match</li>
          <li><code>__abs__</code> returns the length, √(x² + y²), so <code>abs(Vector(3, 4))</code> is <code>5.0</code></li>
        </ul>
        <p>Then write a <code>Playlist</code> class holding a list of song titles, with <code>add(title)</code>, <code>__len__</code> and <code>__contains__</code>.</p>`,
      starter: py`
        class Vector:
            def __init__(self, x, y):
                self.x = x
                self.y = y

      `,
      hint: [`<p>Python calls these methods for you: <code>a + b</code> calls <code>a.__add__(b)</code>, <code>len(p)</code> calls <code>p.__len__()</code> and <code>x in p</code> calls <code>p.__contains__(x)</code>. Each one returns the answer.</p>`, `<p><code>def __add__(self, other): return Vector(self.x + other.x, self.y + other.y)</code>. For the playlist, <code>__len__</code> returns <code>len(self.songs)</code> and <code>__contains__(self, title)</code> returns <code>title in self.songs</code>.</p>`],
      solution: py`
        class Vector:
            def __init__(self, x, y):
                self.x = x
                self.y = y

            def __str__(self):
                return f"Vector({self.x}, {self.y})"

            def __add__(self, other):
                return Vector(self.x + other.x, self.y + other.y)

            def __eq__(self, other):
                return self.x == other.x and self.y == other.y

            def __abs__(self):
                return (self.x ** 2 + self.y ** 2) ** 0.5


        class Playlist:
            def __init__(self):
                self.songs = []

            def add(self, title):
                self.songs.append(title)

            def __len__(self):
                return len(self.songs)

            def __contains__(self, title):
                return title in self.songs


        print(Vector(1, 2) + Vector(2, 2), abs(Vector(3, 4)))
      `,
      tests: [
        { label: "Vectors print, add and compare", code: py`
          assert str(Vector(3, 4)) == "Vector(3, 4)", f"str(Vector(3, 4)) should be 'Vector(3, 4)'. Got {str(Vector(3, 4))!r}."
          _v = Vector(1, 2) + Vector(2, 5)
          assert isinstance(_v, Vector) and (_v.x, _v.y) == (3, 7), "Vector(1, 2) + Vector(2, 5) should be a new Vector(3, 7)."
          assert Vector(1, 2) == Vector(1, 2) and not (Vector(1, 2) == Vector(2, 1)), "== should compare the coordinates."
        ` },
        { label: "abs() gives the length", code: py`
          assert hasattr(Vector, "__abs__"), "Add an __abs__ method so abs(vector) works."
          assert abs(Vector(3, 4)) == 5.0 and abs(Vector(0, 0)) == 0, f"abs(Vector(3, 4)) should be 5.0. Got {abs(Vector(3, 4))!r}."
        ` },
        { label: "Playlist supports len() and in", code: py`
          _p = Playlist()
          assert len(_p) == 0, "A new playlist should have length 0."
          _p.add("Skyline"); _p.add("Echoes")
          assert len(_p) == 2 and "Echoes" in _p and "Rainfall" not in _p, "After adding two songs, len should be 2 and 'Echoes' in playlist should be True."
        ` },
      ],
    },

    {
      id: "inheritance",
      title: "Inheritance",
      intro: `
        <p>A class can <em>inherit</em> from another, written <code>class Dog(Animal):</code>. The new class (the child) gets every attribute and method of the parent for free, and can add its own or replace (<em>override</em>) the parent's.</p>
        <p>When a child needs its own <code>__init__</code>, it should usually still run the parent's, using <code>super().__init__(...)</code>, then set up its extra attributes. <code>super()</code> works in any method, not just <code>__init__</code>.</p>
        <p><code>isinstance(rex, Animal)</code> is true for a <code>Dog</code> too, because a dog <em>is an</em> animal. That "is a" test is a good guide to when inheritance fits.</p>`,
      example: py`
        class Vehicle:
            def __init__(self, name, wheels):
                self.name = name
                self.wheels = wheels

            def describe(self):
                return f"{self.name} has {self.wheels} wheels"


        class Bike(Vehicle):
            def __init__(self, name, gears):
                super().__init__(name, 2)
                self.gears = gears

            def describe(self):
                return super().describe() + f" and {self.gears} gears"


        print(Bike("Racer", 21).describe())
        print(isinstance(Bike("x", 1), Vehicle))
      `,
      task: `
        <ul>
          <li><code>Animal(name)</code> stores the name. <code>speak()</code> returns <code>"..."</code> and <code>intro()</code> returns <code>"Rex says Woof"</code>, using <code>self.speak()</code></li>
          <li><code>Dog</code> and <code>Cat</code> inherit from <code>Animal</code> and override <code>speak()</code> to return <code>"Woof"</code> and <code>"Meow"</code>. They don't need their own <code>intro()</code></li>
          <li><code>ServiceDog</code> inherits from <code>Dog</code>, takes <code>(name, job)</code>, calls <code>super().__init__(name)</code> and stores the job. Its <code>intro()</code> adds <code>" and helps with guiding"</code> (with its job) to the parent's intro</li>
        </ul>`,
      starter: py`
        class Animal:
            def __init__(self, name):
                self.name = name

      `,
      hint: [`<p>Write <code>intro()</code> once, in <code>Animal</code>, and have it call <code>self.speak()</code>. Then each child class only needs its own <code>speak()</code>. <code>super()</code> lets <code>ServiceDog</code> reuse its parent's methods.</p>`, `<p><code>Animal.intro</code> returns <code>f"{self.name} says {self.speak()}"</code>. Because it calls <code>self.speak()</code>, a Dog's intro automatically uses the Dog's <code>speak</code>. In <code>ServiceDog.intro</code>: <code>return super().intro() + f" and helps with {self.job}"</code>.</p>`],
      solution: py`
        class Animal:
            def __init__(self, name):
                self.name = name

            def speak(self):
                return "..."

            def intro(self):
                return f"{self.name} says {self.speak()}"


        class Dog(Animal):
            def speak(self):
                return "Woof"


        class Cat(Animal):
            def speak(self):
                return "Meow"


        class ServiceDog(Dog):
            def __init__(self, name, job):
                super().__init__(name)
                self.job = job

            def intro(self):
                return super().intro() + f" and helps with {self.job}"


        for pet in [Dog("Rex"), Cat("Tom"), ServiceDog("Max", "guiding")]:
            print(pet.intro())
      `,
      tests: [
        { label: "Animal has speak and intro", code: py`
          assert Animal("Blob").intro() == "Blob says ...", f"Animal('Blob').intro() should be 'Blob says ...'. Got {Animal('Blob').intro()!r}."
        ` },
        { label: "Dog and Cat override speak", code: py`
          assert issubclass(Dog, Animal) and issubclass(Cat, Animal), "Dog and Cat should inherit from Animal."
          assert Dog("Rex").intro() == "Rex says Woof" and Cat("Tom").intro() == "Tom says Meow", "Dog('Rex').intro() should be 'Rex says Woof'."
          assert "intro" not in Dog.__dict__ and "intro" not in Cat.__dict__, "Dog and Cat shouldn't define intro(): they inherit it."
        ` },
        { label: "ServiceDog extends Dog with super()", code: py`
          assert issubclass(ServiceDog, Dog), "ServiceDog should inherit from Dog."
          _s = ServiceDog("Max", "guiding")
          assert _s.name == "Max" and _s.job == "guiding", "ServiceDog('Max', 'guiding') should have name 'Max' and job 'guiding'."
          assert _s.intro() == "Max says Woof and helps with guiding", f"Got {_s.intro()!r}."
          assert "super()" in __source__, "Use super() in ServiceDog."
        ` },
      ],
    },

    {
      id: "properties",
      title: "Properties and class methods",
      intro: `
        <p>A <em>class attribute</em> is defined in the class body rather than on <code>self</code>, and is shared by every instance. It's good for constants and for counting instances.</p>
        <p><code>@property</code> turns a method into something that looks like a plain attribute: <code>temp.fahrenheit</code> instead of <code>temp.fahrenheit()</code>. It's worked out fresh each time, so it can never get out of date. A matching <code>@name.setter</code> lets you assign to it too, which is a good place to check values.</p>
        <p><code>@classmethod</code> methods receive the class (<code>cls</code>) instead of an instance, and are mostly used as alternative constructors such as <code>Temperature.from_fahrenheit(212)</code>. <code>@staticmethod</code> methods receive neither; they're plain functions that live in the class because they belong with it.</p>`,
      example: py`
        class Square:
            sides = 4                      # class attribute

            def __init__(self, size):
                self.size = size

            @property
            def area(self):
                return self.size ** 2

            @area.setter
            def area(self, value):
                self.size = value ** 0.5

            @classmethod
            def unit(cls):
                return cls(1)


        s = Square(3)
        print(s.area, Square.sides)        # 9 4
        s.area = 16
        print(s.size)                      # 4.0
        print(Square.unit().area)          # 1
      `,
      task: `
        <p>Write a <code>Temperature</code> class:</p>
        <ul>
          <li>a class attribute <code>created</code>, starting at 0, that <code>__init__</code> increases by 1 for every new temperature</li>
          <li><code>__init__(self, celsius)</code> stores <code>celsius</code></li>
          <li>a <code>fahrenheit</code> property (celsius × 9 ÷ 5 + 32), with a setter that updates <code>celsius</code></li>
          <li>a <code>@classmethod</code> called <code>from_fahrenheit(cls, f)</code> that returns a new <code>Temperature</code></li>
          <li>a <code>@staticmethod</code> called <code>is_freezing(celsius)</code> returning whether it's 0 or below</li>
        </ul>`,
      starter: py`
        class Temperature:
            created = 0

            def __init__(self, celsius):
                self.celsius = celsius

      `,
      hint: [`<p>A class attribute lives in the class body and is shared by every object. <code>@property</code> makes a method read like an attribute, and a matching <code>.setter</code> handles assigning to it.</p>`, `<p>Increase the shared count with <code>Temperature.created += 1</code> (not <code>self.created</code>, which would make a new attribute on just that object). The setter: <code>self.celsius = (value - 32) * 5 / 9</code>. The class method: <code>return cls((f - 32) * 5 / 9)</code>.</p>`],
      solution: py`
        class Temperature:
            created = 0

            def __init__(self, celsius):
                self.celsius = celsius
                Temperature.created += 1

            @property
            def fahrenheit(self):
                return self.celsius * 9 / 5 + 32

            @fahrenheit.setter
            def fahrenheit(self, value):
                self.celsius = (value - 32) * 5 / 9

            @classmethod
            def from_fahrenheit(cls, f):
                return cls((f - 32) * 5 / 9)

            @staticmethod
            def is_freezing(celsius):
                return celsius <= 0


        t = Temperature(100)
        print(t.fahrenheit, Temperature.from_fahrenheit(32).celsius, Temperature.is_freezing(-2))
      `,
      tests: [
        { label: "`fahrenheit` is a property with a setter", code: py`
          _t = Temperature(100)
          assert _t.fahrenheit == 212, f"Temperature(100).fahrenheit should be 212. Got {_t.fahrenheit!r}."
          assert isinstance(Temperature.__dict__.get("fahrenheit"), property), "Make fahrenheit a @property, so it's used without brackets."
          _t.fahrenheit = 32
          assert abs(_t.celsius) < 1e-9, "Setting fahrenheit to 32 should set celsius to 0."
        ` },
        { label: "`from_fahrenheit` is a class method", code: py`
          assert isinstance(Temperature.__dict__.get("from_fahrenheit"), classmethod), "Decorate from_fahrenheit with @classmethod."
          _t = Temperature.from_fahrenheit(212)
          assert isinstance(_t, Temperature) and abs(_t.celsius - 100) < 1e-9, "Temperature.from_fahrenheit(212) should be a Temperature of 100 °C."
        ` },
        { label: "`is_freezing` is a static method", code: py`
          assert isinstance(Temperature.__dict__.get("is_freezing"), staticmethod), "Decorate is_freezing with @staticmethod."
          assert Temperature.is_freezing(0) is True and Temperature.is_freezing(5) is False, "is_freezing(0) should be True and is_freezing(5) False."
        ` },
        { label: "`created` counts every temperature", code: py`
          _before = Temperature.created
          Temperature(1); Temperature(2); Temperature.from_fahrenheit(50)
          assert Temperature.created == _before + 3, f"Making three temperatures should raise Temperature.created by 3 (it went from {_before} to {Temperature.created})."
        ` },
      ],
    },

    {
      id: "bank-system",
      kind: "project",
      title: "Bank system",
      intro: `
        <p>Build the core of a small banking app: accounts that refuse bad transactions, a history of everything that happened, a savings account that earns interest, and a bank that manages accounts and transfers money between them. It pulls together classes, inheritance, special methods and custom exceptions.</p>`,
      starter: py`
        class InsufficientFundsError(Exception):
            pass


        # Step 1: the Account class

      `,
      steps: [
        {
          title: "Accounts",
          task: `<p>Write <code>Account(owner, balance=0)</code> with <code>deposit(amount)</code> and <code>withdraw(amount)</code>. Both raise <code>ValueError</code> for an amount that isn't positive. <code>withdraw</code> raises <code>InsufficientFundsError</code> if the amount is more than the balance.</p>`,
          hint: `<p>Check <code>if amount &lt;= 0</code> first in both methods, then change <code>self.balance</code>.</p>`,
          tests: [
            { label: "Deposits and withdrawals change the balance", code: py`
              _a = Account("Ana", 50)
              _a.deposit(25); _a.withdraw(10)
              assert _a.owner == "Ana" and _a.balance == 65, f"After 50 + 25 - 10, the balance should be 65. It's {_a.balance!r}."
              assert Account("Ben").balance == 0, "The balance should default to 0."
            ` },
            { label: "Bad transactions are refused", code: py`
              _a = Account("Ana", 20)
              for _call in (lambda: _a.deposit(0), lambda: _a.withdraw(-5)):
                  try:
                      _call()
                  except ValueError:
                      pass
                  else:
                      raise AssertionError("Depositing or withdrawing an amount that isn't positive should raise ValueError.")
              try:
                  _a.withdraw(30)
              except InsufficientFundsError:
                  pass
              else:
                  raise AssertionError("Withdrawing 30 from 20 should raise InsufficientFundsError.")
              assert _a.balance == 20, "A refused withdrawal shouldn't change the balance."
            ` },
          ],
        },
        {
          title: "History",
          task: `<p>Give each account a <code>history</code> list. Every successful deposit or withdrawal appends a tuple like <code>("deposit", 25)</code> or <code>("withdraw", 10)</code>. Add a <code>__str__</code> returning <code>"Ana: 65.00"</code> (two decimal places).</p>`,
          hint: `<p>Create <code>self.history = []</code> in <code>__init__</code> and append at the end of each method, after the checks pass.</p>`,
          tests: [
            { label: "Records history and prints nicely", code: py`
              _a = Account("Ana", 50)
              _a.deposit(25); _a.withdraw(10)
              try:
                  _a.withdraw(1000)
              except InsufficientFundsError:
                  pass
              assert _a.history == [("deposit", 25), ("withdraw", 10)], f"history should be [('deposit', 25), ('withdraw', 10)]. It's {_a.history}."
              assert str(_a) == "Ana: 65.00", f"str(account) should be 'Ana: 65.00'. Got {str(_a)!r}."
            ` },
          ],
        },
        {
          title: "Savings",
          task: `<p>Write <code>SavingsAccount(owner, balance=0, rate=0.02)</code>, inheriting from <code>Account</code>. <code>add_interest()</code> deposits balance × rate, rounded to 2 places, and returns the amount added.</p>`,
          hint: `<p>Call <code>super().__init__(owner, balance)</code>, store the rate, and reuse <code>self.deposit()</code> so the interest appears in the history.</p>`,
          tests: [
            { label: "Savings accounts earn interest", code: py`
              assert issubclass(SavingsAccount, Account), "SavingsAccount should inherit from Account."
              _s = SavingsAccount("Cai", 200, rate=0.05)
              assert _s.add_interest() == 10.0 and _s.balance == 210.0, f"5% of 200 is 10, so the balance should become 210. It's {_s.balance!r}."
              assert _s.history[-1] == ("deposit", 10.0), "Interest should show in the history as a deposit."
              assert SavingsAccount("Dee", 100).add_interest() == 2.0, "The default rate is 2%."
            ` },
          ],
        },
        {
          title: "The bank",
          task: `<p>Write <code>Bank</code> with <code>open_account(owner, kind="basic")</code> (returns a new <code>Account</code>, or a <code>SavingsAccount</code> when <code>kind</code> is <code>"savings"</code>), <code>find(owner)</code> (returns the account, or raises <code>KeyError</code>), <code>transfer(from_owner, to_owner, amount)</code> and <code>total()</code> (the sum of all balances). A failed transfer must leave both balances unchanged.</p>`,
          hint: `<p>Keep accounts in a dictionary keyed by owner. In <code>transfer</code>, withdraw first: if that raises, the deposit never happens.</p>`,
          tests: [
            { label: "Opens and finds accounts", code: py`
              _b = Bank()
              _a = _b.open_account("Ana")
              _s = _b.open_account("Ben", kind="savings")
              assert type(_a) is Account and type(_s) is SavingsAccount, "open_account should make an Account, or a SavingsAccount for kind='savings'."
              assert _b.find("Ana") is _a, "find('Ana') should return Ana's account."
              try:
                  _b.find("Zed")
              except KeyError:
                  pass
              else:
                  raise AssertionError("find('Zed') should raise KeyError.")
            ` },
            { label: "Transfers money safely", code: py`
              _b = Bank()
              _b.open_account("Ana").deposit(100)
              _b.open_account("Ben").deposit(20)
              _b.transfer("Ana", "Ben", 30)
              assert (_b.find("Ana").balance, _b.find("Ben").balance) == (70, 50), "After Ana sends Ben 30, they should have 70 and 50."
              try:
                  _b.transfer("Ben", "Ana", 500)
              except InsufficientFundsError:
                  pass
              else:
                  raise AssertionError("Transferring more than the balance should raise InsufficientFundsError.")
              assert (_b.find("Ana").balance, _b.find("Ben").balance) == (70, 50), "A failed transfer shouldn't change either balance."
              assert _b.total() == 120, f"total() should be 120. Got {_b.total()!r}."
            ` },
          ],
        },
      ],
      solution: py`
        class InsufficientFundsError(Exception):
            pass


        class Account:
            def __init__(self, owner, balance=0):
                self.owner = owner
                self.balance = balance
                self.history = []

            def deposit(self, amount):
                if amount <= 0:
                    raise ValueError("deposit must be positive")
                self.balance += amount
                self.history.append(("deposit", amount))

            def withdraw(self, amount):
                if amount <= 0:
                    raise ValueError("withdrawal must be positive")
                if amount > self.balance:
                    raise InsufficientFundsError(f"{self.owner} only has {self.balance}")
                self.balance -= amount
                self.history.append(("withdraw", amount))

            def __str__(self):
                return f"{self.owner}: {self.balance:.2f}"


        class SavingsAccount(Account):
            def __init__(self, owner, balance=0, rate=0.02):
                super().__init__(owner, balance)
                self.rate = rate

            def add_interest(self):
                interest = round(self.balance * self.rate, 2)
                self.deposit(interest)
                return interest


        class Bank:
            def __init__(self):
                self.accounts = {}

            def open_account(self, owner, kind="basic"):
                account = SavingsAccount(owner) if kind == "savings" else Account(owner)
                self.accounts[owner] = account
                return account

            def find(self, owner):
                return self.accounts[owner]

            def transfer(self, from_owner, to_owner, amount):
                source = self.find(from_owner)
                target = self.find(to_owner)
                source.withdraw(amount)
                target.deposit(amount)

            def total(self):
                return sum(a.balance for a in self.accounts.values())


        bank = Bank()
        bank.open_account("Ana").deposit(100)
        bank.open_account("Ben", "savings").deposit(50)
        bank.transfer("Ana", "Ben", 25)
        for account in bank.accounts.values():
            print(account)
      `,
    },
  ],
  cards: [
    { id: "c-self", q: "Inside a method, what is `self`?", a: "The particular object the method was called on. `rex.bark()` runs `bark` with `self` set to `rex`." },
    { id: "c-init", q: "When does `__init__` run?", a: "Automatically, each time a new object is created from the class, as in `Dog(\"Rex\")`. It sets up the starting attributes." },
    { id: "c-str", q: "Which method decides what `print(obj)` shows?", a: "`__str__`. (`__repr__` is the developer-facing version shown in lists and the console.)" },
    { id: "c-super", q: "What does `super().__init__(name)` do inside a child class?", a: "Runs the parent class's `__init__`, so the parent's setup happens before the child adds its own." },
    { id: "c-property", q: "What does `@property` do?", a: "Lets a method be used like an attribute, without brackets: `t.fahrenheit` instead of `t.fahrenheit()`." },
    { id: "c-classattr", q: "What's the difference between `self.count` and `ClassName.count`?", a: "`ClassName.count` is a class attribute shared by every instance. Assigning `self.count = ...` creates a separate attribute on just that one object." },
  ],
});
