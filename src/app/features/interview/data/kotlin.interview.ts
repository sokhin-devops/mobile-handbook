import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'kotlin',
  title: 'Kotlin',
  tone: 'mp',
  lede: 'The Kotlin language itself: type system, null safety, classes, functions, collections, generics, coroutines, Flow, DSLs and Gradle Kotlin DSL basics.',
  sections: [
    {
      id: 'basics',
      title: 'Basics & type system',
      short: 'Basics',
      intro: 'Core syntax and how Kotlin models types.',
      questions: [
        {
          q: 'What is the difference between `val` and `var`?',
          level: 'junior',
          a: '`val` declares a read-only reference that cannot be reassigned; `var` declares a mutable reference. Read-only does not mean the object itself is immutable.',
          points: [
            'Prefer `val` by default; it makes code easier to reason about.',
            'A `val` list of type `MutableList` can still change its contents.',
            '`const val` is a compile-time constant limited to primitives and `String`.',
          ],
          remember: '`val` locks the reference, not the object.',
        },
        {
          q: 'What are `Any`, `Unit` and `Nothing`?',
          level: 'junior',
          a: '`Any` is the root of all non-null types, `Unit` is the type of functions that return no meaningful value, and `Nothing` is the type of expressions that never complete, such as `throw`.',
          points: [
            '`Unit` is a real singleton object, unlike Java `void`.',
            '`Nothing` is a subtype of every type, so `throw` fits anywhere an expression is expected.',
            '`TODO()` returns `Nothing`.',
          ],
          remember: 'Any is the top, Nothing is the bottom, Unit is "done".',
        },
        {
          q: 'How does type inference work in Kotlin, and when should you declare types explicitly?',
          level: 'junior',
          a: 'The compiler infers local variable and expression-body return types from the initializer. Declare types explicitly on public APIs so a change in implementation does not silently change the signature.',
          points: [
            'Explicit API mode (`explicitApi()`) enforces declared types and visibility in libraries.',
            'Inferred platform types from Java (`String!`) should be pinned explicitly.',
          ],
          remember: 'Infer inside, declare at the boundary.',
        },
        {
          q: 'How does `when` differ from a Java `switch`?',
          level: 'mid',
          a: '`when` is an expression that can match values, ranges, types and arbitrary conditions, and it returns a value. When used as an expression over a sealed type or enum it must be exhaustive.',
          points: [
            'No fall-through, so no `break` needed.',
            'Smart casts apply inside `is` branches.',
            'Kotlin 2.x supports guard conditions such as `is Loaded if items.isEmpty() ->`.',
          ],
          code: {
            lang: 'kotlin',
            code: 'val label = when (x) {\n    0 -> "zero"\n    in 1..9 -> "digit"\n    is Int -> "number"\n    else -> "other"\n}',
          },
          remember: '`when` is a switch that returns a value and checks exhaustiveness.',
        },
        {
          q: 'What are smart casts, and when do they fail?',
          level: 'mid',
          a: 'After an `is` or null check the compiler automatically treats the variable as the narrower type. They fail when the value could change between check and use, such as a `var` property or a property with a custom getter or from another module.',
          points: [
            'Copy the value to a local `val` to enable the cast.',
            'The K2 compiler smart-casts in more cases, such as after `||` checks and in lambdas that run in place.',
          ],
          remember: 'Smart casts need a value that cannot change under you.',
        },
        {
          q: 'How are Kotlin primitive types represented on the JVM?',
          level: 'senior',
          a: 'Types like `Int` compile to JVM primitives when possible, and are boxed when nullable (`Int?`) or used as generic type arguments. Boxing has allocation and identity costs.',
          points: [
            '`===` on boxed integers may behave differently outside the small-integer cache.',
            'Use `IntArray` instead of `Array<Int>` to avoid boxing.',
            'Value classes give similar unboxed wrappers for your own types.',
          ],
          remember: 'Nullable or generic means boxed.',
        },
      ],
    },
    {
      id: 'null-safety',
      title: 'Null safety',
      short: 'Null safety',
      intro: 'How Kotlin removes most null pointer exceptions at compile time.',
      questions: [
        {
          q: 'What does the `?.` operator do?',
          level: 'junior',
          a: 'The safe-call operator calls the member only when the receiver is not null; otherwise the whole expression is `null`.',
          points: [
            'Chain with `?:` to supply a default.',
            'Avoid `!!` except where null is truly impossible.',
          ],
          code: { lang: 'kotlin', code: 'val length = name?.length ?: 0' },
          remember: '`?.` asks politely; `!!` crashes loudly.',
        },
        {
          q: 'What does the Elvis operator `?:` do?',
          level: 'junior',
          a: 'It returns the left side when it is not null, otherwise it evaluates the right side. The right side can be a default value, `return` or `throw`.',
          points: [
            '`val user = repo.find(id) ?: return` is a common early exit.',
            'Combine with `error()` or `requireNotNull()` for clear failures.',
          ],
          remember: 'Elvis: use this, or else that.',
        },
        {
          q: 'When is `!!` acceptable?',
          level: 'junior',
          a: 'Only when null is truly impossible and you want a crash if that assumption breaks. In most cases `requireNotNull`, `checkNotNull` or `?:` with a clear error is better.',
          points: [
            '`!!` throws a bare `NullPointerException` with little context.',
            'Frequent `!!` usually signals a modeling problem.',
          ],
          remember: 'Every `!!` is a crash you signed up for.',
        },
        {
          q: 'What are platform types?',
          level: 'mid',
          a: 'Types coming from Java without nullability annotations, shown as `String!`. Kotlin lets you treat them as nullable or non-null, so null checks are your responsibility.',
          points: [
            'Annotate Java code with `@Nullable`/`@NonNull` (JSpecify) so Kotlin sees real types.',
            'Declare an explicit type at the boundary to fail fast.',
          ],
          remember: 'A `!` type is Java saying "trust me".',
        },
        {
          q: 'How does `lateinit` differ from a nullable property or `by lazy`?',
          level: 'mid',
          a: '`lateinit var` is a non-null property initialized later, throwing if read too early. `by lazy` is a read-only `val` computed on first access. A nullable property forces null checks everywhere.',
          points: [
            '`lateinit` cannot be used with primitive types or `val`.',
            'Check with `::prop.isInitialized`.',
            '`lazy` is thread-safe by default (`SYNCHRONIZED`).',
          ],
          remember: 'lateinit: set it later; lazy: compute it once.',
        },
        {
          q: 'How do generics interact with nullability, for example `T` vs `T & Any`?',
          level: 'senior',
          a: 'An unbounded `T` has an implicit upper bound of `Any?`, so it can be nullable. Use `T : Any` to forbid nulls, or the definitely non-nullable type `T & Any` to remove nullability in one position.',
          points: [
            '`T & Any` is useful when overriding Java methods annotated non-null.',
            'A function returning `T?` with `T` already nullable does not add a second level of null.',
          ],
          code: {
            lang: 'kotlin',
            code: 'fun <T> firstNonNull(items: List<T>): T & Any =\n    items.firstNotNullOf { it }',
          },
          remember: 'Plain `T` may be null; bound it to be sure.',
        },
      ],
    },
    {
      id: 'classes',
      title: 'Classes & objects',
      short: 'Classes',
      intro: 'Data, sealed, value, object, companion and enum classes.',
      questions: [
        {
          q: 'What does a `data class` generate?',
          level: 'junior',
          a: 'It generates `equals`, `hashCode`, `toString`, `copy` and `componentN` functions from the properties in the primary constructor.',
          points: [
            'Properties declared in the body are ignored by the generated methods.',
            'Use `val` properties to keep instances effectively immutable.',
            '`copy` is shallow.',
          ],
          code: {
            lang: 'kotlin',
            code: 'data class User(val id: Int, val name: String)\n\nval renamed = user.copy(name = "Ana")',
          },
          remember: 'Data class: value equality and copy for free.',
        },
        {
          q: 'What is an `object` declaration and a `companion object`?',
          level: 'junior',
          a: 'An `object` is a lazily initialized, thread-safe singleton. A `companion object` is an object tied to a class, used for factory functions and constants accessed through the class name.',
          points: [
            'Use `@JvmStatic` for Java callers that need real static methods.',
            '`object` expressions create anonymous instances.',
            '`data object` gives a readable `toString` for singletons in sealed hierarchies.',
          ],
          remember: 'object = singleton; companion = the class-level singleton.',
        },
        {
          q: 'How do enum classes differ from sealed classes?',
          level: 'mid',
          a: 'Enum entries are a fixed set of single instances of the same type. Sealed subclasses can each carry different state and have many instances, while the set of subtypes is still closed.',
          points: [
            'Use enums for simple constants; sealed types for states with data.',
            'Both allow exhaustive `when`.',
            'Prefer `entries` over `values()` in modern Kotlin.',
          ],
          remember: 'Enum: fixed values; sealed: fixed types.',
        },
        {
          q: 'When would you use a sealed interface to model UI state?',
          level: 'mid',
          a: 'When a screen can be in exactly one of a known set of states, such as Loading, Content or Error. The compiler then forces every `when` to handle each state.',
          points: [
            'Sealed interfaces allow a class to belong to several hierarchies.',
            'Subtypes must be in the same module and package.',
            'Adding a state turns missing branches into compile errors.',
          ],
          code: {
            lang: 'kotlin',
            code: 'sealed interface UiState {\n    data object Loading : UiState\n    data class Content(val items: List<Item>) : UiState\n    data class Error(val message: String) : UiState\n}',
          },
          remember: 'Sealed state makes impossible states unrepresentable.',
        },
        {
          q: 'What is a value class and why use it?',
          level: 'mid',
          a: 'A `@JvmInline value class` wraps a single value to give it a distinct type, and the compiler usually erases the wrapper at runtime. It adds type safety, such as `UserId` vs `OrderId`, without allocation in most cases.',
          points: [
            'It is boxed when used as nullable, generic or through an interface.',
            'Function names that take value classes are mangled for Java.',
            'Only one property in the primary constructor.',
          ],
          remember: 'Value class: a new type without a new object.',
        },
        {
          q: 'Why are Kotlin classes final by default, and what are the consequences?',
          level: 'senior',
          a: 'Kotlin follows "design for inheritance or prohibit it", so classes and members must be marked `open` to be extended. This prevents fragile base classes but complicates frameworks that rely on proxies.',
          points: [
            'The `kotlin-allopen` and `kotlin-spring` plugins open classes for frameworks.',
            'Mocking final classes needs mockito-inline (the default in Mockito 5) or MockK.',
            'Prefer composition and interfaces over inheritance.',
          ],
          remember: 'Closed by default; open on purpose.',
        },
        {
          q: 'What are the pitfalls of data classes in public library APIs?',
          level: 'senior',
          a: 'Adding a property changes the constructor, `copy` and `componentN` signatures, which breaks binary compatibility. Libraries often prefer regular classes or limit data classes to internal use.',
          points: [
            'Kotlin 2.x lets you mark `copy` with the visibility of the constructor via `@ConsistentCopyVisibility`.',
            'Destructuring by position breaks silently when properties are reordered.',
          ],
          remember: 'Data classes are cheap to write, expensive to evolve.',
        },
      ],
    },
    {
      id: 'functions',
      title: 'Functions & lambdas',
      short: 'Functions',
      intro: 'Extension, higher-order, inline and scope functions.',
      questions: [
        {
          q: 'What is an extension function?',
          level: 'junior',
          a: 'A function declared outside a class that can be called as if it were a member, for example `fun String.isEmail(): Boolean`. It is resolved statically and cannot access private members.',
          points: [
            'It compiles to a static function taking the receiver as the first parameter.',
            'Members always win over extensions with the same signature.',
            'Extensions are not polymorphic: dispatch uses the declared type.',
          ],
          code: {
            lang: 'kotlin',
            code: 'fun String.initials(): String =\n    split(" ").mapNotNull { it.firstOrNull() }.joinToString("")',
          },
          remember: 'Extensions add syntax, not real members.',
        },
        {
          q: 'What are default and named arguments good for?',
          level: 'junior',
          a: 'Default arguments remove the need for overloads, and named arguments make calls readable and order-independent.',
          points: [
            'Use `@JvmOverloads` to generate overloads for Java callers.',
            'Named arguments make boolean flags self-documenting.',
          ],
          remember: 'Defaults replace overloads; names replace comments.',
        },
        {
          q: 'Compare `let`, `run`, `with`, `apply` and `also`.',
          level: 'mid',
          a: '`let` and `also` expose the object as `it`; `run`, `with` and `apply` use it as `this`. `apply` and `also` return the object itself, while `let`, `run` and `with` return the lambda result.',
          points: [
            '`apply` for configuring an object.',
            '`also` for side effects such as logging.',
            '`let` for null checks with `?.let`.',
            'Avoid deep nesting; it hurts readability.',
          ],
          code: {
            lang: 'kotlin',
            code: 'val intent = Intent(ctx, Detail::class.java).apply {\n    putExtra("id", id)\n}\nval len = name?.let { it.trim().length }',
          },
          remember: 'apply/also return self; let/run/with return the result.',
        },
        {
          q: 'What is a higher-order function, and what does a lambda cost at runtime?',
          level: 'mid',
          a: 'A higher-order function takes or returns a function. A non-inline lambda is compiled to an object, which may allocate when it captures variables.',
          points: [
            'Non-capturing lambdas are typically singletons.',
            'Kotlin 2.x compiles lambdas with `invokedynamic` by default.',
            'Function references like `::process` are an alternative syntax.',
          ],
          remember: 'Lambdas are objects unless the function is inline.',
        },
        {
          q: 'What does `inline` do, and what are `noinline` and `crossinline`?',
          level: 'mid',
          a: '`inline` copies the function body and its lambda arguments into the call site, avoiding lambda objects and allowing non-local `return`. `noinline` keeps a lambda as an object, and `crossinline` forbids non-local returns from a lambda used in another context.',
          points: [
            'Use for small higher-order functions only; it increases code size.',
            'Public inline functions cannot use private members of their module.',
          ],
          remember: 'inline pastes the code, lambdas included.',
        },
        {
          q: 'What are reified type parameters?',
          level: 'senior',
          a: 'In an `inline` function, `reified T` keeps the type available at runtime, so you can use `T::class` or `is T`. Normally generics are erased on the JVM.',
          points: [
            'Common in APIs like `inject<T>()` or `typeOf<T>()`.',
            'Only works with inline functions, so it cannot be called from Java.',
          ],
          code: {
            lang: 'kotlin',
            code: 'inline fun <reified T> List<*>.ofType(): List<T> =\n    filter { it is T }.map { it as T }',
          },
          remember: 'reified = inline + type survives erasure.',
        },
        {
          q: 'What are context parameters?',
          level: 'senior',
          a: 'Context parameters (`context(logger: Logger)`) let a function require values that are supplied implicitly from the caller scope. They replace the experimental context receivers and are preview in Kotlin 2.2+.',
          points: [
            'Useful for cross-cutting dependencies like loggers, transactions or scopes.',
            'Still behind a compiler flag; avoid in public APIs until stable.',
          ],
          remember: 'Context parameters pass dependencies implicitly, by scope.',
        },
      ],
    },
    {
      id: 'collections',
      title: 'Collections & sequences',
      short: 'Collections',
      questions: [
        {
          q: 'What is the difference between `List` and `MutableList`?',
          level: 'junior',
          a: '`List` is a read-only view without mutation methods; `MutableList` adds `add`, `remove` and so on. Read-only does not guarantee immutability, because the underlying object may still be mutable.',
          points: [
            'Expose `List` and keep `MutableList` private.',
            'For true immutability use `kotlinx.collections.immutable`.',
          ],
          remember: 'Read-only interface, not immutable data.',
        },
        {
          q: 'What do `map`, `filter`, `flatMap` and `fold` do?',
          level: 'junior',
          a: '`map` transforms each element, `filter` keeps matching elements, `flatMap` maps each element to a collection and flattens the result, and `fold` accumulates a single value from an initial value.',
          points: [
            '`reduce` is like `fold` but uses the first element and fails on empty input.',
            '`mapNotNull` combines map and null filtering.',
          ],
          remember: 'Map changes, filter keeps, fold collapses.',
        },
        {
          q: 'When should you use a `Sequence` instead of a `List`?',
          level: 'mid',
          a: 'Use a sequence for long chains on large collections or when you may stop early, because operations are lazy and run element by element without intermediate lists. For small collections, lists are often faster.',
          points: [
            'Terminal operations like `toList()` or `first()` trigger evaluation.',
            'Sequences can be infinite with `generateSequence`.',
            'Lists are eager: each step creates a new list.',
          ],
          code: {
            lang: 'kotlin',
            code: 'val firstBig = numbers.asSequence()\n    .map { it * it }\n    .filter { it > 1_000 }\n    .first()',
          },
          remember: 'Lists go step by step; sequences go item by item.',
        },
        {
          q: 'What are `groupBy`, `associateBy` and `partition`?',
          level: 'mid',
          a: '`groupBy` builds a map of key to list of elements, `associateBy` builds a map of key to a single element (last wins), and `partition` splits into a pair of matching and non-matching lists.',
          points: [
            '`associateBy` silently drops duplicates.',
            '`groupingBy` with `eachCount` counts without building lists.',
          ],
          remember: 'groupBy keeps all, associateBy keeps one.',
        },
        {
          q: 'How do you build a list efficiently without exposing mutability?',
          level: 'mid',
          a: 'Use builder functions like `buildList` or `buildMap`, which give a mutable receiver inside the lambda and return a read-only result.',
          code: {
            lang: 'kotlin',
            code: 'val items = buildList {\n    add(header)\n    addAll(rows)\n    if (hasMore) add(footer)\n}',
          },
          remember: 'buildList: mutable inside, read-only outside.',
        },
        {
          q: 'What happens if you modify a collection while iterating over it?',
          level: 'senior',
          a: 'On the JVM, structural modification of most collections during iteration throws `ConcurrentModificationException`. Use `removeAll`, an explicit `MutableIterator.remove()`, or build a new collection.',
          points: [
            'Sharing mutable collections across threads needs synchronization or concurrent collections.',
            'Exposing state as an immutable snapshot avoids the problem entirely.',
          ],
          remember: 'Never mutate what you are looping over.',
        },
      ],
    },
    {
      id: 'generics',
      title: 'Generics & variance',
      short: 'Generics',
      questions: [
        {
          q: 'What is a generic function and how do you constrain a type parameter?',
          level: 'junior',
          a: 'A generic function declares type parameters like `fun <T> first(list: List<T>): T`. Constrain them with an upper bound such as `T : Comparable<T>`, or several bounds with a `where` clause.',
          code: {
            lang: 'kotlin',
            code: 'fun <T : Comparable<T>> maxOf(a: T, b: T): T =\n    if (a > b) a else b',
          },
          remember: 'Upper bounds tell the compiler what T can do.',
        },
        {
          q: 'What do `out` and `in` mean in Kotlin generics?',
          level: 'mid',
          a: '`out T` makes a type covariant: it only produces `T`, so `List<String>` is a `List<Any>`. `in T` makes it contravariant: it only consumes `T`, so a `Comparator<Any>` can be used as a `Comparator<String>`.',
          points: [
            'Producer out, consumer in.',
            'Declaration-site variance is declared once on the class.',
            '`MutableList` is invariant because it both reads and writes.',
          ],
          remember: 'Producers out, consumers in.',
        },
        {
          q: 'What is use-site variance and star projection?',
          level: 'mid',
          a: 'Use-site variance adds `out` or `in` at a specific usage, such as `fun copy(from: Array<out Any>)`. Star projection `List<*>` means "some unknown type", safe to read as `Any?` but not to write.',
          points: [
            'This matches Java wildcards `? extends` and `? super`.',
            'Use `*` when you do not care about the type argument.',
          ],
          remember: 'Star means unknown: read as Any?, never write.',
        },
        {
          q: 'What is type erasure and how does it affect Kotlin code?',
          level: 'mid',
          a: 'On the JVM, generic type arguments are removed at runtime, so `List<String>` and `List<Int>` are the same class. You cannot check `is List<String>` without reified inline functions.',
          points: [
            'Overloads differing only by type argument clash; use `@JvmName`.',
            'Serialization libraries need type tokens or reified helpers.',
          ],
          remember: 'At runtime, a List is just a List.',
        },
        {
          q: 'Why is `List<T>` covariant but `Array<T>` invariant in Kotlin?',
          level: 'senior',
          a: 'Kotlin `List` is read-only and declared `out T`, so covariance is safe. Arrays are mutable, so covariance would allow writing the wrong type, which Java arrays permit and then fail with `ArrayStoreException`.',
          points: [
            'Kotlin fixes a known Java unsoundness.',
            '`@UnsafeVariance` can suppress checks for read-only methods like `contains`.',
          ],
          remember: 'Mutable means invariant.',
        },
      ],
    },
    {
      id: 'coroutines',
      title: 'Coroutines',
      short: 'Coroutines',
      intro: 'Scopes, dispatchers, structured concurrency, cancellation and exceptions.',
      questions: [
        {
          q: 'What is a `suspend` function?',
          level: 'junior',
          a: 'A function that can pause without blocking the thread and resume later. It can only be called from another suspend function or a coroutine.',
          points: [
            'The compiler turns it into a state machine with a `Continuation` parameter.',
            'Suspending does not mean switching threads; that is the dispatcher job.',
          ],
          remember: 'Suspend pauses the coroutine, not the thread.',
        },
        {
          q: 'What is the difference between `launch` and `async`?',
          level: 'junior',
          a: '`launch` starts a coroutine for side effects and returns a `Job`. `async` returns a `Deferred<T>` whose result you get with `await()`.',
          points: [
            'Use `async` for parallel work inside `coroutineScope`.',
            'An exception in `async` is rethrown by `await`, but also cancels the parent scope.',
          ],
          code: {
            lang: 'kotlin',
            code: 'suspend fun load() = coroutineScope {\n    val user = async { api.user() }\n    val feed = async { api.feed() }\n    Screen(user.await(), feed.await())\n}',
          },
          remember: 'launch fires; async returns a result.',
        },
        {
          q: 'What are `Dispatchers.Main`, `IO` and `Default`?',
          level: 'junior',
          a: '`Main` runs on the UI thread, `IO` is a large pool for blocking I/O, and `Default` is sized to CPU cores for CPU-heavy work. Switch with `withContext`.',
          points: [
            'Main-safe functions use `withContext(Dispatchers.IO)` internally.',
            'Suspending libraries like Retrofit or Room already handle threading.',
            'Inject dispatchers for testability.',
          ],
          remember: 'Main for UI, IO for waiting, Default for computing.',
        },
        {
          q: 'What is structured concurrency?',
          level: 'mid',
          a: 'Every coroutine runs inside a scope that waits for its children and cancels them when it is cancelled or fails. This prevents leaked coroutines and lost errors.',
          points: [
            '`coroutineScope` waits for all children before returning.',
            'Avoid `GlobalScope`; it breaks the hierarchy.',
            'Lifecycle-bound scopes like `viewModelScope` cancel automatically.',
          ],
          remember: 'Children never outlive their parent.',
        },
        {
          q: 'How does cancellation work in coroutines?',
          level: 'mid',
          a: 'Cancellation is cooperative: a cancelled coroutine throws `CancellationException` at the next suspension point. CPU loops must check `isActive` or call `ensureActive()` or `yield()`.',
          points: [
            'Never swallow `CancellationException` in a generic `catch`.',
            'Use `withContext(NonCancellable)` for cleanup that must suspend.',
            '`withTimeout` cancels after a deadline.',
          ],
          remember: 'Cancellation is a polite request, checked at suspension points.',
        },
        {
          q: 'How do exceptions propagate, and what is `SupervisorJob`?',
          level: 'mid',
          a: 'A failing child cancels its parent and siblings. With a `SupervisorJob` or `supervisorScope`, a child failure does not affect siblings, so each child must handle its own errors.',
          points: [
            '`CoroutineExceptionHandler` only catches uncaught exceptions in root `launch` coroutines.',
            '`viewModelScope` uses a `SupervisorJob`.',
            'Wrapping `launch` in try/catch does not catch its exceptions.',
          ],
          remember: 'Regular job: one fails, all fail. Supervisor: failures stay local.',
        },
        {
          q: 'How do you test coroutine code?',
          level: 'senior',
          a: 'Use `runTest` from kotlinx-coroutines-test, which runs on a virtual clock so `delay` is skipped. Inject a `StandardTestDispatcher` or `UnconfinedTestDispatcher` and replace `Dispatchers.Main` with `Dispatchers.setMain`.',
          points: [
            '`advanceUntilIdle()` runs pending tasks.',
            'Share the test scheduler between all injected dispatchers.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Test\nfun loadsUser() = runTest {\n    val repo = UserRepository(api, StandardTestDispatcher(testScheduler))\n    assertEquals("Ana", repo.load().name)\n}',
          },
          remember: 'runTest: virtual time, real assertions.',
        },
        {
          q: 'How would you wrap a callback-based API in coroutines?',
          level: 'senior',
          a: 'Use `suspendCancellableCoroutine` for one-shot callbacks and `callbackFlow` for streams. Resume once, and unregister the listener on cancellation.',
          code: {
            lang: 'kotlin',
            code: 'suspend fun Location.await(): Fix =\n    suspendCancellableCoroutine { cont ->\n        val l = request { fix -> cont.resume(fix) }\n        cont.invokeOnCancellation { l.cancel() }\n    }',
          },
          remember: 'One shot: suspendCancellableCoroutine. Stream: callbackFlow.',
        },
      ],
    },
    {
      id: 'flow',
      title: 'Flow',
      short: 'Flow',
      intro: 'Cold and hot streams, StateFlow, SharedFlow and operators.',
      questions: [
        {
          q: 'What is a `Flow`?',
          level: 'junior',
          a: 'A cold asynchronous stream of values built on coroutines. Code in the `flow { }` builder runs each time a collector calls `collect`.',
          points: [
            'Each collector gets its own independent execution.',
            'Collection is a suspend call, so it respects structured concurrency.',
          ],
          remember: 'A Flow does nothing until someone collects it.',
        },
        {
          q: 'What is the difference between cold and hot flows?',
          level: 'junior',
          a: 'A cold flow starts producing per collector when collected. A hot flow such as `StateFlow` or `SharedFlow` exists independently and emits to all current collectors.',
          points: [
            'Hot flows can drop values when no one is collecting.',
            'Convert cold to hot with `stateIn` or `shareIn`.',
          ],
          remember: 'Cold: on demand per collector. Hot: broadcast.',
        },
        {
          q: 'Compare `StateFlow` and `SharedFlow`.',
          level: 'mid',
          a: '`StateFlow` always holds one current value, replays it to new collectors and skips equal consecutive values. `SharedFlow` is configurable with replay and buffer and has no required initial value, so it suits events.',
          points: [
            '`StateFlow` is conflated: fast updates may be skipped.',
            'Use `MutableStateFlow.update { }` for atomic changes.',
            'For one-time events many teams prefer a `Channel` or modeling events as state.',
          ],
          code: {
            lang: 'kotlin',
            code: 'private val _state = MutableStateFlow(UiState())\nval state: StateFlow<UiState> = _state.asStateFlow()\n\nfun onQuery(q: String) = _state.update { it.copy(query = q) }',
          },
          remember: 'StateFlow is a value over time; SharedFlow is a broadcast.',
        },
        {
          q: 'What do `map`, `filter`, `combine` and `zip` do on flows?',
          level: 'mid',
          a: '`map` and `filter` transform each value. `combine` emits whenever any source emits, using the latest of each; `zip` pairs values one-to-one and waits for both.',
          points: [
            'Use `combine` to build UI state from several sources.',
            '`zip` completes when the shorter flow completes.',
          ],
          remember: 'combine takes the latest; zip waits for pairs.',
        },
        {
          q: 'Explain `flatMapLatest`, `debounce` and `distinctUntilChanged` for a search box.',
          level: 'mid',
          a: '`debounce` waits until typing pauses, `distinctUntilChanged` skips repeated queries, and `flatMapLatest` cancels the previous search when a new query arrives.',
          code: {
            lang: 'kotlin',
            code: 'val results = query\n    .debounce(300)\n    .distinctUntilChanged()\n    .flatMapLatest { repo.search(it) }\n    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())',
          },
          remember: 'Debounce, dedupe, then switch to the latest.',
        },
        {
          q: 'How do `flowOn`, `buffer` and `conflate` affect execution?',
          level: 'senior',
          a: '`flowOn` changes the dispatcher of upstream operators only. `buffer` runs producer and collector concurrently with a queue, and `conflate` keeps only the latest value when the collector is slow.',
          points: [
            'Never use `withContext` inside `flow { }` to emit; it violates context preservation.',
            '`collectLatest` cancels slow processing of older values.',
          ],
          remember: 'flowOn moves upstream; buffer decouples; conflate drops.',
        },
        {
          q: 'What does `SharingStarted.WhileSubscribed(5_000)` do in `stateIn`?',
          level: 'senior',
          a: 'It keeps the upstream active while there are subscribers and stops it 5 seconds after the last one leaves. The delay survives quick configuration changes without restarting work.',
          points: [
            '`Eagerly` starts immediately and never stops.',
            '`Lazily` starts on the first subscriber and never stops.',
          ],
          remember: 'WhileSubscribed: stop work when no one is watching.',
        },
      ],
    },
    {
      id: 'dsl-delegation',
      title: 'DSLs, delegation & Gradle',
      short: 'DSLs',
      intro: 'Type-safe builders, delegation and the Gradle Kotlin DSL.',
      questions: [
        {
          q: 'What is class delegation with `by`?',
          level: 'junior',
          a: 'A class can implement an interface by forwarding all its methods to another object: `class Logged(repo: Repo) : Repo by repo`. You override only what you need.',
          points: [
            'It is composition over inheritance with no boilerplate.',
            'Calls inside the delegate do not see your overrides.',
          ],
          remember: '`by` forwards the interface to someone else.',
        },
        {
          q: 'What are property delegates? Name some standard ones.',
          level: 'junior',
          a: 'A property delegate handles a property get and set through `getValue`/`setValue`. Standard ones include `lazy`, `Delegates.observable`, `Delegates.vetoable` and delegation to a `Map`.',
          code: {
            lang: 'kotlin',
            code: 'var name: String by Delegates.observable("") { _, old, new ->\n    log("$old -> $new")\n}',
          },
          remember: 'Delegates move getter and setter logic into reusable objects.',
        },
        {
          q: 'How do lambdas with receivers enable DSLs?',
          level: 'mid',
          a: 'A parameter typed `Builder.() -> Unit` runs with the builder as `this`, so its members can be called directly inside the braces. Combined with trailing lambda syntax, this creates readable builders.',
          points: [
            'Compose, Gradle and Ktor routing all use this pattern.',
            'Mark DSL scopes with `@DslMarker` to prevent calling outer receivers by mistake.',
          ],
          code: {
            lang: 'kotlin',
            code: 'fun html(block: Html.() -> Unit): Html = Html().apply(block)\n\nhtml {\n    body { p("Hello") }\n}',
          },
          remember: 'Receiver lambdas turn `this` into a DSL.',
        },
        {
          q: 'What is the difference between `build.gradle.kts` and Groovy `build.gradle`?',
          level: 'mid',
          a: 'The Kotlin DSL is statically typed, so IDEs offer completion and compile-time errors. It is now the default for new Android and Kotlin projects.',
          points: [
            'Strings use double quotes; assignments use `=`.',
            'Use version catalogs (`libs.versions.toml`) for typed dependency accessors.',
            'First script compilation can be slower.',
          ],
          code: {
            lang: 'kotlin',
            code: 'plugins {\n    alias(libs.plugins.kotlin.jvm)\n}\n\ndependencies {\n    implementation(libs.kotlinx.coroutines.core)\n    testImplementation(kotlin("test"))\n}',
          },
          remember: 'Kotlin DSL: Gradle with types and autocomplete.',
        },
        {
          q: 'What is the difference between `implementation` and `api` dependencies?',
          level: 'mid',
          a: '`implementation` keeps a dependency internal to the module, so consumers do not see it on their compile classpath. `api` exposes it to consumers, which is needed when its types appear in your public API.',
          points: [
            '`implementation` reduces recompilation and leaks.',
            'Use `api` only when types cross the module boundary.',
          ],
          remember: 'implementation hides; api leaks on purpose.',
        },
        {
          q: 'How would you share build logic across many Gradle modules?',
          level: 'senior',
          a: 'Write convention plugins in an included build such as `build-logic`, and apply them by id in each module. This replaces copy-pasted blocks and `allprojects`/`subprojects` configuration.',
          points: [
            'Convention plugins are regular Kotlin code with tests.',
            'Avoid `buildSrc` for large builds: any change invalidates the whole build.',
            'Enable the configuration cache for faster builds.',
          ],
          remember: 'Convention plugins: write build logic once, apply everywhere.',
        },
      ],
    },
    {
      id: 'java-interop',
      title: 'Java interop',
      short: 'Interop',
      intro: 'How Kotlin code calls Java and stays pleasant to call from Java.',
      questions: [
        {
          q: 'Can Kotlin and Java code live in the same module?',
          level: 'junior',
          a: 'Yes. Kotlin and Java files compile together in one module and can call each other directly, because both target JVM bytecode.',
          points: [
            'Kotlin sees Java getters and setters as properties.',
            'Java sees Kotlin properties as `getX()` and `setX()` methods.',
            'Top-level Kotlin functions become static methods on a `FileNameKt` class.',
          ],
          remember: 'One module, one bytecode, two languages.',
        },
        {
          q: 'What does `@JvmStatic` do?',
          level: 'junior',
          a: 'It makes a function or property in an `object` or `companion object` compile to a real static member, so Java can call `Foo.create()` instead of `Foo.Companion.create()`.',
          points: [
            'Without it Java must go through the `Companion` instance.',
            'It has no effect on how Kotlin callers write the call.',
          ],
          code: {
            lang: 'kotlin',
            code: 'class Parser {\n    companion object {\n        @JvmStatic\n        fun create(): Parser = Parser()\n    }\n}\n// Java: Parser.create();',
          },
          remember: 'Companion for Kotlin, @JvmStatic for Java.',
        },
        {
          q: 'What are `@JvmOverloads`, `@JvmName` and `@JvmField` for?',
          level: 'mid',
          a: '`@JvmOverloads` generates Java overloads for default arguments, `@JvmName` changes the JVM name to avoid clashes or improve readability, and `@JvmField` exposes a property as a plain public field without accessors.',
          points: [
            'Java has no default arguments, so it otherwise must pass every parameter.',
            '`@JvmName` fixes signature clashes caused by type erasure, such as two `List` overloads.',
            '`@file:JvmName("Utils")` renames the generated `FileNameKt` class.',
          ],
          code: {
            lang: 'kotlin',
            code: 'class Toast @JvmOverloads constructor(\n    val text: String,\n    val durationMs: Long = 2_000,\n)\n\n@JvmName("sumInts")\nfun sum(values: List<Int>): Int = values.sum()',
          },
          remember: 'Jvm annotations shape what Java sees.',
        },
        {
          q: 'How do nullability annotations on Java code affect Kotlin callers?',
          level: 'mid',
          a: 'Annotations such as `@Nullable` and `@NonNull` (JetBrains, AndroidX or JSpecify) let Kotlin treat Java types as `T?` or `T` instead of platform types. Without them Kotlin cannot check null safety at the boundary.',
          points: [
            'JSpecify is the emerging shared standard for Java nullness annotations.',
            'Annotated APIs turn runtime NPEs into compile-time errors in Kotlin.',
            'Wrap unannotated Java APIs in a small Kotlin layer with explicit types.',
          ],
          remember: 'Annotate Java and the platform types disappear.',
        },
        {
          q: 'How are checked exceptions handled across Kotlin and Java?',
          level: 'senior',
          a: 'Kotlin has no checked exceptions, so it never forces callers to catch them. To let Java callers catch a checked exception thrown from Kotlin, declare it with `@Throws`, otherwise Java will not compile a `catch` for it.',
          points: [
            'Kotlin can call Java methods that declare `throws` without try/catch.',
            '`@Throws(IOException::class)` adds the `throws` clause to the bytecode.',
            'The same annotation matters for Swift interop in Kotlin Multiplatform.',
          ],
          remember: 'Kotlin ignores checked exceptions; @Throws tells Java about them.',
        },
        {
          q: 'What should you watch for when calling Kotlin suspend functions or inline classes from Java?',
          level: 'senior',
          a: 'A suspend function compiles to a method with an extra `Continuation` parameter that returns `Object`, which is awkward from Java. Value classes are mangled or unboxed in signatures, so Java may not see the function at all under its expected name.',
          points: [
            'Expose a Java-friendly wrapper returning `CompletableFuture` or using a callback, for example via `future { }`.',
            'Functions taking value classes get mangled names unless annotated with `@JvmName`.',
            'Keep the Java-facing API in plain types and keep Kotlin-only features internal.',
          ],
          remember: 'Suspend and value classes need a Java facade.',
        },
      ],
    },
  ],
};

export default topic;
