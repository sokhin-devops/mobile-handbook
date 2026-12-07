import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'dart',
  title: 'Dart',
  tone: 'fl',
  lede: 'The Dart language questions behind every Flutter interview: types, null safety, OOP, Dart 3 records and patterns, async and isolates, errors, packages and code generation.',
  sections: [
    {
      id: 'basics',
      title: 'Language basics and types',
      short: 'Basics',
      intro: 'Variables, the type system and the runtime model.',
      questions: [
        {
          q: 'What is the difference between `var`, `final` and `const`?',
          level: 'junior',
          a: '`var` declares a mutable variable with an inferred type. `final` can be assigned once, at runtime. `const` is a compile-time constant and is deeply immutable.',
          points: [
            '`const` values are canonicalized: two identical `const` objects are the same instance.',
            'A `final` list can still be mutated; a `const` list cannot.',
            'In Flutter, `const` constructors let the framework skip rebuilding subtrees.',
          ],
          code: {
            lang: 'dart',
            code: 'var count = 0;          // reassignable\nfinal now = DateTime.now(); // set once at runtime\nconst pi = 3.14159;      // compile-time constant\nfinal list = [1, 2];\nlist.add(3);             // OK\nconst fixed = [1, 2];\n// fixed.add(3);         // throws UnsupportedError',
          },
          remember: 'var changes, final is set once, const is known at compile time.',
        },
        {
          q: 'What is the difference between `dynamic`, `Object` and `Object?`?',
          level: 'junior',
          a: '`Object?` is the top type and accepts anything, including null; `Object` accepts any non-null value. Both are statically checked. `dynamic` turns off static checking, so any member access compiles and may fail at runtime.',
          points: [
            'Prefer `Object?` plus type tests over `dynamic`.',
            '`dynamic` is mostly seen with decoded JSON (`Map<String, dynamic>`).',
          ],
          remember: 'Object is checked, dynamic is trusted blindly.',
        },
        {
          q: 'How does string interpolation work and how do you write multi-line strings?',
          level: 'junior',
          a: 'Use `$name` for a simple identifier and `${expr}` for any expression. Triple quotes create multi-line strings, and an `r` prefix creates a raw string with no escapes.',
          code: {
            lang: 'dart',
            code: "final name = 'Ana';\nprint('Hi $name, you have ${items.length} items');\nfinal sql = '''\nSELECT *\nFROM users''';\nfinal path = r'C:\\temp\\n';",
          },
          remember: "$x for names, ${...} for expressions, r'' for raw.",
        },
        {
          q: 'What are the cascade (`..`) and spread (`...`) operators?',
          level: 'mid',
          a: 'The cascade `..` performs several operations on the same object and returns that object. The spread `...` inserts all elements of a collection into a collection literal; `...?` skips null.',
          points: [
            'Use `?..` to start a cascade on a nullable receiver.',
            'Collection `if` and `for` combine well with spread in widget lists.',
          ],
          code: {
            lang: 'dart',
            code: "final paint = Paint()\n  ..color = Colors.red\n  ..strokeWidth = 2;\nfinal all = [...defaults, ...?extra, if (isAdmin) 'admin'];",
          },
          remember: '.. keeps the receiver; ... unpacks a collection.',
        },
        {
          q: 'How are Dart programs compiled for development and for release?',
          level: 'mid',
          a: 'In development Dart runs on the VM with a JIT compiler, which enables hot reload. Release builds use AOT compilation to native machine code for fast startup and predictable performance. For the web, Dart compiles to JavaScript or WebAssembly.',
          points: [
            'Hot reload injects updated source into the running VM and keeps state.',
            'AOT removes the JIT, so reflection via `dart:mirrors` is not available in Flutter.',
            'Tree shaking removes unused code in release builds.',
          ],
          remember: 'JIT for hot reload, AOT for shipping.',
        },
        {
          q: 'What is sound typing in Dart, and what does type promotion mean?',
          level: 'senior',
          a: "Sound typing guarantees an expression of static type `T` always evaluates to a `T` at runtime, which allows the compiler to optimize. Type promotion means the analyzer narrows a variable's type after a check such as `is` or `!= null`.",
          points: [
            'Promotion works on local variables and, since Dart 3.2, on private final fields.',
            'Public fields do not promote, because a getter override could return a different value.',
            'Copy to a local variable when promotion fails.',
          ],
          code: {
            lang: 'dart',
            code: 'void show(Object value) {\n  if (value is String) {\n    print(value.length); // promoted to String\n  }\n}',
          },
          remember: 'Sound types never lie; promotion narrows after a check.',
        },
      ],
    },
    {
      id: 'null-safety',
      title: 'Null safety',
      short: 'Null safety',
      questions: [
        {
          q: 'What is sound null safety?',
          level: 'junior',
          a: 'Types are non-nullable by default; a variable can hold null only if its type ends with `?`. The compiler rejects code that might use a null value where a non-null value is required.',
          points: [
            'Turns runtime null errors into compile-time errors.',
            'Dart 3 requires sound null safety for all code.',
          ],
          remember: 'No ? means never null.',
        },
        {
          q: 'Explain the `?.`, `??`, `??=` and `!` operators.',
          level: 'junior',
          a: '`?.` accesses a member only if the receiver is not null. `??` supplies a fallback for null, and `??=` assigns only when the variable is null. `!` asserts a value is not null and throws if it is.',
          points: [
            'Treat each `!` as a possible crash; prefer a check or a fallback.',
            'Since Dart 3.8, `?` in collection literals (`[?maybe]`) adds an element only when non-null.',
          ],
          code: {
            lang: 'dart',
            code: 'final len = user?.name?.length ?? 0;\ncache ??= {};\nfinal id = maybeId!; // throws if null',
          },
          remember: '?. skips, ?? defaults, ! bets the app.',
        },
        {
          q: 'What does the `late` keyword do?',
          level: 'mid',
          a: '`late` declares a non-nullable variable that is initialized after declaration. Reading it before assignment throws a `LateInitializationError`. With an initializer, `late` makes it lazy.',
          points: [
            'Common for fields set in `initState`, such as controllers.',
            'It moves the check from compile time to runtime, so use it sparingly.',
            '`late final` allows exactly one assignment.',
          ],
          code: {
            lang: 'dart',
            code: 'late final AnimationController controller;\nlate final config = loadConfig(); // runs on first access',
          },
          remember: 'late = I promise to set it before reading.',
        },
        {
          q: 'Why does `if (this.name != null) use(name)` sometimes fail to compile?',
          level: 'mid',
          a: 'Type promotion does not apply to public or non-final fields, because a subclass getter or another call could change the value between the check and the use. Copy the field into a local variable or use a pattern.',
          code: {
            lang: 'dart',
            code: 'final name = this.name;\nif (name != null) use(name);\n// or\nif (this.name case final n?) use(n);',
          },
          remember: 'Fields do not promote; copy to a local first.',
        },
        {
          q: 'How do you migrate or interoperate with APIs that return platform or JSON data that may be null?',
          level: 'senior',
          a: 'Treat external data as nullable at the boundary, validate it once, and convert it to non-nullable domain types. Keep `!` and `as` casts out of the domain layer.',
          points: [
            'Parse JSON into typed models with explicit defaults or errors.',
            'Platform channel results are always nullable; check them.',
            'Fail fast with a clear exception instead of spreading nullable types everywhere.',
          ],
          remember: 'Nullable at the edge, non-null in the core.',
        },
      ],
    },
    {
      id: 'oop',
      title: 'Classes, mixins and extensions',
      short: 'OOP',
      intro: 'Constructors, inheritance, mixins, extensions and Dart 3 class modifiers.',
      questions: [
        {
          q: 'What kinds of constructors does Dart support?',
          level: 'junior',
          a: 'Generative constructors (default and named), `const` constructors, factory constructors and redirecting constructors. Initializing formals such as `this.x` and `super.key` reduce boilerplate.',
          points: [
            'A `factory` can return a cached instance or a subtype.',
            'Initializer lists run before the body and can set final fields.',
          ],
          code: {
            lang: 'dart',
            code: "class Point {\n  const Point(this.x, this.y);\n  const Point.origin() : this(0, 0);\n  factory Point.fromJson(Map<String, Object?> j) =>\n      Point(j['x'] as int, j['y'] as int);\n  final int x, y;\n}",
          },
          remember: 'Generative builds, factory decides, const canonicalizes.',
        },
        {
          q: 'What is the difference between `extends`, `implements` and `with`?',
          level: 'junior',
          a: "`extends` inherits implementation from one superclass. `implements` promises to satisfy another type's interface without inheriting code. `with` mixes in the members of one or more mixins.",
          points: [
            'Every class implicitly defines an interface.',
            'Mixins provide multiple reuse without multiple inheritance.',
          ],
          remember: 'extends inherits, implements promises, with mixes in.',
        },
        {
          q: 'What is a mixin and when would you use one?',
          level: 'mid',
          a: 'A mixin is a reusable set of members that can be applied to classes with `with`. Use it to share behavior across unrelated class hierarchies. An `on` clause restricts which classes may use it.',
          points: [
            'Mixins cannot have generative constructors.',
            'Order matters: later mixins override earlier ones.',
            'Flutter example: `SingleTickerProviderStateMixin`.',
          ],
          code: {
            lang: 'dart',
            code: "mixin Logger {\n  void log(String msg) => print('[$runtimeType] $msg');\n}\n\nclass Repo with Logger {\n  void save() => log('saved');\n}",
          },
          remember: 'Mixins share behavior sideways, not down a hierarchy.',
        },
        {
          q: 'What are extension methods and extension types?',
          level: 'mid',
          a: 'Extension methods add members to an existing type without subclassing; they are resolved statically. Extension types (Dart 3.3) wrap an existing type in a zero-cost compile-time type with its own API.',
          points: [
            'Extensions do not work on `dynamic` receivers.',
            'Extension types are erased at runtime, so they are not a security boundary.',
            'Good for IDs: `extension type UserId(String value) {}`.',
          ],
          code: {
            lang: 'dart',
            code: 'extension on String {\n  String get capitalized =>\n      isEmpty ? this : this[0].toUpperCase() + substring(1);\n}\n\nextension type UserId(String value) {}',
          },
          remember: 'Extensions add methods; extension types add a type for free.',
        },
        {
          q: 'Explain the Dart 3 class modifiers `sealed`, `final`, `base` and `interface`.',
          level: 'senior',
          a: '`sealed` allows subtypes only in the same library and enables exhaustive switches. `final` blocks extending and implementing outside the library. `base` allows extending but not implementing, and `interface` allows implementing but not extending.',
          points: [
            '`sealed` classes are implicitly abstract.',
            '`base` guarantees every subtype inherits your implementation and private members.',
            'Modifiers matter most for package authors who need to evolve APIs safely.',
            '`mixin class` lets a type be used both as a class and a mixin.',
          ],
          remember:
            'sealed = closed family, final = closed, base = extend only, interface = implement only.',
        },
        {
          q: 'How do you implement value equality for a class?',
          level: 'senior',
          a: 'Override `operator ==` and `hashCode` together, using the same fields. In practice, use records, `freezed` or `equatable` to avoid hand-written mistakes.',
          points: [
            'Breaking the `==`/`hashCode` contract corrupts sets and maps.',
            'Use `Object.hash` for combining fields.',
            'Mutable fields in `hashCode` cause lost entries in hash collections.',
          ],
          code: {
            lang: 'dart',
            code: '@override\nbool operator ==(Object other) =>\n    other is Point && other.x == x && other.y == y;\n\n@override\nint get hashCode => Object.hash(x, y);',
          },
          remember: 'Override == and hashCode together, or not at all.',
        },
      ],
    },
    {
      id: 'records-patterns',
      title: 'Records and patterns',
      short: 'Patterns',
      intro: 'Dart 3 features for structured data and pattern matching.',
      questions: [
        {
          q: 'What is a record?',
          level: 'junior',
          a: 'A record is an anonymous, immutable, fixed-size aggregate of values with positional and named fields. Records have structural value equality.',
          points: [
            'Ideal for returning multiple values from a function.',
            'For data with behavior or used widely, prefer a named class.',
          ],
          code: {
            lang: 'dart',
            code: "(int, String) pair = (1, 'one');\n({double lat, double lng}) loc = (lat: 1.0, lng: 2.0);\nprint(pair.$1); // 1\nprint(loc.lat);",
          },
          remember: 'Records: tuples with value equality.',
        },
        {
          q: 'How do you destructure values with patterns?',
          level: 'junior',
          a: 'Use a pattern on the left of a declaration or assignment to unpack records, lists, maps and objects into variables.',
          code: {
            lang: 'dart',
            code: "final (name, age) = getUser();\nfinal [first, ...rest] = numbers;\nfinal {'id': id} = json;\nvar a = 1, b = 2;\n(a, b) = (b, a); // swap",
          },
          remember: 'Patterns unpack data where you declare it.',
        },
        {
          q: 'What are switch expressions and how do guards work?',
          level: 'mid',
          a: 'A switch expression returns a value and uses `=>` arms. Each case is a pattern, and a `when` clause adds a guard condition.',
          points: ['No `break` needed; cases do not fall through.', '`_` is the wildcard pattern.'],
          code: {
            lang: 'dart',
            code: "String label(int code) => switch (code) {\n  200 => 'OK',\n  >= 400 && < 500 => 'Client error',\n  final c when c >= 500 => 'Server error $c',\n  _ => 'Other',\n};",
          },
          remember: 'switch expression = patterns + guards + a value.',
        },
        {
          q: 'How do sealed classes and patterns give exhaustiveness checking?',
          level: 'mid',
          a: 'When you switch over a sealed type, the compiler knows every subtype and reports an error if a case is missing. Adding a new subtype then flags every switch that must handle it.',
          code: {
            lang: 'dart',
            code: "sealed class Result {}\nclass Ok extends Result { Ok(this.data); final String data; }\nclass Err extends Result { Err(this.error); final Object error; }\n\nString show(Result r) => switch (r) {\n  Ok(:final data) => data,\n  Err(:final error) => 'Failed: $error',\n};",
          },
          remember: 'sealed + switch = the compiler checks every case.',
        },
        {
          q: 'What is the `if-case` statement and when is it better than `is` checks?',
          level: 'senior',
          a: '`if (value case pattern)` matches and binds in one step, which is concise for validating nested data such as JSON. It replaces chains of `is` checks and casts.',
          points: [
            'Map patterns ignore extra keys; list patterns require exact length unless you use `...`.',
            'Failed matches simply skip the branch, with no exceptions.',
          ],
          code: {
            lang: 'dart',
            code: "if (json case {'user': {'name': String name, 'age': int age}}) {\n  print('$name is $age');\n}",
          },
          remember: 'if-case: validate shape and bind values at once.',
        },
      ],
    },
    {
      id: 'collections-generics',
      title: 'Collections and generics',
      short: 'Collections',
      questions: [
        {
          q: 'What are the core collection types in Dart?',
          level: 'junior',
          a: '`List` is an ordered, indexable sequence; `Set` holds unique items; `Map` stores key-value pairs. All are generic and have literal syntax.',
          points: [
            'Default `Set` and `Map` literals keep insertion order (`LinkedHashSet`, `LinkedHashMap`).',
            'Use `List.unmodifiable` or `const` for read-only collections.',
          ],
          remember: 'List orders, Set dedups, Map looks up.',
        },
        {
          q: 'What is the difference between an `Iterable` and a `List`?',
          level: 'junior',
          a: 'An `Iterable` is a lazy sequence you can loop over; methods such as `map` and `where` return lazy iterables. A `List` is concrete and indexable.',
          points: [
            'Lazy iterables re-run their callbacks on every iteration.',
            'Call `.toList()` once if you will iterate more than once.',
          ],
          remember: 'map/where are lazy until toList.',
        },
        {
          q: 'How do generics and bounded types work?',
          level: 'mid',
          a: 'Generics parameterize classes and functions over types. `extends` sets an upper bound so you can use members of that bound inside the generic code.',
          code: {
            lang: 'dart',
            code: 'T maxOf<T extends Comparable<T>>(List<T> items) =>\n    items.reduce((a, b) => a.compareTo(b) >= 0 ? a : b);',
          },
          remember: 'T extends X lets you call X methods on T.',
        },
        {
          q: 'Are Dart generics reified? Why does it matter?',
          level: 'mid',
          a: 'Yes. Unlike Java, Dart keeps type arguments at runtime, so `list is List<int>` works and casts are checked.',
          points: [
            '`List<dynamic>` from JSON is not a `List<String>`; use `.cast<String>()` or map it.',
            'Generic classes are covariant, so assigning a `List<int>` to `List<num>` and adding a double throws at runtime.',
          ],
          remember: 'Dart remembers type arguments at runtime.',
        },
        {
          q: 'What are covariance pitfalls in Dart generics and how do you avoid them?',
          level: 'senior',
          a: 'Dart generics are covariant by default, which is unsound for writes and is caught with runtime checks. Avoid writing into collections typed with a supertype, and prefer read-only interfaces like `Iterable` in APIs.',
          points: [
            'The `covariant` keyword deliberately tightens a parameter type in an override.',
            'Experimental variance annotations (`in`, `out`) are not yet stable.',
          ],
          remember: 'Covariant generics: safe to read, risky to write.',
        },
      ],
    },
    {
      id: 'async',
      title: 'Async, streams and isolates',
      short: 'Async',
      intro: 'Futures, streams, the event loop and true parallelism.',
      questions: [
        {
          q: 'What is a `Future` and how do `async` and `await` work?',
          level: 'junior',
          a: 'A `Future` represents a value or error that will be available later. An `async` function returns a `Future`, and `await` pauses that function until the future completes without blocking the thread.',
          points: [
            'Use `try`/`catch` around `await` for errors.',
            'An unawaited future that fails reports an uncaught error.',
          ],
          code: {
            lang: 'dart',
            code: 'Future<User> loadUser() async {\n  final res = await http.get(uri);\n  return User.fromJson(jsonDecode(res.body));\n}',
          },
          remember: 'await pauses the function, not the thread.',
        },
        {
          q: 'What is a `Stream`, and how is it different from a `Future`?',
          level: 'junior',
          a: 'A `Future` delivers one result; a `Stream` delivers a sequence of events over time. You consume a stream with `listen` or `await for`.',
          points: [
            'Single-subscription streams allow one listener; broadcast streams allow many.',
            'Always cancel `StreamSubscription`s you no longer need.',
          ],
          remember: 'Future = one value later; Stream = many values over time.',
        },
        {
          q: 'Explain the Dart event loop and microtasks.',
          level: 'mid',
          a: 'Each isolate runs a single-threaded event loop. It first drains the microtask queue completely, then takes the next event from the event queue (I/O, timers, gestures).',
          points: [
            '`then` callbacks on completed futures and `scheduleMicrotask` use the microtask queue.',
            '`Timer` and `Future.delayed` use the event queue.',
            'A long microtask chain starves events and freezes the UI.',
          ],
          code: {
            lang: 'dart',
            code: "print('1');\nFuture(() => print('4'));\nscheduleMicrotask(() => print('3'));\nprint('2');\n// Output: 1 2 3 4",
          },
          remember: 'Sync first, then all microtasks, then the next event.',
        },
        {
          q: 'How do you run several futures in parallel and wait for all of them?',
          level: 'mid',
          a: 'Start them without awaiting, then use `Future.wait` or the record `.wait` extension. This is concurrent I/O, not multithreading.',
          code: {
            lang: 'dart',
            code: 'final (user, orders) = await (fetchUser(), fetchOrders()).wait;',
          },
          points: [
            'Awaiting one after another runs them sequentially and adds latencies.',
            'If any future fails, `.wait` throws a `ParallelWaitError` with partial results.',
          ],
          remember: 'Start first, await together.',
        },
        {
          q: 'What is an isolate and when should you use one?',
          level: 'mid',
          a: 'An isolate is an independent worker with its own memory and event loop; isolates communicate only by passing messages. Use one for CPU-heavy work such as parsing large JSON or image processing that would otherwise cause jank.',
          points: [
            '`Isolate.run` is the simplest API for one-off work; Flutter also offers `compute`.',
            'No shared mutable memory means no locks, but messages are copied.',
            'I/O does not need an isolate; it is already asynchronous.',
          ],
          code: {
            lang: 'dart',
            code: 'final items = await Isolate.run(() {\n  return (jsonDecode(bigJson) as List)\n      .map((e) => Item.fromJson(e))\n      .toList();\n});',
          },
          remember: 'Async for waiting, isolates for computing.',
        },
        {
          q: 'How do you create and transform streams, and what is `async*`?',
          level: 'senior',
          a: 'An `async*` function returns a `Stream` and emits values with `yield`. You can also use a `StreamController`, and transform streams with `map`, `where`, `asyncMap` or a `StreamTransformer`.',
          points: [
            'Close `StreamController`s to avoid leaks.',
            'Generators are lazy and pause while the listener is paused.',
            'Packages like `rxdart` add debounce, combineLatest and more.',
          ],
          code: {
            lang: 'dart',
            code: 'Stream<int> ticks(int max) async* {\n  for (var i = 0; i < max; i++) {\n    await Future.delayed(const Duration(seconds: 1));\n    yield i;\n  }\n}',
          },
          remember: 'async* + yield = a stream generator.',
        },
        {
          q: 'How do you keep a long-lived background isolate and talk to it?',
          level: 'senior',
          a: 'Spawn it with `Isolate.spawn`, exchange `SendPort`s through a `ReceivePort`, and send requests and responses as messages. Close ports and kill the isolate when done.',
          points: [
            'Spawning has a cost, so reuse a worker for repeated tasks.',
            'Only sendable objects can cross; closures with captured state may fail.',
            'Background isolates can use plugins via `BackgroundIsolateBinaryMessenger`.',
          ],
          remember: 'Long-lived isolate = spawn once, talk via ports.',
        },
      ],
    },
    {
      id: 'errors',
      title: 'Error handling',
      short: 'Errors',
      questions: [
        {
          q: 'What is the difference between an `Exception` and an `Error` in Dart?',
          level: 'junior',
          a: '`Exception` signals an expected failure the program should handle, such as a network failure. `Error` signals a programming bug, such as a failed assertion or a range error, and usually should not be caught.',
          remember: 'Catch Exceptions, fix Errors.',
        },
        {
          q: 'How do `try`, `on`, `catch`, `finally` and `rethrow` work together?',
          level: 'junior',
          a: '`on Type` catches a specific type, `catch (e, s)` binds the error and stack trace, and `finally` always runs. `rethrow` re-throws while keeping the original stack trace.',
          code: {
            lang: 'dart',
            code: "try {\n  await repo.save(item);\n} on SocketException {\n  showOffline();\n} catch (e, s) {\n  log.error('save failed', e, s);\n  rethrow;\n} finally {\n  setLoading(false);\n}",
          },
          remember: 'on for types, catch for details, rethrow keeps the trace.',
        },
        {
          q: 'How are errors handled in futures and streams?',
          level: 'mid',
          a: 'With `await`, use normal `try`/`catch`. Without it, use `catchError` on futures and `onError` on stream listeners. A stream error does not cancel the subscription unless `cancelOnError` is true.',
          points: [
            'Errors in fire-and-forget futures surface as uncaught errors.',
            'Use `unawaited` from `dart:async` to mark intentional fire-and-forget.',
          ],
          remember: 'Await to catch; otherwise attach a handler.',
        },
        {
          q: 'How would you model failures without exceptions?',
          level: 'mid',
          a: 'Return a sealed `Result` type with success and failure subtypes, and switch on it exhaustively. This makes failure part of the function signature.',
          points: [
            'Callers cannot forget to handle the failure case.',
            'Keep exceptions for truly unexpected problems.',
          ],
          remember: 'A sealed Result makes failure visible in the type.',
        },
        {
          q: 'How do you catch all uncaught errors in a Flutter app?',
          level: 'senior',
          a: 'Set `FlutterError.onError` for framework errors and `PlatformDispatcher.instance.onError` for uncaught async errors, and forward both to a crash reporter. `runZonedGuarded` is an older alternative.',
          code: {
            lang: 'dart',
            code: 'FlutterError.onError = (details) =>\n    crashlytics.recordFlutterFatalError(details);\nPlatformDispatcher.instance.onError = (error, stack) {\n  crashlytics.recordError(error, stack, fatal: true);\n  return true;\n};',
          },
          remember: 'Two hooks: FlutterError.onError and PlatformDispatcher.onError.',
        },
      ],
    },
    {
      id: 'packages',
      title: 'Packages and pub',
      short: 'Packages',
      questions: [
        {
          q: 'What is `pubspec.yaml` and what does `pubspec.lock` do?',
          level: 'junior',
          a: '`pubspec.yaml` declares the package name, SDK constraints, dependencies, dev dependencies and assets. `pubspec.lock` records the exact resolved versions so builds are reproducible.',
          points: [
            'Commit `pubspec.lock` for apps; libraries usually do not.',
            '`dev_dependencies` are for tools and tests, not shipped code.',
          ],
          code: {
            lang: 'plain',
            code: 'environment:\n  sdk: ^3.6.0\ndependencies:\n  flutter:\n    sdk: flutter\n  dio: ^5.7.0\ndev_dependencies:\n  build_runner: ^2.4.0',
          },
          remember: 'yaml is what you want, lock is what you got.',
        },
        {
          q: 'What does the caret `^` mean in a version constraint?',
          level: 'junior',
          a: '`^1.2.3` means at least 1.2.3 and below 2.0.0, so it accepts compatible updates under semantic versioning. For 0.x versions, `^0.4.1` means below 0.5.0.',
          remember: 'Caret = up to the next breaking version.',
        },
        {
          q: 'What is the difference between `pub get`, `pub upgrade` and `pub outdated`?',
          level: 'mid',
          a: '`pub get` installs versions from the lock file when possible. `pub upgrade` resolves the newest versions allowed by constraints and updates the lock. `pub outdated` reports which dependencies have newer versions.',
          points: [
            '`pub upgrade --major-versions` also bumps constraints in `pubspec.yaml`.',
            'Use `dependency_overrides` only temporarily to resolve conflicts.',
          ],
          remember: 'get respects the lock, upgrade rewrites it.',
        },
        {
          q: 'How do you evaluate a third-party package before adding it?',
          level: 'mid',
          a: 'Check pub.dev scores, publisher verification, maintenance activity, open issues, platform support and license. Also consider its transitive dependencies and whether you could write the code yourself.',
          points: [
            'Wrap critical packages behind your own interface so they can be replaced.',
            'Abandoned packages block SDK upgrades.',
          ],
          remember: 'Every dependency is code you now maintain.',
        },
        {
          q: 'How would you structure a large Dart codebase into packages?',
          level: 'senior',
          a: 'Split features or layers into local packages referenced by `path`, and use a workspace (pub workspaces since Dart 3.6, or Melos) to share one resolution. This enforces boundaries and speeds up analysis.',
          points: [
            'Expose a small public API via `lib/` and hide internals in `lib/src/`.',
            'Pub workspaces share a single lock file across packages.',
            'Too many tiny packages add overhead without benefit.',
          ],
          remember: 'Packages enforce boundaries that folders only suggest.',
        },
      ],
    },
    {
      id: 'codegen',
      title: 'Code generation',
      short: 'Codegen',
      questions: [
        {
          q: 'Why does Dart rely on code generation instead of reflection?',
          level: 'junior',
          a: 'Flutter compiles AOT and tree-shakes, so runtime reflection (`dart:mirrors`) is not available. Generators produce plain Dart at build time for JSON, equality, routing and dependency injection.',
          remember: 'No mirrors in Flutter, so we generate code.',
        },
        {
          q: 'How do you run `build_runner`?',
          level: 'junior',
          a: 'Add `build_runner` and the generators as dev dependencies, then run `dart run build_runner build` once or `watch` for continuous generation. Generated files usually end in `.g.dart` or `.freezed.dart`.',
          code: {
            lang: 'plain',
            code: 'dart run build_runner build --delete-conflicting-outputs\ndart run build_runner watch',
          },
          remember: 'build once, watch while coding.',
        },
        {
          q: 'How does `json_serializable` work?',
          level: 'mid',
          a: 'Annotate a class with `@JsonSerializable()`, add a `part` directive, and the generator writes `_$XFromJson` and `_$XToJson` functions. Field options such as `@JsonKey(name: ...)` control mapping.',
          code: {
            lang: 'dart',
            code: "part 'user.g.dart';\n\n@JsonSerializable()\nclass User {\n  User(this.id, this.name);\n  final int id;\n  @JsonKey(name: 'full_name')\n  final String name;\n  factory User.fromJson(Map<String, dynamic> j) => _$UserFromJson(j);\n  Map<String, dynamic> toJson() => _$UserToJson(this);\n}",
          },
          remember: 'Annotate, add part, run build_runner.',
        },
        {
          q: 'What does `freezed` give you?',
          level: 'mid',
          a: '`freezed` generates immutable data classes with `copyWith`, value equality, `toString` and JSON support. It also supports union types, though Dart 3 sealed classes now cover many of those cases.',
          points: [
            'Saves a lot of boilerplate and avoids equality bugs.',
            'Adds build time and generated files to review.',
          ],
          remember: 'freezed = immutable data classes without boilerplate.',
        },
        {
          q: 'What are the trade-offs of heavy code generation, and what about macros?',
          level: 'senior',
          a: 'Code generation adds build steps, slower iteration and merge noise in generated files, but gives type-safe, fast code. The Dart team stopped work on macros in 2025, so `build_runner` remains the standard, with ongoing speed improvements.',
          points: [
            'Decide as a team whether to commit generated files.',
            'Run generation in CI to catch stale files.',
            'Records, sealed classes and patterns remove some need for generators.',
          ],
          remember: 'Codegen buys safety with build time.',
        },
      ],
    },
    {
      id: 'functions',
      title: 'Functions and parameters',
      short: 'Functions',
      intro: 'How Dart functions, parameters and function types work.',
      questions: [
        {
          q: 'What is the difference between positional, optional positional and named parameters?',
          level: 'junior',
          a: 'Positional parameters are passed in order, optional positional ones go in `[]`, and named ones go in `{}` and are passed by name. Named parameters are optional unless marked `required` or given a default.',
          points: [
            'Non-nullable optional parameters need a default value.',
            'Flutter widgets use named parameters for readability.',
          ],
          code: {
            lang: 'dart',
            code: 'void greet(String name, [String? title]) {}\nvoid connect({required String host, int port = 443}) {}\n\ngreet(\'Ana\');\nconnect(host: \'api.example.com\');',
          },
          remember: '`[]` optional by position, `{}` by name.',
        },
        {
          q: 'What is the arrow (`=>`) syntax?',
          level: 'junior',
          a: '`=> expr` is shorthand for `{ return expr; }` and works for any function, method or getter whose body is a single expression. It cannot hold statements such as `if` blocks or loops.',
          points: [
            'Common for getters and short callbacks.',
            'A conditional expression `a ? b : c` is allowed.',
          ],
          remember: 'One expression, one arrow.',
        },
        {
          q: 'What is a tear-off?',
          level: 'mid',
          a: 'A tear-off is a reference to a function, method or constructor used without calling it, such as `list.forEach(print)`. It avoids writing a wrapper lambda.',
          points: [
            'Constructor tear-offs look like `Item.new` or `Item.fromJson`.',
            'Linters prefer tear-offs over `(x) => f(x)`.',
          ],
          code: {
            lang: 'dart',
            code: 'final names = [\'a\', \'b\'];\nnames.forEach(print);\nfinal items = jsonList.map(Item.fromJson).toList();',
          },
          remember: 'Name it without parentheses to pass it.',
        },
        {
          q: 'How do you declare function types with `typedef`?',
          level: 'mid',
          a: 'A `typedef` gives a name to a function type, such as `typedef Validator = String? Function(String value);`. Since Dart 2.13 it can alias any type, not only functions.',
          points: [
            'Makes callback parameters easier to read.',
            'Functions are first-class objects of type `Function`.',
          ],
          remember: 'Name the signature once, reuse it everywhere.',
        },
        {
          q: 'Why should you avoid parameters typed as plain `Function`?',
          level: 'senior',
          a: '`Function` drops the signature, so calls are dynamic and the compiler cannot check arguments or return types. Use a precise function type like `void Function(int)` instead.',
          points: [
            'Dynamic calls are slower and fail only at runtime.',
            'Precise types enable inference in lambdas passed by callers.',
          ],
          remember: 'Plain `Function` is `dynamic` in disguise.',
        },
        {
          q: 'What are generator functions (`sync*` and `async*`) and when do you use `sync*`?',
          level: 'senior',
          a: '`sync*` returns a lazy `Iterable` and `async*` returns a `Stream`, each producing values with `yield` and `yield*`. Use `sync*` for lazily computed sequences where elements are generated only as they are consumed.',
          points: [
            'The body runs only when iteration starts.',
            '`yield*` delegates to another iterable or stream.',
            'Iterating a `sync*` iterable twice reruns the body.',
          ],
          remember: '`sync*` yields an Iterable, `async*` yields a Stream.',
        },
      ],
    },
  ],
};

export default topic;
