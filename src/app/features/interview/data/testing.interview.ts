import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'testing',
  title: 'Testing & CI/CD',
  icon: 'pi pi-check-circle',
  lede: 'How mobile teams test code at every level and ship it safely: test strategy, test doubles, async and UI tests, end-to-end, CI/CD pipelines, release management and code quality across Flutter, Android and iOS.',
  sections: [
    {
      id: 'strategy',
      title: 'Test strategy',
      short: 'Strategy',
      intro: 'Interviewers want to see that you test with purpose, not just for coverage numbers.',
      questions: [
        {
          q: 'What is the test pyramid?',
          level: 'junior',
          a: 'A guideline to have many fast unit tests, fewer integration or widget/UI tests, and only a few slow end-to-end tests.',
          points: [
            'Fast tests give quick feedback and run on every commit.',
            'End-to-end tests are slow and flaky, so keep them for critical journeys.',
            'Some teams prefer a "testing trophy" that weights integration tests more; the principle of cost versus confidence is the same.',
          ],
          remember: 'Many small, some medium, few big.',
        },
        {
          q: 'What is the difference between unit, widget/UI, integration and end-to-end tests?',
          level: 'junior',
          a: 'Unit tests check one class or function in isolation; UI tests render a component; integration tests check several real parts working together; end-to-end tests drive the full app on a device like a user.',
          points: [
            'Flutter: `test`, `testWidgets`, `integration_test`.',
            'Android: JVM tests, Compose UI tests, instrumented Espresso tests.',
            'iOS: XCTest or Swift Testing for units, XCUITest for UI and end-to-end.',
          ],
          remember: 'Scope grows, speed drops, confidence rises.',
        },
        {
          q: 'What should you test first in an app with no tests?',
          level: 'mid',
          a: 'Start with the business logic that breaks most or costs most when wrong, such as pricing, auth and data mapping, then add a smoke end-to-end test for the main journey.',
          points: [
            'Refactor toward testable seams (inject dependencies) as you touch code.',
            'Add a regression test for every bug you fix.',
            'Do not chase coverage on generated code or trivial getters.',
          ],
          remember: 'Test where the risk and the money are.',
        },
        {
          q: 'What makes a good test?',
          level: 'mid',
          a: 'It is fast, deterministic, isolated, readable, and fails for exactly one clear reason when behavior breaks.',
          points: [
            'Follow Arrange, Act, Assert (or Given, When, Then).',
            'Test behavior through the public API, not private implementation details.',
            'A good name describes the scenario and the expected result.',
          ],
          remember: 'Fast, reliable, readable, one reason to fail.',
        },
        {
          q: 'How do you deal with flaky tests?',
          level: 'mid',
          a: 'Treat flakiness as a bug: quarantine the test, find the root cause (timing, shared state, network, animations, ordering) and fix it rather than adding retries.',
          points: [
            'Replace sleeps with explicit waits or idling resources.',
            'Fake the clock and the network to remove nondeterminism.',
            'Track flake rate in CI; automatic retries hide real race conditions.',
          ],
          remember: 'A flaky test is a test nobody trusts.',
        },
        {
          q: 'How would you design a test strategy for a large app with several teams?',
          level: 'senior',
          a: 'Define ownership per feature module, require unit and UI tests in each module, keep a small shared end-to-end suite for core journeys, and make CI run only affected tests on pull requests with full suites nightly.',
          points: [
            'Build shared fakes and test utilities so teams do not reinvent them.',
            'Use contract tests between app and backend to catch API drift.',
            'Measure test time and flakiness as team metrics.',
            'Gate releases on the critical suite, not on everything.',
          ],
          remember: 'Own tests per module, share the tools, gate on what matters.',
        },
      ],
    },
    {
      id: 'unit-doubles',
      title: 'Unit testing & test doubles',
      short: 'Test doubles',
      questions: [
        {
          q: 'What is the difference between a mock, a stub and a fake?',
          level: 'junior',
          a: 'A stub returns canned answers, a mock also records calls so you can verify interactions, and a fake is a simple working implementation such as an in-memory repository.',
          points: [
            'A spy wraps a real object and records calls.',
            'Fakes usually make tests more readable and less brittle than mocks.',
            'Verify interactions only when the interaction is the behavior (for example, "analytics event sent").',
          ],
          remember: 'Stub answers, mock verifies, fake works.',
        },
        {
          q: 'Why is dependency injection important for testing?',
          level: 'junior',
          a: 'Injecting dependencies through constructors or a container lets tests replace real network, database or clock objects with doubles.',
          points: [
            'Hidden singletons and static calls make code hard to test.',
            'Flutter often uses constructor injection, Riverpod overrides or get_it; Android uses Hilt or Koin; iOS uses protocols and initializer injection.',
          ],
          remember: 'If you cannot swap it, you cannot test it.',
        },
        {
          q: 'How do you mock a dependency in Flutter with mocktail?',
          level: 'mid',
          a: 'Create a class that extends `Mock` and implements the interface, stub with `when`, and verify with `verify`. Unlike mockito, mocktail needs no code generation.',
          code: {
            lang: 'dart',
            code: "class MockRepo extends Mock implements UserRepository {}\n\ntest('loads user', () async {\n  final repo = MockRepo();\n  when(() => repo.fetch('42')).thenAnswer((_) async => User('Ann'));\n\n  final vm = ProfileViewModel(repo);\n  await vm.load('42');\n\n  expect(vm.name, 'Ann');\n  verify(() => repo.fetch('42')).called(1);\n});",
          },
          points: [
            'Use `registerFallbackValue` for custom types used with `any()`.',
            'mockito requires `@GenerateMocks` and build_runner.',
          ],
          remember: 'mocktail: extends Mock, when, verify, no codegen.',
        },
        {
          q: 'How do you mock in Kotlin with MockK?',
          level: 'mid',
          a: 'Use `mockk<T>()`, stub with `every { }` or `coEvery { }` for suspend functions, and verify with `verify { }` or `coVerify { }`.',
          code: {
            lang: 'kotlin',
            code: '@Test\nfun loadsUser() = runTest {\n    val repo = mockk<UserRepository>()\n    coEvery { repo.fetch("42") } returns User("Ann")\n\n    val vm = ProfileViewModel(repo)\n    vm.load("42")\n\n    assertEquals("Ann", vm.state.value.name)\n    coVerify(exactly = 1) { repo.fetch("42") }\n}',
          },
          points: [
            'MockK can mock final classes and objects, which Mockito could not do without extra setup.',
            '`relaxed = true` returns defaults for unstubbed calls; use it carefully.',
          ],
          remember: 'every for normal, coEvery for suspend.',
        },
        {
          q: 'How do you create test doubles in Swift without a mocking library?',
          level: 'mid',
          a: 'Define a protocol for the dependency and write a small fake or spy struct or class that conforms to it in the test target.',
          code: {
            lang: 'swift',
            code: 'protocol UserRepository { func fetch(id: String) async throws -> User }\n\nfinal class FakeRepo: UserRepository {\n    var calls: [String] = []\n    func fetch(id: String) async throws -> User {\n        calls.append(id)\n        return User(name: "Ann")\n    }\n}',
          },
          points: [
            'Swift has limited runtime reflection, so protocol-based fakes are the norm.',
            'Swift Testing (`@Test`, `#expect`) and XCTest both work with this approach.',
          ],
          remember: 'In Swift, protocols are your mocking framework.',
        },
        {
          q: 'What are the risks of over-mocking?',
          level: 'senior',
          a: 'Tests become coupled to implementation details, break on harmless refactors, and can pass while the real integration is broken.',
          points: [
            'Mock only at boundaries you own (network, storage, platform), not every collaborator.',
            'Prefer fakes for repositories and real objects for simple value logic.',
            'Do not mock types you do not own; wrap them in your own interface first.',
          ],
          remember: 'Mock boundaries, not everything.',
        },
      ],
    },
    {
      id: 'async',
      title: 'Testing async code & streams',
      short: 'Async',
      questions: [
        {
          q: 'How do you test an async function?',
          level: 'junior',
          a: 'Make the test itself async and await the result: `async` test bodies in Dart, `runTest` in Kotlin, and `async` test methods in Swift.',
          points: [
            'Never use real sleeps to wait for async work.',
            'Always await or the test may finish before the assertion runs.',
          ],
          remember: 'Await in the test, never sleep.',
        },
        {
          q: 'How do you control time in tests?',
          level: 'mid',
          a: 'Use a virtual clock: `fakeAsync` with `elapse` in Dart, `runTest` with `advanceTimeBy` or `advanceUntilIdle` in Kotlin, and an injected clock or custom `Clock` in Swift.',
          code: {
            lang: 'dart',
            code: "test('debounces search', () {\n  fakeAsync((async) {\n    final vm = SearchViewModel(api);\n    vm.onQuery('fl');\n    vm.onQuery('flu');\n    async.elapse(const Duration(milliseconds: 300));\n    verify(() => api.search('flu')).called(1);\n  });\n});",
          },
          points: [
            'Virtual time makes debounce, retry and timeout tests instant and deterministic.',
            'Inject `DateTime.now` or a clock abstraction instead of calling it directly.',
          ],
          remember: 'Fake the clock, skip the wait.',
        },
        {
          q: 'How do you test a Kotlin Flow?',
          level: 'mid',
          a: 'Use Turbine: call `flow.test { }` and assert each emission with `awaitItem()`, then `awaitComplete()` or `cancelAndIgnoreRemainingEvents()`.',
          code: {
            lang: 'kotlin',
            code: '@Test\nfun emitsLoadingThenData() = runTest {\n    val vm = ProfileViewModel(FakeRepo())\n    vm.state.test {\n        assertEquals(UiState.Loading, awaitItem())\n        vm.load("42")\n        assertEquals(UiState.Data("Ann"), awaitItem())\n        cancelAndIgnoreRemainingEvents()\n    }\n}',
          },
          points: [
            '`StateFlow` conflates values, so fast updates may skip intermediate states.',
            'Replace `Dispatchers.Main` with a `TestDispatcher` via `Dispatchers.setMain`.',
          ],
          remember: 'Turbine: test, awaitItem, cancel.',
        },
        {
          q: 'How do you test Dart streams?',
          level: 'mid',
          a: 'Use stream matchers such as `emitsInOrder`, `emits` and `emitsDone` with `expectLater`, or bloc_test for BLoCs.',
          code: {
            lang: 'dart',
            code: "test('counter stream', () {\n  expectLater(\n    counter.stream,\n    emitsInOrder([1, 2, emitsDone]),\n  );\n  counter..increment()..increment()..close();\n});",
          },
          remember: 'expectLater plus emitsInOrder.',
        },
        {
          q: 'Why should coroutine dispatchers or schedulers be injectable?',
          level: 'senior',
          a: 'Hard-coded `Dispatchers.IO` or `DispatchQueue.global()` escape the test scheduler, so work runs on real threads and tests become racy or slow.',
          points: [
            'Inject a dispatcher provider and pass a `StandardTestDispatcher` in tests.',
            'In Swift, isolate state with actors and `@MainActor`, and avoid detached tasks you cannot await.',
            'In Dart, avoid unawaited futures and fire-and-forget timers in testable code.',
          ],
          remember: 'Own the scheduler or the test does not own the timing.',
        },
        {
          q: 'How would you test a Swift async sequence or Combine publisher?',
          level: 'senior',
          a: 'For `AsyncSequence`, iterate a bounded number of values in an async test and assert them; for Combine, collect values into an array with `sink` and wait with an expectation or `await fulfillment(of:)`.',
          points: [
            'Use `confirmation` in Swift Testing to assert an event happened a number of times.',
            'Make sure sequences finish or you take only a prefix so the test does not hang.',
          ],
          remember: 'Take a prefix, collect, assert.',
        },
      ],
    },
    {
      id: 'ui-tests',
      title: 'UI, widget, Compose and SwiftUI tests',
      short: 'UI tests',
      questions: [
        {
          q: 'What is a Flutter widget test?',
          level: 'junior',
          a: 'A test that renders widgets in a headless test environment using `testWidgets` and `WidgetTester`, so you can find widgets, tap them and check the result without a device.',
          code: {
            lang: 'dart',
            code: "testWidgets('increments', (tester) async {\n  await tester.pumpWidget(const MaterialApp(home: Counter()));\n  await tester.tap(find.byIcon(Icons.add));\n  await tester.pump();\n  expect(find.text('1'), findsOneWidget);\n});",
          },
          remember: 'pumpWidget, find, tap, pump, expect.',
        },
        {
          q: 'What is the difference between `pump` and `pumpAndSettle`?',
          level: 'junior',
          a: '`pump` renders a single frame (optionally after a duration); `pumpAndSettle` keeps pumping until no frames are scheduled, which is useful after animations.',
          points: [
            '`pumpAndSettle` times out on infinite animations such as a spinning progress indicator.',
            'Use `pump(duration)` for precise control.',
          ],
          remember: 'pump is one frame, settle waits for calm.',
        },
        {
          q: 'How do you test a Jetpack Compose screen?',
          level: 'mid',
          a: 'Use `createComposeRule()`, set content, find nodes by semantics (text, test tag, content description), perform actions and assert.',
          code: {
            lang: 'kotlin',
            code: '@get:Rule val rule = createComposeRule()\n\n@Test\nfun increments() {\n    rule.setContent { Counter() }\n    rule.onNodeWithContentDescription("Add").performClick()\n    rule.onNodeWithText("1").assertIsDisplayed()\n}',
          },
          points: [
            'Compose tests can run on the JVM with Robolectric or on a device.',
            'Tests use the semantics tree, so good accessibility also makes tests easier.',
          ],
          remember: 'Compose tests read the semantics tree.',
        },
        {
          q: 'How do you test SwiftUI views?',
          level: 'mid',
          a: 'Keep logic in an observable view model and unit test it; use XCUITest with accessibility identifiers for interaction, and snapshot tests for layout.',
          points: [
            'SwiftUI has no official in-process view inspection API; ViewInspector is a third-party option.',
            'Set `.accessibilityIdentifier("login.button")` for stable queries.',
          ],
          remember: 'Test the model directly, the view via UI or snapshots.',
        },
        {
          q: 'How do you find elements reliably in UI tests?',
          level: 'mid',
          a: 'Prefer stable keys or identifiers (`Key` in Flutter, `testTag` in Compose, `accessibilityIdentifier` in iOS) or user-visible semantics, not widget positions or styling.',
          points: [
            'Text finders break on localization changes.',
            'Semantic finders double as an accessibility check.',
          ],
          remember: 'Find by meaning or id, never by position.',
        },
        {
          q: 'How would you keep UI tests fast and stable as the app grows?',
          level: 'senior',
          a: 'Run most UI tests in-process (widget tests, Robolectric Compose tests) with faked data layers, disable animations, and use a page-object or robot pattern so selectors live in one place.',
          points: [
            'Shard device tests across emulators in CI.',
            'Seed state directly instead of clicking through onboarding in every test.',
            'Keep one assertion focus per test.',
          ],
          remember: 'In-process, faked, robots, sharded.',
        },
      ],
    },
    {
      id: 'e2e',
      title: 'Integration & end-to-end tests',
      short: 'E2E',
      questions: [
        {
          q: 'What tools exist for end-to-end tests on each platform?',
          level: 'junior',
          a: 'Flutter uses `integration_test` and Patrol; Android uses Espresso and UI Automator; iOS uses XCUITest; Maestro and Appium work across platforms.',
          points: [
            'Patrol adds native interaction such as permission dialogs and notifications to Flutter tests.',
            'Maestro uses simple YAML flows and is popular for black-box smoke tests.',
          ],
          remember: 'integration_test/Patrol, Espresso, XCUITest, Maestro.',
        },
        {
          q: 'What is a Maestro flow?',
          level: 'junior',
          a: 'A YAML script that launches the app and performs user steps such as tap, input and assert, running against any Android or iOS build without app code changes.',
          code: {
            lang: 'plain',
            code: 'appId: com.example.shop\n---\n- launchApp\n- tapOn: "Sign in"\n- inputText: "ann@example.com"\n- tapOn: "Continue"\n- assertVisible: "Welcome, Ann"',
          },
          remember: 'Maestro: YAML steps, black-box, both platforms.',
        },
        {
          q: 'How do you handle system dialogs such as permission prompts in end-to-end tests?',
          level: 'mid',
          a: 'Use a tool that can reach outside the app process: Patrol native automation in Flutter, UI Automator on Android, and `addUIInterruptionMonitor` or `XCUIApplication(bundleIdentifier: "com.apple.springboard")` on iOS.',
          points: [
            'Alternatively pre-grant permissions with `adb shell pm grant` or `GrantPermissionRule`.',
            '`integration_test` alone cannot tap native dialogs.',
          ],
          remember: 'System dialogs need a tool outside your app.',
        },
        {
          q: 'Should end-to-end tests hit the real backend?',
          level: 'mid',
          a: 'Usually a small smoke suite hits a staging backend to verify real integration, while most end-to-end tests use a mock server or seeded test environment for determinism.',
          points: [
            'Real backends add flakiness from data, latency and outages.',
            'Mock servers (MockWebServer, WireMock) let you test error cases easily.',
          ],
          remember: 'Mock for coverage, real for a smoke check.',
        },
        {
          q: 'What is Espresso idling and why does it matter?',
          level: 'mid',
          a: 'Espresso waits for the main thread and registered `IdlingResource`s to be idle before each action, which removes the need for sleeps when background work is running.',
          points: [
            'Register idling resources for custom async work like network clients.',
            'XCUITest waits with `waitForExistence(timeout:)`; Flutter uses pump-based waiting.',
          ],
          remember: 'Wait for idle, not for time.',
        },
        {
          q: 'How would you run end-to-end tests at scale in CI?',
          level: 'senior',
          a: 'Run them on a device farm such as Firebase Test Lab, AWS Device Farm, BrowserStack or Maestro Cloud, sharded in parallel, on a curated device matrix, nightly or before release, with videos and logs kept on failure.',
          points: [
            'Use Gradle Managed Devices for reproducible Android emulators.',
            'Keep a small fast subset on every pull request.',
            'Clear app state between tests (Android Test Orchestrator, fresh install).',
          ],
          remember: 'Farm, shard, record, and run the subset per PR.',
        },
      ],
    },
    {
      id: 'golden',
      title: 'Golden & snapshot tests',
      short: 'Snapshots',
      questions: [
        {
          q: 'What is a golden or snapshot test?',
          level: 'junior',
          a: 'A test that renders a UI to an image (or text) and compares it pixel by pixel with an approved reference file, failing when the output changes.',
          points: [
            'Catches visual regressions that logic tests miss.',
            'Reference images are updated deliberately and reviewed in the pull request.',
          ],
          remember: 'Render, compare to the approved picture.',
        },
        {
          q: 'How do you write a golden test in Flutter?',
          level: 'mid',
          a: "Pump the widget and use `expectLater(find.byType(X), matchesGoldenFile('x.png'))`; update references with `flutter test --update-goldens`.",
          code: {
            lang: 'dart',
            code: "testWidgets('price card golden', (tester) async {\n  await tester.pumpWidget(const MaterialApp(home: PriceCard(price: 9.99)));\n  await expectLater(\n    find.byType(PriceCard),\n    matchesGoldenFile('goldens/price_card.png'),\n  );\n});",
          },
          points: [
            'Load real fonts (for example with alchemist or golden_toolkit-style helpers) or text renders as boxes.',
          ],
          remember: 'matchesGoldenFile, then --update-goldens on purpose.',
        },
        {
          q: 'What snapshot tools exist for Android and iOS?',
          level: 'mid',
          a: 'Android uses Paparazzi or Roborazzi (JVM rendering) and the official Compose Preview Screenshot Testing; iOS commonly uses swift-snapshot-testing from Point-Free.',
          points: [
            'JVM rendering avoids the need for an emulator.',
            'Snapshot multiple configurations: dark mode, large font, RTL.',
          ],
          remember: 'Paparazzi/Roborazzi on Android, swift-snapshot-testing on iOS.',
        },
        {
          q: 'Why do golden tests fail on CI but pass locally?',
          level: 'senior',
          a: 'Rendering differs across OS, GPU, fonts and anti-aliasing, so images generated on a Mac do not match those on a Linux runner.',
          points: [
            'Generate and compare goldens on one platform, usually the CI image or a Docker container.',
            'Allow a small tolerance or use a custom comparator if needed.',
            'Pin the Flutter or simulator version, since engine updates change pixels.',
          ],
          remember: 'One platform generates goldens, everyone else trusts it.',
        },
        {
          q: 'When are snapshot tests a bad idea?',
          level: 'senior',
          a: 'When the UI changes often or snapshots are huge, because teams start approving updates without looking, so the tests lose value and only add noise.',
          points: [
            'Keep snapshots focused on stable design-system components.',
            'Review image diffs in pull requests, not just the pass or fail.',
          ],
          remember: 'A rubber-stamped snapshot tests nothing.',
        },
      ],
    },
    {
      id: 'tdd',
      title: 'TDD, test design & code quality',
      short: 'TDD & quality',
      questions: [
        {
          q: 'What is TDD?',
          level: 'junior',
          a: 'Test-driven development is a cycle of writing a failing test (red), writing the minimum code to pass it (green), then improving the design (refactor).',
          points: [
            'It drives small, testable designs.',
            'It works best for logic with clear inputs and outputs.',
          ],
          remember: 'Red, green, refactor.',
        },
        {
          q: 'What is static analysis and which tools do mobile teams use?',
          level: 'junior',
          a: 'Static analysis checks code without running it to catch bugs and style issues: `flutter analyze` with lints, Android Lint, detekt and ktlint for Kotlin, and SwiftLint plus the Xcode analyzer for Swift.',
          points: [
            'Configure Flutter rules in `analysis_options.yaml` (flutter_lints or very_good_analysis).',
            'Run analyzers in CI and fail the build on warnings that matter.',
          ],
          remember: 'Let tools catch what humans miss.',
        },
        {
          q: 'How do you make code that depends on the current time or random values testable?',
          level: 'mid',
          a: 'Inject a clock or random generator abstraction instead of calling `DateTime.now()`, `System.currentTimeMillis()` or `Date()` directly.',
          code: {
            lang: 'kotlin',
            code: 'class TokenValidator(private val clock: Clock = Clock.systemUTC()) {\n    fun isExpired(token: Token) = token.expiresAt.isBefore(clock.instant())\n}\n\n// Test\nval fixed = Clock.fixed(Instant.parse("2026-01-01T00:00:00Z"), ZoneOffset.UTC)\nassertTrue(TokenValidator(fixed).isExpired(oldToken))',
          },
          remember: 'Inject time; never read the wall clock in logic.',
        },
        {
          q: 'How do you test a ViewModel, BLoC or observable model?',
          level: 'mid',
          a: 'Give it fake dependencies, trigger an input (event or method), and assert the sequence of emitted states.',
          points: [
            'Flutter: bloc_test with `build`, `act`, `expect`; or a `ProviderContainer` with overrides for Riverpod.',
            'Android: Turbine on `StateFlow` with a test dispatcher.',
            'iOS: call methods on an `@Observable` model and assert its properties.',
          ],
          remember: 'Input in, states out.',
        },
        {
          q: 'Is 100% code coverage a good goal?',
          level: 'mid',
          a: 'No. Coverage shows which lines ran, not whether behavior is checked; aim for high coverage of critical logic and use the report to find untested risk.',
          points: [
            'Exclude generated files from reports.',
            'Enforce "no coverage drop" on changed code rather than a global number.',
          ],
          remember: 'Coverage finds gaps; it does not prove quality.',
        },
        {
          q: 'What do you look for in a code review?',
          level: 'mid',
          a: 'Correctness, edge cases and error handling, tests for the change, readability, architecture fit, performance and security risks, and accessibility of UI changes.',
          points: [
            'Automate style so reviews focus on design.',
            'Keep pull requests small so they get real attention.',
            'Be kind and specific; suggest, do not command.',
          ],
          remember: 'Review logic and risk; let tools review style.',
        },
        {
          q: 'How would you raise code quality in a legacy codebase?',
          level: 'senior',
          a: 'Add lint rules with a baseline so existing issues are frozen and new ones fail, add characterization tests around risky areas, and refactor incrementally as features touch the code.',
          points: [
            'Android Lint and detekt support baselines; SwiftLint can be scoped to changed files.',
            'Track trends (warnings, flaky tests, crash-free rate) rather than one-off cleanups.',
          ],
          remember: 'Freeze the debt, stop new debt, pay down as you go.',
        },
      ],
    },
    {
      id: 'ci-cd',
      title: 'CI/CD pipelines',
      short: 'CI/CD',
      questions: [
        {
          q: 'What is the difference between CI and CD?',
          level: 'junior',
          a: 'Continuous integration builds and tests every change automatically; continuous delivery or deployment automatically packages, signs and ships builds to testers or stores.',
          remember: 'CI checks every change, CD ships it.',
        },
        {
          q: 'What CI/CD tools are common for mobile?',
          level: 'junior',
          a: 'GitHub Actions, GitLab CI, Bitrise, Codemagic and Xcode Cloud run pipelines, while Fastlane automates signing, building and uploading.',
          points: [
            'iOS builds need macOS runners, which cost more.',
            'Codemagic is Flutter-focused; Xcode Cloud is integrated with App Store Connect.',
          ],
          remember: 'Runner plus Fastlane is the classic combo.',
        },
        {
          q: 'What does a typical pull request pipeline look like?',
          level: 'mid',
          a: 'Check out, restore caches, install the toolchain, run format and lint checks, run unit and widget tests, build a debug or test artifact, and report results back to the pull request.',
          code: {
            lang: 'plain',
            code: 'jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: subosito/flutter-action@v2\n        with: { channel: stable, cache: true }\n      - run: flutter pub get\n      - run: dart format --set-exit-if-changed .\n      - run: flutter analyze\n      - run: flutter test --coverage',
          },
          remember: 'Lint, test, build, report, fast.',
        },
        {
          q: 'How do you speed up mobile CI builds?',
          level: 'mid',
          a: 'Cache dependencies and build outputs (pub cache, Gradle cache and configuration cache, CocoaPods or SPM), run jobs in parallel, test only affected modules, and keep heavy jobs off the pull request path.',
          points: [
            'Gradle remote build cache shares outputs between CI and developers.',
            'Key caches on lockfiles so they invalidate correctly.',
            'Use Linux for everything that does not need Xcode.',
          ],
          remember: 'Cache, parallelize, and skip what did not change.',
        },
        {
          q: 'How do you handle signing secrets in CI?',
          level: 'mid',
          a: 'Store keystores, certificates, profiles and API keys as encrypted CI secrets (often base64 encoded), decode them at build time, and never commit them to the repository.',
          code: {
            lang: 'plain',
            code: '- name: Decode keystore\n  run: echo "$KEYSTORE_B64" | base64 --decode > android/app/upload.jks\n  env:\n    KEYSTORE_B64: ${{ secrets.KEYSTORE_B64 }}',
          },
          points: [
            'Use Play App Signing so Google holds the app signing key; you keep only the upload key.',
            'Fastlane match stores iOS certificates in an encrypted git repo or cloud bucket.',
            'Prefer App Store Connect API keys over Apple ID passwords.',
          ],
          remember: 'Secrets live in the vault, not in git.',
        },
        {
          q: 'What does Fastlane do?',
          level: 'mid',
          a: 'Fastlane is a Ruby tool that scripts mobile release tasks into lanes: code signing (match), building (gym), testing (scan), screenshots and uploading to TestFlight or Google Play (pilot, supply).',
          code: {
            lang: 'plain',
            code: 'lane :beta do\n  match(type: "appstore", readonly: true)\n  increment_build_number(build_number: ENV["BUILD_NUMBER"])\n  build_app(scheme: "App")\n  upload_to_testflight(skip_waiting_for_build_processing: true)\nend',
          },
          remember: 'Fastlane turns release chores into one command.',
        },
        {
          q: 'How would you design a full release pipeline from merge to store?',
          level: 'senior',
          a: 'Merging to main triggers a signed build with an auto-incremented build number, uploads to internal testing (TestFlight, Play internal track), runs smoke tests, and promotion to production is a manual approval step with staged rollout.',
          points: [
            'Build once and promote the same artifact through stages.',
            'Tag releases in git and generate changelogs automatically.',
            'Upload dSYMs and mapping files to crash reporting in the same pipeline.',
            'Keep the production promotion gated by a human and by crash metrics.',
          ],
          remember: 'Build once, promote through gates, roll out gradually.',
        },
      ],
    },
    {
      id: 'release',
      title: 'Release management',
      short: 'Releases',
      questions: [
        {
          q: 'What are flavors, build variants and schemes?',
          level: 'junior',
          a: 'They are ways to build several versions of one app, such as dev, staging and prod, with different IDs, names, icons and config: flavors in Flutter, product flavors and build types in Android, and schemes with build configurations in iOS.',
          points: [
            'Different application IDs let dev and prod install side by side.',
            'Run Flutter with `flutter run --flavor dev -t lib/main_dev.dart` or pass `--dart-define`.',
          ],
          remember: 'One codebase, several builds, separate IDs.',
        },
        {
          q: 'How does mobile app versioning work?',
          level: 'junior',
          a: 'Each build has a user-facing version (`versionName`, `CFBundleShortVersionString`) and an internal build number (`versionCode`, `CFBundleVersion`) that must increase for each upload.',
          points: [
            'Flutter sets both in pubspec: `version: 2.3.0+45`.',
            'Use semantic versioning for the visible name and CI run numbers for the build number.',
          ],
          remember: 'Name for humans, number for stores, always increasing.',
        },
        {
          q: 'What testing tracks do the app stores provide?',
          level: 'mid',
          a: 'Google Play has internal, closed and open testing tracks plus production; Apple has TestFlight with internal testers (no review) and external testers (beta review).',
          points: [
            'New personal Play developer accounts must run a closed test with testers before production access.',
            'TestFlight builds expire after 90 days.',
          ],
          remember: 'Play tracks and TestFlight: test before the world sees it.',
        },
        {
          q: 'What is a staged rollout?',
          level: 'mid',
          a: 'Releasing an update to a percentage of users first, then increasing it while watching crash rate and metrics; Play lets you set any percentage and halt it, and the App Store offers a 7-day phased release that you can pause.',
          points: [
            'Halting stops new installs but cannot pull the update from users who have it.',
            'Pair it with feature flags for faster kill switches.',
          ],
          remember: 'Ship to a few, watch, then to everyone.',
        },
        {
          q: 'What are over-the-air updates and their limits?',
          level: 'senior',
          a: 'OTA tools such as Shorebird (Flutter) and Expo Updates (React Native; CodePush was retired by Microsoft) push code changes without a store release. They can only change interpreted or patchable code, not native code, permissions or assets that need a new binary, and store rules forbid changing the app purpose.',
          points: [
            'Apple allows downloaded code only if it does not change the primary purpose of the app.',
            'Patches must target the exact base release.',
            'Use it for urgent fixes, not as a replacement for releases.',
          ],
          remember: 'OTA fixes Dart or JS, never native code or the app purpose.',
        },
        {
          q: 'How do you safely roll out a risky feature?',
          level: 'senior',
          a: 'Ship it behind a remote feature flag, enable it for internal users, then a small percentage, monitor crashes and metrics, and keep a kill switch to turn it off without a new release.',
          points: [
            'Tools: Firebase Remote Config, LaunchDarkly, Statsig, or an in-house service.',
            'Remove stale flags to avoid dead-code buildup.',
            'Force-update screens handle breaking backend changes for old app versions.',
          ],
          remember: 'Decouple deploy from release with flags.',
        },
      ],
    },
    {
      id: 'network-data',
      title: 'Testing network and data layers',
      short: 'Data layer',
      intro: 'How to test API clients, local databases and repositories without a flaky real backend.',
      questions: [
        {
          q: 'How do you unit test code that makes HTTP requests?',
          level: 'junior',
          a: 'Hide the HTTP client behind an interface or inject it, then in tests return canned responses from a fake or mock client instead of calling the network.',
          points: [
            'Test success, error status codes, timeouts and malformed bodies.',
            'Unit tests should never depend on the internet.',
          ],
          remember: 'Inject the client, fake the response.',
        },
        {
          q: 'What is a JSON fixture and why use one?',
          level: 'junior',
          a: 'A fixture is a saved sample API response stored as a file in the test folder; tests load it to check parsing against realistic data.',
          points: [
            'Capture fixtures from real responses, then strip personal data.',
            'Add fixtures for edge cases such as null fields and empty lists.',
          ],
          remember: 'Real payloads on disk make parsing tests honest.',
        },
        {
          q: 'How do you test an API client with a mock web server?',
          level: 'mid',
          a: 'Start a local server such as OkHttp `MockWebServer`, point the client at its URL, queue responses and then assert both the parsed result and the recorded request.',
          code: {
            lang: 'kotlin',
            code: "val server = MockWebServer()\nserver.enqueue(MockResponse().setResponseCode(200).setBody(fixture(\"user.json\")))\nserver.start()\nval api = createApi(baseUrl = server.url(\"/\"))\n\nval user = api.getUser(\"42\")\n\nassertEquals(\"Ada\", user.name)\nassertEquals(\"/users/42\", server.takeRequest().path)\nserver.shutdown()",
          },
          points: [
            'This tests real serialization, headers and HTTP handling.',
            'On iOS a custom `URLProtocol` gives the same effect; in Dart use `MockClient` from `package:http/testing.dart`.',
          ],
          remember: 'Real HTTP stack, fake server.',
        },
        {
          q: 'How do you test a local database layer?',
          level: 'mid',
          a: 'Run real queries against an in-memory database (Room `inMemoryDatabaseBuilder`, an in-memory SQLDelight driver, Drift `NativeDatabase.memory()` or a SwiftData in-memory container) so each test starts clean and fast.',
          code: {
            lang: 'dart',
            code: "late AppDatabase db;\n\nsetUp(() => db = AppDatabase(NativeDatabase.memory()));\ntearDown(() => db.close());\n\ntest('inserts and reads a todo', () async {\n  await db.into(db.todos).insert(TodosCompanion.insert(title: 'Buy milk'));\n  final all = await db.select(db.todos).get();\n  expect(all.single.title, 'Buy milk');\n});",
          },
          points: [
            'Do not mock the database itself; test the real SQL.',
            'Test migrations separately from older schema versions.',
          ],
          remember: 'Real queries, throwaway database.',
        },
        {
          q: 'How do you test database migrations?',
          level: 'senior',
          a: 'Create a database at the old schema version, insert data, run the migration and check both the new schema and that the data survived; Room `MigrationTestHelper` and Drift schema tests automate this.',
          points: [
            'Export and commit schema files for every version.',
            'Test every path users can take, such as version 3 straight to 7.',
            'A broken migration can crash the app on launch for every upgrading user.',
          ],
          remember: 'Old schema in, real data out the other side.',
        },
        {
          q: 'What is contract testing and when is it worth it for a mobile app?',
          level: 'senior',
          a: 'Contract testing checks that the client and the API agree on request and response shapes, using a shared spec such as OpenAPI or consumer-driven tools like Pact, so breaking backend changes fail in CI instead of in production.',
          points: [
            'Most valuable when separate teams own the app and the backend.',
            'Old app versions stay installed for months, so the API must keep old contracts working.',
            'Generated clients from an OpenAPI spec reduce drift.',
          ],
          remember: 'Shipped app versions live forever; the contract must too.',
        },
      ],
    },
  ],
};

export default topic;
