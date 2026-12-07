import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'performance',
  title: 'Performance & security',
  icon: 'pi pi-shield',
  lede: 'How to make mobile apps fast, light and safe: rendering, startup, memory, lists, battery, app size and profiling, plus mobile security, privacy and accessibility across Flutter, Android and iOS.',
  sections: [
    {
      id: 'rendering',
      title: 'Rendering & jank',
      short: 'Rendering',
      intro: 'Smooth UI is the performance users notice first.',
      questions: [
        {
          q: 'What is jank and what is the frame budget?',
          level: 'junior',
          a: 'Jank is visible stutter when a frame misses its deadline. At 60 Hz each frame has about 16.7 ms; at 120 Hz only about 8.3 ms for both building and rasterizing.',
          points: [
            'Any heavy work on the UI thread (parsing, sorting, image decoding) steals that budget.',
            'High refresh rate screens make the budget twice as tight.',
          ],
          remember: '16 ms at 60 Hz, 8 ms at 120 Hz.',
        },
        {
          q: 'How do you avoid unnecessary rebuilds in Flutter?',
          level: 'junior',
          a: 'Use `const` constructors, split large widgets into smaller ones, and listen to state as narrowly as possible (for example `select` in Riverpod or Provider, or `BlocSelector`).',
          points: [
            'Do not create controllers, futures or heavy objects inside `build`.',
            'Rebuilding widgets is cheap; rebuilding huge subtrees on every tick is not.',
          ],
          remember: 'const, small widgets, narrow listeners.',
        },
        {
          q: 'What causes unnecessary recomposition in Jetpack Compose and how do you fix it?',
          level: 'mid',
          a: 'Reading fast-changing state too high in the tree, unstable parameters (such as plain `List` or mutable classes) and new lambdas or objects on each pass. Fix it by reading state late, using stable or immutable types, and `remember` or `derivedStateOf`.',
          code: {
            lang: 'kotlin',
            code: '// Read scroll state lazily in a lambda, not during composition\nval showFab by remember {\n    derivedStateOf { listState.firstVisibleItemIndex > 0 }\n}\nBox(Modifier.offset { IntOffset(0, scroll.value) })',
          },
          points: [
            'Strong skipping mode (default in recent Compose compilers) skips more, but stability still matters.',
            'Use Layout Inspector recomposition counts to find hot spots.',
          ],
          remember: 'Read state late, keep params stable.',
        },
        {
          q: 'How do you keep SwiftUI view updates efficient?',
          level: 'mid',
          a: 'Use the `@Observable` macro so views only update when properties they read change, keep views small, give `ForEach` stable identity, and avoid heavy work in `body`.',
          points: [
            '`ObservableObject` with `@Published` invalidates every observer on any change.',
            'Changing a view identity (for example with `.id()`) destroys and recreates state.',
            'Use the SwiftUI instrument in Instruments to see update counts.',
          ],
          remember: 'Observe narrowly, keep identity stable, keep body cheap.',
        },
        {
          q: 'How do you move heavy work off the UI thread?',
          level: 'mid',
          a: 'Use isolates in Flutter (`Isolate.run` or `compute`), coroutines on `Dispatchers.Default` or `IO` in Kotlin, and Swift concurrency with non-main-actor tasks in iOS.',
          code: {
            lang: 'dart',
            code: 'final items = await Isolate.run(() {\n  final list = jsonDecode(rawJson) as List;\n  return list.map((e) => Item.fromJson(e)).toList();\n});',
          },
          points: [
            'Dart `async` alone does not move CPU work off the UI isolate.',
            'Copying large data between isolates has a cost too.',
          ],
          remember: 'async waits; isolates and dispatchers compute.',
        },
        {
          q: 'How would you diagnose jank that only happens on low-end Android devices?',
          level: 'senior',
          a: 'Reproduce on a real low-end device in profile or release mode, capture a trace (Flutter DevTools timeline, Perfetto or Android Studio System Trace), find whether the UI or raster thread is over budget, then fix the specific cause such as shader compilation, overdraw, large images or main-thread I/O.',
          points: [
            'Never judge performance in debug mode.',
            'Flutter Impeller removes most runtime shader compilation jank.',
            'Track frame metrics in production with Firebase Performance or JankStats.',
          ],
          remember: 'Real device, profile build, trace, then fix.',
        },
      ],
    },
    {
      id: 'startup',
      title: 'Startup time',
      short: 'Startup',
      questions: [
        {
          q: 'What is the difference between cold, warm and hot start?',
          level: 'junior',
          a: 'A cold start creates the process from scratch, a warm start reuses the process but recreates the activity or scene, and a hot start just brings an existing screen to the foreground.',
          points: [
            'Cold start is the slowest and the one to optimize first.',
            'Android vitals flags cold starts over 5 seconds as excessive.',
          ],
          remember: 'Cold builds everything, hot just resumes.',
        },
        {
          q: 'What slows down app startup?',
          level: 'junior',
          a: 'Doing too much before the first frame: initializing many SDKs, synchronous disk or network calls, large dependency graphs and heavy layouts.',
          remember: 'Everything before the first frame is a cost.',
        },
        {
          q: 'How do you defer initialization?',
          level: 'mid',
          a: 'Initialize only what the first screen needs, and lazily create or background-load the rest (analytics, ads, remote config) after the first frame.',
          points: [
            'Android: lazy DI, App Startup library, avoid heavy `Application.onCreate`.',
            'Flutter: keep `main()` small; await only essentials before `runApp`.',
            'iOS: minimize work in `application(_:didFinishLaunchingWithOptions:)` and avoid static initializers.',
          ],
          remember: 'First frame first, everything else later.',
        },
        {
          q: 'What are Baseline Profiles on Android?',
          level: 'mid',
          a: 'A list of classes and methods used at startup and in key journeys, shipped with the app so ART compiles them ahead of time, often improving startup and scrolling by around 20 to 30 percent.',
          points: [
            'Generate them with Macrobenchmark and the Baseline Profile Gradle plugin.',
            'Startup Profiles also help R8 lay out DEX files for faster loading.',
          ],
          remember: 'Baseline Profiles precompile the hot path.',
        },
        {
          q: 'How do you measure startup time reliably?',
          level: 'mid',
          a: 'Use Macrobenchmark (`StartupTimingMetric`) on Android, the App Launch template and XCTest `XCTApplicationLaunchMetric` on iOS, and `flutter run --trace-startup --profile` in Flutter, always on release-like builds.',
          points: [
            'Measure time to initial display and time to full display (`reportFullyDrawn`).',
            'Track production values in Android vitals and Xcode Organizer.',
          ],
          remember: 'Benchmark release builds, then watch field data.',
        },
        {
          q: 'How would you cut cold start time in half for a large app?',
          level: 'senior',
          a: 'Profile startup to list every task before the first frame, remove or defer non-critical SDKs, make DI lazy, avoid main-thread I/O, add Baseline Profiles, use a lightweight first screen, and add a CI benchmark so it does not regress.',
          points: [
            'On iOS, reduce dynamic frameworks and `+load` or static initializers to cut pre-main time.',
            'In Flutter, consider deferred loading and smaller initial routes.',
            'A splash screen hides time but does not reduce it.',
          ],
          remember: 'Measure, cut, defer, precompile, guard in CI.',
        },
      ],
    },
    {
      id: 'memory',
      title: 'Memory & leaks',
      short: 'Memory',
      questions: [
        {
          q: 'What is a memory leak in a mobile app?',
          level: 'junior',
          a: 'Memory that is no longer needed but is still referenced, so the garbage collector or ARC cannot free it, often a screen kept alive by a listener, callback or static field.',
          points: [
            'Leaks grow over time and lead to out-of-memory crashes.',
            'The OS kills memory-hungry background apps first.',
          ],
          remember: 'Unused but still referenced is a leak.',
        },
        {
          q: 'What are common leak sources on each platform?',
          level: 'junior',
          a: 'Flutter: undisposed controllers, stream subscriptions and timers. Android: holding an Activity or View in a static field, singleton or long-lived coroutine. iOS: retain cycles between closures, delegates and objects.',
          points: [
            'Always `dispose()` controllers and `cancel()` subscriptions in Flutter.',
            'Use `viewModelScope` and `lifecycleScope` on Android.',
            'Use `weak` delegates and `[weak self]` in escaping closures on iOS.',
          ],
          remember: 'Dispose, scope, and break cycles.',
        },
        {
          q: 'How do you break a retain cycle in Swift?',
          level: 'mid',
          a: 'Capture `self` weakly (or unowned when its lifetime is guaranteed) in escaping closures, and declare delegate properties as `weak`.',
          code: {
            lang: 'swift',
            code: 'final class ProfileViewModel {\n    var onUpdate: (() -> Void)?\n    func start(service: Service) {\n        service.observe { [weak self] user in\n            guard let self else { return }\n            self.name = user.name\n            self.onUpdate?()\n        }\n    }\n}',
          },
          remember: 'Escaping closure plus self means think weak.',
        },
        {
          q: 'How does LeakCanary work?',
          level: 'mid',
          a: 'In debug builds, it watches destroyed objects such as activities, fragments and view models, triggers garbage collection, and if they are still alive it dumps the heap and shows the reference chain causing the leak.',
          points: [
            'Add it as a `debugImplementation` dependency only.',
            'Flutter DevTools has a Memory view and leak_tracker; iOS has the Leaks instrument and the Xcode memory graph.',
          ],
          remember: 'LeakCanary shows who is holding the reference.',
        },
        {
          q: 'How do you investigate rising memory usage?',
          level: 'mid',
          a: 'Profile in a release-like build, take heap snapshots before and after repeating a flow, compare them to find objects that keep growing, and inspect what retains them.',
          points: [
            'Tools: Flutter DevTools Memory, Android Studio Memory Profiler, Instruments Allocations and Leaks.',
            'Images are often the largest consumer, not leaks.',
          ],
          remember: 'Repeat the flow, diff the heap.',
        },
        {
          q: 'How should an app respond to memory pressure?',
          level: 'senior',
          a: 'Release caches and non-essential resources when the OS signals pressure: `onTrimMemory` on Android, `didReceiveMemoryWarningNotification` on iOS, and `didHaveMemoryPressure` in Flutter via `WidgetsBindingObserver`.',
          points: [
            'Use bounded caches (LruCache, NSCache) that evict automatically.',
            'Persist important state so the app restores correctly after process death.',
          ],
          remember: 'When the OS asks, give memory back.',
        },
      ],
    },
    {
      id: 'lists-images',
      title: 'Lists & images',
      short: 'Lists',
      questions: [
        {
          q: 'Why use lazy lists?',
          level: 'junior',
          a: 'Lazy lists (`ListView.builder`, `LazyColumn`, SwiftUI `List` or `LazyVStack`) build only visible items, so memory and build time stay flat no matter how long the list is.',
          points: [
            'A plain `Column` or `ListView(children:)` with thousands of items builds them all.',
            'RecyclerView and UICollectionView recycle cells for the same reason.',
          ],
          remember: 'Build only what is on screen.',
        },
        {
          q: 'Why do list items need stable keys?',
          level: 'mid',
          a: 'Keys let the framework match items across updates, so inserts, deletes and reorders keep the right state and animate correctly instead of rebuilding everything.',
          code: {
            lang: 'kotlin',
            code: 'LazyColumn {\n    items(messages, key = { it.id }) { msg ->\n        MessageRow(msg)\n    }\n}',
          },
          points: [
            'Flutter uses `ValueKey(item.id)`; SwiftUI uses `Identifiable` ids in `ForEach`.',
            'Never use the index as a key when items can move.',
          ],
          remember: 'Key by id, never by index.',
        },
        {
          q: 'How do you load images efficiently?',
          level: 'mid',
          a: 'Use an image library with memory and disk caching (cached_network_image, Coil, Glide, Kingfisher or Nuke), request images at display size, and show placeholders while loading.',
          points: [
            'Serve modern formats such as WebP or AVIF from the server.',
            'Use a CDN that resizes images per device.',
          ],
          remember: 'Cache, resize, placeholder.',
        },
        {
          q: 'What is image downsampling and why does it matter?',
          level: 'mid',
          a: 'Decoding an image at the size it is displayed rather than its full resolution. A 4000 by 3000 photo takes about 48 MB decoded, even if shown as a thumbnail.',
          code: {
            lang: 'dart',
            code: 'Image.network(\n  url,\n  cacheWidth: (100 * MediaQuery.devicePixelRatioOf(context)).round(),\n)',
          },
          points: [
            'Coil and Glide downsample to the target view size automatically.',
            'On iOS use ImageIO thumbnail APIs or `UIImage.preparingThumbnail(of:)`.',
          ],
          remember: 'Decoded size is width x height x 4 bytes.',
        },
        {
          q: 'How would you implement infinite scrolling efficiently?',
          level: 'senior',
          a: 'Load pages on demand when the user nears the end, keep a bounded window in memory, use cursor-based pagination, and handle loading, error and retry states per page.',
          points: [
            'Android Paging 3, the infinite_scroll_pagination package, or a custom `onAppear` trigger in SwiftUI.',
            'Back pages with a local database for offline and fast restore.',
            'Debounce triggers so you do not request the same page twice.',
          ],
          remember: 'Page by cursor, prefetch near the end, cap memory.',
        },
      ],
    },
    {
      id: 'battery-network',
      title: 'Battery, network & app size',
      short: 'Efficiency',
      questions: [
        {
          q: 'What drains battery in mobile apps?',
          level: 'junior',
          a: 'Keeping the radio, GPS, CPU or screen awake: frequent network polling, continuous location, wake locks, background work and constant animations.',
          remember: 'Radio, GPS and CPU awake means battery gone.',
        },
        {
          q: 'How do you schedule background work efficiently?',
          level: 'mid',
          a: 'Use OS schedulers that batch work and respect constraints: WorkManager on Android, `BGTaskScheduler` on iOS, and plugins like workmanager in Flutter, with conditions such as Wi-Fi or charging.',
          points: [
            'Prefer push notifications over polling.',
            'iOS decides when background tasks run; never rely on exact timing.',
          ],
          remember: 'Let the OS batch it.',
        },
        {
          q: 'How do you make network usage efficient?',
          level: 'mid',
          a: 'Batch and compress requests, cache responses with HTTP caching headers or a local database, paginate, and avoid repeated fetches by deduplicating in-flight requests.',
          points: [
            'Use HTTP/2 or HTTP/3 connection reuse.',
            'Respect metered connections and Low Data Mode.',
            'Retry with exponential backoff and jitter.',
          ],
          remember: 'Fewer, smaller, cached requests.',
        },
        {
          q: 'How do you reduce app size?',
          level: 'mid',
          a: 'Ship App Bundles or rely on App Thinning so each device gets only its ABI, density and language resources, enable R8 shrinking, remove unused dependencies and assets, and compress images.',
          code: {
            lang: 'plain',
            code: 'android {\n  buildTypes {\n    release {\n      isMinifyEnabled = true\n      isShrinkResources = true\n      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")\n    }\n  }\n}',
          },
          points: [
            'Flutter: `flutter build appbundle` and `--split-debug-info`; analyze with `--analyze-size`.',
            'Dart tree shaking removes unused code and icon glyphs automatically in release.',
          ],
          remember: 'Bundle, shrink, split, and delete unused stuff.',
        },
        {
          q: 'What does R8 do?',
          level: 'mid',
          a: 'R8 shrinks, optimizes and obfuscates Android code in release builds: it removes unused classes and methods, inlines code and renames symbols.',
          points: [
            'Reflection-based code needs keep rules or it breaks at runtime.',
            'Upload the `mapping.txt` file to deobfuscate crash stack traces.',
          ],
          remember: 'R8: shrink, optimize, rename; keep rules for reflection.',
        },
        {
          q: 'How would you investigate a sudden jump in app size?',
          level: 'senior',
          a: 'Compare the new build with the previous one using size analysis tools (APK Analyzer, `flutter build --analyze-size` with DevTools App Size, Xcode App Thinning Size Report), find the new large dependency or asset, and add a size check to CI.',
          points: [
            'Common causes: a new SDK with native libraries, uncompressed images, or bundled fonts.',
            'Use deferred components or on-demand resources for rarely used features.',
          ],
          remember: 'Diff the builds, find the culprit, guard in CI.',
        },
      ],
    },
    {
      id: 'profiling',
      title: 'Profiling tools',
      short: 'Profiling',
      questions: [
        {
          q: 'Why should you profile in profile or release mode?',
          level: 'junior',
          a: 'Debug builds add assertions, JIT compilation (in Flutter) and debugging overhead, so they are much slower and give misleading results.',
          points: [
            'Flutter: `flutter run --profile`.',
            'Android: use a `profileable` release-like build.',
            'iOS: profile with the Release configuration from Xcode (Product > Profile).',
          ],
          remember: 'Never measure performance in debug.',
        },
        {
          q: 'What does Flutter DevTools offer for performance?',
          level: 'junior',
          a: 'A Performance view with frame charts for UI and raster threads, a CPU profiler, a Memory view, a Network view, app size analysis and widget rebuild tracking.',
          remember: 'DevTools: frames, CPU, memory, network, size.',
        },
        {
          q: 'What tools does Android Studio provide for profiling?',
          level: 'mid',
          a: 'The Android Studio Profiler for CPU, memory and power with heap dumps and system traces, Layout Inspector with recomposition counts, and Perfetto for deep system tracing; Macrobenchmark measures startup and jank in CI.',
          remember: 'Profiler, Layout Inspector, Perfetto, Macrobenchmark.',
        },
        {
          q: 'What Instruments templates do iOS developers use most?',
          level: 'mid',
          a: 'Time Profiler for CPU, Allocations and Leaks for memory, Animation Hitches for jank, App Launch for startup, Network, Energy Log, and the SwiftUI instrument for view updates.',
          points: ['MetricKit and Xcode Organizer report field performance from real users.'],
          remember: 'Time Profiler for CPU, Allocations for memory, Hitches for jank.',
        },
        {
          q: 'How do you add custom trace markers to understand a slow flow?',
          level: 'mid',
          a: 'Wrap code sections with tracing APIs so they show as named spans in the profiler: `Timeline.startSync` in Dart, `trace("name") { }` in AndroidX Tracing, and `os_signpost` or `OSSignposter` in Swift.',
          code: {
            lang: 'swift',
            code: 'let signposter = OSSignposter(subsystem: "com.example.app", category: "Feed")\n\nfunc loadFeed() async {\n    let state = signposter.beginInterval("loadFeed")\n    defer { signposter.endInterval("loadFeed", state) }\n    await repository.refresh()\n}',
          },
          remember: 'Name your spans so traces tell a story.',
        },
        {
          q: 'How do you monitor performance in production?',
          level: 'senior',
          a: 'Collect field metrics such as startup time, frozen frames, network latency and crashes with Firebase Performance, Sentry or Datadog, plus Android vitals and MetricKit, and set alerts on regressions per release.',
          points: [
            'Lab benchmarks catch regressions early; field data shows real user devices.',
            'Segment by device class and OS version.',
          ],
          remember: 'Lab for regressions, field for reality.',
        },
      ],
    },
    {
      id: 'security',
      title: 'Mobile security',
      short: 'Security',
      intro: 'Assume the attacker has your app binary and a rooted device.',
      questions: [
        {
          q: 'What are OWASP MASVS and the Mobile Top 10?',
          level: 'junior',
          a: 'MASVS is the OWASP Mobile Application Security Verification Standard, a checklist of security requirements (storage, crypto, auth, network, platform, code, resilience, privacy); the Mobile Top 10 lists the most common mobile risks such as improper credential usage and insecure data storage.',
          points: [
            'MASTG is the companion testing guide.',
            'Useful as a shared vocabulary for security reviews.',
          ],
          remember: 'MASVS says what to verify, Top 10 says what goes wrong.',
        },
        {
          q: 'Where should you store tokens and other secrets on device?',
          level: 'junior',
          a: 'In the platform secure storage: Keychain on iOS and Keystore-backed encryption on Android. In Flutter, flutter_secure_storage wraps both. Never put them in SharedPreferences, UserDefaults or plain files.',
          points: [
            'Jetpack Security (EncryptedSharedPreferences) is deprecated; use Keystore keys with Tink or DataStore encryption instead.',
            'Choose Keychain accessibility such as `afterFirstUnlockThisDeviceOnly` deliberately.',
          ],
          remember: 'Secrets go in Keychain or Keystore, nowhere else.',
        },
        {
          q: 'Can you safely hide an API key inside a mobile app?',
          level: 'mid',
          a: 'No. Anything in the binary can be extracted, so treat embedded keys as public. Keep real secrets on a backend that proxies calls, and restrict client keys by app signature, bundle ID and quota.',
          points: [
            '`--dart-define`, BuildConfig fields and obfuscation only slow attackers down.',
            'Use Play Integrity and App Attest to prove requests come from your genuine app.',
          ],
          remember: 'If it ships in the app, it is public.',
        },
        {
          q: 'What is certificate pinning and what are its risks?',
          level: 'mid',
          a: 'Pinning makes the app trust only specific certificates or public keys for your server, blocking man-in-the-middle attacks even with a malicious trusted CA. The risk is bricking network access when certificates rotate.',
          code: {
            lang: 'plain',
            code: '<!-- res/xml/network_security_config.xml -->\n<domain-config>\n  <domain includeSubdomains="true">api.example.com</domain>\n  <pin-set expiration="2027-06-01">\n    <pin digest="SHA-256">base64PrimaryKeyHash=</pin>\n    <pin digest="SHA-256">base64BackupKeyHash=</pin>\n  </pin-set>\n</domain-config>',
          },
          points: [
            'Pin public keys, include a backup pin, and plan rotation.',
            'iOS supports pinning via `NSPinnedDomains` in Info.plist; Flutter can use a custom `SecurityContext`.',
          ],
          remember: 'Pin keys, keep a backup, plan rotation.',
        },
        {
          q: 'How do you implement biometric authentication correctly?',
          level: 'mid',
          a: 'Use BiometricPrompt on Android, LocalAuthentication on iOS, or local_auth in Flutter, and ideally tie success to unlocking a Keystore or Keychain key rather than trusting a simple boolean.',
          code: {
            lang: 'swift',
            code: 'let context = LAContext()\nlet ok = try await context.evaluatePolicy(\n    .deviceOwnerAuthenticationWithBiometrics,\n    localizedReason: "Unlock your account"\n)\nif ok { try unlockSession() }',
          },
          points: [
            'A boolean result can be bypassed with hooking tools on rooted devices.',
            'iOS requires `NSFaceIDUsageDescription` in Info.plist.',
          ],
          remember: 'Biometrics should unlock a key, not flip a flag.',
        },
        {
          q: 'What does code obfuscation protect, and what does it not?',
          level: 'mid',
          a: 'Obfuscation renames symbols to make reverse engineering harder (R8 on Android, `--obfuscate --split-debug-info` in Flutter), but it does not hide strings, protect secrets or stop a determined attacker.',
          remember: 'Obfuscation slows attackers; it does not stop them.',
        },
        {
          q: 'How effective is root or jailbreak detection?',
          level: 'senior',
          a: 'It raises the bar but can always be bypassed with tools like Frida or Magisk modules, so treat it as one signal and enforce security on the server, ideally with Play Integrity and App Attest verdicts.',
          points: [
            'Decide a policy: warn, limit features, or block, based on risk.',
            'Never rely on client checks alone for payments or access control.',
          ],
          remember: 'Client checks are hints; the server decides.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy & compliance',
      short: 'Privacy',
      questions: [
        {
          q: 'What are best practices for runtime permissions?',
          level: 'junior',
          a: 'Ask only for what you need, ask in context when the feature is used, explain why first, and handle denial gracefully with a fallback or a link to settings.',
          points: [
            'Prefer privacy-friendly APIs such as the Android Photo Picker and iOS `PhotosPicker`, which need no permission.',
            'Request approximate location when precise is not needed.',
          ],
          remember: 'Ask late, ask little, explain why.',
        },
        {
          q: 'What is an Apple privacy manifest?',
          level: 'mid',
          a: 'A `PrivacyInfo.xcprivacy` file that declares data collected, tracking domains and reasons for using "required reason" APIs such as `UserDefaults` and file timestamps. Apps and third-party SDKs must include one.',
          points: [
            'App Store Connect rejects uploads missing required reasons.',
            'It complements the App Store privacy nutrition labels.',
          ],
          remember: 'Declare data, tracking and API reasons in the manifest.',
        },
        {
          q: 'What is the Google Play Data safety section?',
          level: 'mid',
          a: 'A required store form where you declare what data your app and its SDKs collect and share, why, and whether it is encrypted and deletable. It must match actual behavior.',
          points: [
            'Apps that allow account creation must offer account deletion in-app and on the web.',
          ],
          remember: 'What you declare must match what you collect.',
        },
        {
          q: 'What GDPR basics should a mobile developer know?',
          level: 'mid',
          a: 'Have a lawful basis (often consent) before collecting personal data, collect the minimum, let users access and delete their data, and do not start tracking SDKs until consent is given.',
          points: [
            'iOS App Tracking Transparency is a separate requirement for cross-app tracking.',
            'Consent management platforms help with EU consent requirements.',
          ],
          remember: 'Consent first, minimum data, easy deletion.',
        },
        {
          q: 'How would you audit an app for privacy issues before release?',
          level: 'senior',
          a: 'Inventory every SDK and what data it sends, inspect traffic with a proxy, check logs and crash reports for personal data, verify consent gates and permissions, and confirm store declarations match reality.',
          points: [
            'Strip personal data from logs in release builds.',
            'Check screenshots in the app switcher for sensitive screens.',
          ],
          remember: 'Inventory SDKs, inspect traffic, match declarations.',
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility as quality',
      short: 'Accessibility',
      questions: [
        {
          q: 'Why is accessibility part of app quality?',
          level: 'junior',
          a: 'Many users rely on screen readers, larger text or high contrast, and accessible apps are also easier to test and often required by law, such as the European Accessibility Act.',
          remember: 'Accessible apps work for more people and test better.',
        },
        {
          q: 'How do you label elements for screen readers?',
          level: 'junior',
          a: 'Give icons and images meaningful labels: `Semantics` or `semanticLabel` in Flutter, `contentDescription` in Compose, and `.accessibilityLabel` in SwiftUI. Mark decorative images as hidden.',
          code: {
            lang: 'dart',
            code: "IconButton(\n  icon: const Icon(Icons.favorite),\n  tooltip: 'Add to favorites',\n  onPressed: onFavorite,\n)",
          },
          remember: 'Every control needs a name a screen reader can say.',
        },
        {
          q: 'How do you support dynamic type and large fonts?',
          level: 'mid',
          a: 'Use scalable text styles (Material text theme, `sp` units, iOS text styles like `.body`), avoid fixed heights, and let layouts wrap or scroll at large sizes.',
          points: [
            'Test with the largest accessibility text sizes.',
            'Clamping the text scale factor should be a last resort.',
          ],
          remember: 'Text grows; layouts must flex.',
        },
        {
          q: 'What contrast and touch target rules should you follow?',
          level: 'mid',
          a: 'WCAG asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text; touch targets should be at least 48 by 48 dp on Android and 44 by 44 pt on iOS.',
          points: [
            'Do not rely on color alone to convey meaning.',
            'Check both light and dark themes.',
          ],
          remember: '4.5:1 contrast, 48 dp or 44 pt targets.',
        },
        {
          q: 'How would you build accessibility checks into your process?',
          level: 'senior',
          a: 'Add automated checks (Flutter `meetsGuideline` in widget tests, Android Accessibility Test Framework, Xcode `performAccessibilityAudit()` in XCUITest), add accessibility to the definition of done, and do manual TalkBack and VoiceOver passes before releases.',
          code: {
            lang: 'dart',
            code: "testWidgets('meets a11y guidelines', (tester) async {\n  final handle = tester.ensureSemantics();\n  await tester.pumpWidget(const MyApp());\n  await expectLater(tester, meetsGuideline(textContrastGuideline));\n  await expectLater(tester, meetsGuideline(androidTapTargetGuideline));\n  handle.dispose();\n});",
          },
          remember: 'Automate the basics, test manually with real screen readers.',
        },
      ],
    },
    {
      id: 'storage-perf',
      title: 'Data and storage performance',
      short: 'Storage',
      intro: 'How to keep local reads, writes and data processing fast and off the main thread.',
      questions: [
        {
          q: 'Why should disk and database work never run on the main thread?',
          level: 'junior',
          a: 'Disk I/O has unpredictable latency, especially on cheap flash storage, so blocking the main thread causes dropped frames and, on Android, ANRs after about five seconds of unresponsiveness.',
          points: [
            'Android `StrictMode` can flag disk access on the main thread.',
            'Room refuses main-thread queries by default.',
          ],
          remember: 'The main thread draws; it does not wait on disk.',
        },
        {
          q: 'When should you use key-value storage versus a database?',
          level: 'junior',
          a: 'Use key-value storage (DataStore, `UserDefaults`, shared preferences) for small settings, and a database for larger, structured or queryable data.',
          points: [
            'Key-value stores often load the whole file into memory.',
            'Storing large JSON blobs in preferences slows startup.',
          ],
          remember: 'Settings in key-value, records in a database.',
        },
        {
          q: 'How do you speed up many database inserts?',
          level: 'mid',
          a: 'Wrap them in a single transaction so the database commits once instead of once per row, and use batch insert APIs where available.',
          code: {
            lang: 'kotlin',
            code: "@Dao\ninterface ItemDao {\n  @Insert(onConflict = OnConflictStrategy.REPLACE)\n  suspend fun insertAll(items: List<Item>)\n}\n\n// One transaction for the whole list\nitemDao.insertAll(items)",
          },
          points: [
            'Each separate commit forces a slow sync to disk.',
            'Batching can turn seconds into milliseconds for thousands of rows.',
          ],
          remember: 'One transaction, many rows.',
        },
        {
          q: 'How do indexes help query performance, and what do they cost?',
          level: 'mid',
          a: 'An index lets SQLite find rows by a column without scanning the whole table, which makes filtered and sorted queries much faster; the cost is extra storage and slower writes.',
          points: [
            'Index columns used in `WHERE`, `JOIN` and `ORDER BY`.',
            'Use `EXPLAIN QUERY PLAN` to check whether a query scans the table.',
          ],
          remember: 'Indexes trade write speed for read speed.',
        },
        {
          q: 'How do you parse a large JSON response without janking the UI?',
          level: 'senior',
          a: 'Decode it on a background thread or isolate, stream or page large payloads instead of loading everything at once, and parse only the fields you need into compact models.',
          code: {
            lang: 'dart',
            code: "Future<List<Product>> parseProducts(String body) {\n  return Isolate.run(() {\n    final list = jsonDecode(body) as List<dynamic>;\n    return list\n        .map((e) => Product.fromJson(e as Map<String, dynamic>))\n        .toList();\n  });\n}",
          },
          points: [
            'In Kotlin use `withContext(Dispatchers.Default)` for CPU-bound decoding.',
            'Ask the backend for pagination instead of one huge payload.',
          ],
          remember: 'Big parses belong off the UI thread.',
        },
        {
          q: 'How would you design an offline cache that stays fast as data grows?',
          level: 'senior',
          a: 'Store normalized data in a database with indexes, expose it as observable queries the UI reads from, sync changes in the background in batches, and evict or prune old data with a clear size or age policy.',
          points: [
            'Let the UI read only the local database, a single source of truth.',
            'Use paging so screens load only visible rows.',
            'Enable SQLite WAL mode so reads do not block on writes (Room does this by default).',
          ],
          remember: 'Local database as truth, background sync, bounded size.',
        },
      ],
    },
  ],
};

export default topic;
