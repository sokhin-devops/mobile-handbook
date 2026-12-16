// Generated from "Mobile Frameworks Compared.html". Edit the text freely.
// One row per line: `Label ⇒ left ⇒ right`. Backticks mark inline code.

export const gNativeKotlin = `Made by ⇒ Google. Open source under the BSD licence. ⇒ Google, as part of Android Jetpack. Open source under Apache 2.0.
Language ⇒ Dart ⇒ Kotlin
Platforms ⇒ Android, iOS, web, Windows, macOS and Linux from one codebase. ⇒ Android. Compose Multiplatform from JetBrains extends it to iOS, desktop and web.
Rendering ⇒ Its own engine (Impeller) draws every pixel, so the UI looks identical everywhere. ⇒ Android's own graphics pipeline. It is the platform's native UI toolkit.
UI model ⇒ Immutable widget objects returned by \`build()\`, compared against an element tree. ⇒ Composable functions. A compiler plugin tracks which state each one reads and re-runs only those.
State ⇒ \`setState\` for local state; Provider, Riverpod or Bloc for shared state. ⇒ \`mutableStateOf\` for local state; a \`ViewModel\` with \`StateFlow\` for screen state.
Architecture ⇒ The official guide recommends MVVM: views, view models, repositories and services. ⇒ The official guide recommends a UI layer (ViewModel and UI state), a data layer of repositories and an optional domain layer.
Dependency injection ⇒ Community packages such as Provider, Riverpod or get_it. ⇒ Hilt, recommended by Google, or Koin.
Navigation ⇒ \`Navigator\` and \`Router\`, usually through the go_router package. ⇒ Navigation Compose, with type-safe routes.
Async ⇒ \`Future\`, \`async\`/\`await\` and \`Stream\`; isolates for heavy work. ⇒ Coroutines (\`suspend\`) and \`Flow\`; dispatchers for background work.
Animation ⇒ Implicit \`Animated…\` widgets for simple cases; an \`AnimationController\` with a \`TickerProvider\` for full control. ⇒ \`animate…AsState\`, \`AnimatedVisibility\` and \`AnimatedContent\` for simple cases; \`Animatable\` and transitions, run in coroutines, for full control.
Native APIs ⇒ Platform channels, Pigeon or FFI to reach native code. ⇒ Direct access to every Android API and library. Mixes with Views through \`AndroidView\` and \`ComposeView\`.
Iteration ⇒ Stateful hot reload, usually in under a second. ⇒ \`@Preview\` in Android Studio plus Live Edit; structural changes need a rebuild.
Packages ⇒ pub.dev ⇒ Maven Central and Google's Maven repository, through Gradle.
App size ⇒ Ships its engine inside the app, so even a minimal app is a few megabytes. ⇒ Uses the platform's UI stack, and R8 shrinks the Compose libraries, so minimal apps are smaller.
Testing ⇒ Unit, widget and integration tests built in, plus golden-file screenshot tests. ⇒ JUnit and Compose UI tests on a device or Robolectric; screenshot tests through libraries such as Roborazzi or Paparazzi.
Tooling ⇒ VS Code or Android Studio, the \`flutter\` CLI and DevTools. ⇒ Android Studio, Gradle, Layout Inspector and the profilers.
Best fit ⇒ One team shipping the same UI to mobile, web and desktop. ⇒ Android-first apps, deep platform features, or teams already on Kotlin.`;

export const gKmp = `Made by ⇒ Google. Open source under the BSD licence. ⇒ JetBrains, with Google supporting it for sharing code between Android and iOS. Open source under Apache 2.0.
Language ⇒ Dart ⇒ Kotlin
Platforms ⇒ Android, iOS, web, Windows, macOS and Linux. ⇒ Android, iOS, desktop (JVM), web and server, from shared Kotlin.
What you share ⇒ Everything: UI and logic, all in Dart. ⇒ Your choice: logic only, with native UI on each platform, or logic and UI with Compose Multiplatform.
Rendering ⇒ Its own engine (Impeller) draws every pixel on every platform. ⇒ Native Jetpack Compose on Android. On iOS, Compose Multiplatform draws with Skia; if you share logic only, the iOS UI is SwiftUI or UIKit.
Native UI ⇒ Platform views embed native widgets, at some performance cost. ⇒ \`UIKitView\` embeds UIKit views in Compose, and Compose screens can sit inside SwiftUI apps.
Native APIs ⇒ Platform channels, Pigeon or FFI. ⇒ \`expect\` and \`actual\` declarations; iOS frameworks are called directly from Kotlin in iosMain.
State ⇒ \`setState\`; Provider, Riverpod or Bloc. ⇒ Compose state and \`StateFlow\`; the Jetpack \`ViewModel\` is multiplatform.
Dependency injection ⇒ Provider, Riverpod or get_it. ⇒ Koin or kotlin-inject. Hilt is Android-only.
Networking and data ⇒ http or dio; drift, sqflite or shared_preferences. ⇒ Ktor; Room, SQLDelight or DataStore.
Navigation ⇒ go_router. ⇒ Navigation Compose, published for every Compose Multiplatform target.
Iteration ⇒ Stateful hot reload on every platform. ⇒ Previews, plus Compose Hot Reload on the desktop target; Android and iOS need rebuilds.
Packages ⇒ pub.dev, a large and mature ecosystem. ⇒ Maven Central; klibs.io lists multiplatform libraries. Smaller, but growing quickly.
Adoption ⇒ Usually all in. Add-to-app can embed Flutter screens in native apps. ⇒ Gradual: add one shared module to existing native apps and grow from there.
Tooling ⇒ VS Code or Android Studio. ⇒ Android Studio or IntelliJ IDEA with the Kotlin Multiplatform plugin; Xcode on a Mac for iOS.
Maturity ⇒ Stable on all six platforms. ⇒ KMP has been stable since November 2023 and Compose Multiplatform for iOS since May 2025; web support is newer.
Best fit ⇒ One team, one codebase, identical UI everywhere. ⇒ Kotlin teams adding iOS, or apps that want shared logic with native UI.`;

export const gSwiftui = `Made by ⇒ Google. Open source under the BSD licence. ⇒ Apple. Closed source; ships with the Apple platform SDKs.
Language ⇒ Dart ⇒ Swift
Platforms ⇒ Android, iOS, web, Windows, macOS and Linux. ⇒ Apple platforms only: iOS, iPadOS, macOS, watchOS, tvOS and visionOS.
Rendering ⇒ Its own engine (Impeller) draws every pixel, so the UI looks identical everywhere. ⇒ Built on Apple's native frameworks, so controls are the real system controls and follow platform conventions.
UI model ⇒ Widget objects returned by \`build()\`. ⇒ Lightweight \`View\` structs whose \`body\` describes the UI; SwiftUI compares them and updates what changed.
State ⇒ \`setState\`; Provider, Riverpod or Bloc for shared state. ⇒ \`@State\` and \`@Binding\` for local state; \`@Observable\` classes (iOS 17+) or \`ObservableObject\` for shared models.
Architecture ⇒ The official guide recommends MVVM. ⇒ No official architecture guide. MVVM with \`@Observable\` models is common, as is The Composable Architecture.
Dependency injection ⇒ Provider, Riverpod or get_it. ⇒ The SwiftUI environment and initialiser injection; packages such as swift-dependencies or Factory.
Navigation ⇒ \`Navigator\` and go_router. ⇒ \`NavigationStack\` with \`navigationDestination\` (iOS 16+); \`NavigationSplitView\` for iPad and Mac.
Async ⇒ \`Future\`, \`Stream\` and isolates. ⇒ Swift concurrency: \`async\`/\`await\`, \`Task\`, \`AsyncSequence\` and actors. Combine in older code.
Native APIs ⇒ Platform channels, Pigeon or FFI. ⇒ Direct access to every Apple framework. UIKit views embed through \`UIViewRepresentable\`.
OS versions ⇒ Behaves the same on old and new OS versions, because it draws its own UI. ⇒ Features depend on the OS: many APIs need iOS 16 or 17, so your minimum iOS version decides what you can use.
Iteration ⇒ Stateful hot reload, usually in under a second. ⇒ Xcode Previews update as you type; running the app needs a rebuild.
Packages ⇒ pub.dev ⇒ Swift Package Manager; CocoaPods in older projects.
App size ⇒ Ships its engine inside the app. ⇒ Uses system frameworks, so the UI adds almost nothing to app size.
Testing ⇒ Unit, widget and integration tests, plus golden files. ⇒ Swift Testing and XCTest for logic, XCUITest for UI; snapshot tests through swift-snapshot-testing.
Tooling ⇒ VS Code or Android Studio on any OS. ⇒ Xcode and Instruments, which need a Mac.
Best fit ⇒ Apps that must run on Android and iOS, or beyond. ⇒ Apple-only apps that should feel native and use new platform features first.`;

export const gNativeVsKmp = `Platforms ⇒ Android. ⇒ Android, iOS, desktop (JVM), web and server, from shared Kotlin.
What you share ⇒ Nothing beyond Android. ⇒ Your choice: logic only, with native UI on each platform, or logic and UI with Compose Multiplatform.
UI ⇒ Jetpack Compose, or Views. ⇒ Compose Multiplatform for shared UI, or SwiftUI on iOS on top of shared logic.
Code location ⇒ \`src/main\` ⇒ \`commonMain\` for shared code; \`androidMain\` and \`iosMain\` for platform code.
Platform APIs ⇒ Usable anywhere. ⇒ Only in platform source sets. Shared code reaches them through \`expect\`/\`actual\` or interfaces.
Java libraries ⇒ Any Java or Android library. ⇒ Shared code can only use Kotlin Multiplatform libraries; Java libraries stay in androidMain.
Dependency injection ⇒ Hilt ⇒ Koin or kotlin-inject. Hilt is Android-only.
Networking ⇒ Retrofit with OkHttp. ⇒ Ktor client, with an OkHttp engine on Android and Darwin on iOS.
JSON ⇒ Gson, Moshi or kotlinx.serialization. ⇒ kotlinx.serialization.
Database and storage ⇒ Room, DataStore, SharedPreferences. ⇒ Room (multiplatform since 2.7) or SQLDelight; DataStore is multiplatform too.
Resources ⇒ \`R.string\`, \`R.drawable\` ⇒ Compose resources: \`Res.string\`, \`Res.drawable\`.
Build ⇒ An \`android { }\` block for one target. ⇒ A \`kotlin { }\` block declaring targets. iOS builds need a Mac with Xcode.
iOS interop ⇒ Not applicable. ⇒ Swift calls Kotlin through a generated Objective-C framework; direct Swift export is still experimental.
Testing ⇒ JUnit, Robolectric, Espresso and Compose UI tests. ⇒ kotlin.test in commonTest runs on every target; platform UI tests stay per platform.
Google's position ⇒ Android's primary stack. ⇒ Officially supported for sharing business logic between Android and iOS. ViewModel, Room, DataStore and Paging publish multiplatform versions.
Best fit ⇒ Android-only products. ⇒ Teams shipping Android and iOS who want one implementation of their logic, and optionally their UI.`;

export const gReactNative = `Made by ⇒ Google. Open source under the BSD licence. ⇒ Meta, with Microsoft, Expo and the community. Open source under the MIT licence.
Language ⇒ Dart ⇒ JavaScript, almost always written as TypeScript
Platforms ⇒ Android, iOS, web, Windows, macOS and Linux from one codebase. ⇒ Android and iOS. Web through React Native Web; Windows and macOS through Microsoft's forks.
Rendering ⇒ Its own engine (Impeller) draws every pixel, so the UI looks identical everywhere. ⇒ Each \`<View>\` and \`<Text>\` becomes a real native view, so controls look and feel like the platform's own.
UI model ⇒ Immutable widget objects returned by \`build()\`, compared against an element tree. ⇒ Function components return JSX. React compares it with the previous result and updates only the native views that changed.
Runtime ⇒ Dart compiled ahead of time to machine code. ⇒ JavaScript on the Hermes engine, compiled to bytecode at build time. The New Architecture (JSI, Fabric) calls native code directly, with no JSON bridge.
State ⇒ \`setState\` for local state; Provider, Riverpod or Bloc for shared state. ⇒ \`useState\` and \`useReducer\` for local state; Zustand, Redux Toolkit or Jotai for shared state.
Server data ⇒ Usually written by hand in a view model or a Riverpod provider. ⇒ TanStack Query handles caching, retries, refetching and loading states for you.
Architecture ⇒ The official guide recommends MVVM: views, view models, repositories and services. ⇒ No official guide. Common practice: screens, custom hooks for logic, a typed API layer and small stores.
Dependency injection ⇒ Community packages such as Provider, Riverpod or get_it. ⇒ Usually none: ES module imports and React context cover it.
Navigation ⇒ \`Navigator\` and \`Router\`, usually through the go_router package. ⇒ Expo Router (one file per screen) or React Navigation, both on native stack screens.
Async ⇒ \`Future\`, \`async\`/\`await\` and \`Stream\`; isolates for heavy work. ⇒ \`Promise\` and \`async\`/\`await\` on one JavaScript thread; heavy work goes to native modules or worklets.
Animation ⇒ Implicit \`Animated…\` widgets for simple cases; an \`AnimationController\` for full control. ⇒ Reanimated: shared values and \`withTiming\`/\`withSpring\` run on the UI thread; \`entering\` and \`exiting\` for layout animations.
Native APIs ⇒ Platform channels, Pigeon or FFI to reach native code. ⇒ Expo Modules or Turbo Modules in Kotlin and Swift; Expo's SDK already wraps most device APIs.
Iteration ⇒ Stateful hot reload, usually in under a second. ⇒ Fast Refresh keeps component state; Expo Go runs the app on a phone without a native build.
Packages ⇒ pub.dev ⇒ npm. \`npx expo install\` picks versions that match your Expo SDK.
Releases ⇒ A new build through the stores for every change. ⇒ Store builds, plus over-the-air JavaScript updates with EAS Update.
App size ⇒ Ships its engine inside the app, so even a minimal app is a few megabytes. ⇒ Ships Hermes and the React Native runtime, so also a few megabytes; about the same as Flutter.
Testing ⇒ Unit, widget and integration tests built in, plus golden-file screenshot tests. ⇒ Jest for unit tests, React Native Testing Library for components, Maestro or Detox for end-to-end.
Tooling ⇒ VS Code or Android Studio, the \`flutter\` CLI and DevTools. ⇒ VS Code, the Expo CLI, React Native DevTools, and EAS for cloud builds.
Best fit ⇒ One team shipping the same pixel-perfect UI to mobile, web and desktop. ⇒ Teams that know React or TypeScript, apps that should feel native, and apps that share logic with a web app.`;
