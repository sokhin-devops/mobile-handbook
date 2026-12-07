import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'programming',
  title: 'Programming fundamentals',
  icon: 'pi pi-code',
  lede: 'Language-agnostic fundamentals that come up in every mobile interview: OOP and SOLID, functional ideas, data structures, algorithms, concurrency, memory, design patterns, Git and clean code.',
  sections: [
    {
      id: 'oop-solid',
      title: 'OOP and SOLID',
      short: 'OOP',
      intro: 'The object-oriented vocabulary interviewers expect you to use precisely.',
      questions: [
        {
          q: 'What are the four pillars of object-oriented programming?',
          level: 'junior',
          a: 'Encapsulation, abstraction, inheritance and polymorphism. Together they let you hide internal state, expose simple interfaces, reuse behavior and treat different types through one contract.',
          points: [
            'Encapsulation: keep state private and change it only through methods.',
            'Abstraction: expose what an object does, not how.',
            'Polymorphism: one call site, many implementations (via interfaces or overriding).',
          ],
          remember: 'Hide it, simplify it, reuse it, swap it.',
        },
        {
          q: 'What is the difference between an abstract class and an interface?',
          level: 'junior',
          a: 'An interface defines a contract a type promises to fulfill. An abstract class can also hold state and shared implementation, but a class can usually extend only one.',
          points: [
            'Kotlin interfaces and Swift protocols can have default implementations, which blurs the line.',
            'Dart has no `interface` keyword before Dart 3; every class is an implicit interface, and Dart 3 adds `interface class` and `abstract class` modifiers.',
            'Prefer interfaces for capabilities; abstract classes for a shared base with state.',
          ],
          remember: 'Interface = what you can do. Abstract class = what you partly are.',
        },
        {
          q: 'Why do people say "prefer composition over inheritance"?',
          level: 'junior',
          a: 'Inheritance couples a subclass tightly to its parent and its internals. Composition builds behavior from small objects you hold and delegate to, which is easier to change and test.',
          points: [
            'Deep hierarchies break when a base class changes (fragile base class problem).',
            'Composition lets you swap parts at runtime and inject fakes in tests.',
            'Flutter widgets, Compose and SwiftUI are all built on composition.',
          ],
          code: {
            lang: 'kotlin',
            code: 'class Logger { fun log(m: String) = println(m) }\n\nclass Repo(private val logger: Logger) {\n    fun save() = logger.log("saved")\n}',
          },
          remember: 'Has-a beats is-a when in doubt.',
        },
        {
          q: 'Explain the SOLID principles in one line each.',
          level: 'mid',
          a: 'Single responsibility: one reason to change. Open/closed: extend without modifying. Liskov substitution: subtypes must honor the parent contract. Interface segregation: small, focused interfaces. Dependency inversion: depend on abstractions, not concretions.',
          points: [
            'They are guidelines for keeping code easy to change, not laws.',
            'Dependency inversion is what makes DI and testing with fakes possible.',
            'Over-applying them creates needless indirection; use judgment.',
          ],
          remember: 'SOLID is about making change cheap.',
        },
        {
          q: 'Give an example of a Liskov substitution violation.',
          level: 'mid',
          a: 'The classic is `Square extends Rectangle`: setting width on a square also changes height, so code that expects a rectangle breaks. A subtype must not strengthen preconditions or weaken guarantees of its parent.',
          points: [
            'Throwing `UnsupportedOperationException` from an overridden method is a red flag.',
            'Fix by modeling a shared `Shape` interface rather than inheriting.',
          ],
          remember: 'If a subclass surprises callers, it breaks Liskov.',
        },
        {
          q: 'What is the difference between overloading and overriding?',
          level: 'mid',
          a: 'Overloading is several methods with the same name but different parameters, resolved at compile time. Overriding replaces a parent method in a subclass, resolved at runtime via dynamic dispatch.',
          points: [
            'Dart does not support overloading; it uses optional and named parameters instead.',
            'Kotlin needs `open` and `override`; Swift needs `override` and classes are not `final` by default.',
          ],
          remember: 'Overload = same name, new signature. Override = same signature, new body.',
        },
        {
          q: 'How do you decide when to use a value type versus a reference type?',
          level: 'senior',
          a: 'Use value types for small data that should be copied and compared by value, such as models and coordinates. Use reference types when identity, shared mutable state or lifecycle matter, such as services and controllers.',
          points: [
            'Swift structs and enums are value types with copy-on-write for collections.',
            'Kotlin `data class` and Dart classes are references, so prefer immutability to get value semantics.',
            'Value semantics remove whole classes of aliasing and threading bugs.',
          ],
          remember: 'Data is a value; a service has identity.',
        },
      ],
    },
    {
      id: 'functional',
      title: 'Functional programming concepts',
      short: 'Functional',
      questions: [
        {
          q: 'What is a pure function?',
          level: 'junior',
          a: 'A function whose output depends only on its inputs and that has no side effects. Calling it twice with the same arguments always returns the same result.',
          points: [
            'Pure functions are trivial to test and safe to run in parallel.',
            'Reducers in Redux/MVI and Compose/SwiftUI view functions aim to be pure.',
          ],
          remember: 'Same input, same output, no surprises.',
        },
        {
          q: 'What does immutability mean and why does it matter in UI code?',
          level: 'junior',
          a: 'An immutable object cannot change after it is created; you make a modified copy instead. UI frameworks detect changes cheaply by comparing references, and shared data cannot be corrupted by another thread.',
          points: [
            'Use `final` in Dart, `val` and `data class copy()` in Kotlin, `let` and structs in Swift.',
            'A `val` list can still be a mutable list; immutability must go all the way down.',
          ],
          code: { lang: 'dart', code: "final updated = user.copyWith(name: 'Ana');" },
          remember: 'Do not change it, copy it.',
        },
        {
          q: 'What are higher-order functions? Give common examples.',
          level: 'junior',
          a: 'Functions that take other functions as arguments or return them. `map`, `filter`/`where`, `reduce`/`fold` and `forEach` are the everyday examples.',
          code: {
            lang: 'kotlin',
            code: 'val total = orders\n    .filter { it.paid }\n    .map { it.amount }\n    .sum()',
          },
          remember: 'Pass behavior around like data.',
        },
        {
          q: 'What is a closure, and what can go wrong with one?',
          level: 'mid',
          a: 'A closure is a function that captures variables from the scope where it was created. The main risks are capturing mutable state unexpectedly and retaining objects longer than intended.',
          points: [
            'In Swift, closures capturing `self` strongly can create retain cycles; use `[weak self]`.',
            'In Dart and Kotlin, a lambda held by a long-lived object can leak a screen or context.',
          ],
          remember: 'Closures remember, and memory remembers too.',
        },
        {
          q: 'What is the difference between eager and lazy evaluation of collections?',
          level: 'mid',
          a: 'Eager operations build a full intermediate list at each step. Lazy sequences process elements one at a time on demand, which saves memory and can stop early.',
          points: [
            'Kotlin: `List` ops are eager, `asSequence()` is lazy.',
            'Dart: `Iterable` methods like `map` and `where` are lazy until `toList()`.',
            'Swift: use `.lazy` on a collection.',
          ],
          remember: 'Lazy pulls; eager pushes everything.',
        },
        {
          q: 'How do algebraic data types (sealed classes, enums with payloads) improve code?',
          level: 'mid',
          a: 'They model a value that is exactly one of a fixed set of cases, each with its own data. The compiler can then check that a `switch`/`when` handles every case.',
          points: [
            'Dart 3 `sealed class`, Kotlin `sealed interface`, Swift `enum` with associated values.',
            'Ideal for UI state: loading, success(data), error(message).',
            'Make illegal states unrepresentable instead of juggling nullable flags.',
          ],
          code: {
            lang: 'dart',
            code: 'sealed class UiState {}\nclass Loading extends UiState {}\nclass Data extends UiState { Data(this.items); final List<String> items; }\nclass Failure extends UiState { Failure(this.msg); final String msg; }',
          },
          remember: 'Make illegal states unrepresentable.',
        },
        {
          q: 'How would you introduce functional error handling (Result/Either) in a codebase?',
          level: 'senior',
          a: 'Return a `Result` type that holds either a value or a typed error, instead of throwing across layers. Callers must handle both cases explicitly, which makes failure part of the API.',
          points: [
            'Kotlin has `Result` and `runCatching`; beware it also catches `CancellationException`.',
            'Swift has `Result<Success, Failure>` and typed throws in Swift 6.',
            'In Dart, a sealed `Result` class or a package like `fpdart`.',
            'Keep exceptions for truly unexpected bugs; use results for expected failures.',
          ],
          remember: 'Expected failures are values, not exceptions.',
        },
      ],
    },
    {
      id: 'data-structures',
      title: 'Data structures and complexity',
      short: 'Data structures',
      intro: 'Know the costs of the structures you use every day.',
      questions: [
        {
          q: 'What is Big-O notation?',
          level: 'junior',
          a: "Big-O describes how an algorithm's time or memory grows as input size grows, ignoring constants. It usually describes the worst case.",
          points: [
            'Common classes: O(1), O(log n), O(n), O(n log n), O(n^2).',
            'Constants still matter in practice for small n on mobile.',
          ],
          remember: 'Big-O is the growth curve, not the stopwatch.',
        },
        {
          q: 'Compare an array (list) and a linked list.',
          level: 'junior',
          a: 'An array stores elements contiguously, giving O(1) index access but O(n) inserts in the middle. A linked list gives O(1) insert once you hold a node, but O(n) access and poor cache locality.',
          points: [
            'In practice dynamic arrays (`List`, `ArrayList`, `Array`) win almost always.',
            'Amortized append on a dynamic array is O(1).',
          ],
          remember: 'Arrays index fast; linked lists splice fast.',
        },
        {
          q: 'How does a hash map work and what is its complexity?',
          level: 'junior',
          a: 'It hashes the key to pick a bucket and stores the entry there. Lookups, inserts and deletes are O(1) on average and O(n) in the worst case when many keys collide.',
          points: [
            'Keys must have consistent `hashCode`/`==` (Dart, Kotlin) or `Hashable` (Swift).',
            'Mutating a key after insertion breaks lookups.',
          ],
          remember: 'Equal objects must have equal hashes.',
        },
        {
          q: 'When would you use a set, a queue, a stack or a heap?',
          level: 'mid',
          a: 'A set for uniqueness and fast membership checks. A queue for FIFO work like BFS or request processing. A stack for LIFO work like undo or navigation history. A heap (priority queue) to always pull the smallest or largest item.',
          points: [
            'Navigation back stacks are literally stacks.',
            'Heaps give O(log n) insert and O(1) peek; useful for top-k problems.',
          ],
          remember: 'Set = unique, queue = fair, stack = last-in, heap = best-first.',
        },
        {
          q: 'What is the time complexity of searching a balanced binary search tree versus a hash map?',
          level: 'mid',
          a: 'A balanced BST is O(log n) for search, insert and delete, and keeps keys sorted. A hash map is O(1) on average but has no ordering.',
          points: [
            'Use a tree map (`SplayTreeMap`, `TreeMap`, `SortedMap`) when you need ordered iteration or range queries.',
            'An unbalanced BST degrades to O(n).',
          ],
          remember: 'Need order? Tree. Need speed? Hash.',
        },
        {
          q: 'What is the difference between time and space complexity, and how do you trade them?',
          level: 'mid',
          a: 'Time complexity measures work; space complexity measures extra memory. You often trade memory for speed, for example caching results or building an index map.',
          points: [
            'Memoization turns exponential recursion into linear time at the cost of memory.',
            'On mobile, memory pressure can get your app killed, so space matters.',
          ],
          remember: 'Memory buys speed; budget both.',
        },
        {
          q: 'How would you choose a data structure for an LRU cache?',
          level: 'senior',
          a: 'Combine a hash map for O(1) lookup with a doubly linked list for O(1) recency updates and eviction. On access, move the node to the front; on overflow, drop the tail.',
          points: [
            'Kotlin/Java: `LinkedHashMap` with access order, or Android `LruCache`.',
            'Dart: `LinkedHashMap` keeps insertion order; remove and re-insert on access.',
            'Swift: `NSCache` handles eviction under memory pressure but is not strict LRU.',
          ],
          remember: 'LRU = hash map + linked list.',
        },
      ],
    },
    {
      id: 'algorithms',
      title: 'Common algorithms',
      short: 'Algorithms',
      questions: [
        {
          q: 'Explain binary search and its precondition.',
          level: 'junior',
          a: 'Binary search repeatedly halves a sorted range by comparing the middle element with the target. It runs in O(log n) but only works on sorted data.',
          code: {
            lang: 'kotlin',
            code: 'fun search(a: IntArray, t: Int): Int {\n    var lo = 0; var hi = a.size - 1\n    while (lo <= hi) {\n        val mid = lo + (hi - lo) / 2\n        when {\n            a[mid] == t -> return mid\n            a[mid] < t -> lo = mid + 1\n            else -> hi = mid - 1\n        }\n    }\n    return -1\n}',
          },
          remember: 'Sorted first, then halve.',
        },
        {
          q: 'How would you reverse a string or check for a palindrome?',
          level: 'junior',
          a: 'Use two pointers from both ends, swapping or comparing until they meet. It runs in O(n) time and O(1) extra space on an array of characters.',
          points: [
            'Mention Unicode: grapheme clusters (emoji, accents) make naive reversal wrong.',
            'Swift `String` is grapheme-aware; Dart needs the `characters` package.',
          ],
          remember: 'Two pointers, meet in the middle.',
        },
        {
          q: 'What sorting algorithms should you know, and what do standard libraries use?',
          level: 'mid',
          a: 'Know quicksort, merge sort and insertion sort. Standard libraries use hybrids such as TimSort or introsort that run in O(n log n) and are fast on partly sorted data.',
          points: [
            'Merge sort is stable; quicksort is not, by default.',
            'Kotlin `sortedBy` is stable; Dart `List.sort` is not guaranteed stable.',
          ],
          remember: 'Just call sort, but know it is O(n log n).',
        },
        {
          q: 'What is the difference between BFS and DFS?',
          level: 'mid',
          a: 'BFS explores level by level with a queue and finds the shortest path in an unweighted graph. DFS goes deep first with a stack or recursion and suits path finding, cycle detection and topological sort.',
          points: [
            'Both are O(V + E).',
            'Deep recursion can overflow the stack; use an explicit stack for big inputs.',
          ],
          remember: 'BFS = queue = shortest. DFS = stack = deepest.',
        },
        {
          q: 'Solve "two sum": find two numbers in an array that add up to a target.',
          level: 'mid',
          a: "Walk the array once, storing each value's index in a hash map. For each element, check whether `target - value` is already in the map. This is O(n) time and O(n) space.",
          code: {
            lang: 'dart',
            code: 'List<int>? twoSum(List<int> nums, int target) {\n  final seen = <int, int>{};\n  for (var i = 0; i < nums.length; i++) {\n    final j = seen[target - nums[i]];\n    if (j != null) return [j, i];\n    seen[nums[i]] = i;\n  }\n  return null;\n}',
          },
          remember: 'Look back with a map instead of a nested loop.',
        },
        {
          q: 'What is dynamic programming?',
          level: 'mid',
          a: 'Dynamic programming solves a problem by combining solutions to overlapping subproblems and storing them so each is computed once. It works when the problem has optimal substructure.',
          points: [
            'Top-down: recursion plus memoization. Bottom-up: fill a table.',
            'Classics: Fibonacci, climbing stairs, coin change, longest common subsequence.',
          ],
          remember: 'Solve once, remember forever.',
        },
        {
          q: 'How do you approach an unfamiliar algorithm question in a live interview?',
          level: 'senior',
          a: 'Clarify inputs, constraints and edge cases first. State a brute-force solution and its complexity, then improve it, explaining trade-offs out loud before coding and testing with examples.',
          points: [
            'Ask about input size; it tells you the target complexity.',
            'Common tools: hash map, two pointers, sliding window, sort first, BFS/DFS.',
            'Walk through your code with a small example and an edge case.',
          ],
          remember: 'Clarify, brute force, optimize, test.',
        },
      ],
    },
    {
      id: 'concurrency',
      title: 'Concurrency and async fundamentals',
      short: 'Concurrency',
      intro: 'Threads, event loops and the bugs they cause.',
      questions: [
        {
          q: 'What is the difference between concurrency and parallelism?',
          level: 'junior',
          a: 'Concurrency is structuring a program to handle many tasks that overlap in time. Parallelism is actually running tasks at the same instant on multiple cores.',
          points: [
            'A single-threaded event loop (Dart) is concurrent but not parallel.',
            'Coroutines and Swift tasks can be concurrent and also parallel on a thread pool.',
          ],
          remember: 'Concurrency is about dealing; parallelism is about doing.',
        },
        {
          q: 'Why must UI work happen on the main thread?',
          level: 'junior',
          a: 'UI toolkits are not thread-safe, so all layout, drawing and input handling run on one main (UI) thread. Blocking it causes dropped frames and, on Android, an ANR.',
          points: [
            'At 60 Hz you have about 16 ms per frame; at 120 Hz about 8 ms.',
            'Move I/O and heavy CPU work to background threads, isolates or dispatchers.',
          ],
          remember: 'Main thread draws; everything slow goes elsewhere.',
        },
        {
          q: 'How does an event loop work?',
          level: 'mid',
          a: 'A single thread repeatedly takes the next event or task from a queue and runs it to completion. Async code yields at `await` points, so other events can run while waiting for I/O.',
          points: [
            'Dart has a microtask queue (run first) and an event queue.',
            'Long synchronous work still blocks the loop; `async` does not mean background.',
            'For CPU work in Dart, use `Isolate.run` or `compute`.',
          ],
          code: {
            lang: 'dart',
            code: 'final parsed = await Isolate.run(() => jsonDecode(bigJson));',
          },
          remember: 'Async waits without blocking; it does not compute in parallel.',
        },
        {
          q: 'What is a race condition and how do you prevent one?',
          level: 'mid',
          a: 'A race condition happens when the result depends on the timing of concurrent operations on shared state. Prevent it by avoiding shared mutable state or by serializing access with locks, actors, or a single thread.',
          points: [
            'Swift actors and Sendable checking catch many races at compile time in Swift 6.',
            'Kotlin: `Mutex`, confined dispatchers, or `StateFlow.update {}` for atomic updates.',
            'Async races also happen on one thread, e.g. an old search response overwriting a newer one.',
          ],
          remember: 'Shared + mutable + concurrent = race.',
        },
        {
          q: 'What is a deadlock?',
          level: 'mid',
          a: 'A deadlock is when two or more tasks each hold a resource the other needs, so all wait forever. It needs mutual exclusion, hold-and-wait, no preemption and a circular wait.',
          points: [
            'Always acquire locks in the same global order.',
            'Classic iOS bug: `DispatchQueue.main.sync` from the main thread.',
            'Avoid blocking calls like `runBlocking` on the main thread.',
          ],
          remember: 'Circular waiting means nobody moves.',
        },
        {
          q: 'What is structured concurrency?',
          level: 'senior',
          a: 'Structured concurrency ties the lifetime of child tasks to a scope, so a scope cannot finish until its children finish, and cancelling the scope cancels its children. Errors propagate up predictably.',
          points: [
            'Kotlin: `coroutineScope`, `viewModelScope`; Swift: `async let`, `TaskGroup`.',
            'Dart has no built-in structured concurrency; you manage `StreamSubscription`s and cancellation yourself.',
            'Unstructured tasks (`GlobalScope`, detached `Task`) leak work and are hard to cancel.',
          ],
          remember: 'Children never outlive their parent scope.',
        },
        {
          q: 'How would you handle a search field that fires a network request on each keystroke?',
          level: 'senior',
          a: 'Debounce the input, cancel the previous request when a new query arrives, and ignore stale responses. This avoids wasted calls and out-of-order results.',
          points: [
            'Kotlin: `debounce` plus `flatMapLatest` (or `mapLatest`) on a Flow.',
            'Swift: cancel the previous `Task` or use `.task(id: query)` in SwiftUI.',
            'Dart: a `Timer` debounce or `rxdart` `debounceTime` + `switchMap`.',
          ],
          code: {
            lang: 'kotlin',
            code: 'queryFlow\n    .debounce(300)\n    .distinctUntilChanged()\n    .flatMapLatest { repo.search(it) }\n    .collect { results = it }',
          },
          remember: 'Debounce, switch to latest, drop stale.',
        },
      ],
    },
    {
      id: 'memory',
      title: 'Memory management',
      short: 'Memory',
      questions: [
        {
          q: 'What is the difference between stack and heap memory?',
          level: 'junior',
          a: 'The stack holds function frames and local values and is freed automatically when a function returns. The heap holds objects with dynamic lifetimes and is managed by a garbage collector or reference counting.',
          remember: 'Stack is scoped and fast; heap lives until released.',
        },
        {
          q: 'What is a memory leak in a garbage-collected language?',
          level: 'junior',
          a: 'A leak is memory that is still reachable but no longer needed, so the GC cannot free it. Common causes are listeners, subscriptions or static references that outlive the screen.',
          points: [
            'Android: holding an `Activity` or `Context` in a singleton.',
            'Flutter: forgetting to `dispose` controllers or cancel stream subscriptions.',
          ],
          remember: 'GC frees the unreachable, not the unneeded.',
        },
        {
          q: 'How does garbage collection differ from ARC?',
          level: 'mid',
          a: 'A tracing GC (Dart, JVM/ART) periodically finds unreachable objects and frees them, which handles cycles but adds pauses. ARC (Swift) counts references and frees an object the moment its count hits zero, which is predictable but leaks cycles.',
          points: [
            'Dart uses a generational GC tuned for many short-lived widget objects.',
            'ARC inserts retain/release at compile time; no background collector.',
            'With ARC, you must break cycles yourself using `weak` or `unowned`.',
          ],
          remember: 'GC traces reachability; ARC counts owners.',
        },
        {
          q: 'What is a retain cycle in Swift and how do you break it?',
          level: 'mid',
          a: 'A retain cycle happens when two objects hold strong references to each other, so neither count reaches zero. Break it by making one reference `weak` or `unowned`, often in closure capture lists.',
          code: {
            lang: 'swift',
            code: 'final class ViewModel {\n    var onUpdate: (() -> Void)?\n    func bind() {\n        onUpdate = { [weak self] in\n            self?.refresh()\n        }\n    }\n    func refresh() {}\n}',
          },
          points: [
            'Use `weak` when the other object can disappear first; `unowned` only when it cannot.',
            'Delegates are usually `weak var delegate`.',
          ],
          remember: 'Two strong arrows in a loop never get freed.',
        },
        {
          q: 'What is the difference between weak and soft (or unowned) references?',
          level: 'mid',
          a: 'A weak reference does not keep an object alive and becomes null when it is freed. In Swift, `unowned` also does not retain but is non-optional and crashes if accessed after deallocation. JVM `SoftReference` is only cleared under memory pressure.',
          remember: 'Weak can be nil; unowned must outlive you.',
        },
        {
          q: 'How would you find and fix a memory leak in a mobile app?',
          level: 'senior',
          a: 'Reproduce the flow repeatedly, take heap snapshots, and look for objects (screens, view models) that keep growing in count. Follow the retention path to the root and break the reference.',
          points: [
            'Android: LeakCanary and Android Studio Memory Profiler.',
            'iOS: Xcode Memory Graph Debugger and Instruments Leaks/Allocations.',
            'Flutter: DevTools Memory tab, diffing snapshots, and `leak_tracker` in tests.',
          ],
          remember: 'Repeat the flow, diff the heap, follow the path.',
        },
      ],
    },
    {
      id: 'design-patterns',
      title: 'Design patterns',
      short: 'Patterns',
      intro: 'The Gang of Four essentials that appear in mobile code.',
      questions: [
        {
          q: 'What is the singleton pattern and what are its downsides?',
          level: 'junior',
          a: 'A singleton ensures a class has one shared instance with a global access point. It hides dependencies, makes testing harder and can hold state across tests or users.',
          points: [
            'Kotlin `object`, Swift `static let shared`, Dart factory constructor or top-level instance.',
            'Prefer a single instance managed by DI over a hard-coded global.',
          ],
          remember: 'One instance is fine; one global is a trap.',
        },
        {
          q: 'What is the observer pattern? Where do you see it in mobile?',
          level: 'junior',
          a: 'An observer subscribes to a subject and is notified when it changes. Streams, `Flow`, `LiveData`, `ChangeNotifier`, Combine and the Swift `Observation` framework all build on it.',
          remember: 'Do not poll; subscribe.',
        },
        {
          q: 'Explain the factory and builder patterns.',
          level: 'mid',
          a: 'A factory hides which concrete class gets created behind a method. A builder constructs a complex object step by step, avoiding long constructors.',
          points: [
            'Dart `factory` constructors and `fromJson` are factories.',
            'Named and default parameters in Dart, Kotlin and Swift remove most builder needs.',
            'Builders still appear in APIs like `OkHttpClient.Builder` and `Retrofit.Builder`.',
          ],
          remember: 'Factory picks what; builder assembles how.',
        },
        {
          q: 'What is the adapter pattern?',
          level: 'mid',
          a: 'An adapter wraps one interface so it matches another that a client expects. It is how you wrap a third-party SDK behind your own interface.',
          points: [
            'Wrapping analytics or payment SDKs lets you swap vendors and fake them in tests.',
            'Android `RecyclerView.Adapter` adapts data to views.',
          ],
          remember: 'Adapter = plug converter for code.',
        },
        {
          q: 'What is the strategy pattern?',
          level: 'mid',
          a: 'Strategy defines a family of interchangeable algorithms behind one interface, chosen at runtime. In modern languages it is often just a function parameter.',
          code: {
            lang: 'swift',
            code: 'protocol PricingStrategy { func price(_ base: Double) -> Double }\nstruct Regular: PricingStrategy { func price(_ b: Double) -> Double { b } }\nstruct Sale: PricingStrategy { func price(_ b: Double) -> Double { b * 0.8 } }',
          },
          remember: 'Swap the algorithm, keep the caller.',
        },
        {
          q: 'What are the decorator and facade patterns?',
          level: 'mid',
          a: 'A decorator wraps an object to add behavior while keeping the same interface. A facade gives a simple interface over a complex subsystem.',
          points: [
            'HTTP interceptors (logging, auth headers) are decorators.',
            'A repository often acts as a facade over network, database and cache.',
          ],
          remember: 'Decorator adds; facade simplifies.',
        },
        {
          q: 'When do design patterns become anti-patterns?',
          level: 'senior',
          a: 'When they are applied for their own sake, adding layers that solve no real problem. Patterns should emerge from a need for flexibility, testing or clarity, not be imposed upfront.',
          points: [
            'Signs: interfaces with one implementation and no test fakes, factories for trivial objects.',
            'Language features (closures, sealed types, extension functions) replace many classic patterns.',
          ],
          remember: 'Patterns serve problems, not resumes.',
        },
      ],
    },
    {
      id: 'git',
      title: 'Git and collaboration',
      short: 'Git',
      questions: [
        {
          q: 'What is the difference between git merge and git rebase?',
          level: 'junior',
          a: 'Merge combines branches with a merge commit and preserves history as it happened. Rebase replays your commits on top of another branch, producing a linear history but rewriting commit hashes.',
          points: [
            'Never rebase commits that others have already pulled.',
            'Squash merge is common for feature branches into main.',
          ],
          remember: 'Merge preserves; rebase rewrites.',
        },
        {
          q: 'What is the difference between git fetch and git pull?',
          level: 'junior',
          a: '`git fetch` downloads remote changes without touching your working branch. `git pull` is fetch plus merge (or rebase) into your current branch.',
          remember: 'Fetch looks; pull lands.',
        },
        {
          q: 'How do you resolve a merge conflict?',
          level: 'junior',
          a: 'Open the conflicted files, choose or combine the changes between the conflict markers, then build and test. Stage the resolved files and continue the merge or rebase.',
          code: {
            lang: 'plain',
            code: 'git status\n# edit files, remove <<<<<<< ======= >>>>>>> markers\ngit add lib/foo.dart\ngit rebase --continue   # or: git commit',
          },
          remember: 'Resolve, build, test, then continue.',
        },
        {
          q: 'What branching strategies do you know?',
          level: 'mid',
          a: 'Trunk-based development uses short-lived branches merged to main often, behind feature flags. Git Flow uses long-lived develop and release branches, which suits fixed release trains but adds overhead.',
          points: [
            'Mobile apps often cut release branches because store review delays shipping.',
            'Trunk-based with CI and flags reduces painful merges.',
          ],
          remember: 'Short branches, frequent merges, flags for unfinished work.',
        },
        {
          q: 'How do you undo a commit that has already been pushed?',
          level: 'mid',
          a: 'Use `git revert <sha>` to create a new commit that undoes it, which is safe for shared history. Avoid `git reset` plus force-push on shared branches.',
          points: [
            '`git reflog` recovers commits after a bad reset.',
            '`git push --force-with-lease` is safer than `--force` on your own branch.',
          ],
          remember: 'Shared history: revert, do not rewrite.',
        },
        {
          q: 'What makes a good pull request?',
          level: 'mid',
          a: 'A small, focused change with a clear title and description that explains why, how to test, and any screenshots for UI. It should pass CI and be easy to review in one sitting.',
          points: [
            'Aim for a few hundred lines at most; split refactors from behavior changes.',
            'Link the ticket and call out risky areas.',
          ],
          remember: 'Small, explained, tested.',
        },
        {
          q: 'How would you track down which commit introduced a regression?',
          level: 'senior',
          a: 'Use `git bisect`: mark a known good and a known bad commit, and Git binary-searches the history while you test each step. It can be automated with a test script.',
          code: {
            lang: 'plain',
            code: 'git bisect start\ngit bisect bad HEAD\ngit bisect good v2.3.0\ngit bisect run ./scripts/check.sh\ngit bisect reset',
          },
          remember: 'Bisect = binary search over history.',
        },
      ],
    },
    {
      id: 'clean-code',
      title: 'Clean code and code review',
      short: 'Clean code',
      questions: [
        {
          q: 'What makes code "clean"?',
          level: 'junior',
          a: 'Clean code is easy to read, understand and change. It uses clear names, small functions that do one thing, consistent style and no surprises.',
          points: [
            'Code is read far more often than it is written.',
            'Linters and formatters (`dart format`, ktlint, SwiftLint) remove style debates.',
          ],
          remember: 'Write for the next reader.',
        },
        {
          q: 'What are DRY, KISS and YAGNI?',
          level: 'junior',
          a: 'DRY: do not repeat knowledge. KISS: keep it simple. YAGNI: do not build features until you need them.',
          points: [
            'DRY is about duplicated knowledge, not identical-looking lines.',
            'Premature abstraction is often worse than a little duplication.',
          ],
          remember: 'Simple now, abstract when the third case arrives.',
        },
        {
          q: 'When should you write comments?',
          level: 'mid',
          a: 'Write comments to explain why, not what: intent, constraints, workarounds and non-obvious decisions. If code needs a comment to explain what it does, try renaming or extracting first.',
          points: [
            'Public APIs deserve doc comments (`///` in Dart and Swift, KDoc in Kotlin).',
            'Outdated comments are worse than none.',
          ],
          remember: 'Code says what; comments say why.',
        },
        {
          q: 'What are common code smells?',
          level: 'mid',
          a: 'Long methods, large classes, long parameter lists, duplicated logic, deep nesting, feature envy and primitive obsession. They hint that responsibilities are in the wrong place.',
          points: [
            'Use guard clauses and early returns to flatten nesting.',
            'Wrap primitives in value types, e.g. `Email` instead of `String`.',
          ],
          remember: 'Smells are hints, not verdicts.',
        },
        {
          q: "What do you look for when reviewing someone else's code?",
          level: 'mid',
          a: 'Correctness first, then design, readability, tests, security and performance. Style should already be handled by tooling.',
          points: [
            'Check edge cases: null, empty, errors, offline, rotation or lifecycle changes.',
            'Ask questions instead of giving orders; separate blocking issues from nits.',
            'Review tests as carefully as production code.',
          ],
          remember: 'Correct, clear, tested, then nitpick.',
        },
        {
          q: 'How do you handle technical debt on a product team?',
          level: 'senior',
          a: 'Make debt visible by tracking it with its cost and risk, then pay it down incrementally alongside feature work. Prioritize debt that slows the team or causes incidents.',
          points: [
            'Follow the boy-scout rule: leave code a little better than you found it.',
            'Frame refactors in business terms: faster delivery, fewer crashes.',
            'Avoid big-bang rewrites; use strangler-style incremental migration.',
          ],
          remember: 'Visible, prioritized, paid in installments.',
        },
        {
          q: 'How do you handle disagreement in a code review?',
          level: 'senior',
          a: 'Assume good intent, discuss the trade-offs with evidence, and move synchronous if a thread goes back and forth. If it is a matter of taste, defer to the author or the team convention.',
          points: [
            'Record recurring decisions in a style guide or ADR.',
            'Escalate only for real risk, not preference.',
          ],
          remember: 'Argue with data, settle with conventions.',
        },
      ],
    },
    {
      id: 'testing-basics',
      title: 'Testing fundamentals',
      short: 'Testing',
      intro: 'Language-agnostic testing ideas that come up in every mobile interview.',
      questions: [
        {
          q: 'What is the testing pyramid?',
          level: 'junior',
          a: 'It is a guideline to have many fast unit tests, fewer integration tests and only a few slow end-to-end UI tests. Lower layers are cheaper to write, run and debug.',
          points: [
            'Unit tests check one class or function in isolation.',
            'Integration tests check that pieces work together.',
            'End-to-end tests check full user flows on a real app.',
          ],
          remember: 'Wide base of unit tests, thin tip of UI tests.',
        },
        {
          q: 'What makes a good unit test?',
          level: 'junior',
          a: 'A good unit test is fast, deterministic, isolated and checks one behavior with a clear name. It follows the Arrange, Act, Assert structure.',
          points: [
            'No real network, disk or clock: inject them.',
            'Test behavior, not private implementation details.',
            'A failure message should tell you what broke.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Test\nfun `total applies discount`() {\n    val cart = Cart(discount = 0.1)      // Arrange\n    cart.add(Item(price = 100.0))        // Act\n    assertEquals(90.0, cart.total())     // Assert\n}',
          },
          remember: 'Fast, isolated, deterministic, one behavior.',
        },
        {
          q: 'What is the difference between a mock, a stub and a fake?',
          level: 'mid',
          a: 'A stub returns canned answers, a mock also verifies how it was called, and a fake is a simple working implementation such as an in-memory repository. Fakes often make tests less brittle than heavy mocking.',
          points: [
            'Over-mocking couples tests to implementation details.',
            'Verify interactions only when the call itself is the behavior.',
          ],
          remember: 'Stub answers, mock checks, fake works.',
        },
        {
          q: 'How does dependency injection make code testable?',
          level: 'mid',
          a: 'When a class receives its collaborators through the constructor instead of creating them, a test can pass in fakes. This removes hidden dependencies on the network, database or system clock.',
          points: [
            'Depend on interfaces at boundaries such as I/O.',
            'Inject a clock or time source to test time-based logic.',
          ],
          code: {
            lang: 'dart',
            code: 'class SessionService {\n  SessionService(this._api, this._clock);\n  final AuthApi _api;\n  final DateTime Function() _clock;\n\n  bool isExpired(Session s) => _clock().isAfter(s.expiresAt);\n}',
          },
          remember: 'If you can pass it in, you can fake it.',
        },
        {
          q: 'What causes flaky tests and how do you fix them?',
          level: 'senior',
          a: 'Flaky tests usually come from shared state, real time and timers, network calls, test order dependence or races in async code. Fix the root cause by isolating state, controlling time and awaiting conditions instead of sleeping.',
          points: [
            'Replace fixed sleeps with waits on a specific condition.',
            'Reset singletons and databases between tests.',
            'Quarantine and track flaky tests rather than ignoring failures.',
          ],
          remember: 'Flaky means hidden shared state or uncontrolled time.',
        },
        {
          q: 'Is high code coverage a good goal?',
          level: 'senior',
          a: 'Coverage shows what code was executed, not whether the assertions are meaningful, so a high number can still hide weak tests. Use it to find untested risky areas rather than as a target to hit.',
          points: [
            'Focus tests on business logic and bug-prone edges.',
            'Mutation testing reveals whether tests actually catch changes.',
            'A coverage gate can encourage assertion-free tests.',
          ],
          remember: 'Coverage finds gaps; it does not prove quality.',
        },
      ],
    },
  ],
};

export default topic;
