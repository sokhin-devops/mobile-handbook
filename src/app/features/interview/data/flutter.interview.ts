import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'flutter',
  title: 'Flutter',
  tone: 'fl',
  lede: 'Flutter interview questions from widget basics to architecture: the three trees, layout, state management, navigation, platform integration, performance, testing, release and real-world scenarios.',
  sections: [
    {
      id: 'widgets',
      title: 'Widgets, trees, lifecycle and keys',
      short: 'Widgets',
      intro: 'How Flutter turns widget descriptions into pixels and manages their lifetime.',
      questions: [
        {
          q: 'What is the difference between a StatelessWidget and a StatefulWidget?',
          level: 'junior',
          a: 'A `StatelessWidget` is fully described by its constructor arguments. A `StatefulWidget` keeps mutable data in a separate `State` object that survives rebuilds.',
          points: [
            'Call `setState` to schedule a rebuild.',
            'Prefer stateless widgets where possible.',
          ],
          code: {
            lang: 'dart',
            code: 'class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() => _CounterState();\n}',
          },
          remember: 'Stateless = config only. Stateful = config + a State that survives rebuilds.',
        },
        {
          q: 'Describe the lifecycle of a State object.',
          level: 'junior',
          a: '`createState`, then `initState`, `didChangeDependencies` and `build`. On parent rebuild, `didUpdateWidget` then `build`. On removal, `deactivate` and then `dispose`.',
          points: [
            'Create controllers and subscriptions in `initState`; release them in `dispose`.',
            'Do not use `BuildContext` for inherited lookups in `initState`; use `didChangeDependencies`.',
          ],
          remember: 'init once, build often, dispose always.',
        },
        {
          q: 'What is a BuildContext?',
          level: 'junior',
          a: "A `BuildContext` is a handle to a widget's location in the tree; it is actually the `Element`. It is used to look up ancestors such as `Theme.of(context)` or `Navigator.of(context)`.",
          points: [
            'A context only sees ancestors, not descendants or siblings.',
            'Using a context from above a `Scaffold` fails to find that `Scaffold`; use a `Builder`.',
          ],
          remember: 'BuildContext = your address in the element tree.',
        },
        {
          q: 'What are the widget, element and render trees?',
          level: 'mid',
          a: 'The widget tree is the immutable configuration. The element tree holds the mounted instances that link widgets to their place and state. The render tree contains `RenderObject`s that do layout, painting and hit testing.',
          points: [
            'Widgets are rebuilt often; elements and render objects are reused.',
            'An element updates in place if the new widget has the same `runtimeType` and key.',
            '`State` objects live on `StatefulElement`s.',
          ],
          remember: 'Widget = what, Element = where, RenderObject = how.',
        },
        {
          q: 'Why do you check `mounted` after an `await`?',
          level: 'mid',
          a: 'The widget may have been removed while the async work ran. Using its context or calling `setState` afterward throws or misbehaves, so check `context.mounted` (or `mounted` in a `State`) first.',
          code: {
            lang: 'dart',
            code: 'Future<void> save() async {\n  await repo.save();\n  if (!context.mounted) return;\n  Navigator.of(context).pop();\n}',
          },
          remember: 'After await, check mounted before touching context.',
        },
        {
          q: 'What are keys and when do you need them?',
          level: 'mid',
          a: 'Keys identify widgets so Flutter can match elements correctly when a list of siblings of the same type is reordered, inserted or removed. Without keys, state can attach to the wrong item.',
          points: [
            '`ValueKey` uses a stable value such as an ID.',
            '`ObjectKey` uses object identity; `UniqueKey` forces a new element every build.',
            'Never use the list index as a key for reorderable data.',
          ],
          code: {
            lang: 'dart',
            code: 'ListView(\n  children: [\n    for (final todo in todos)\n      TodoTile(key: ValueKey(todo.id), todo: todo),\n  ],\n)',
          },
          remember: 'Stateful siblings that move need stable keys.',
        },
        {
          q: 'What is a GlobalKey and why should you use it sparingly?',
          level: 'senior',
          a: "A `GlobalKey` is unique across the whole app and lets you access a widget's `State` or move a subtree without losing state. It is costly and couples code, so prefer callbacks or state management.",
          points: [
            'Common legitimate use: `Form` validation with `GlobalKey<FormState>`.',
            'Duplicate GlobalKeys in the tree throw an error.',
          ],
          remember: 'GlobalKey is a powerful escape hatch, not a pattern.',
        },
      ],
    },
    {
      id: 'layout',
      title: 'Layout and constraints',
      short: 'Layout',
      questions: [
        {
          q: 'What is the rule behind Flutter layout?',
          level: 'junior',
          a: 'Constraints go down, sizes go up, and the parent sets the position. Each widget receives min and max width and height from its parent, picks a size within them, and the parent places it.',
          points: [
            'A child cannot choose a size outside its constraints.',
            'Many confusing layouts become clear once you know the incoming constraints.',
          ],
          remember: 'Constraints down, sizes up, parent positions.',
        },
        {
          q: 'What is the difference between `Expanded` and `Flexible`?',
          level: 'junior',
          a: 'Both share the free space in a `Row` or `Column` by `flex`. `Expanded` forces the child to fill its share (tight fit), while `Flexible` lets the child be smaller (loose fit).',
          remember: 'Expanded must fill; Flexible may fill.',
        },
        {
          q: 'Why do you get "unbounded height" or "RenderFlex overflowed" errors?',
          level: 'mid',
          a: 'Unbounded errors happen when a widget that wants infinite size, such as a `ListView`, is placed inside a parent that gives unbounded constraints, such as a `Column`. Overflow happens when children need more space than the parent allows.',
          points: [
            'Wrap the list in `Expanded` or give it a fixed height.',
            'Use `Flexible`, wrapping text or scrolling for overflow.',
            'Avoid `shrinkWrap: true` on long lists; it lays out every item.',
          ],
          remember: 'Scrollables need bounded space.',
        },
        {
          q: 'How do you build responsive layouts?',
          level: 'mid',
          a: "Use `LayoutBuilder` to react to the parent's constraints and `MediaQuery.sizeOf(context)` for the screen size. Pick layouts by breakpoints rather than device type.",
          points: [
            '`MediaQuery.sizeOf` rebuilds only on size changes, unlike `MediaQuery.of`.',
            'Respect text scaling and safe areas.',
          ],
          code: {
            lang: 'dart',
            code: 'LayoutBuilder(\n  builder: (context, constraints) => constraints.maxWidth > 600\n      ? const TwoPaneLayout()\n      : const SinglePaneLayout(),\n)',
          },
          remember: 'LayoutBuilder for the parent, MediaQuery for the screen.',
        },
        {
          q: 'What are slivers and when should you use them?',
          level: 'senior',
          a: 'Slivers are lazily laid-out pieces of a scrollable area. Use a `CustomScrollView` with slivers to combine collapsing app bars, grids and lists in one efficient scroll view.',
          points: [
            '`SliverList.builder` builds only visible items.',
            'Avoid nesting scrollables; merge them into one sliver list.',
            '`SliverMainAxisGroup` and pinned headers help build sectioned lists.',
          ],
          remember: 'One scroll view, many slivers.',
        },
        {
          q: 'Why are intrinsic widgets like `IntrinsicHeight` considered expensive?',
          level: 'senior',
          a: 'They ask children for their intrinsic sizes before the real layout, which can add an extra layout pass per level and become quadratic when nested. Use them only for small subtrees.',
          remember: 'Intrinsics = extra layout passes; use sparingly.',
        },
      ],
    },
    {
      id: 'state-management',
      title: 'State management',
      short: 'State',
      intro: 'From setState to app-wide architecture.',
      questions: [
        {
          q: 'What is the difference between ephemeral state and app state?',
          level: 'junior',
          a: 'Ephemeral state belongs to one widget, such as a tab index or text field focus, and fits `setState`. App state is shared across screens, such as the signed-in user or a cart, and needs a shared solution.',
          remember: 'Local state stays local; shared state needs a home.',
        },
        {
          q: 'How does `setState` work and what are its limits?',
          level: 'junior',
          a: '`setState` marks the element dirty so its `build` runs on the next frame. It is simple but rebuilds the whole widget and does not share state with other widgets.',
          points: [
            'Keep the mutation inside the callback.',
            'Lifting state up through constructors becomes painful in deep trees.',
          ],
          remember: 'setState = rebuild me on the next frame.',
        },
        {
          q: 'What is an InheritedWidget?',
          level: 'mid',
          a: 'An `InheritedWidget` exposes data to its descendants efficiently. Widgets that call `dependOnInheritedWidgetOfExactType` are rebuilt when it changes and `updateShouldNotify` returns true.',
          points: [
            '`Theme.of` and `MediaQuery.of` are built on it.',
            'Provider is essentially a friendlier wrapper around it.',
          ],
          remember: 'InheritedWidget is the dependency system under everything.',
        },
        {
          q: 'Compare Provider and Riverpod.',
          level: 'mid',
          a: 'Provider builds on `InheritedWidget` and depends on `BuildContext`. Riverpod is by the same author but independent of the widget tree, compile-safe, and supports async, caching, auto-dispose and overriding for tests.',
          points: [
            'Provider: simple, widely known, but runtime `ProviderNotFoundException`.',
            'Riverpod: providers are global declarations, state lives in a `ProviderScope`.',
            'Riverpod often uses code generation with `@riverpod`.',
          ],
          code: {
            lang: 'dart',
            code: "@riverpod\nFuture<User> user(Ref ref, String id) =>\n    ref.watch(apiProvider).fetchUser(id);\n\n// In a ConsumerWidget\nfinal user = ref.watch(userProvider('42'));",
          },
          remember: 'Provider uses the tree; Riverpod does not need it.',
        },
        {
          q: 'How does Bloc work and when would you choose it?',
          level: 'mid',
          a: 'A Bloc receives events and emits states as a stream; a Cubit is a simpler version with methods instead of events. Choose it for large teams that want strict, predictable, traceable state transitions.',
          points: [
            'Clear separation of UI and logic and excellent testability with `bloc_test`.',
            'More boilerplate than Riverpod or Provider.',
            '`BlocBuilder`, `BlocListener` and `BlocSelector` control rebuilds.',
          ],
          remember: 'Bloc: events in, states out, nothing hidden.',
        },
        {
          q: 'How do you choose a state management approach for a new app?',
          level: 'senior',
          a: 'Choose based on team experience, app size and testing needs rather than popularity. Many apps do well with Riverpod or Bloc for app state plus `setState` for local UI state; consistency matters more than the library.',
          points: [
            'Keep business logic outside widgets so the library can change.',
            'Define rules: where state lives, how async loading and errors are represented.',
            'Avoid mixing several global solutions in one codebase.',
          ],
          remember: 'Pick one, apply it consistently, keep logic out of widgets.',
        },
      ],
    },
    {
      id: 'navigation',
      title: 'Navigation and deep links',
      short: 'Navigation',
      questions: [
        {
          q: 'How does imperative navigation with Navigator work?',
          level: 'junior',
          a: '`Navigator` manages a stack of routes. `push` adds a route, `pop` removes the top one and can return a result to the caller.',
          code: {
            lang: 'dart',
            code: 'final picked = await Navigator.of(context).push<Color>(\n  MaterialPageRoute(builder: (_) => const ColorPicker()),\n);',
          },
          remember: 'push adds, pop returns.',
        },
        {
          q: 'What problem does Navigator 2.0 (the Router API) solve?',
          level: 'mid',
          a: 'It makes navigation declarative: the page stack is derived from app state, which supports deep links, browser URLs and back button handling. The raw API is verbose, so most apps use a package such as `go_router`.',
          remember: 'Navigator 2.0: pages are a function of state.',
        },
        {
          q: 'How do you use go_router for routing, parameters and redirects?',
          level: 'mid',
          a: 'Define a `GoRouter` with `GoRoute`s and path parameters, then navigate with `context.go` or `context.push`. A `redirect` callback handles auth guards.',
          code: {
            lang: 'dart',
            code: "final router = GoRouter(\n  redirect: (context, state) =>\n      auth.isLoggedIn ? null : '/login',\n  routes: [\n    GoRoute(path: '/', builder: (_, __) => const Home()),\n    GoRoute(\n      path: '/product/:id',\n      builder: (_, s) => ProductPage(id: s.pathParameters['id']!),\n    ),\n  ],\n);",
          },
          points: [
            '`go` replaces the stack to match the URL; `push` adds on top.',
            '`StatefulShellRoute` keeps per-tab stacks for bottom navigation.',
          ],
          remember: 'go_router: URL in, page stack out.',
        },
        {
          q: 'How do you set up deep links on Android and iOS?',
          level: 'senior',
          a: 'Configure Android App Links with an intent filter and an `assetlinks.json` file on your domain, and iOS Universal Links with the Associated Domains entitlement and an `apple-app-site-association` file. The router then maps the incoming path to pages.',
          points: [
            'Verify links with `adb shell am start` and the iOS simulator.',
            'Handle cold start and warm start; test logged-out flows.',
            'Firebase Dynamic Links is shut down; use native links or another provider.',
          ],
          remember: 'Deep links = domain verification + router mapping.',
        },
        {
          q: 'How do you handle the Android back gesture correctly?',
          level: 'senior',
          a: 'Use `PopScope` with `canPop` and `onPopInvokedWithResult` to block or confirm leaving a screen. The old `WillPopScope` is deprecated because it breaks the Android predictive back animation.',
          remember: 'PopScope replaces WillPopScope.',
        },
      ],
    },
    {
      id: 'platform',
      title: 'Platform integration',
      short: 'Platform',
      questions: [
        {
          q: 'What is a platform channel?',
          level: 'junior',
          a: 'A platform channel passes asynchronous messages between Dart and native Kotlin or Swift code. `MethodChannel` is for request-response calls; `EventChannel` streams events from native to Dart.',
          code: {
            lang: 'dart',
            code: "const channel = MethodChannel('app/battery');\nfinal level = await channel.invokeMethod<int>('getLevel');",
          },
          remember: 'MethodChannel calls, EventChannel streams.',
        },
        {
          q: 'How do you implement the native side of a MethodChannel on Android?',
          level: 'mid',
          a: 'Register a handler on the same channel name in `MainActivity` or a plugin, switch on `call.method`, and reply with `result.success`, `result.error` or `result.notImplemented`.',
          code: {
            lang: 'kotlin',
            code: 'MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "app/battery")\n  .setMethodCallHandler { call, result ->\n    when (call.method) {\n      "getLevel" -> result.success(readBatteryLevel())\n      else -> result.notImplemented()\n    }\n  }',
          },
          remember: 'Same channel name on both sides, always reply.',
        },
        {
          q: 'What is Pigeon and why use it over raw channels?',
          level: 'mid',
          a: 'Pigeon generates type-safe Dart, Kotlin, Swift and other bindings from a Dart interface definition. It removes stringly typed method names and manual argument casting.',
          points: [
            'Compile-time errors instead of runtime mismatches.',
            'Supports host APIs (Dart to native) and Flutter APIs (native to Dart).',
          ],
          remember: 'Pigeon = typed channels, generated.',
        },
        {
          q: 'When would you use `dart:ffi` instead of channels?',
          level: 'senior',
          a: 'Use FFI to call C APIs directly and synchronously, such as SQLite, crypto or image libraries, without message serialization. `ffigen` generates bindings, and native assets help bundle the libraries.',
          points: [
            'Much lower overhead than channels for frequent calls.',
            'You manage memory and must avoid blocking the UI isolate.',
            'Swift and Kotlin APIs are reached through generated interop tools (`jnigen`, `swiftgen`) or channels.',
          ],
          remember: 'FFI for C speed, channels for platform APIs.',
        },
        {
          q: 'What are platform views and what do they cost?',
          level: 'senior',
          a: 'Platform views embed native UI such as maps or web views in the Flutter tree (`AndroidView`, `UiKitView`). They require extra composition work, which can reduce performance and complicate gestures.',
          points: [
            'Android has Hybrid Composition and Texture Layer modes with different trade-offs.',
            'Limit the number of platform views on screen.',
          ],
          remember: 'Platform views work but are not free.',
        },
      ],
    },
    {
      id: 'performance',
      title: 'Performance',
      short: 'Performance',
      intro: 'Keeping frames under budget.',
      questions: [
        {
          q: 'Why does `const` improve performance?',
          level: 'junior',
          a: 'A `const` widget is created once at compile time and is identical across rebuilds, so Flutter can skip rebuilding that subtree. It also reduces allocations.',
          remember: 'const widgets are built once and skipped after.',
        },
        {
          q: 'What is jank and how do you find it?',
          level: 'junior',
          a: 'Jank is visible stutter caused by frames that take longer than the budget, about 16 ms at 60 Hz. Find it in profile mode with Flutter DevTools: the Performance view shows slow UI and raster frames.',
          points: ['Never measure performance in debug mode.', 'Test on real low-end devices.'],
          remember: 'Profile mode + DevTools, never debug mode.',
        },
        {
          q: 'How do you reduce unnecessary rebuilds?',
          level: 'mid',
          a: 'Split large widgets into smaller ones, use `const`, push state down to where it is used, and select only the data you need from providers. Use builders like `ValueListenableBuilder` to rebuild only a small part.',
          points: [
            'Prefer small widget classes over helper methods that return widgets.',
            'Use `select` in Riverpod or Provider, or `BlocSelector`.',
            'Pass a `child` to `AnimatedBuilder` so static parts are not rebuilt.',
          ],
          remember: 'Rebuild the smallest subtree possible.',
        },
        {
          q: 'What does a RepaintBoundary do?',
          level: 'mid',
          a: 'It gives its subtree its own layer so it can repaint independently from the rest of the screen. Use it around frequently changing content, such as an animation, next to static content.',
          points: [
            'Each layer costs memory, so do not add them everywhere.',
            'Enable "Highlight repaints" in DevTools to see what repaints.',
          ],
          remember: 'RepaintBoundary isolates what repaints.',
        },
        {
          q: 'What is Impeller and why did Flutter adopt it?',
          level: 'mid',
          a: "Impeller is Flutter's rendering engine that replaced Skia on iOS and modern Android. It precompiles shaders at build time, which removes the first-run shader compilation jank.",
          points: [
            'Uses Metal on iOS and Vulkan on Android, with OpenGL fallback.',
            'Report visual differences when testing on older Android devices.',
          ],
          remember: 'Impeller: no runtime shader compilation, no shader jank.',
        },
        {
          q: 'A list of 10,000 items with images scrolls poorly. How do you fix it?',
          level: 'senior',
          a: 'Use `ListView.builder` or slivers so only visible items build, give items a fixed `itemExtent` when possible, and decode images at display size with `cacheWidth` or `ResizeImage`. Move heavy parsing to an isolate and paginate the data.',
          points: [
            'Oversized decoded images are a top cause of memory and raster issues.',
            'Use `cached_network_image` for disk caching.',
            'Check the raster thread for expensive effects like `saveLayer`, clipping and opacity.',
          ],
          code: {
            lang: 'dart',
            code: 'ListView.builder(\n  itemExtent: 72,\n  itemCount: items.length,\n  itemBuilder: (_, i) => ItemTile(item: items[i]),\n)',
          },
          remember: 'Build lazily, decode small, compute off the UI isolate.',
        },
        {
          q: 'What is the difference between the UI thread and the raster thread?',
          level: 'senior',
          a: 'The UI thread runs Dart code: build, layout and producing a layer tree. The raster thread turns that layer tree into GPU commands. Slow UI frames mean too much Dart work; slow raster frames mean expensive drawing.',
          remember: 'UI thread builds the scene, raster thread draws it.',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Testing',
      short: 'Testing',
      questions: [
        {
          q: 'What kinds of tests does Flutter support?',
          level: 'junior',
          a: 'Unit tests check pure Dart logic, widget tests render a widget in a fake environment, and integration tests run the full app on a device or emulator.',
          points: [
            'Many unit tests, a good number of widget tests, few integration tests.',
            'Widget tests are fast because they do not need a device.',
          ],
          remember: 'Unit for logic, widget for UI, integration for flows.',
        },
        {
          q: 'How do you write a widget test?',
          level: 'junior',
          a: 'Use `testWidgets` with a `WidgetTester`: pump the widget, interact with finders, pump again, and assert with matchers.',
          code: {
            lang: 'dart',
            code: "testWidgets('increments', (tester) async {\n  await tester.pumpWidget(const MaterialApp(home: Counter()));\n  await tester.tap(find.byIcon(Icons.add));\n  await tester.pump();\n  expect(find.text('1'), findsOneWidget);\n});",
          },
          remember: 'pump, find, act, pump, expect.',
        },
        {
          q: 'What is the difference between `pump` and `pumpAndSettle`?',
          level: 'mid',
          a: '`pump` advances one frame (optionally by a duration). `pumpAndSettle` keeps pumping until no frames are scheduled, which waits for animations to finish.',
          points: [
            '`pumpAndSettle` times out with infinite animations such as a spinner.',
            'Prefer `pump` with explicit durations for predictable tests.',
          ],
          remember: 'pump = one frame, pumpAndSettle = until idle.',
        },
        {
          q: 'How do you mock dependencies in Flutter tests?',
          level: 'mid',
          a: 'Inject dependencies through constructors or your state management, then replace them with fakes or mocks created with `mocktail` or `mockito`. Riverpod supports `overrides` in `ProviderScope`.',
          code: {
            lang: 'dart',
            code: 'class MockRepo extends Mock implements UserRepo {}\n\nfinal repo = MockRepo();\nwhen(() => repo.fetch()).thenAnswer((_) async => user);',
          },
          remember: 'Inject it, then you can fake it.',
        },
        {
          q: 'What are golden tests and what are their pitfalls?',
          level: 'senior',
          a: 'Golden tests render a widget and compare it pixel by pixel with a stored reference image using `matchesGoldenFile`. They catch visual regressions but are sensitive to fonts and platform rendering.',
          points: [
            'Generate and compare goldens on the same OS, usually in CI.',
            'Load real fonts, or text renders as boxes.',
            'Update with `flutter test --update-goldens` and review the diffs.',
          ],
          remember: 'Goldens catch pixels; pin the environment.',
        },
        {
          q: 'How do you run integration tests in CI?',
          level: 'senior',
          a: 'Write tests with the `integration_test` package and run them with `flutter test integration_test` on emulators, or on device farms such as Firebase Test Lab. Patrol adds native interactions like permission dialogs.',
          remember: 'integration_test + emulator or device farm.',
        },
      ],
    },
    {
      id: 'release',
      title: 'Packaging and release',
      short: 'Release',
      questions: [
        {
          q: 'What are debug, profile and release modes?',
          level: 'junior',
          a: 'Debug uses JIT with hot reload and assertions. Profile is AOT with tracing enabled for performance analysis. Release is fully optimized AOT with no debugging.',
          remember: 'Debug to develop, profile to measure, release to ship.',
        },
        {
          q: 'How do you set up flavors and environment configuration?',
          level: 'mid',
          a: 'Define product flavors in Gradle and schemes in Xcode, then run with `--flavor`. Pass compile-time values with `--dart-define` or `--dart-define-from-file` and read them via `String.fromEnvironment`.',
          code: {
            lang: 'plain',
            code: 'flutter run --flavor staging \\\n  --dart-define-from-file=config/staging.json',
          },
          points: [
            'Use different bundle IDs so all flavors can be installed together.',
            'Never treat dart-defines as secret; they are in the binary.',
          ],
          remember: 'Flavors for app identity, dart-defines for config.',
        },
        {
          q: 'How does app signing work for Android and iOS?',
          level: 'mid',
          a: 'Android release builds are signed with an upload keystore, and Play App Signing re-signs them with the app key. iOS needs a distribution certificate and provisioning profile, usually managed by Xcode or fastlane match.',
          points: [
            'Keep keystores and passwords out of git; load them from CI secrets.',
            'Losing the upload key requires a Play Console reset.',
          ],
          remember: 'Keystore for Android, certificate + profile for iOS.',
        },
        {
          q: 'How do you reduce Flutter app size?',
          level: 'senior',
          a: 'Ship App Bundles so stores deliver per-ABI builds, use `--split-debug-info` and `--obfuscate`, compress and trim assets, and remove heavy dependencies. Analyze with `--analyze-size` in DevTools.',
          points: [
            'Icon font tree shaking is on by default in release.',
            'Deferred components can split rarely used features on Android.',
          ],
          remember: 'Measure with --analyze-size, then cut assets and deps.',
        },
        {
          q: 'What does a good CI/CD pipeline for a Flutter app include?',
          level: 'senior',
          a: 'On each pull request: format check, `flutter analyze`, tests and builds. On release: versioned, signed builds uploaded to TestFlight and Play internal testing via fastlane, Codemagic or GitHub Actions.',
          points: [
            'Pin the Flutter version (for example with FVM) to avoid drift.',
            'Upload debug symbols to your crash reporter.',
            'Automate build numbers to avoid store rejections.',
          ],
          remember: 'Analyze, test, build, sign, ship: all automated.',
        },
      ],
    },
    {
      id: 'packages-scenarios',
      title: 'Common packages and scenarios',
      short: 'Scenarios',
      intro: 'Ecosystem knowledge and real-world problem solving.',
      questions: [
        {
          q: 'Which packages do you commonly use for networking and images?',
          level: 'junior',
          a: '`http` for simple requests and `dio` for interceptors, cancellation and retries. `cached_network_image` caches remote images with placeholders and error widgets.',
          points: [
            'Dio interceptors are a good place for auth tokens and logging.',
            '`retrofit` can generate typed API clients on top of Dio.',
          ],
          remember: 'dio for APIs, cached_network_image for pictures.',
        },
        {
          q: 'What Firebase services are commonly used in Flutter apps?',
          level: 'junior',
          a: 'Authentication, Cloud Firestore, Cloud Messaging for push, Crashlytics, Analytics and Remote Config. They are configured with the FlutterFire CLI, which generates `firebase_options.dart`.',
          remember: 'flutterfire configure, then add services as needed.',
        },
        {
          q: 'How would you store data locally?',
          level: 'mid',
          a: 'Use `shared_preferences` for small key-value settings, `flutter_secure_storage` for tokens, and a database such as `drift` (SQLite) for structured or relational data.',
          points: [
            'Never store tokens in plain shared preferences.',
            'Pick a database with migrations and good maintenance.',
          ],
          remember: 'Prefs for flags, secure storage for secrets, a database for data.',
        },
        {
          q: 'How would you implement token refresh in a Dio-based client?',
          level: 'mid',
          a: 'Add an interceptor that attaches the access token, catches 401 responses, refreshes the token once, and retries the original request. Queue concurrent requests so only one refresh happens.',
          code: {
            lang: 'dart',
            code: 'dio.interceptors.add(QueuedInterceptorsWrapper(\n  onError: (e, handler) async {\n    if (e.response?.statusCode != 401) return handler.next(e);\n    await auth.refresh();\n    handler.resolve(await dio.fetch(e.requestOptions));\n  },\n));',
          },
          remember: 'Catch 401, refresh once, retry the request.',
        },
        {
          q: 'How would you design offline support for a Flutter app?',
          level: 'senior',
          a: 'Make the local database the source of truth: the UI reads from it, and a repository syncs with the server in the background. Queue writes while offline and resolve conflicts with clear rules.',
          points: [
            'Use `connectivity_plus` only as a hint; real requests can still fail.',
            'Version records or use timestamps for conflict resolution.',
            'Use `workmanager` for periodic background sync.',
          ],
          remember: 'Local first, sync later.',
        },
        {
          q: 'Your app crashes only in release builds. How do you debug it?',
          level: 'senior',
          a: 'Reproduce with `flutter run --release` or profile mode, collect symbolicated stack traces from Crashlytics or Sentry, and check what differs in release: R8 rules stripping native classes, missing permissions, or assertions hiding bugs.',
          points: [
            'Upload symbols from `--split-debug-info` to decode obfuscated traces.',
            'Add ProGuard or R8 keep rules for reflective native libraries.',
          ],
          remember: 'Release-only bugs: symbols, R8 rules and config differences.',
        },
        {
          q: 'How would you structure a large Flutter app?',
          level: 'senior',
          a: 'Organize by feature, with presentation, domain and data layers inside each feature, and inject dependencies. Keep widgets thin, put logic in testable classes, and share design-system widgets in a separate package.',
          points: [
            'Repositories hide data sources from the UI.',
            'Enforce boundaries with packages and lint rules.',
            'Avoid over-engineering small apps with too many layers.',
          ],
          remember: 'Feature-first folders, thin widgets, testable logic.',
        },
      ],
    },
    {
      id: 'animations',
      title: 'Animations',
      short: 'Animations',
      intro: 'Implicit, explicit and hero animations and how to keep them smooth.',
      questions: [
        {
          q: 'What is the difference between implicit and explicit animations?',
          level: 'junior',
          a: 'Implicit animations such as `AnimatedContainer` animate automatically when a property changes. Explicit animations use an `AnimationController` you start, stop, repeat or reverse yourself.',
          points: [
            'Start with implicit widgets; switch to explicit for control.',
            '`TweenAnimationBuilder` animates any value implicitly.',
          ],
          remember: 'Implicit reacts to changes; explicit is driven by a controller.',
        },
        {
          q: 'What is a Hero animation?',
          level: 'junior',
          a: 'A `Hero` widget animates a shared element between two routes when both use the same `tag`. Flutter flies the widget across an overlay during the route transition.',
          points: [
            'Tags must be unique within each route.',
            'Keep the hero child visually similar on both screens.',
          ],
          remember: 'Same tag on two routes, one flying widget.',
        },
        {
          q: 'How do you set up an `AnimationController`?',
          level: 'mid',
          a: 'Create it in `initState` with a `duration` and `vsync: this` from a `SingleTickerProviderStateMixin`, then dispose it in `dispose`. Chain it with a `Tween` and `CurvedAnimation` to map progress to values.',
          points: [
            '`vsync` stops ticking when the widget is off screen.',
            'Forgetting `dispose` leaks a ticker.',
          ],
          code: {
            lang: 'dart',
            code: 'class _PulseState extends State<Pulse>\n    with SingleTickerProviderStateMixin {\n  late final _c = AnimationController(\n    vsync: this,\n    duration: const Duration(milliseconds: 600),\n  )..repeat(reverse: true);\n\n  @override\n  void dispose() {\n    _c.dispose();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) =>\n      ScaleTransition(scale: Tween(begin: 1.0, end: 1.2).animate(_c), child: widget.child);\n}',
          },
          remember: 'Create in initState, vsync this, dispose always.',
        },
        {
          q: 'What do Tweens and Curves do?',
          level: 'mid',
          a: 'A controller produces a value from 0.0 to 1.0 over time; a `Curve` reshapes that progress (for example ease-in-out), and a `Tween` maps it to a concrete range such as colors, sizes or offsets.',
          points: [
            '`Interval` runs part of a staggered animation in a time slice.',
            'Built-in tweens include `ColorTween` and `RectTween`.',
          ],
          remember: 'Controller gives time, Curve gives feel, Tween gives values.',
        },
        {
          q: 'Why use `AnimatedBuilder` or transition widgets instead of calling `setState` on every tick?',
          level: 'senior',
          a: '`setState` on each frame rebuilds the whole widget subtree, while `AnimatedBuilder` and transitions like `FadeTransition` rebuild or repaint only what depends on the animation. Passing a static `child` lets the expensive subtree be built once.',
          points: [
            '`FadeTransition` and `ScaleTransition` avoid rebuilds entirely.',
            'Prefer `FadeTransition` over animating `Opacity` with `setState`.',
          ],
          code: {
            lang: 'dart',
            code: 'AnimatedBuilder(\n  animation: _c,\n  child: const ExpensiveCard(),\n  builder: (context, child) => Transform.rotate(\n    angle: _c.value * 2 * pi,\n    child: child,\n  ),\n)',
          },
          remember: 'Animate the small part; pass the big part as `child`.',
        },
        {
          q: 'How do you build gesture-driven or physics-based animations?',
          level: 'senior',
          a: 'Update the controller value directly from drag updates, then on release call `animateWith` with a simulation such as `SpringSimulation` using the fling velocity. This makes motion continue naturally from the gesture.',
          points: [
            'Convert pixel deltas to controller units by dividing by the travel distance.',
            'Use `unbounded` controllers when the value can exceed 0 to 1.',
            'Respect reduced-motion settings via `MediaQuery.disableAnimations`.',
          ],
          remember: 'Drag sets the value; release hands off to physics.',
        },
      ],
    },
  ],
};

export default topic;
