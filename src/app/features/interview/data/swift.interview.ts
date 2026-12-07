import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'swift',
  title: 'Swift',
  tone: 'sw',
  lede: 'The Swift language itself: types, optionals, value semantics, protocols, generics, memory, errors and Swift 6 concurrency.',
  sections: [
    {
      id: 'basics',
      title: 'Basics & Types',
      short: 'Basics',
      intro: 'Core syntax and the type system every Swift interview starts with.',
      questions: [
        {
          q: 'What is the difference between `let` and `var`?',
          level: 'junior',
          a: '`let` declares a constant that can be assigned once; `var` declares a variable that can change. For value types, `let` also makes the whole value immutable, including its properties.',
          points: [
            'Prefer `let` by default; the compiler warns when a `var` is never mutated.',
            'A `let` reference to a class instance still allows mutating the object, just not reassigning the reference.',
          ],
          remember: 'Default to `let`; reach for `var` only when it must change.',
        },
        {
          q: 'How does type inference work in Swift?',
          level: 'junior',
          a: 'The compiler infers a type from the initial value or context, so `let n = 3` is an `Int`. You add explicit annotations when the inferred type is not what you want or to help compile times.',
          points: [
            'Integer literals default to `Int`, floating literals to `Double`.',
            'Very long expressions with mixed literals can slow type checking.',
          ],
          remember: 'Swift infers from the value; annotate when intent differs.',
        },
        {
          q: 'What are tuples and when would you use them?',
          level: 'junior',
          a: 'A tuple groups several values into one compound value, optionally with labels, like `(code: Int, message: String)`. They suit small, local return values; use a struct for anything shared or long-lived.',
          code: {
            lang: 'swift',
            code: 'func minMax(_ a: [Int]) -> (min: Int, max: Int)? {\n    guard let lo = a.min(), let hi = a.max() else { return nil }\n    return (lo, hi)\n}',
          },
          remember: 'Tuples for quick returns, structs for real models.',
        },
        {
          q: 'What do access control levels mean in Swift?',
          level: 'mid',
          a: 'From most to least open: `open`, `public`, `package`, `internal` (default), `fileprivate` and `private`. `open` allows subclassing and overriding outside the module, while `public` only allows use.',
          points: [
            '`package` (Swift 5.9) shares symbols across modules in the same package.',
            '`private` is visible in the enclosing declaration and its extensions in the same file.',
            'Keep API surfaces small; it also helps the optimizer.',
          ],
          remember: 'Open to subclass, public to use, internal by default.',
        },
        {
          q: 'What are property wrappers and result builders?',
          level: 'mid',
          a: 'A property wrapper (`@propertyWrapper`) moves get/set logic for a property into a reusable type, like `@AppStorage`. A result builder (`@resultBuilder`) turns a sequence of statements into one value, which is how SwiftUI `ViewBuilder` works.',
          points: [
            'Wrappers expose `wrappedValue` and optionally a `projectedValue` via `$`.',
            'Result builders power DSLs; they support `if`, `switch` and `for` through builder methods.',
          ],
          remember: 'Wrappers reuse property logic; builders build values from statements.',
        },
        {
          q: 'What are Swift macros and how do they differ from property wrappers?',
          level: 'senior',
          a: 'Macros (Swift 5.9) generate code at compile time from the syntax tree, via freestanding (`#Preview`) or attached (`@Observable`) forms. Unlike wrappers, they can add members, conformances and whole declarations, and the expansion is visible and type-checked.',
          points: [
            'Implemented with SwiftSyntax in a separate compiler plugin target.',
            'They cost build time, mainly from building SwiftSyntax; prebuilt SwiftSyntax helps.',
            'Use "Expand Macro" in Xcode to read generated code.',
          ],
          remember: 'Macros write code for you at compile time, in the open.',
        },
      ],
    },
    {
      id: 'optionals',
      title: 'Optionals',
      short: 'Optionals',
      intro: 'How Swift models the absence of a value safely.',
      questions: [
        {
          q: 'What is an optional?',
          level: 'junior',
          a: 'An optional is a type that holds either a value or `nil`, written `T?`. Under the hood it is an enum `Optional<T>` with cases `.some(T)` and `.none`.',
          points: [
            'Non-optional types can never be nil, so nil checks are enforced by the compiler.',
            'This removes a whole class of null pointer crashes.',
          ],
          remember: 'An optional is just an enum: some value or none.',
        },
        {
          q: 'What are the ways to unwrap an optional?',
          level: 'junior',
          a: 'Use `if let` or `guard let` for safe binding, `??` for a default, optional chaining with `?.`, and `!` only when nil is truly impossible.',
          points: [
            '`guard let` keeps the happy path unindented.',
            'Force unwrapping crashes on nil.',
            'Swift 5.7 allows the shorthand `if let user`.',
          ],
          code: {
            lang: 'swift',
            code: 'guard let user else { return }\nprint(user.name)\nlet city = user.address?.city ?? "Unknown"',
          },
          remember: 'Bind it, default it, chain it; force it last.',
        },
        {
          q: 'What is the difference between `if let` and `guard let`?',
          level: 'junior',
          a: '`if let` binds the value only inside its block. `guard let` requires an early exit in the `else` branch and keeps the bound value available for the rest of the scope.',
          remember: '`guard` exits early and keeps the value around.',
        },
        {
          q: 'What is an implicitly unwrapped optional and when is it acceptable?',
          level: 'mid',
          a: 'Declared as `T!`, it is an optional that is force unwrapped automatically on use. It is acceptable for values set right after init, like `@IBOutlet`s, but otherwise hides crashes.',
          points: [
            'Accessing it while nil crashes just like `!`.',
            'Prefer a lazy property or a proper initializer instead.',
          ],
          remember: '`T!` is a promise you might break; keep it to outlets.',
        },
        {
          q: 'How do `map` and `flatMap` work on optionals?',
          level: 'mid',
          a: '`map` transforms the wrapped value if present and returns an optional. `flatMap` is for transforms that themselves return an optional, avoiding `T??`.',
          code: {
            lang: 'swift',
            code: 'let text: String? = "42"\nlet n = text.flatMap { Int($0) }   // Int?\nlet doubled = n.map { $0 * 2 }      // Int?',
          },
          remember: '`map` wraps, `flatMap` flattens.',
        },
        {
          q: 'Why is force unwrapping considered a code smell, and when is it fine?',
          level: 'senior',
          a: 'It turns a recoverable condition into a crash and hides intent. It is fine when nil indicates a programmer error, such as a bundled resource or a literal URL, ideally with a clear message.',
          points: [
            'Prefer `guard let ... else { preconditionFailure("why") }` for clear crash logs.',
            'Lint rules (SwiftLint `force_unwrapping`) help enforce discipline.',
          ],
          remember: 'Crash on purpose, with a reason, or not at all.',
        },
      ],
    },
    {
      id: 'value-reference',
      title: 'Value vs Reference Types',
      short: 'Value types',
      intro: 'Structs, enums and classes, and how copying behaves.',
      questions: [
        {
          q: 'What is the difference between a struct and a class?',
          level: 'junior',
          a: 'Structs are value types, copied on assignment, with no inheritance. Classes are reference types, shared through references, with inheritance, deinitializers and identity (`===`).',
          points: [
            'Structs get a free memberwise initializer.',
            'Classes are managed by ARC; structs usually live inline or on the stack.',
            'Apple recommends structs by default.',
          ],
          remember: 'Structs copy, classes share.',
        },
        {
          q: 'What can enums do in Swift beyond simple cases?',
          level: 'junior',
          a: 'Swift enums can have associated values, raw values, methods, computed properties and protocol conformances. They are ideal for modeling a fixed set of states.',
          code: {
            lang: 'swift',
            code: 'enum LoadState {\n    case idle\n    case loading\n    case loaded([Item])\n    case failed(Error)\n}',
          },
          remember: 'Enums model states, and each state can carry data.',
        },
        {
          q: 'What does the `mutating` keyword do?',
          level: 'junior',
          a: 'It marks a struct or enum method that modifies `self`. Such methods cannot be called on a `let` constant.',
          remember: 'Value types must say `mutating` to change themselves.',
        },
        {
          q: 'What is copy-on-write?',
          level: 'mid',
          a: 'Copy-on-write lets value types share storage until one copy is mutated, and only then copies the buffer. `Array`, `Dictionary`, `Set` and `String` use it, so copying them is cheap.',
          points: [
            'Your own structs do not get CoW automatically; a struct with large fields is copied field by field.',
            'Implement it with a private class box and `isKnownUniquelyReferenced(&box)`.',
          ],
          remember: 'Share until someone writes, then copy.',
        },
        {
          q: 'When would you choose a class over a struct?',
          level: 'mid',
          a: 'When you need shared mutable state with identity, inheritance, a `deinit`, or interop with Objective-C APIs. Also for objects whose lifetime matters, like a cache or a connection.',
          points: [
            '`@Observable` models are classes because views share one instance.',
            'Mark classes `final` unless designed for subclassing.',
          ],
          remember: 'Need identity or shared lifetime? Use a class.',
        },
        {
          q: 'What are the pitfalls of a struct that contains a class reference?',
          level: 'senior',
          a: 'Copying the struct copies only the reference, so all copies share and mutate the same object, breaking value semantics. It also adds retain/release traffic on every copy.',
          points: [
            'Either make the inner class immutable or wrap it with copy-on-write.',
            'Such structs are also not automatically `Sendable`.',
          ],
          remember: 'A class inside a struct leaks shared state into a value.',
        },
      ],
    },
    {
      id: 'protocols',
      title: 'Protocols & POP',
      short: 'Protocols',
      intro: 'Protocols, extensions and protocol-oriented design.',
      questions: [
        {
          q: 'What is a protocol?',
          level: 'junior',
          a: 'A protocol defines a blueprint of methods, properties and requirements that conforming types must implement. Structs, enums, classes and actors can all conform.',
          remember: 'A protocol is a contract any type can sign.',
        },
        {
          q: 'What are protocol extensions used for?',
          level: 'junior',
          a: 'They add default implementations and helper methods to every conforming type. This lets you share behavior without inheritance.',
          code: {
            lang: 'swift',
            code: 'protocol Greeter { var name: String { get } }\n\nextension Greeter {\n    func greet() -> String { "Hello, \\(name)" }\n}',
          },
          remember: 'Extensions give protocols default behavior.',
        },
        {
          q: 'What is protocol-oriented programming?',
          level: 'mid',
          a: 'A design style that builds behavior from small protocols plus extensions and value types, instead of deep class hierarchies. It favors composition and makes testing with fakes easy.',
          points: [
            'Compose with `protocol A: B, C` or `some A & B`.',
            'Avoid protocols with a single conformer just for the sake of it.',
          ],
          remember: 'Compose small protocols instead of inheriting big classes.',
        },
        {
          q: 'What is the difference between dispatch of a method declared in the protocol versus only in an extension?',
          level: 'mid',
          a: 'Requirements declared in the protocol use dynamic dispatch through the witness table, so a type override is called. Methods only in an extension are statically dispatched, so the extension version runs when the static type is the protocol.',
          points: [
            'This is a classic interview gotcha.',
            'Declare a method as a requirement if conformers should customize it.',
          ],
          remember: 'Requirement means dynamic; extension-only means static.',
        },
        {
          q: 'What is an associated type?',
          level: 'mid',
          a: 'An `associatedtype` is a placeholder type inside a protocol that each conformer fills in, like `Element` in `Collection`. It makes protocols generic.',
          points: [
            'Use primary associated types, like `protocol Store<Item>`, to allow `some Store<User>`.',
          ],
          remember: 'Associated types make protocols generic.',
        },
        {
          q: 'What does conditional conformance mean, and how does it compare to retroactive conformance?',
          level: 'senior',
          a: 'Conditional conformance makes a generic type conform only when its parameters do, such as `Array: Equatable where Element: Equatable`. Retroactive conformance is conforming a type you do not own to a protocol you do not own, which can clash with future library versions.',
          points: [
            'Swift 6 warns on retroactive conformances; silence with `@retroactive` if intended.',
            'Prefer wrapping the type or owning one side of the conformance.',
          ],
          remember: 'Conform conditionally freely; conform retroactively carefully.',
        },
      ],
    },
    {
      id: 'generics',
      title: 'Generics & some/any',
      short: 'Generics',
      intro: 'Generic code, opaque types and existentials.',
      questions: [
        {
          q: 'Why use generics?',
          level: 'junior',
          a: 'Generics let one function or type work with many types while keeping full type safety. `Array<Element>` and `Result<Success, Failure>` are generic.',
          code: {
            lang: 'swift',
            code: 'func firstMatch<T: Equatable>(_ items: [T], _ value: T) -> Int? {\n    items.firstIndex(of: value)\n}',
          },
          remember: 'Write it once, keep it type-safe.',
        },
        {
          q: 'What are generic constraints and `where` clauses?',
          level: 'junior',
          a: 'Constraints restrict the type parameter, like `T: Comparable`. A `where` clause adds richer conditions, such as `where C.Element == String`.',
          remember: 'Constraints say what a generic type must be able to do.',
        },
        {
          q: 'What is the difference between `some` and `any`?',
          level: 'mid',
          a: '`some P` is an opaque type: one concrete type, chosen by the implementation, known to the compiler. `any P` is an existential box that can hold any conforming type and may change at runtime.',
          points: [
            '`some` keeps static dispatch and type identity; `any` adds boxing and dynamic dispatch.',
            'Swift 6 requires writing `any` explicitly for existentials.',
            'Use `some` for parameters too: `func draw(_ s: some Shape)`.',
          ],
          remember: '`some` is one hidden type; `any` is a box of many.',
        },
        {
          q: 'Why does SwiftUI `body` return `some View`?',
          level: 'mid',
          a: 'The real type is a deeply nested generic like `ModifiedContent<VStack<...>, ...>`. `some View` hides that type while letting the compiler keep it, which is needed for efficient diffing.',
          remember: '`some View` hides a huge type without losing it.',
        },
        {
          q: 'What is type erasure and is it still needed?',
          level: 'senior',
          a: 'Type erasure wraps a value behind a concrete wrapper like `AnyPublisher` or `AnyView` to hide its generic type. Since Swift 5.7, `any P<T>` with primary associated types replaces most hand-written erasers.',
          points: [
            '`AnyView` in SwiftUI hurts identity and diffing; prefer `@ViewBuilder` or `some View`.',
            'Erasers still help for API stability across modules.',
          ],
          remember: 'Hand-written erasers are mostly replaced by `any P<T>`.',
        },
        {
          q: 'What are parameter packs?',
          level: 'senior',
          a: 'Parameter packs (Swift 5.9) let generics take a variable number of type parameters with `each T` and `repeat`. They remove the need for many overloads of the same function.',
          code: {
            lang: 'swift',
            code: 'func allPresent<each T>(_ value: repeat (each T)?) -> Bool {\n    for v in repeat each value {\n        if v == nil { return false }\n    }\n    return true\n}',
          },
          remember: '`each` and `repeat` make generics variadic.',
        },
      ],
    },
    {
      id: 'closures-memory',
      title: 'Closures & Memory',
      short: 'Memory',
      intro: 'Closures, capture lists, ARC and retain cycles.',
      questions: [
        {
          q: 'What is a closure?',
          level: 'junior',
          a: 'A closure is a self-contained block of code that can be passed around and captures variables from its surrounding scope. Functions are named closures.',
          points: [
            'Trailing closure syntax makes APIs like `map { }` readable.',
            'Closures are reference types.',
          ],
          remember: 'A closure is a function that remembers its surroundings.',
        },
        {
          q: 'How does ARC work?',
          level: 'junior',
          a: 'Automatic Reference Counting tracks strong references to each class instance and frees it when the count reaches zero. It runs at compile time by inserting retain and release calls, not as a garbage collector.',
          remember: 'Last strong reference gone, object gone.',
        },
        {
          q: 'What is the difference between escaping and non-escaping closures?',
          level: 'mid',
          a: 'A non-escaping closure runs before the function returns, which is the default. An `@escaping` closure is stored or called later, so it can create retain cycles and must use `self` explicitly.',
          remember: 'Escaping means it outlives the call.',
        },
        {
          q: 'What is a retain cycle and how do you break it?',
          level: 'mid',
          a: 'A retain cycle happens when two objects hold strong references to each other, or an object holds a closure that captures it strongly, so neither is freed. Break it with `weak` or `unowned` references or capture lists.',
          code: {
            lang: 'swift',
            code: 'loader.onFinish = { [weak self] data in\n    guard let self else { return }\n    self.render(data)\n}',
          },
          remember: 'Two strong arrows in a loop leak; make one weak.',
        },
        {
          q: 'What is the difference between `weak` and `unowned`?',
          level: 'mid',
          a: '`weak` is optional and becomes `nil` when the object is freed. `unowned` is non-optional and assumes the object outlives the reference; accessing it after deallocation crashes.',
          points: [
            'Use `unowned` only when lifetimes are strictly tied, like a child pointing to its owner.',
            'Delegates are typically `weak var delegate`.',
          ],
          remember: '`weak` can be nil; `unowned` crashes if wrong.',
        },
        {
          q: 'How does a capture list change what a closure captures?',
          level: 'senior',
          a: 'Without a capture list, a closure captures variables by reference and sees later changes. A capture list like `[count]` copies the value at creation time, and `[weak self]` changes the reference strength.',
          points: [
            'Tasks also capture `self` strongly, but short-lived Tasks rarely need `[weak self]`.',
            'Long-running loops in a Task (e.g., `for await`) can keep `self` alive indefinitely.',
            'Find leaks with the Xcode Memory Graph debugger and Instruments Leaks.',
          ],
          remember: 'Capture lists snapshot values and set reference strength.',
        },
      ],
    },
    {
      id: 'errors',
      title: 'Error Handling',
      short: 'Errors',
      intro: 'Throwing, catching and typed errors.',
      questions: [
        {
          q: 'How does error handling work in Swift?',
          level: 'junior',
          a: 'Functions marked `throws` can throw values conforming to `Error`. Callers use `try` inside `do/catch`, or `try?` to get an optional, or `try!` to crash on error.',
          code: {
            lang: 'swift',
            code: 'do {\n    let user = try decoder.decode(User.self, from: data)\n    show(user)\n} catch {\n    print("Decoding failed: \\(error)")\n}',
          },
          remember: 'Mark it `throws`, call it with `try`, handle it in `catch`.',
        },
        {
          q: 'When would you use `try?` versus `do/catch`?',
          level: 'junior',
          a: 'Use `try?` when you only care whether it worked and nil is an acceptable fallback. Use `do/catch` when you must react to specific errors or report them.',
          remember: '`try?` drops the reason; `catch` keeps it.',
        },
        {
          q: 'What is `Result` and when is it still useful?',
          level: 'mid',
          a: '`Result<Success, Failure>` stores either a value or an error. With async/await it is less common, but still useful for storing outcomes, callback APIs and passing errors through non-throwing boundaries.',
          remember: '`Result` is an error you can store for later.',
        },
        {
          q: 'What do `defer` and `rethrows` do?',
          level: 'mid',
          a: '`defer` runs a block when the scope exits, however it exits, which is ideal for cleanup. `rethrows` marks a function that throws only if its closure argument throws, like `map`.',
          remember: '`defer` cleans up; `rethrows` passes errors through.',
        },
        {
          q: 'What are typed throws?',
          level: 'senior',
          a: 'Swift 6 adds `throws(MyError)`, so a function declares the exact error type and `catch` gets that type without casting. It suits embedded code and internal layers with closed error sets.',
          points: [
            'For public APIs, untyped `throws` stays the recommended default because it evolves more easily.',
            '`throws(Never)` means non-throwing, which makes generic code cleaner.',
          ],
          remember: 'Typed throws for closed internal errors; plain throws for public APIs.',
        },
        {
          q: 'How should you design error types for an app?',
          level: 'senior',
          a: 'Use small enums per domain, such as `NetworkError`, with associated values for context, and map low-level errors at layer boundaries. Conform to `LocalizedError` for user-facing messages.',
          points: [
            'Do not leak `URLError` or decoding details up to the UI.',
            'Distinguish retryable from fatal errors.',
            'Treat `CancellationError` as non-failure.',
          ],
          remember: 'Map errors at each boundary into what the next layer understands.',
        },
      ],
    },
    {
      id: 'concurrency',
      title: 'Concurrency',
      short: 'Concurrency',
      intro: 'async/await, structured concurrency, actors and Swift 6 data-race safety.',
      questions: [
        {
          q: 'What does `async/await` give you over completion handlers?',
          level: 'junior',
          a: 'It lets asynchronous code read top to bottom like synchronous code, with normal `try` error handling and no nested callbacks. The compiler also ensures every path returns exactly once.',
          code: {
            lang: 'swift',
            code: 'func loadUser(id: Int) async throws -> User {\n    let url = URL(string: "https://api.example.com/users/\\(id)")!\n    let (data, _) = try await URLSession.shared.data(from: url)\n    return try JSONDecoder().decode(User.self, from: data)\n}',
          },
          remember: 'Async code that reads like sync code.',
        },
        {
          q: 'What is a `Task`?',
          level: 'junior',
          a: 'A `Task` is a unit of asynchronous work. `Task { }` starts work from synchronous code and inherits the current actor and priority; `Task.detached` inherits neither.',
          points: [
            'Keep a handle to cancel it with `task.cancel()`.',
            'Prefer SwiftUI `.task` modifier, which cancels automatically.',
          ],
          remember: '`Task` bridges sync code into async work.',
        },
        {
          q: 'What is structured concurrency?',
          level: 'mid',
          a: 'Child tasks are created with `async let` or task groups and are scoped to their parent, so the parent waits for them and cancellation and errors propagate. No work outlives its scope.',
          code: {
            lang: 'swift',
            code: 'async let profile = api.profile()\nasync let feed = api.feed()\nlet screen = try await Screen(profile: profile, feed: feed)',
          },
          remember: 'Children finish before the parent returns.',
        },
        {
          q: 'How does cancellation work in Swift concurrency?',
          level: 'mid',
          a: 'Cancellation is cooperative: it sets a flag, and your code must check `Task.isCancelled` or call `try Task.checkCancellation()`. Many system APIs, like `URLSession` and `Task.sleep`, throw `CancellationError` automatically.',
          remember: 'Cancel asks politely; your code must listen.',
        },
        {
          q: 'What is an actor?',
          level: 'mid',
          a: 'An actor is a reference type that protects its mutable state by allowing only one task to access it at a time. Access from outside is asynchronous and requires `await`.',
          points: [
            'Actors are reentrant: state may change across an `await` inside a method.',
            'Re-check invariants after every suspension point.',
          ],
          remember: 'An actor serializes access to its state.',
        },
        {
          q: 'What do `@MainActor` and `Sendable` mean?',
          level: 'mid',
          a: '`@MainActor` is a global actor that runs code on the main thread, used for UI work. `Sendable` marks types that are safe to pass across concurrency domains, such as immutable structs or actors.',
          points: [
            'Classes are `Sendable` only if final and immutable, or synchronized and marked `@unchecked Sendable`.',
            'Closures crossing actors must be `@Sendable` or `sending`.',
          ],
          remember: 'MainActor for UI; Sendable for anything crossing threads.',
        },
        {
          q: 'What changes with Swift 6 strict concurrency, and how do you migrate?',
          level: 'senior',
          a: 'The Swift 6 language mode turns data-race warnings into compile errors, so non-Sendable values cannot cross isolation boundaries unsafely. Migrate module by module: enable complete checking in Swift 5 mode, fix warnings, then switch.',
          points: [
            'Swift 6.2 adds approachable concurrency, including an option to default a module to `@MainActor` isolation.',
            'Use `@preconcurrency import` for libraries not yet annotated.',
            'Avoid sprinkling `@unchecked Sendable` or `nonisolated(unsafe)`; they just silence the checker.',
          ],
          remember: 'Swift 6 makes data races compile errors; migrate one module at a time.',
        },
      ],
    },
    {
      id: 'spm',
      title: 'Swift Package Manager',
      short: 'SPM',
      intro: 'Dependencies, modularization and popular packages.',
      questions: [
        {
          q: 'What is Swift Package Manager?',
          level: 'junior',
          a: 'SPM is the official tool for building and sharing Swift code, integrated into Xcode. A package is described by a `Package.swift` manifest with products, targets and dependencies.',
          remember: "SPM is Swift's built-in dependency manager.",
        },
        {
          q: 'How do you specify dependency versions in SPM?',
          level: 'junior',
          a: 'Usually with `from: "1.2.0"`, which allows minor and patch updates under semantic versioning. You can also pin exact versions, ranges, branches or revisions; resolved versions go into `Package.resolved`.',
          points: ['Commit `Package.resolved` for apps so CI builds the same code.'],
          remember: '`from:` follows semver; `Package.resolved` locks it.',
        },
        {
          q: 'Why modularize an app with local packages?',
          level: 'mid',
          a: 'Splitting features into local packages gives faster incremental builds, enforced boundaries through access control, and isolated tests and previews.',
          code: {
            lang: 'swift',
            code: '// swift-tools-version: 6.0\nimport PackageDescription\n\nlet package = Package(\n    name: "Features",\n    platforms: [.iOS(.v17)],\n    products: [.library(name: "Profile", targets: ["Profile"])],\n    targets: [\n        .target(name: "Profile"),\n        .testTarget(name: "ProfileTests", dependencies: ["Profile"])\n    ]\n)',
          },
          remember: 'Packages turn folders into enforced boundaries.',
        },
        {
          q: 'How does SPM compare with CocoaPods and Carthage?',
          level: 'mid',
          a: 'SPM is built into Xcode and needs no workspace or extra tooling. CocoaPods is in maintenance mode with its trunk going read-only, so most projects now migrate to SPM; Carthage is rarely used.',
          remember: 'New projects: SPM. Old CocoaPods: plan a migration.',
        },
        {
          q: 'Which Swift packages are commonly used, and from where?',
          level: 'mid',
          a: "Apple ships swift-collections, swift-algorithms, swift-async-algorithms, swift-log and swift-testing. Popular community packages include Point-Free's swift-composable-architecture and swift-dependencies, plus SwiftLint and SwiftFormat as plugins.",
          remember: "Check Apple's swift- packages before adding third-party ones.",
        },
        {
          q: 'What are SPM plugins and binary targets?',
          level: 'senior',
          a: 'Build tool plugins run during builds, such as code generation, and command plugins run on demand, such as formatting. Binary targets ship prebuilt `.xcframework`s for closed-source SDKs.',
          points: [
            'Plugins run sandboxed and need user trust in Xcode.',
            'Binary targets need a checksum when hosted remotely.',
            'Each dependency adds build time and supply-chain risk; audit them.',
          ],
          remember: 'Plugins extend the build; binary targets ship compiled code.',
        },
      ],
    },
    {
      id: 'codable',
      title: 'Codable & serialization',
      short: 'Codable',
      intro: 'How Swift turns models into JSON and back, and how to handle messy real-world payloads.',
      questions: [
        {
          q: 'What is `Codable`?',
          level: 'junior',
          a: '`Codable` is a type alias for `Encodable & Decodable`. When all stored properties are codable, the compiler synthesizes the conformance, so `JSONDecoder` and `JSONEncoder` can convert the type to and from JSON.',
          points: [
            'Works for structs, classes and enums.',
            'Optionals decode as `nil` when the key is missing or null.',
          ],
          code: {
            lang: 'swift',
            code: 'struct User: Codable {\n    let id: Int\n    let name: String\n}\n\nlet user = try JSONDecoder().decode(User.self, from: data)',
          },
          remember: 'Conform to Codable and the compiler writes the boring part.',
        },
        {
          q: 'How do you map JSON keys that differ from your property names?',
          level: 'junior',
          a: 'Declare a nested `CodingKeys` enum with raw values matching the JSON keys. For consistent snake_case APIs you can instead set `keyDecodingStrategy = .convertFromSnakeCase` on the decoder.',
          points: [
            'Properties left out of `CodingKeys` are not encoded or decoded and need default values.',
            'Snake-case conversion handles most cases but can surprise you with acronyms like `userID`.',
          ],
          remember: 'CodingKeys rename; key strategies convert.',
        },
        {
          q: 'How do you decode dates and other custom formats?',
          level: 'mid',
          a: 'Set `dateDecodingStrategy` on the decoder, such as `.iso8601`, `.secondsSince1970` or `.formatted(formatter)`. For anything more unusual, use `.custom` or decode a raw value and convert it in a custom initializer.',
          points: [
            'Use the matching `dateEncodingStrategy` so round trips stay symmetric.',
            'Reuse a single configured decoder instead of creating formatters repeatedly.',
          ],
          remember: 'Tell the decoder how dates look.',
        },
        {
          q: 'When do you write a custom `init(from:)`?',
          level: 'mid',
          a: 'When the JSON shape does not match your model: nested containers to flatten, default values for missing keys, polymorphic payloads or validation. You use `decoder.container(keyedBy:)` and `decodeIfPresent` to read values manually.',
          points: [
            '`nestedContainer` lets you pull values out of nested objects.',
            'Adding a custom init in an extension keeps the memberwise initializer.',
            'Throw `DecodingError.dataCorruptedError` for invalid values.',
          ],
          code: {
            lang: 'swift',
            code: 'extension Product {\n    init(from decoder: Decoder) throws {\n        let c = try decoder.container(keyedBy: CodingKeys.self)\n        id = try c.decode(String.self, forKey: .id)\n        tags = try c.decodeIfPresent([String].self, forKey: .tags) ?? []\n    }\n}',
          },
          remember: 'Mismatched JSON? Write init(from:).',
        },
        {
          q: 'How would you decode a polymorphic JSON array where each item has a `type` field?',
          level: 'senior',
          a: 'Model it as an enum with associated values and a custom `init(from:)` that first decodes the `type` discriminator, then decodes the matching payload type from the same decoder.',
          points: [
            'Add an `unknown` case so new server types do not break older app versions.',
            'Keep the discriminator in a separate `CodingKeys` enum.',
            'An enum gives exhaustive `switch` handling in the UI.',
          ],
          code: {
            lang: 'swift',
            code: 'enum Block: Decodable {\n    case text(TextBlock), image(ImageBlock), unknown\n\n    private enum Keys: String, CodingKey { case type }\n\n    init(from decoder: Decoder) throws {\n        let type = try decoder.container(keyedBy: Keys.self)\n            .decode(String.self, forKey: .type)\n        switch type {\n        case "text": self = .text(try TextBlock(from: decoder))\n        case "image": self = .image(try ImageBlock(from: decoder))\n        default: self = .unknown\n        }\n    }\n}',
          },
          remember: 'Decode the type first, then the payload.',
        },
        {
          q: 'How do you keep one bad item from failing a whole decoded list?',
          level: 'senior',
          a: 'By default one invalid element throws and the whole array fails. Wrap elements in a lossy wrapper that catches errors per item, for example decoding through an unkeyed container and skipping failures, and log what was dropped.',
          points: [
            'A property wrapper such as `@LossyArray` keeps models clean.',
            'Log or report dropped items so contract bugs stay visible.',
            'Decide per field whether failing loudly or degrading gracefully is safer.',
          ],
          remember: 'Be lossy per item, not silent.',
        },
      ],
    },
  ],
};

export default topic;
