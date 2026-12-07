import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'kmp',
  title: 'Kotlin Multiplatform',
  tone: 'mp',
  lede: 'Sharing Kotlin code across Android, iOS, desktop and web: source sets, expect/actual, shared libraries, Compose Multiplatform, iOS interop, testing, builds and adoption strategy.',
  sections: [
    {
      id: 'overview',
      title: 'What KMP is',
      short: 'Overview',
      intro: 'How KMP compares with other cross-platform approaches.',
      questions: [
        {
          q: 'What is Kotlin Multiplatform?',
          level: 'junior',
          a: 'A Kotlin technology for sharing code, such as business logic, networking and data, across platforms while still compiling to native binaries for each. You choose how much to share, from one module to the entire UI.',
          points: [
            'Compiles to JVM bytecode for Android, native binaries for iOS via Kotlin/Native, and JS or Wasm for web.',
            'Stable since Kotlin 1.9.20 and backed by Google for Android.',
          ],
          remember: 'Share what makes sense, stay native where it matters.',
        },
        {
          q: 'How does KMP differ from Flutter and React Native?',
          level: 'junior',
          a: 'Flutter and React Native share the UI by default and run their own engine or JS runtime. KMP shares logic by default and lets each platform keep native UI, with Compose Multiplatform as an optional shared UI.',
          points: [
            'KMP has no bridge: Kotlin calls platform APIs directly.',
            'Existing native apps can adopt KMP one module at a time.',
            'Flutter offers more mature all-in-one UI tooling.',
          ],
          remember: 'Flutter shares pixels; KMP shares logic first.',
        },
        {
          q: 'What can and cannot typically be shared in a KMP app?',
          level: 'junior',
          a: 'Commonly shared: models, networking, persistence, validation, ViewModels and analytics logic. Platform-specific code stays native, such as some UI, sensors, payments or deep OS integrations, or it is wrapped behind interfaces.',
          remember: 'Share the brain; keep the platform hands.',
        },
        {
          q: 'What are the main costs or risks of adopting KMP?',
          level: 'mid',
          a: 'iOS developers must work with Kotlin and Gradle, Kotlin/Native builds are slower, and the Swift API generated from Kotlin can be awkward. Debugging across the boundary also needs extra tooling.',
          points: [
            'Mitigate with SKIE or Swift Export for better Swift APIs.',
            'Build caching and remote caches cut compile times.',
            'Team buy-in matters more than technology.',
          ],
          remember: 'The hardest part of KMP is the iOS team experience.',
        },
        {
          q: 'Which targets does KMP support and at what stability?',
          level: 'mid',
          a: 'Android, iOS, JVM desktop and server are stable. Web via Kotlin/Wasm and Kotlin/JS is supported, with Wasm in beta; macOS, Linux, Windows and watchOS/tvOS are supported through Kotlin/Native with varying library coverage.',
          points: [
            'Check library support per target before choosing.',
            'Compose Multiplatform for web is beta.',
          ],
          remember: 'Mobile and JVM are solid; check the rest per library.',
        },
        {
          q: 'How would you justify KMP to a stakeholder compared with two native codebases?',
          level: 'senior',
          a: 'One implementation of business rules means fewer behavior differences, less duplicated testing and faster feature parity, while UI and platform quality stay native. Present it as an incremental, reversible investment starting with one module.',
          points: [
            'Measure: bug parity, time to ship features on both platforms.',
            'Shared code is plain Kotlin, so the Android team keeps it even if iOS opts out.',
          ],
          remember: 'Same rules once, native feel twice, reversible start.',
        },
      ],
    },
    {
      id: 'source-sets',
      title: 'Source sets, targets & expect/actual',
      short: 'Source sets',
      questions: [
        {
          q: 'What is a source set?',
          level: 'junior',
          a: 'A group of source files with its own dependencies, such as `commonMain`, `androidMain` or `iosMain`. Code in `commonMain` compiles for every target; platform source sets add platform-specific code.',
          points: [
            'Test source sets mirror them: `commonTest`, `iosTest`.',
            '`commonMain` can only use multiplatform libraries.',
          ],
          remember: 'commonMain for everyone, platformMain for one.',
        },
        {
          q: 'What do `expect` and `actual` do?',
          level: 'junior',
          a: '`expect` declares an API in common code, and each platform provides an `actual` implementation. The compiler checks every target has a matching actual.',
          code: {
            lang: 'kotlin',
            code: '// commonMain\nexpect fun platformName(): String\n\n// iosMain\nactual fun platformName(): String =\n    UIDevice.currentDevice.systemName()',
          },
          remember: 'expect promises, actual delivers.',
        },
        {
          q: 'When should you prefer interfaces over expect/actual?',
          level: 'mid',
          a: 'For most dependencies, define an interface in common code and inject platform implementations, for example through Koin. Use expect/actual for small functions, factories or type aliases that need no state.',
          points: [
            'Interfaces are easier to fake in tests.',
            'Expect/actual classes are still beta; functions and properties are stable.',
            'Interfaces can be implemented in Swift.',
          ],
          remember: 'Interfaces for services, expect/actual for small glue.',
        },
        {
          q: 'What is the default hierarchy template?',
          level: 'mid',
          a: 'Since Kotlin 1.9.20, the Gradle plugin creates intermediate source sets automatically, such as `iosMain`, `appleMain` and `nativeMain`, based on declared targets. You no longer wire `dependsOn` manually.',
          points: [
            '`iosMain` is shared by `iosArm64` and `iosSimulatorArm64`.',
            'Custom hierarchies are possible but rarely needed.',
          ],
          remember: 'Declare targets; the hierarchy follows.',
        },
        {
          q: 'How do you declare targets in a shared module?',
          level: 'mid',
          a: 'In the `kotlin { }` block of `build.gradle.kts`, declare targets like `androidTarget()` or the newer `androidLibrary { }`, `iosArm64()`, `iosSimulatorArm64()` and `jvm()`, then add dependencies per source set.',
          code: {
            lang: 'kotlin',
            code: 'kotlin {\n    androidTarget()\n    iosArm64()\n    iosSimulatorArm64()\n    sourceSets {\n        commonMain.dependencies {\n            implementation(libs.kotlinx.coroutines.core)\n        }\n    }\n}',
          },
          remember: 'Targets decide outputs; source sets decide code.',
        },
        {
          q: 'What limitations does common code have?',
          level: 'senior',
          a: 'It cannot use JVM-only APIs like `java.io.File`, `java.time` or reflection-heavy libraries. Use multiplatform alternatives such as kotlinx-io, kotlinx-datetime and compiler-plugin-based serialization.',
          points: [
            '`synchronized` and some concurrency primitives need atomicfu or platform code.',
            'Platform-specific behavior differences, such as string formatting, need tests on each target.',
          ],
          remember: 'No java.* in commonMain.',
        },
      ],
    },
    {
      id: 'project-structure',
      title: 'Project structure & Gradle',
      short: 'Structure',
      questions: [
        {
          q: 'What does a typical KMP project look like?',
          level: 'junior',
          a: 'A `shared` module with common and platform source sets, an Android app module, and an Xcode project in `iosApp` that consumes the shared framework. Compose Multiplatform projects often use a `composeApp` module.',
          points: [
            'The KMP wizard on kmp.jetbrains.com generates this layout.',
            'Larger projects split shared code into feature modules.',
          ],
          remember: 'shared, androidApp, iosApp: the classic trio.',
        },
        {
          q: 'How does the iOS app consume the shared code?',
          level: 'junior',
          a: 'The shared module compiles to an Apple framework that Xcode links, either through a Gradle build phase script (direct integration), CocoaPods, or an XCFramework distributed with Swift Package Manager.',
          points: [
            'Direct integration runs `embedAndSignAppleFrameworkForXcode`.',
            'CocoaPods is in maintenance mode upstream; SPM is the direction.',
          ],
          remember: 'Kotlin becomes a framework; Xcode links it.',
        },
        {
          q: 'Why use a single umbrella framework for iOS?',
          level: 'mid',
          a: 'Each Kotlin/Native framework embeds its own runtime and copy of shared dependencies, so several frameworks waste size and make types incompatible across them. Export one umbrella module that depends on all feature modules.',
          points: [
            'Use `export(project(":feature"))` to expose selected modules in the API.',
            'Limit exports to keep the Swift API and binary small.',
          ],
          remember: 'One iOS framework, many Kotlin modules behind it.',
        },
        {
          q: 'What is the new Android KMP library plugin?',
          level: 'mid',
          a: '`com.android.kotlin.multiplatform.library` replaces `com.android.library` in KMP modules, configured with `androidLibrary { }` inside the `kotlin` block. It is simpler and faster, with a single variant by default.',
          points: [
            'No build types or flavors by default.',
            'Android Gradle Plugin 9 moves KMP projects toward it.',
          ],
          remember: 'KMP modules get their own Android plugin.',
        },
        {
          q: 'How do you keep Kotlin/Native build times manageable?',
          level: 'senior',
          a: 'Build only the needed architecture during development (for example simulator arm64), enable Gradle build and configuration caches, use debug frameworks locally, and keep the exported API small. Run full release and XCFramework builds only in CI.',
          points: [
            '`kotlin.native.cacheKind` and incremental native compilation help.',
            'Remote build caches share results across machines.',
            'Avoid unnecessary `export` of large dependencies.',
          ],
          remember: 'Build one arch locally, all of them in CI.',
        },
      ],
    },
    {
      id: 'libraries',
      title: 'Shared libraries',
      short: 'Libraries',
      intro: 'Ktor, SQLDelight or Room, kotlinx libraries and Koin.',
      questions: [
        {
          q: 'Which libraries form a typical KMP stack?',
          level: 'junior',
          a: 'Ktor for HTTP, kotlinx.serialization for JSON, kotlinx.coroutines for concurrency, kotlinx-datetime for dates, SQLDelight or Room for storage, DataStore for preferences and Koin for dependency injection.',
          remember: 'Ktor, serialization, coroutines, a database, Koin.',
        },
        {
          q: 'How does Ktor Client work across platforms?',
          level: 'junior',
          a: 'You write requests once in common code, and each platform plugs in an engine: OkHttp on Android and Darwin (NSURLSession) on iOS. Plugins add JSON, logging, auth and retries.',
          code: {
            lang: 'kotlin',
            code: 'val client = HttpClient {\n    install(ContentNegotiation) {\n        json(Json { ignoreUnknownKeys = true })\n    }\n}\n\nsuspend fun user(id: String): User = client.get("users/$id").body()',
          },
          remember: 'One client API, a native engine per platform.',
        },
        {
          q: 'Compare SQLDelight and Room for KMP.',
          level: 'mid',
          a: 'SQLDelight generates type-safe Kotlin from `.sq` SQL files and has supported KMP for years. Room supports KMP since 2.7, with the familiar entity and DAO model, which suits teams coming from Android.',
          points: [
            'SQLDelight is SQL-first; Room is annotation-first.',
            'Room KMP uses the bundled SQLite driver and KSP per target.',
            'Both expose queries as Flow.',
          ],
          remember: 'SQLDelight writes SQL first; Room brings Android habits.',
        },
        {
          q: 'How do you do dependency injection in KMP?',
          level: 'mid',
          a: 'Koin is the most common: define modules in common code and add platform modules for actual implementations. kotlin-inject and Metro offer compile-time alternatives, while Hilt is Android-only.',
          points: [
            'Start Koin from both the Android `Application` and the iOS app entry point.',
            'Expose a small helper so Swift can get dependencies without Koin APIs.',
          ],
          remember: 'Koin in commonMain, platform modules for actuals.',
        },
        {
          q: 'Why use kotlinx-datetime instead of platform date APIs?',
          level: 'mid',
          a: 'It gives one multiplatform API for instants, time zones and local dates, backed by each platform. Since Kotlin 2.1.20, `Instant` and `Clock` are moving into the standard library as `kotlin.time`.',
          points: [
            'Inject a `Clock` for testable time.',
            'Formatting for display is often best left to platform locale APIs.',
          ],
          remember: 'Common time logic, platform-specific formatting.',
        },
        {
          q: 'How do you share ViewModels across Android and iOS?',
          level: 'senior',
          a: 'Jetpack `ViewModel` and `viewModelScope` are multiplatform, so a ViewModel exposing `StateFlow` can live in common code. On iOS you must bind its lifetime to a SwiftUI view and observe the flow, often via SKIE or a wrapper.',
          points: [
            'Call `clear()` or use a ViewModelStore owner on iOS to cancel the scope.',
            'Keep ViewModels free of platform types.',
            'KMP-NativeCoroutines is another option to consume flows from Swift.',
          ],
          remember: 'Share the ViewModel; own its lifecycle on iOS.',
        },
      ],
    },
    {
      id: 'compose-multiplatform',
      title: 'Compose Multiplatform',
      short: 'Compose MP',
      questions: [
        {
          q: 'What is Compose Multiplatform?',
          level: 'junior',
          a: "JetBrains' port of Jetpack Compose to iOS, desktop and web, letting you share UI code in `commonMain`. It is stable for iOS since version 1.8.",
          points: [
            'Same APIs as Jetpack Compose: `@Composable`, Material 3, state.',
            'Renders with Skia on iOS, not UIKit widgets.',
          ],
          remember: 'Jetpack Compose, now on every screen.',
        },
        {
          q: 'How are resources like images and strings shared?',
          level: 'junior',
          a: 'Place them in `composeResources` and use the generated `Res` class, such as `stringResource(Res.string.title)` and `painterResource(Res.drawable.logo)`. It supports qualifiers like locale and dark theme.',
          remember: 'composeResources in, `Res` accessors out.',
        },
        {
          q: 'How do you embed native iOS views in Compose, and Compose in SwiftUI?',
          level: 'mid',
          a: 'Use `UIKitView` or `UIKitViewController` to host UIKit inside Compose. In the other direction, `ComposeUIViewController` returns a `UIViewController` that SwiftUI wraps with `UIViewControllerRepresentable`.',
          code: {
            lang: 'kotlin',
            code: '// iosMain\nfun MainViewController() = ComposeUIViewController {\n    App()\n}',
          },
          remember: 'UIKitView in, ComposeUIViewController out.',
        },
        {
          q: 'What are the trade-offs of shared UI on iOS?',
          level: 'mid',
          a: 'You gain one UI codebase and faster feature delivery, but the UI does not use native UIKit components, so platform look, accessibility and text behavior need attention. Some apps share UI for most screens and keep key screens in SwiftUI.',
          points: [
            'Compose MP supports iOS accessibility and native-like scrolling physics.',
            'Use platform-specific UI where users expect iOS conventions.',
          ],
          remember: 'Shared UI saves time; check it still feels like iOS.',
        },
        {
          q: 'How does navigation and lifecycle work in Compose Multiplatform?',
          level: 'mid',
          a: 'JetBrains publishes multiplatform builds of Navigation Compose, Lifecycle and ViewModel, so type-safe `NavHost` code works in common code. Navigation 3 also has multiplatform support.',
          points: [
            'iOS back gestures are supported by the navigation library.',
            'Deep links require platform entry handling.',
          ],
          remember: 'Same Jetpack navigation, multiplatform artifacts.',
        },
        {
          q: 'How do you approach performance and app size with Compose Multiplatform on iOS?',
          level: 'senior',
          a: 'Profile on real devices in release builds, keep the same stability and deferred-read practices as Android, and watch the binary size added by Skia and the Kotlin runtime. Shrink resources and avoid exporting unused APIs.',
          points: [
            'Use Instruments together with Kotlin/Native debug symbols.',
            'First frame time can be slower; measure startup.',
          ],
          remember: 'Profile release builds on real iPhones.',
        },
      ],
    },
    {
      id: 'ios-interop',
      title: 'iOS interop',
      short: 'iOS interop',
      intro: 'Kotlin/Native, Swift APIs, SKIE, Swift Export and memory.',
      questions: [
        {
          q: 'How does Kotlin code appear in Swift?',
          level: 'junior',
          a: 'Kotlin/Native exports an Objective-C header, so Swift sees Kotlin classes through Objective-C interop. Some Kotlin features translate poorly, such as sealed classes, default arguments and generics on interfaces.',
          points: [
            'Top-level functions appear as static members of a class named after the file, such as `PlatformKt`.',
            'Suspend functions become completion handlers or `async` functions.',
          ],
          remember: 'Swift sees Kotlin through an Objective-C lens.',
        },
        {
          q: 'How can Kotlin call iOS APIs?',
          level: 'junior',
          a: 'In `iosMain`, Kotlin/Native exposes Apple frameworks like Foundation and UIKit directly through platform libraries. Other Objective-C or C libraries are made available with cinterop definitions.',
          code: {
            lang: 'kotlin',
            code: 'import platform.Foundation.NSUUID\n\nactual fun randomId(): String = NSUUID().UUIDString()',
          },
          remember: 'iosMain can import platform.* directly.',
        },
        {
          q: 'What is SKIE?',
          level: 'mid',
          a: 'A compiler plugin by Touchlab that improves the generated Swift API: sealed classes become Swift enums, suspend functions become `async`, and `Flow` becomes `AsyncSequence`. It requires no changes to the Kotlin source.',
          points: [
            'Supports default arguments and exhaustive switching.',
            'Pin SKIE to compatible Kotlin versions when upgrading.',
          ],
          remember: 'SKIE makes Kotlin feel like Swift.',
        },
        {
          q: 'What is Swift Export?',
          level: 'mid',
          a: 'An official JetBrains feature that generates Swift APIs directly from Kotlin instead of through Objective-C headers. It is experimental and expanding; it already maps packages, nullability and more types naturally.',
          points: [
            'Aims to replace the Objective-C layer long term.',
            'Coroutines and Flow support are still in progress.',
          ],
          remember: 'Swift Export: Kotlin to Swift without Objective-C.',
        },
        {
          q: 'How does the Kotlin/Native memory model work today?',
          level: 'mid',
          a: 'Since Kotlin 1.7.20 the new memory manager uses a tracing garbage collector, and objects can be shared freely between threads. The old freezing rules are gone.',
          points: [
            'Kotlin objects referenced from Swift are retained via ARC and collected by the Kotlin GC.',
            'Thread safety is still your job: use coroutines, Mutex or atomics.',
          ],
          remember: 'No more freezing; just normal concurrency rules.',
        },
        {
          q: 'What causes memory leaks or retain cycles across Kotlin and Swift?',
          level: 'senior',
          a: 'Cycles that span Swift ARC objects and Kotlin GC objects, such as a Swift closure capturing self passed into a long-lived Kotlin object, may not be collected. Break them with `weak` captures and cancel Kotlin scopes when views disappear.',
          points: [
            'Unclosed Flow collections keep objects alive.',
            'Use Xcode memory graph and Kotlin/Native GC logs to investigate.',
          ],
          remember: 'Cancel the scope and capture weak.',
        },
        {
          q: 'How do you expose suspend functions and flows to Swift safely?',
          level: 'senior',
          a: 'Suspend functions export as `async` functions that throw only declared exceptions, so annotate them with `@Throws`. For flows, use SKIE or KMP-NativeCoroutines to get cancellable `AsyncSequence`s instead of custom callback wrappers.',
          points: [
            'An undeclared Kotlin exception crashes the iOS app.',
            'Suspend calls from Swift must start on the main thread by default.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Throws(IOException::class, CancellationException::class)\nsuspend fun loadProfile(): Profile = api.profile()',
          },
          remember: 'Declare @Throws or crash on iOS.',
        },
      ],
    },
    {
      id: 'testing-ci',
      title: 'Testing, CI & publishing',
      short: 'Testing & CI',
      questions: [
        {
          q: 'How do you write tests for shared code?',
          level: 'junior',
          a: 'Write tests in `commonTest` using `kotlin.test` annotations and assertions. They run on every target, such as the JVM, the iOS simulator and others.',
          code: {
            lang: 'kotlin',
            code: 'class PriceTest {\n    @Test\n    fun appliesDiscount() {\n        assertEquals(90, applyDiscount(100, percent = 10))\n    }\n}',
          },
          remember: 'Write once in commonTest, run on every target.',
        },
        {
          q: 'Which Gradle tasks run KMP tests?',
          level: 'junior',
          a: '`allTests` runs tests for all targets, while target tasks like `jvmTest`, `testDebugUnitTest` or `iosSimulatorArm64Test` run one platform. iOS tests need macOS.',
          remember: 'allTests for all, target tasks for one.',
        },
        {
          q: 'Which libraries help test shared code?',
          level: 'mid',
          a: 'kotlinx-coroutines-test for `runTest`, Turbine for flows, and multiplatform assertion libraries like Kotest assertions. Mocking libraries like MockK are JVM-only, so use fakes in common tests.',
          points: [
            'Mokkery is a multiplatform mocking option.',
            'Fakes behind interfaces work on every target.',
          ],
          remember: 'In commonTest, fakes beat mocks.',
        },
        {
          q: 'Why should you run tests on iOS and not only the JVM?',
          level: 'mid',
          a: 'Kotlin/Native behaves differently in places: string formatting, regex, number handling, concurrency and actual implementations. Bugs in `iosMain` only appear on native targets.',
          remember: 'Green on JVM does not mean green on iOS.',
        },
        {
          q: 'How do you set up CI for a KMP project?',
          level: 'mid',
          a: 'Run Android and JVM jobs on Linux, and iOS framework builds and tests on macOS runners. Cache Gradle and Kotlin/Native dependencies (`~/.konan`) and build the Xcode app to catch integration issues.',
          points: [
            'macOS runners are slower and pricier; keep those jobs lean.',
            'Use `xcodebuild` to validate the iOS app end to end.',
          ],
          remember: 'Linux for Android, macOS for iOS, cache everything.',
        },
        {
          q: 'How would you distribute shared code to a separate iOS team?',
          level: 'senior',
          a: 'Build a versioned XCFramework in CI and publish it as a Swift package (binary target) so the iOS repo consumes it like any dependency. Android consumes the same version from a Maven repository.',
          points: [
            'Tools like KMMBridge automate XCFramework publishing.',
            'Semantic versioning and changelogs reduce friction.',
            'Local development can switch to a source build for faster iteration.',
          ],
          remember: 'Ship the XCFramework as a Swift package.',
        },
      ],
    },
    {
      id: 'adoption',
      title: 'Adoption strategy & scenarios',
      short: 'Adoption',
      intro: 'Scenario questions about introducing KMP in real teams.',
      questions: [
        {
          q: 'What is a good first module to share?',
          level: 'junior',
          a: 'Something with clear logic and few platform dependencies, such as API models and networking, validation rules or analytics events. It delivers value quickly with low risk.',
          remember: 'Start with logic that is boring and duplicated.',
        },
        {
          q: 'An existing Android app wants to share code with its iOS app. How do you start?',
          level: 'mid',
          a: 'Extract a pure Kotlin module from the Android app, replace JVM-only dependencies with multiplatform ones, add iOS targets, and integrate the framework into one iOS feature. Expand once the build and workflow are proven.',
          points: [
            'Replace Retrofit with Ktor, Gson with kotlinx.serialization, java.time with kotlinx-datetime.',
            'Involve iOS developers from day one.',
          ],
          remember: 'Extract, make multiplatform, integrate one feature.',
        },
        {
          q: 'The iOS team resists KMP. How would you handle it?',
          level: 'mid',
          a: 'Listen to concrete concerns, such as build times, debugging and Swift API quality, and address them with tooling like SKIE and prebuilt XCFrameworks. Let iOS keep native UI and give them ownership in the shared code reviews.',
          points: [
            'Run a time-boxed pilot with clear success metrics.',
            'Avoid making iOS developers install the whole Android toolchain if they do not need it.',
          ],
          remember: 'Win the iOS team, not the argument.',
        },
        {
          q: 'Should you share UI with Compose Multiplatform or keep native UI?',
          level: 'mid',
          a: 'It depends on product goals: share UI when speed and consistency matter more than platform-specific look, such as internal or content apps. Keep native UI when iOS polish is a key differentiator; a hybrid per screen is also valid.',
          remember: 'Share logic always; share UI by choice.',
        },
        {
          q: 'How do you design a shared module API that is pleasant for Swift?',
          level: 'senior',
          a: 'Expose a small facade of plain classes, sealed results and suspend functions, avoid generics on interfaces and Kotlin-only features at the boundary, and keep internals `internal`. Review the generated header or Swift API as part of code review.',
          points: [
            'Use `@ObjCName` and `@HiddenFromObjC` to shape names and visibility.',
            'Prefer SKIE or Swift Export for enums and async.',
          ],
          remember: 'Design the Swift API on purpose, not by accident.',
        },
        {
          q: 'After a year, how would you evaluate whether KMP succeeded?',
          level: 'senior',
          a: 'Compare metrics to the baseline: feature lead time on both platforms, cross-platform bug parity, shared code percentage in key flows, build times and developer satisfaction on both teams. Decide where to expand or pull back based on data.',
          remember: 'Measure delivery, quality and team happiness.',
        },
      ],
    },
    {
      id: 'platform-services',
      title: 'Concurrency, errors & platform services',
      short: 'Platform',
      intro: 'How shared code handles threads, failures, storage and diagnostics on each platform.',
      questions: [
        {
          q: 'Which coroutine dispatchers can you use in common code?',
          level: 'mid',
          a: '`Dispatchers.Default` and `Dispatchers.Main` work in common code, and `Dispatchers.IO` is available on Kotlin/Native as well as the JVM. On iOS, `Main` is the main dispatch queue, so UI-facing state should be collected there.',
          points: [
            'On native, `Dispatchers.IO` needs the `kotlinx.coroutines.IO` import because it is an extension.',
            'Inject dispatchers instead of hard-coding them so tests can swap in a `TestDispatcher`.',
            'Unit tests that touch `Main` need `Dispatchers.setMain`.',
          ],
          code: {
            lang: 'kotlin',
            code: 'class UserRepository(\n    private val api: UserApi,\n    private val io: CoroutineDispatcher = Dispatchers.IO,\n) {\n    suspend fun load(id: String) = withContext(io) { api.user(id) }\n}',
          },
          remember: 'Default, Main and IO are all common; inject them anyway.',
        },
        {
          q: 'What happens when a Kotlin exception reaches Swift, and how do you prevent crashes?',
          level: 'senior',
          a: 'An exception that is not declared with `@Throws` crashes the app when it crosses into Swift or Objective-C. Annotate exported functions with `@Throws`, or better, return a sealed result type so Swift handles failures as values.',
          points: [
            'Suspend functions are exported with `CancellationException` handling; add `@Throws(Exception::class)` for other errors.',
            'Swift sees declared throws as `throws` functions or an `NSError` completion argument.',
            'A sealed `Result`-style type with SKIE becomes an exhaustive Swift enum.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Throws(IOException::class, CancellationException::class)\nsuspend fun refresh(): Feed = api.feed()',
          },
          remember: 'Undeclared exceptions crash at the Swift border.',
        },
        {
          q: 'How do you get readable crash reports from Kotlin code running on iOS?',
          level: 'senior',
          a: 'Kotlin/Native crashes need the framework dSYM uploaded and a bridge that records Kotlin stack traces as non-fatal or fatal reports. Libraries such as CrashKiOS work with Crashlytics or Bugsnag and pair with a multiplatform logger like Kermit.',
          points: [
            'Upload the shared framework dSYM in the same build step as the app dSYM.',
            'Set an unhandled-exception hook early in app launch.',
            'Log breadcrumbs from common code so both platforms tell the same story.',
          ],
          remember: 'No dSYM, no readable Kotlin stack.',
        },
        {
          q: 'How do you share key-value settings and preferences?',
          level: 'mid',
          a: 'Use a multiplatform wrapper over `SharedPreferences` and `NSUserDefaults`, such as Multiplatform Settings, or Jetpack DataStore, which now supports KMP. Expose it through a small interface in common code.',
          points: [
            'DataStore gives a `Flow` of values and safe async writes.',
            'Do not store tokens or secrets in plain preferences.',
          ],
          remember: 'One interface, platform storage underneath.',
        },
        {
          q: 'How would you store secrets such as auth tokens securely in shared code?',
          level: 'senior',
          a: 'Define a `SecureStore` interface in common code and implement it with Android Keystore-backed storage and the iOS Keychain. The shared logic only depends on the interface, while each platform keeps its native security guarantees.',
          points: [
            'Use `expect`/`actual` or DI to supply the platform implementation.',
            'Choose a Keychain accessibility level such as after-first-unlock for background refresh.',
            'Never log or serialize the raw token in common code.',
          ],
          code: {
            lang: 'kotlin',
            code: 'interface SecureStore {\n    suspend fun put(key: String, value: String)\n    suspend fun get(key: String): String?\n    suspend fun remove(key: String)\n}',
          },
          remember: 'Share the contract, keep the vault native.',
        },
        {
          q: 'How do you share data models and JSON parsing across platforms?',
          level: 'junior',
          a: 'Annotate data classes with `@Serializable` from kotlinx.serialization, which generates serializers at compile time without reflection, so it works on every target. Ktor uses it through the content negotiation plugin.',
          points: [
            'Configure `Json { ignoreUnknownKeys = true }` so new server fields do not break old apps.',
            'Keep network DTOs separate from domain models when the API is unstable.',
          ],
          remember: '`@Serializable` once, parse everywhere.',
        },
      ],
    },
  ],
};

export default topic;
