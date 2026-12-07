import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'architecture',
  title: 'Architecture & patterns',
  icon: 'pi pi-sitemap',
  lede: 'How to structure mobile apps across Flutter, Android and iOS: presentation patterns, Clean Architecture, repositories, dependency injection, state management, modularization, offline-first, navigation and system-design scenarios.',
  sections: [
    {
      id: 'presentation-patterns',
      title: 'MVC, MVP, MVVM and MVI',
      short: 'MV*',
      intro: 'Patterns for separating UI from logic.',
      questions: [
        {
          q: 'Why separate UI code from business logic at all?',
          level: 'junior',
          a: 'So logic can be tested without a UI, reused across screens, and changed without breaking layout code. It also keeps views small and declarative.',
          points: [
            'Views are hard to unit test; plain classes are easy.',
            'UI lifecycle (rotation, rebuilds) should not destroy business state.',
          ],
          remember: 'Views display; something else decides.',
        },
        {
          q: 'What is MVC and why is it called "Massive View Controller" on iOS?',
          level: 'junior',
          a: 'MVC splits Model, View and Controller, with the controller handling input and updating the view. In UIKit, `UIViewController` owns both view lifecycle and logic, so it tends to grow huge.',
          remember: 'UIKit MVC: the controller swallows everything.',
        },
        {
          q: 'What is the difference between MVP and MVVM?',
          level: 'mid',
          a: 'In MVP, the presenter holds a reference to a view interface and calls methods on it. In MVVM, the view model exposes observable state and knows nothing about the view; the view binds to it.',
          points: [
            'MVVM fits declarative UI: Compose, SwiftUI and Flutter all observe state.',
            'MVP needs manual view updates and careful handling of view detachment.',
          ],
          remember: 'Presenter pushes to a view; view model is observed by one.',
        },
        {
          q: 'How does MVVM look in Jetpack Compose?',
          level: 'mid',
          a: 'A `ViewModel` exposes a `StateFlow<UiState>` and functions for events. The composable collects the state with `collectAsStateWithLifecycle()` and calls those functions.',
          code: {
            lang: 'kotlin',
            code: '@HiltViewModel\nclass ProfileViewModel @Inject constructor(\n    private val repo: UserRepository\n) : ViewModel() {\n    val state: StateFlow<UiState> = repo.user()\n        .map { UiState.Ready(it) }\n        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), UiState.Loading)\n}',
          },
          remember: 'State flows down, events flow up.',
        },
        {
          q: 'What is MVI and what does unidirectional data flow mean?',
          level: 'mid',
          a: 'MVI models the screen as a single immutable state produced by reducing user intents. Data flows in one direction: intent, then reducer, then new state, then render.',
          points: [
            'One state object makes the UI predictable and easy to snapshot-test.',
            'Side effects (navigation, toasts) go through a separate one-off effect channel.',
            'Bloc in Flutter and TCA on iOS are MVI-style.',
          ],
          remember: 'Intent in, state out, one direction.',
        },
        {
          q: 'How do you handle one-off events like navigation or snackbars in MVVM/MVI?',
          level: 'senior',
          a: 'Prefer modeling them as state that the UI consumes and then clears, or use a channel that delivers each event exactly once. Avoid plain shared flows that drop events when no one is collecting.',
          points: [
            'Google guidance favors state plus an "event consumed" callback.',
            'Kotlin `Channel` with `receiveAsFlow()` delivers once but can still lose events during configuration changes if collected badly.',
            'In Bloc, use `BlocListener` for side effects.',
          ],
          remember: 'Events are state you remember to clear.',
        },
        {
          q: 'How would you choose a presentation pattern for a new team project?',
          level: 'senior',
          a: 'Pick the pattern the platform and team already know, usually MVVM with unidirectional data flow, and use MVI for complex screens with many interacting inputs. Consistency across the codebase matters more than the label.',
          points: [
            'Consider testability, onboarding cost and library support.',
            'Document the choice in an ADR with a reference screen.',
          ],
          remember: 'Consistent and boring beats clever.',
        },
      ],
    },
    {
      id: 'clean-architecture',
      title: 'Clean Architecture and layers',
      short: 'Clean arch',
      questions: [
        {
          q: 'What are the typical layers in a mobile app?',
          level: 'junior',
          a: 'Presentation (UI and view models), domain (business rules and use cases) and data (repositories, APIs, database). Each layer only depends on the one below or on abstractions.',
          remember: 'UI, domain, data.',
        },
        {
          q: 'What is the dependency rule in Clean Architecture?',
          level: 'junior',
          a: 'Source code dependencies point inward, toward the domain. The domain knows nothing about frameworks, UI, databases or network libraries.',
          points: [
            'The data layer implements interfaces defined in the domain (dependency inversion).',
            'This keeps business logic portable and testable.',
          ],
          remember: 'Arrows point to the core.',
        },
        {
          q: 'What is a use case (interactor) and when is it worth adding?',
          level: 'mid',
          a: 'A use case is a class that performs one business action, such as `PlaceOrder`, combining repositories and rules. Add one when logic is reused across view models or is complex; skip it for simple pass-through calls.',
          code: {
            lang: 'kotlin',
            code: 'class PlaceOrder @Inject constructor(\n    private val cart: CartRepository,\n    private val orders: OrderRepository,\n) {\n    suspend operator fun invoke(): Result<OrderId> = runCatching {\n        orders.create(cart.items())\n    }\n}',
          },
          remember: 'One verb, one use case, only when it earns its place.',
        },
        {
          q: 'Why map between DTOs, domain models and UI models?',
          level: 'mid',
          a: 'Each layer gets a model shaped for its job: DTOs match the API, domain models express business meaning, and UI models are ready to display. API changes then stay contained in the data layer.',
          points: [
            'Mapping costs boilerplate; for small apps, sharing one model can be fine.',
            'Never let JSON annotations leak into the domain.',
          ],
          remember: 'Map at the borders.',
        },
        {
          q: 'Is the domain layer mandatory?',
          level: 'mid',
          a: "No. Google's Android guidance marks it optional. Add it when business logic is complex or shared; otherwise view models can call repositories directly.",
          remember: 'Add layers when pain appears, not before.',
        },
        {
          q: 'What are the downsides of strict Clean Architecture on mobile?',
          level: 'senior',
          a: 'It can add many files, mappers and pass-through use cases that slow delivery without adding value. Most mobile apps are thin clients, so heavy layering may be over-engineering.',
          points: [
            'Measure value: are layers giving testability and replaceability you actually use?',
            'Pragmatic approach: strict boundaries for data access, lighter elsewhere.',
          ],
          remember: 'Clean is a direction, not a file count.',
        },
        {
          q: 'How would you enforce layer boundaries in a large codebase?',
          level: 'senior',
          a: 'Put layers or features into separate modules or packages so illegal imports fail to compile. Back it with lint rules and code review.',
          points: [
            'Android: Gradle modules with `api` vs `implementation`; Konsist or custom lint.',
            'iOS: Swift packages with explicit target dependencies and access control.',
            'Flutter: separate packages in a melos/pub workspace, plus `import_lint` style rules.',
          ],
          remember: 'Let the compiler guard the boundaries.',
        },
      ],
    },
    {
      id: 'repository',
      title: 'Repository pattern and data layer',
      short: 'Repository',
      questions: [
        {
          q: 'What is the repository pattern?',
          level: 'junior',
          a: 'A repository is a single entry point for a type of data that hides where it comes from: network, database or cache. Callers ask for data without knowing the source.',
          code: {
            lang: 'dart',
            code: 'abstract interface class ArticleRepository {\n  Stream<List<Article>> watchArticles();\n  Future<void> refresh();\n}',
          },
          remember: 'Ask the repository, not the source.',
        },
        {
          q: 'What is a data source, and how does it differ from a repository?',
          level: 'junior',
          a: 'A data source talks to one source, such as a REST API or a local database. A repository coordinates one or more data sources and applies caching and merging rules.',
          remember: 'Source = one origin; repository = the coordinator.',
        },
        {
          q: 'What is the "single source of truth" principle?',
          level: 'mid',
          a: 'One component owns and exposes a piece of data, and everyone else reads from it. Usually the local database is the source of truth; the network only updates it.',
          points: [
            'UI observes the database; refreshes write to the database.',
            'Prevents screens from showing conflicting versions of the same data.',
          ],
          remember: 'Network writes, database speaks.',
        },
        {
          q: 'Should a repository expose streams or one-shot futures?',
          level: 'mid',
          a: 'Expose streams (`Flow`, `Stream`, `AsyncSequence`) for data that can change, so the UI updates automatically. Use one-shot calls for actions like creating or deleting.',
          points: [
            'Room, SQLDelight, Drift and SwiftData can all emit on change.',
            'Writes should usually be suspend/async functions returning a result.',
          ],
          remember: 'Observe reads, await writes.',
        },
        {
          q: 'How do you handle errors in the data layer?',
          level: 'mid',
          a: 'Catch low-level exceptions (HTTP, parsing, database) in the data layer and convert them into domain errors or a `Result`. The UI then maps those to messages without knowing about HTTP codes.',
          remember: 'Translate errors at the border.',
        },
        {
          q: 'How would you design a caching strategy for a repository?',
          level: 'senior',
          a: 'Decide per data type: cache-first with background refresh (stale-while-revalidate) for content, network-first for critical fresh data, and time-based expiry for both. Store timestamps to decide when to refetch.',
          points: [
            'Use HTTP caching headers (ETag, Cache-Control) where the backend supports them.',
            'Invalidate on writes and on user logout.',
            'Keep memory cache small; persist important data to disk.',
          ],
          remember: 'Show cached, fetch fresh, expire on purpose.',
        },
      ],
    },
    {
      id: 'dependency-injection',
      title: 'Dependency injection',
      short: 'DI',
      intro: 'How objects get their collaborators across Flutter, Android and iOS.',
      questions: [
        {
          q: 'What is dependency injection?',
          level: 'junior',
          a: 'Dependency injection means a class receives its dependencies from outside, usually through its constructor, instead of creating them itself. This makes it easy to swap implementations and use fakes in tests.',
          code: {
            lang: 'swift',
            code: 'final class ProfileViewModel {\n    private let api: UserAPI\n    init(api: UserAPI) { self.api = api }\n}',
          },
          remember: 'Do not new it up; ask for it.',
        },
        {
          q: 'What is the difference between DI and a service locator?',
          level: 'mid',
          a: 'With DI, dependencies are pushed in and visible in the constructor. With a service locator, a class pulls dependencies from a global registry, which hides them and fails at runtime if missing.',
          points: [
            '`get_it` in Flutter is a service locator; injecting through constructors still keeps classes clean.',
            'Koin is often described as a locator with a DI-style API.',
          ],
          remember: 'DI pushes; a locator is pulled from.',
        },
        {
          q: 'How does Hilt work on Android?',
          level: 'mid',
          a: 'Hilt is built on Dagger and generates the dependency graph at compile time. You annotate the app with `@HiltAndroidApp`, entry points with `@AndroidEntryPoint`, and provide bindings in `@Module` classes installed in components like `SingletonComponent`.',
          points: [
            'Compile-time graph: missing bindings fail the build, not the app.',
            'Scopes tie lifetimes to app, activity, view model, etc.',
            'Uses KSP for faster code generation.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Module\n@InstallIn(SingletonComponent::class)\nabstract class DataModule {\n    @Binds\n    abstract fun bindRepo(impl: UserRepositoryImpl): UserRepository\n}',
          },
          remember: 'Hilt = Dagger with Android-aware scopes.',
        },
        {
          q: 'Compare Hilt and Koin.',
          level: 'mid',
          a: 'Hilt resolves the graph at compile time, catching errors early but adding build time and annotation setup. Koin resolves at runtime with a lightweight Kotlin DSL and supports Kotlin Multiplatform.',
          points: [
            'Koin errors surface at runtime; use `verify()` checks in tests.',
            'Koin Annotations add compile-time checks if wanted.',
          ],
          remember: 'Hilt checks at build; Koin checks at run.',
        },
        {
          q: 'How is dependency injection usually done in Flutter?',
          level: 'mid',
          a: 'Common options are Riverpod providers, `get_it` (often with `injectable` for code generation), or `provider`/`RepositoryProvider` up the widget tree. Riverpod is popular because providers are compile-safe and easy to override in tests.',
          code: {
            lang: 'dart',
            code: 'final apiProvider = Provider<Api>((ref) => HttpApi());\nfinal repoProvider = Provider<UserRepo>(\n  (ref) => UserRepo(ref.watch(apiProvider)),\n);\n\n// test\nProviderScope(overrides: [apiProvider.overrideWithValue(FakeApi())], child: app);',
          },
          remember: 'Riverpod: providers are DI you can override.',
        },
        {
          q: 'How do you do dependency injection in Swift and SwiftUI?',
          level: 'mid',
          a: 'Most Swift apps use plain constructor injection plus a composition root. SwiftUI adds `@Environment` for passing dependencies down the view tree, and libraries like Factory or swift-dependencies help in larger apps.',
          points: [
            'Define dependencies as protocols to swap fakes in tests and previews.',
            'Custom `EnvironmentValues` entries can use the `@Entry` macro (iOS 18 SDK).',
          ],
          remember: 'Swift DI: init injection plus the environment.',
        },
        {
          q: 'What is a composition root and why does it matter?',
          level: 'senior',
          a: 'The composition root is the one place near app start where the object graph is wired together. Keeping wiring there means the rest of the code depends only on abstractions and stays framework-free.',
          points: [
            'In Flutter: `main()` or a top-level `ProviderScope`.',
            'In Android: Hilt modules; in iOS: the `App` struct or a container.',
          ],
          remember: 'Wire once, at the top.',
        },
      ],
    },
    {
      id: 'state-management',
      title: 'State management across platforms',
      short: 'State',
      questions: [
        {
          q: 'What is the difference between ephemeral (local) state and app state?',
          level: 'junior',
          a: 'Ephemeral state belongs to one widget or view, such as a text field focus or tab index. App state is shared across screens or must survive navigation, such as the logged-in user or a cart.',
          points: [
            'Keep ephemeral state local: `setState`, `remember`, `@State`.',
            'Lift shared state into a view model, provider or store.',
          ],
          remember: 'Keep state as local as possible, as shared as necessary.',
        },
        {
          q: 'What does "state hoisting" mean?',
          level: 'junior',
          a: 'Moving state up to a common parent so the child receives the value and a callback instead of owning it. The child becomes stateless, reusable and easy to test.',
          code: {
            lang: 'kotlin',
            code: '@Composable\nfun Counter(count: Int, onIncrement: () -> Unit) {\n    Button(onClick = onIncrement) { Text("Count: $count") }\n}',
          },
          remember: 'Value down, callback up.',
        },
        {
          q: 'Compare popular Flutter state management options.',
          level: 'mid',
          a: '`setState` for local state, Provider for simple shared state, Riverpod for compile-safe, testable providers with async support, and Bloc/Cubit for strict event-to-state flows. All rebuild widgets when state changes.',
          points: [
            'Riverpod 2/3: `Notifier`/`AsyncNotifier`, often with code generation.',
            'Bloc gives clear traceability and is favored in large teams.',
            'Choose one and use it consistently.',
          ],
          remember: 'Local: setState. Shared: Riverpod or Bloc.',
        },
        {
          q: 'How does SwiftUI manage state on iOS 17+?',
          level: 'mid',
          a: 'Use `@State` for view-owned values and for owning `@Observable` model objects, `@Binding` to pass write access down, and `@Environment` for shared objects. The `@Observable` macro tracks which properties each view reads and only re-renders those views.',
          points: [
            '`@Observable` replaces `ObservableObject`, `@Published` and `@StateObject` for new code.',
            "Use `@Bindable` to create bindings to an observable object's properties.",
          ],
          code: {
            lang: 'swift',
            code: '@Observable final class CartModel { var items: [Item] = [] }\n\nstruct CartView: View {\n    @State private var model = CartModel()\n    var body: some View { Text("\\(model.items.count) items") }\n}',
          },
          remember: '@Observable model, @State to own it, @Bindable to edit it.',
        },
        {
          q: 'How do Compose and Flutter avoid unnecessary recomposition or rebuilds?',
          level: 'mid',
          a: 'Compose skips composables whose inputs are stable and unchanged; Flutter skips work for `const` widgets and only rebuilds below the widget that changed. Both benefit from small, focused components and immutable state.',
          points: [
            'Compose: strong skipping mode is on by default; use `derivedStateOf` for derived values.',
            'Flutter: use `select` in Riverpod/Provider or `BlocSelector` to watch only what you need.',
            'Profile with Layout Inspector recomposition counts or Flutter DevTools rebuild stats.',
          ],
          remember: 'Small pieces, stable inputs, narrow subscriptions.',
        },
        {
          q: 'Where should state live when it must survive process death?',
          level: 'senior',
          a: 'Persist essential state to disk or saved-state mechanisms: `SavedStateHandle` on Android, `@SceneStorage`/state restoration on iOS, and `RestorationMixin` or storage in Flutter. In-memory view models are lost when the OS kills the app.',
          points: [
            'Save only small UI state (ids, scroll position); reload data from the repository.',
            'Test with "Don\'t keep activities" or by killing the process from the IDE.',
          ],
          remember: 'Memory dies with the process; persist what matters.',
        },
        {
          q: 'How would you structure state for a complex form or checkout screen?',
          level: 'senior',
          a: 'Hold one immutable screen state with field values, validation errors and submission status, updated through explicit events. Derive button enabled-state and errors from the data instead of storing duplicates.',
          points: [
            'Validate on change or blur, re-validate on submit.',
            'Model submission as a sealed state: idle, submitting, success, failure.',
            'Guard against double submits with an in-flight flag or idempotency key.',
          ],
          remember: 'One state, derived flags, explicit events.',
        },
      ],
    },
    {
      id: 'modularization',
      title: 'Modularization and feature modules',
      short: 'Modules',
      questions: [
        {
          q: 'Why modularize a mobile app?',
          level: 'junior',
          a: 'Modules give faster incremental builds, clear ownership, enforced boundaries and code reuse. Teams can work on features with fewer conflicts.',
          remember: 'Smaller modules, faster builds, clearer owners.',
        },
        {
          q: 'What is the difference between modularizing by layer and by feature?',
          level: 'mid',
          a: 'By layer means modules like `data`, `domain`, `ui` shared by all features. By feature means modules like `feature-profile` or `feature-checkout`, each with its own layers. Feature modules scale better for teams.',
          points: [
            'Common hybrid: `core-*` modules (network, database, design system) plus `feature-*` modules.',
            'Features should not depend on each other directly.',
          ],
          remember: 'Slice by feature, share through core.',
        },
        {
          q: 'How do feature modules navigate to each other without depending on each other?',
          level: 'mid',
          a: 'Each feature exposes a lightweight API module or route contract, and the app module wires navigation together. Features depend only on the contract, not the implementation.',
          points: [
            'Android: `feature-x-api` modules or type-safe routes in a shared module.',
            'Flutter: route definitions in a shared package, wired with go_router in the app.',
            'iOS: coordinator protocols injected from the app target.',
          ],
          remember: 'Depend on contracts; the app glues.',
        },
        {
          q: 'How do you modularize a Flutter app?',
          level: 'mid',
          a: 'Split code into local Dart packages under a `packages/` folder, managed with Pub workspaces (Dart 3.6+) or melos. Each package has its own `pubspec.yaml`, tests and public API.',
          code: {
            lang: 'plain',
            code: '# root pubspec.yaml\nname: my_app_workspace\nenvironment:\n  sdk: ^3.6.0\nworkspace:\n  - app\n  - packages/core_network\n  - packages/feature_profile',
          },
          remember: 'Flutter modules are packages.',
        },
        {
          q: 'What is the difference between `api` and `implementation` in Gradle?',
          level: 'mid',
          a: '`implementation` keeps a dependency private to the module, so consumers cannot see it and changes do not force them to recompile. `api` re-exports it to consumers.',
          points: [
            'Default to `implementation`; use `api` only when types appear in your public API.',
            'Convention plugins in `build-logic` keep module build files consistent.',
          ],
          remember: 'Implementation hides; api leaks on purpose.',
        },
        {
          q: 'How would you migrate a large monolithic app to modules?',
          level: 'senior',
          a: 'Start by extracting stable foundations (design system, networking, analytics) into core modules, then move features one at a time. Break cyclic dependencies with interfaces and keep the app shippable throughout.',
          points: [
            'Measure build times before and after to justify the effort.',
            'Use a dependency graph tool to spot cycles.',
            'Avoid too many tiny modules; configuration overhead grows.',
          ],
          remember: 'Core first, features next, ship every step.',
        },
      ],
    },
    {
      id: 'offline-first',
      title: 'Offline-first and sync',
      short: 'Offline',
      questions: [
        {
          q: 'What does offline-first mean?',
          level: 'junior',
          a: 'The app reads from and writes to local storage first, so it works without a network. It syncs with the server in the background when connectivity returns.',
          remember: 'Local first, network eventually.',
        },
        {
          q: 'Which local storage options would you pick on each platform?',
          level: 'junior',
          a: 'Key-value data: SharedPreferences/DataStore, UserDefaults, shared_preferences. Structured data: Room or SQLDelight on Android, SwiftData or Core Data or GRDB on iOS, Drift or sqflite or Isar in Flutter. Secrets: Keystore, Keychain, flutter_secure_storage.',
          remember: 'Prefs for flags, a database for data, secure storage for secrets.',
        },
        {
          q: 'How do you queue writes made while offline?',
          level: 'mid',
          a: 'Apply the change locally right away and record it in a pending-operations table (outbox). A background worker sends pending operations in order when online and marks them done.',
          points: [
            'Android: WorkManager with network constraints.',
            'iOS: `BGTaskScheduler` or retry on foreground; background time is limited.',
            'Flutter: `workmanager` package or retry on app resume and connectivity change.',
          ],
          remember: 'Write locally, log to an outbox, flush when online.',
        },
        {
          q: 'How do you detect connectivity, and why is it not enough?',
          level: 'mid',
          a: 'Use `ConnectivityManager` callbacks, `NWPathMonitor`, or `connectivity_plus`. Having a network interface does not mean the server is reachable, so always handle request failures too.',
          remember: 'Connected is not the same as reachable.',
        },
        {
          q: 'How do you resolve conflicts when two devices edit the same data?',
          level: 'senior',
          a: 'Pick a strategy per data type: last-write-wins using server timestamps, field-level merges, version numbers with rejection on mismatch, or CRDTs for collaborative data. Surface unresolved conflicts to the user when automatic merging is unsafe.',
          points: [
            'Never trust device clocks for ordering.',
            'Optimistic concurrency: send the version you edited; server rejects stale writes.',
          ],
          remember: 'Decide who wins before data collides.',
        },
        {
          q: 'How would you design incremental sync with a backend?',
          level: 'senior',
          a: 'The client stores a sync cursor or last-updated timestamp and asks the server for changes since then, including deletions as tombstones. It applies the changes in a transaction and saves the new cursor.',
          points: [
            'Paginate large deltas and make operations idempotent so retries are safe.',
            'Push notifications or WebSockets can trigger a sync instead of polling.',
          ],
          remember: 'Pull deltas since a cursor, tombstones included.',
        },
      ],
    },
    {
      id: 'navigation',
      title: 'Navigation architecture and deep links',
      short: 'Navigation',
      questions: [
        {
          q: 'What navigation libraries are standard on each platform today?',
          level: 'junior',
          a: 'Flutter commonly uses go_router on top of the Router API. Android uses Navigation Compose with type-safe routes. SwiftUI uses `NavigationStack` with value-based `navigationDestination`.',
          remember: 'go_router, Navigation Compose, NavigationStack.',
        },
        {
          q: 'What is a deep link, and how do App Links and Universal Links differ from custom schemes?',
          level: 'junior',
          a: 'A deep link opens a specific screen in the app from a URL. Custom schemes (`myapp://`) are unverified and can be claimed by any app; Android App Links and iOS Universal Links use verified HTTPS domains and fall back to the website.',
          points: [
            'Android verifies via `/.well-known/assetlinks.json`.',
            'iOS verifies via `apple-app-site-association` and the Associated Domains entitlement.',
          ],
          remember: 'Verified HTTPS links beat custom schemes.',
        },
        {
          q: 'How do you implement type-safe navigation in Compose?',
          level: 'mid',
          a: 'Define routes as `@Serializable` objects or data classes and pass them to `composable<Route>` and `navController.navigate(route)`. Arguments are read with `toRoute()`.',
          code: {
            lang: 'kotlin',
            code: '@Serializable data class Profile(val id: String)\n\nNavHost(nav, startDestination = Home) {\n    composable<Home> { HomeScreen(onOpen = { nav.navigate(Profile(it)) }) }\n    composable<Profile> { entry ->\n        ProfileScreen(entry.toRoute<Profile>().id)\n    }\n}',
          },
          remember: 'Routes are types, not strings.',
        },
        {
          q: 'How do you handle deep links with go_router?',
          level: 'mid',
          a: 'Define routes with path parameters; go_router maps incoming URLs to them automatically once deep linking is configured in the Android manifest and iOS entitlements. Use `redirect` for auth guards.',
          code: {
            lang: 'dart',
            code: "final router = GoRouter(\n  redirect: (context, state) => auth.isLoggedIn ? null : '/login',\n  routes: [\n    GoRoute(\n      path: '/product/:id',\n      builder: (context, state) => ProductPage(id: state.pathParameters['id']!),\n    ),\n  ],\n);",
          },
          remember: 'URL is the route; redirect is the guard.',
        },
        {
          q: 'Why should navigation be driven by state rather than imperative calls?',
          level: 'mid',
          a: 'When the back stack is derived from state, deep links, restoration and tests become simple: set the state and the stack follows. SwiftUI `NavigationStack(path:)` and Navigator 2.0 work this way.',
          remember: 'The stack is a function of state.',
        },
        {
          q: 'How would you handle a deep link that requires login and opens a nested screen?',
          level: 'senior',
          a: 'Parse the link into a destination, store it if the user is not authenticated, show login, then restore the destination with a sensible back stack (e.g. home, list, detail). Validate parameters and handle missing or forbidden content gracefully.',
          points: [
            'Build a synthetic back stack so Back does not exit the app unexpectedly.',
            'Handle cold start (link launches the app) and warm start differently.',
            'Treat link parameters as untrusted input.',
          ],
          remember: 'Park the link, log in, rebuild the stack.',
        },
      ],
    },
    {
      id: 'system-design',
      title: 'Mobile system design scenarios',
      short: 'System design',
      intro: 'Open-ended "design X" questions for mid and senior roles.',
      questions: [
        {
          q: 'How do you structure your answer to a mobile system-design question?',
          level: 'mid',
          a: 'Clarify requirements and scale, sketch the high-level components (UI, state, repository, local DB, network, sync), then go deep on one or two hard parts. Finish with trade-offs, edge cases and how you would measure success.',
          points: [
            'Ask: offline support? real-time? which platforms? expected data size?',
            'Draw data flow, not just boxes.',
          ],
          remember: 'Clarify, sketch, deep-dive, trade-offs.',
        },
        {
          q: 'How would you design an infinite-scrolling feed?',
          level: 'mid',
          a: 'Load pages with cursor-based pagination, cache them in a local database as the source of truth, and render with a lazy list. Prefetch the next page before the user reaches the end and support pull-to-refresh.',
          points: [
            'Android: Paging 3 with `RemoteMediator`; Flutter: `infinite_scroll_pagination` or a custom notifier; iOS: `LazyVStack` with `onAppear` triggers.',
            'Cursors avoid duplicates when new items are inserted at the top.',
            'Cache and downsample images; cancel loads for off-screen cells.',
          ],
          remember: 'Cursor pages, cached locally, prefetched early.',
        },
        {
          q: 'How would you design an image loading and caching system?',
          level: 'mid',
          a: 'Use a memory cache (LRU) for decoded bitmaps and a disk cache for downloaded bytes, request images at the display size, and deduplicate concurrent requests for the same URL. Cancel requests when cells are recycled.',
          points: [
            'Libraries: Coil (Android), Kingfisher or Nuke (iOS), cached_network_image (Flutter).',
            'Decode off the main thread; use placeholders and fade-in.',
          ],
          remember: 'Memory for speed, disk for reuse, resize for sanity.',
        },
        {
          q: 'How would you design a chat app?',
          level: 'senior',
          a: 'Use a persistent connection (WebSocket) for real-time messages, a local database as the source of truth for conversations, and an outbox for sending with retries. Fall back to push notifications when the app is in the background.',
          points: [
            'Client-generated message IDs make sends idempotent and enable optimistic UI.',
            'Track message states: sending, sent, delivered, read, failed.',
            'Order by server sequence number, not device time.',
            'Paginate history backward; consider end-to-end encryption if required.',
          ],
          remember: 'Socket for live, DB for truth, outbox for sends.',
        },
        {
          q: 'How would you design a file or video upload feature that survives app backgrounding?',
          level: 'senior',
          a: 'Persist the upload task, split large files into chunks with a resumable protocol, and hand transfers to the OS background APIs. Report progress from the persisted state so the UI recovers after restart.',
          points: [
            'iOS: background `URLSession` continues transfers while suspended.',
            'Android: WorkManager (expedited or long-running with a foreground notification).',
            'Use resumable protocols such as tus or multipart uploads to object storage.',
          ],
          remember: 'Chunked, resumable, owned by the OS.',
        },
        {
          q: 'How would you design feature flags and remote configuration?',
          level: 'senior',
          a: 'Fetch flags from a remote service (e.g. Firebase Remote Config, LaunchDarkly), cache them locally with defaults bundled in the app, and expose them through an interface so code never calls the SDK directly. Apply new values at safe moments, like next launch.',
          points: [
            'Always ship safe defaults for first launch offline.',
            'Use flags for gradual rollouts and kill switches.',
            'Remove stale flags to avoid dead code paths.',
          ],
          remember: 'Defaults bundled, values cached, flags temporary.',
        },
        {
          q: 'How would you make an app scale to many developers and millions of users?',
          level: 'senior',
          a: 'For developers: feature modules, clear ownership, CI with fast tests, and a shared design system. For users: crash and performance monitoring, staged rollouts, feature flags, backward-compatible APIs and forced-update support.',
          points: [
            'Tools: Crashlytics or Sentry, Firebase Performance, Play staged rollout, App Store phased release.',
            'Old app versions live for years; version your APIs.',
          ],
          remember: 'Scale the codebase with modules, the user base with rollouts.',
        },
      ],
    },
    {
      id: 'design-principles',
      title: 'Design principles and SOLID',
      short: 'Principles',
      intro: 'The core principles interviewers use to judge whether your code will stay easy to change.',
      questions: [
        {
          q: 'What does SOLID stand for?',
          level: 'junior',
          a: 'Single responsibility, Open/closed, Liskov substitution, Interface segregation and Dependency inversion. Together they aim for code that is easy to change without breaking other parts.',
          points: [
            'They are guidelines, not laws; apply them where change is likely.',
            'Most of them reduce coupling between classes.',
          ],
          remember: 'SOLID: small, open, substitutable, lean, inverted.',
        },
        {
          q: 'Why prefer composition over inheritance?',
          level: 'junior',
          a: 'Composition builds behavior by combining small objects, so you can swap parts and avoid deep, fragile class hierarchies. Inheritance couples a subclass tightly to its parent\'s implementation details.',
          points: [
            'Modern UI toolkits (Compose, SwiftUI, Flutter) are built on composition.',
            'Use inheritance only for true "is-a" relationships.',
          ],
          remember: 'Has-a beats is-a.',
        },
        {
          q: 'What is the Dependency Inversion Principle in practice?',
          level: 'mid',
          a: 'High-level code depends on abstractions it owns, and low-level details implement them. For example, a use case depends on a `UserRepository` interface, and the Retrofit or database implementation is plugged in from outside.',
          points: [
            'It is what makes fakes possible in unit tests.',
            'Dependency injection is the mechanism; inversion is the principle.',
          ],
          code: {
            lang: 'kotlin',
            code: 'interface UserRepository {\n    suspend fun user(id: String): User\n}\n\nclass GetProfile(private val users: UserRepository) {\n    suspend operator fun invoke(id: String) = users.user(id)\n}\n\nclass NetworkUserRepository(private val api: Api) : UserRepository {\n    override suspend fun user(id: String) = api.user(id).toDomain()\n}',
          },
          remember: 'Depend on the interface, inject the detail.',
        },
        {
          q: 'How do you spot a violation of the Single Responsibility Principle?',
          level: 'mid',
          a: 'A class has more than one reason to change, for example a view model that formats dates, calls the network and writes to the database. Split it so each part has one job and one owner.',
          points: [
            'Warning signs: huge files, many unrelated dependencies, tests that need lots of setup.',
            'Extract use cases, mappers and repositories.',
          ],
          remember: 'One class, one reason to change.',
        },
        {
          q: 'What is the Liskov Substitution Principle and how can it break in mobile code?',
          level: 'senior',
          a: 'Any implementation of a type must be usable wherever the type is expected without surprising the caller. It breaks when, say, a cached repository throws on writes that the interface promises to support, or a subclass silently ignores a method.',
          points: [
            'Honor the contract: inputs, outputs, errors and threading.',
            'Throwing `UnsupportedOperationException` is often a smell.',
            'Interface segregation helps: split interfaces so nobody implements methods they cannot honor.',
          ],
          remember: 'A subtype must keep the parent\'s promises.',
        },
        {
          q: 'When can following design principles do more harm than good?',
          level: 'senior',
          a: 'When abstractions are added before there is a real need, creating layers of interfaces with one implementation that slow everyone down. Apply principles where change or testing pressure exists, and keep simple code simple.',
          points: [
            'YAGNI and KISS balance SOLID.',
            'Prefer the rule of three before extracting an abstraction.',
            'Measure by how easy the next change is, not by pattern count.',
          ],
          code: {
            lang: 'plain',
            code: 'Over-engineered:\n  UserViewModel -> GetUserUseCase -> UserRepository\n    -> UserDataSource -> UserApi   (each just forwards)\n\nPragmatic:\n  UserViewModel -> UserRepository -> UserApi',
          },
          remember: 'Abstract for real change, not imagined change.',
        },
      ],
    },
  ],
};

export default topic;
