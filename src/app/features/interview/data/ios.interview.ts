import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'ios',
  title: 'iOS & SwiftUI',
  tone: 'sw',
  lede: 'The iOS platform and SwiftUI: lifecycle, data flow, navigation, UIKit interop, persistence, performance, testing and shipping to the App Store.',
  sections: [
    {
      id: 'lifecycle',
      title: 'App Lifecycle',
      short: 'Lifecycle',
      intro: 'How an iOS app starts, moves between states and runs in the background.',
      questions: [
        {
          q: 'What are the states of an iOS app?',
          level: 'junior',
          a: 'Not running, inactive, active, background and suspended. An app in the background gets a short time to finish work and is then suspended, and the system may terminate it without notice.',
          remember: 'Active, inactive, background, suspended, gone.',
        },
        {
          q: 'How is a SwiftUI app structured at the top level?',
          level: 'junior',
          a: 'A type conforming to `App` marked `@main` declares one or more `Scene`s, usually a `WindowGroup` with the root view. Scene state changes are observed with `@Environment(\\.scenePhase)`.',
          code: {
            lang: 'swift',
            code: '@main\nstruct ShopApp: App {\n    @Environment(\\.scenePhase) private var phase\n\n    var body: some Scene {\n        WindowGroup { RootView() }\n            .onChange(of: phase) { _, new in\n                if new == .background { save() }\n            }\n    }\n}',
          },
          remember: '`App` declares scenes; `scenePhase` tells you their state.',
        },
        {
          q: 'How do you still use an AppDelegate in a SwiftUI app?',
          level: 'mid',
          a: 'Use `@UIApplicationDelegateAdaptor(AppDelegate.self)` in the `App` struct. You need it for push notification registration, some SDK setup and other UIKit-only callbacks.',
          remember: 'The adaptor brings back the AppDelegate when you need it.',
        },
        {
          q: 'What is the difference between AppDelegate and SceneDelegate?',
          level: 'mid',
          a: 'Since iOS 13, `AppDelegate` handles process-level events, while `SceneDelegate` handles per-window UI lifecycle. On iPad and visionOS an app can have several scenes at once.',
          points: [
            'Apple now requires scene-based lifecycle for apps built with recent SDKs.',
            'Do not keep UI state in the AppDelegate.',
          ],
          remember: 'App delegate for the process, scene delegate per window.',
        },
        {
          q: 'How can an app do work in the background?',
          level: 'senior',
          a: 'Use `BGTaskScheduler` with `BGAppRefreshTask` or `BGProcessingTask`, background `URLSession` for transfers, silent push, or declared modes like audio and location. iOS 26 adds `BGContinuedProcessingTask` for user-started long work.',
          points: [
            'The system decides when tasks run based on usage, battery and network.',
            'Always set an expiration handler and finish quickly.',
            'Test with the debugger command `_simulateLaunchForTaskWithIdentifier`.',
          ],
          remember: 'The system schedules background work; you only ask.',
        },
      ],
    },
    {
      id: 'swiftui-basics',
      title: 'SwiftUI Fundamentals',
      short: 'SwiftUI',
      intro: 'How SwiftUI views are described, identified and updated.',
      questions: [
        {
          q: 'Why are SwiftUI views structs?',
          level: 'junior',
          a: 'Views are cheap, immutable descriptions of UI, not the UI itself. SwiftUI creates and discards them constantly and keeps the real state and rendering elsewhere.',
          remember: 'A view is a recipe, not the dish.',
        },
        {
          q: 'Why does modifier order matter?',
          level: 'junior',
          a: 'Each modifier wraps the view in a new view, so later modifiers apply to the result of earlier ones. For example, `padding` then `background` colors the padded area, while the reverse does not.',
          code: {
            lang: 'swift',
            code: 'Text("Hi")\n    .padding()\n    .background(.yellow)   // yellow includes padding\n\nText("Hi")\n    .background(.yellow)   // yellow only behind text\n    .padding()',
          },
          remember: 'Modifiers wrap from the inside out.',
        },
        {
          q: "When is a view's `body` re-evaluated?",
          level: 'mid',
          a: 'When state it depends on changes: its own `@State`, bindings, environment values it reads, or `@Observable` properties it accessed in `body`. SwiftUI then diffs the result and updates only what changed.',
          points: [
            '`body` may run often, so keep it fast and free of side effects.',
            'Passing new non-equal inputs from a parent also triggers it.',
          ],
          remember: 'Body reruns when what it read changes.',
        },
        {
          q: 'What is view identity and why does it matter?',
          level: 'mid',
          a: 'Identity is how SwiftUI knows a view is the same across updates. Structural identity comes from position in the view tree; explicit identity comes from `id` in `ForEach` or `.id()`. Changing identity resets state and animations.',
          points: [
            '`if/else` branches create different identities; prefer modifying a value when possible.',
            '`.id(UUID())` on every update destroys state.',
          ],
          remember: 'Same identity keeps state; new identity starts over.',
        },
        {
          q: 'What is the difference between `.task` and `.onAppear`?',
          level: 'mid',
          a: '`.task` runs async work tied to the view lifetime and cancels it automatically when the view disappears. `.task(id:)` also restarts when the id changes. `.onAppear` is synchronous and needs manual cleanup.',
          remember: '`.task` cancels itself; `onAppear` does not.',
        },
        {
          q: 'Why do `ForEach` items need stable identifiers?',
          level: 'mid',
          a: 'SwiftUI uses ids to match rows between updates for insertion, deletion and animation. Using array indices or random ids breaks animations and can show stale state.',
          code: {
            lang: 'swift',
            code: 'struct Todo: Identifiable {\n    let id: UUID\n    var title: String\n}\n\nList(todos) { todo in\n    Text(todo.title)\n}',
          },
          remember: 'Stable ids, correct diffs.',
        },
        {
          q: 'How does `AnyView` affect SwiftUI performance?',
          level: 'senior',
          a: '`AnyView` erases the type, so SwiftUI loses structural identity and must treat changes as replacements, which can reset state and add diffing work. Prefer `@ViewBuilder`, `Group` or `some View` returns.',
          remember: 'Avoid `AnyView`; keep types visible to SwiftUI.',
        },
      ],
    },
    {
      id: 'data-flow',
      title: 'State & Data Flow',
      short: 'State',
      intro: 'Property wrappers and the Observation framework.',
      questions: [
        {
          q: 'What is `@State` and who owns it?',
          level: 'junior',
          a: '`@State` stores local, view-owned values; SwiftUI keeps the storage outside the struct so it survives re-creation. Mark it `private` and initialize it in the view.',
          remember: '`@State` is private storage owned by the view.',
        },
        {
          q: 'What is `@Binding`?',
          level: 'junior',
          a: 'A `@Binding` is a two-way reference to state owned elsewhere. A parent passes `$value`, and the child can read and write it without owning it.',
          code: {
            lang: 'swift',
            code: 'struct Parent: View {\n    @State private var isOn = false\n    var body: some View { Toggle2(isOn: $isOn) }\n}\n\nstruct Toggle2: View {\n    @Binding var isOn: Bool\n    var body: some View { Toggle("Wi-Fi", isOn: $isOn) }\n}',
          },
          remember: 'Binding borrows state; it never owns it.',
        },
        {
          q: 'How does `@Observable` differ from `ObservableObject`?',
          level: 'mid',
          a: '`@Observable` (iOS 17) tracks property access, so views update only when properties they actually read change. `ObservableObject` with `@Published` notifies on any change, re-evaluating every observing view.',
          points: [
            'With `@Observable`, use `@State` to own and plain properties to pass; no `@StateObject` or `@ObservedObject`.',
            'Use `@ObservationIgnored` for properties that should not trigger updates.',
          ],
          remember: '`@Observable` tracks reads; `ObservableObject` broadcasts everything.',
        },
        {
          q: 'What is `@Bindable` for?',
          level: 'mid',
          a: '`@Bindable` creates bindings to properties of an `@Observable` object you did not create, such as one passed in. It lets you write `$model.name` in a `TextField`.',
          code: {
            lang: 'swift',
            code: 'struct EditProfile: View {\n    @Bindable var profile: Profile   // @Observable class\n    var body: some View {\n        TextField("Name", text: $profile.name)\n    }\n}',
          },
          remember: '`@Bindable` turns an observable into bindings.',
        },
        {
          q: 'When would you use `@Environment`?',
          level: 'mid',
          a: 'For values many descendants need, like system settings (`\\.colorScheme`, `\\.dismiss`) or shared models injected with `.environment(model)`. It avoids passing data through every layer.',
          points: [
            'Reading a missing `@Observable` environment object crashes at runtime.',
            'Use `@Entry` (iOS 18 SDK) to declare custom environment keys briefly.',
          ],
          remember: 'Environment is dependency injection down the view tree.',
        },
        {
          q: 'What is the classic `@StateObject` vs `@ObservedObject` bug?',
          level: 'senior',
          a: 'Creating a model with `@ObservedObject var vm = VM()` re-creates it whenever the parent rebuilds the view, losing state. `@StateObject` (or `@State` with `@Observable`) keeps one instance for the view lifetime.',
          points: [
            'Note that `@State` with an `@Observable` class still calls the initializer on each view init, though only the first instance is kept; keep inits cheap.',
          ],
          remember: 'Own with StateObject or State; observe with ObservedObject.',
        },
      ],
    },
    {
      id: 'navigation',
      title: 'Navigation',
      short: 'Navigation',
      intro: 'Stacks, paths, sheets and deep links.',
      questions: [
        {
          q: 'What replaced `NavigationView`?',
          level: 'junior',
          a: '`NavigationStack` for push navigation and `NavigationSplitView` for multi-column layouts, both since iOS 16. `NavigationView` is deprecated.',
          remember: 'NavigationStack for push, SplitView for columns.',
        },
        {
          q: 'How does value-based navigation work?',
          level: 'mid',
          a: '`NavigationLink(value:)` pushes a value, and `.navigationDestination(for:)` maps that type to a view. Binding the stack to a `path` makes navigation state-driven.',
          code: {
            lang: 'swift',
            code: '@State private var path: [Product] = []\n\nNavigationStack(path: $path) {\n    List(products) { p in\n        NavigationLink(p.name, value: p)\n    }\n    .navigationDestination(for: Product.self) { ProductView(product: $0) }\n}',
          },
          remember: 'Push values, map types to destinations.',
        },
        {
          q: 'How do you pop to root or navigate programmatically?',
          level: 'mid',
          a: 'Mutate the path: append to push, `removeLast()` to pop, and set it to empty to pop to root. Use `NavigationPath` when the stack holds different types.',
          remember: 'Navigation is just editing an array.',
        },
        {
          q: 'How do you present sheets and full-screen covers?',
          level: 'junior',
          a: 'Use `.sheet(isPresented:)` or `.sheet(item:)` and `.fullScreenCover`, driven by state. Dismiss from inside with `@Environment(\\.dismiss)`.',
          points: [
            '`sheet(item:)` avoids showing stale data because the item is passed in.',
            'Use `presentationDetents` for half-height sheets.',
          ],
          remember: 'Sheets are state; set it to show, clear it to hide.',
        },
        {
          q: 'How would you implement deep links?',
          level: 'senior',
          a: 'Register a custom URL scheme or Universal Links with an `apple-app-site-association` file, handle the URL in `.onOpenURL`, parse it into a route, and set the navigation path. A central router keeps this testable.',
          points: [
            'Universal Links are preferred: they are verified and fall back to the website.',
            'Handle links that arrive before login or data loading by queuing the route.',
            'Codable paths with `NavigationPath.codableRepresentation` support state restoration.',
          ],
          remember: 'URL to route to path: navigation as data makes deep links easy.',
        },
      ],
    },
    {
      id: 'uikit-interop',
      title: 'UIKit Interop',
      short: 'UIKit',
      intro: 'Mixing SwiftUI and UIKit in either direction.',
      questions: [
        {
          q: 'How do you use a UIKit view in SwiftUI?',
          level: 'junior',
          a: 'Wrap it in a type conforming to `UIViewRepresentable`, implementing `makeUIView` and `updateUIView`. Use `UIViewControllerRepresentable` for view controllers.',
          remember: 'Representable wraps UIKit for SwiftUI.',
        },
        {
          q: 'How do you show SwiftUI inside a UIKit app?',
          level: 'junior',
          a: 'Use `UIHostingController(rootView:)` and push, present or embed it as a child view controller. For cells, use `UIHostingConfiguration` (iOS 16).',
          remember: 'Hosting controller wraps SwiftUI for UIKit.',
        },
        {
          q: 'What is the Coordinator in a representable for?',
          level: 'mid',
          a: 'It is an object created by `makeCoordinator()` that acts as the delegate or target for the UIKit view and pushes changes back to SwiftUI through bindings.',
          code: {
            lang: 'swift',
            code: 'func makeCoordinator() -> Coordinator { Coordinator(text: $text) }\n\nfinal class Coordinator: NSObject, UITextFieldDelegate {\n    @Binding var text: String\n    init(text: Binding<String>) { _text = text }\n    func textFieldDidChangeSelection(_ tf: UITextField) {\n        text = tf.text ?? ""\n    }\n}',
          },
          remember: 'The Coordinator is the delegate that talks back to SwiftUI.',
        },
        {
          q: 'What are common pitfalls in `updateUIView`?',
          level: 'mid',
          a: 'It runs on every SwiftUI update, so setting values unconditionally can cause loops, reset cursors or restart animations. Compare before assigning and avoid creating views there.',
          remember: 'Update only what changed in `updateUIView`.',
        },
        {
          q: 'How would you migrate a large UIKit app to SwiftUI?',
          level: 'senior',
          a: 'Incrementally: build new screens in SwiftUI hosted in UIKit navigation, extract shared models into `@Observable` types, and convert leaf screens before navigation. Keep UIKit where it is stronger, like complex collection views.',
          points: [
            'Agree on one navigation owner during the transition.',
            'Watch sizing issues with hosting controllers; use `sizingOptions`.',
            'Measure performance on older devices.',
          ],
          remember: 'Migrate leaf screens first, navigation last.',
        },
      ],
    },
    {
      id: 'persistence-networking',
      title: 'Persistence & Networking',
      short: 'Data',
      intro: 'Storing data and talking to servers.',
      questions: [
        {
          q: 'How do you decode JSON with Codable?',
          level: 'junior',
          a: 'Make the model conform to `Codable` and use `JSONDecoder`. Use `CodingKeys` or `keyDecodingStrategy = .convertFromSnakeCase` when names differ.',
          code: {
            lang: 'swift',
            code: 'struct User: Codable {\n    let id: Int\n    let fullName: String\n}\n\nlet decoder = JSONDecoder()\ndecoder.keyDecodingStrategy = .convertFromSnakeCase\nlet user = try decoder.decode(User.self, from: data)',
          },
          remember: 'Conform to Codable, let the decoder do the rest.',
        },
        {
          q: 'Where should you store different kinds of data?',
          level: 'junior',
          a: '`UserDefaults` for small settings, the Keychain for secrets like tokens, files for documents and caches, and SwiftData or Core Data for structured, queryable data.',
          points: ['Never store tokens in `UserDefaults`; it is a plain plist.'],
          remember: 'Settings in defaults, secrets in Keychain, models in a database.',
        },
        {
          q: 'How does SwiftData work in a SwiftUI app?',
          level: 'mid',
          a: 'Annotate classes with `@Model`, set up a `.modelContainer(for:)`, read with `@Query` and write through the `modelContext` from the environment. It is built on Core Data and requires iOS 17.',
          code: {
            lang: 'swift',
            code: '@Model final class Note {\n    var title: String\n    var created = Date.now\n    init(title: String) { self.title = title }\n}\n\nstruct Notes: View {\n    @Query(sort: \\Note.created) private var notes: [Note]\n    var body: some View { List(notes) { Text($0.title) } }\n}',
          },
          remember: '`@Model` to define, `@Query` to read, context to write.',
        },
        {
          q: 'When would you still choose Core Data over SwiftData?',
          level: 'senior',
          a: 'When supporting iOS 16 or earlier, or needing mature features like fine-grained migrations, derived attributes, batch operations, or `NSFetchedResultsController` with UIKit. SwiftData still has gaps and performance quirks with large datasets.',
          points: [
            'Both can share the same store for gradual adoption.',
            'Use `ModelActor` for background work in SwiftData.',
            'CloudKit sync works in both with restrictions on the model.',
          ],
          remember: 'SwiftData for new iOS 17+ apps; Core Data for depth and legacy.',
        },
        {
          q: 'How would you design a networking layer with URLSession?',
          level: 'mid',
          a: 'Wrap `URLSession` in a small API client with async methods, a typed `Endpoint` describing path and method, central decoding and error mapping, and a protocol so tests can inject a fake.',
          points: [
            'Validate the HTTP status code; `URLSession` does not throw on 4xx/5xx.',
            'Handle token refresh in one place, using an actor to avoid duplicate refreshes.',
          ],
          remember: 'One client, typed endpoints, mapped errors.',
        },
        {
          q: 'How do you store a token securely in the Keychain?',
          level: 'mid',
          a: 'Use `SecItemAdd`, `SecItemCopyMatching` and `SecItemUpdate` with a generic password item, and choose an accessibility level like `kSecAttrAccessibleAfterFirstUnlock`. Most teams use a small wrapper such as KeychainAccess.',
          points: [
            'Keychain items survive app deletion on iOS; clear them on first launch if needed.',
            'Use access groups to share with extensions.',
          ],
          remember: 'Tokens live in the Keychain, never in defaults.',
        },
      ],
    },
    {
      id: 'performance',
      title: 'Performance & Debugging',
      short: 'Performance',
      intro: 'Finding slow views, leaks and hangs.',
      questions: [
        {
          q: 'Which Instruments templates do you use most?',
          level: 'junior',
          a: 'Time Profiler for CPU, Allocations and Leaks for memory, SwiftUI for view updates, Hangs and Animation Hitches for responsiveness, and Network for requests.',
          remember: 'Profile on a real device in Release before optimizing.',
        },
        {
          q: 'How do you find out why a SwiftUI view keeps updating?',
          level: 'mid',
          a: 'Call `Self._printChanges()` inside `body` during debugging to log what changed, and use the SwiftUI instrument to see update counts and causes. Then narrow dependencies by splitting views.',
          code: {
            lang: 'swift',
            code: 'var body: some View {\n    let _ = Self._printChanges()\n    Text(model.title)\n}',
          },
          remember: '`_printChanges` tells you why body ran.',
        },
        {
          q: 'How do you reduce unnecessary SwiftUI updates?',
          level: 'mid',
          a: 'Split large views into smaller ones that read less state, use `@Observable` for fine-grained tracking, keep `body` free of heavy work, and pass only the data a child needs.',
          points: [
            'Avoid formatting or sorting in `body`; precompute in the model.',
            '`Equatable` views can skip updates when inputs are equal.',
          ],
          remember: 'Smaller views read less, so they update less.',
        },
        {
          q: 'What causes main-thread hangs and how do you fix them?',
          level: 'mid',
          a: 'Synchronous work on the main thread, such as disk I/O, JSON decoding of big payloads, or image resizing. Move it off the main actor with `nonisolated` async functions or a separate actor, then update UI on `@MainActor`.',
          remember: 'Main thread draws; everything heavy goes elsewhere.',
        },
        {
          q: 'How do you track performance and crashes in production?',
          level: 'senior',
          a: 'Use MetricKit and Xcode Organizer for launch time, hangs, memory and energy, plus a crash reporter like Firebase Crashlytics or Sentry. Add signposts with `OSSignposter` to measure key flows.',
          points: [
            'Upload dSYMs so crashes are symbolicated.',
            'Track app launch time; the system may kill apps that take too long.',
          ],
          remember: 'Measure in the field, not just in the simulator.',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Testing',
      short: 'Testing',
      intro: 'Unit, UI and snapshot tests on iOS.',
      questions: [
        {
          q: 'What is the difference between XCTest and Swift Testing?',
          level: 'junior',
          a: 'XCTest uses `XCTestCase` subclasses and `XCTAssert` functions. Swift Testing (Xcode 16) uses `@Test` functions and the `#expect` macro, with parameterized tests, tags and parallel runs by default.',
          code: {
            lang: 'swift',
            code: 'import Testing\n\n@Test(arguments: [0, 1, 99])\nfunc discountIsNeverNegative(qty: Int) {\n    #expect(Pricing.discount(for: qty) >= 0)\n}',
          },
          remember: 'Swift Testing: `@Test` and `#expect` replace subclasses and asserts.',
        },
        {
          q: 'How do you test async code?',
          level: 'mid',
          a: 'Mark the test `async` and `await` the call directly. For callback or notification APIs, use `confirmation` in Swift Testing or `XCTestExpectation` with `fulfillment(of:)` in XCTest.',
          remember: 'Async tests just await.',
        },
        {
          q: 'How do you make view models testable?',
          level: 'mid',
          a: 'Inject dependencies such as API clients through protocols or closures, so tests pass fakes. Keep logic in the model, not in the view, and assert on its state.',
          remember: 'Inject dependencies, assert on state.',
        },
        {
          q: 'What are UI tests and their trade-offs?',
          level: 'mid',
          a: 'XCUITest drives the app in a separate process through accessibility, simulating taps and typing. They cover real flows but are slow and flaky, so keep them few and focused on critical paths.',
          points: [
            'Use `accessibilityIdentifier` for stable queries.',
            'Pass launch arguments to stub the network.',
          ],
          remember: 'Few UI tests, many unit tests.',
        },
        {
          q: 'What is snapshot testing and when is it worth it?',
          level: 'senior',
          a: "It renders a view to an image and compares it to a recorded reference, catching visual regressions. Point-Free's swift-snapshot-testing is the common library; it pays off for design systems and many configurations like Dynamic Type and dark mode.",
          points: [
            'Pin the simulator model and OS on CI, or images differ.',
            'Review diffs carefully; re-recording blindly hides bugs.',
          ],
          remember: 'Snapshots catch pixels; pin the device to avoid noise.',
        },
      ],
    },
    {
      id: 'release',
      title: 'Release & Ecosystem',
      short: 'Release',
      intro: 'Signing, distribution, review and the common third-party SDKs.',
      questions: [
        {
          q: 'What are certificates and provisioning profiles?',
          level: 'junior',
          a: 'A certificate proves who signed the app. A provisioning profile ties together the App ID, certificate, entitlements and, for development, allowed devices, so iOS will run the build.',
          remember: 'Certificate says who; profile says what and where.',
        },
        {
          q: 'What is TestFlight?',
          level: 'junior',
          a: "Apple's beta testing service. Internal testers get builds immediately, while external testers, up to 10,000, need a brief beta review first.",
          remember: 'TestFlight: ship to testers before the store.',
        },
        {
          q: 'What is Firebase commonly used for on iOS?',
          level: 'junior',
          a: 'Crashlytics for crash reports, Analytics, Cloud Messaging for push, Remote Config for feature flags, Auth and Firestore for backend data. It is added through SPM.',
          remember: 'Firebase: crashes, analytics, push, flags, backend.',
        },
        {
          q: 'What is a privacy manifest?',
          level: 'mid',
          a: 'A `PrivacyInfo.xcprivacy` file declaring data collected, tracking domains and reasons for using required-reason APIs like `UserDefaults` or file timestamps. Apps and listed third-party SDKs must include one.',
          points: [
            'It feeds the App Store privacy label.',
            'Missing reasons can cause upload rejections.',
          ],
          remember: 'Declare what you collect and why you call sensitive APIs.',
        },
        {
          q: 'What are common App Store rejection reasons?',
          level: 'mid',
          a: 'Crashes and broken features, missing account deletion, unclear permission prompts, using external payments for digital goods where not allowed, and incomplete metadata or demo credentials.',
          remember: 'Test the review path like a stranger would.',
        },
        {
          q: 'How do you automate builds and releases?',
          level: 'senior',
          a: 'Use Xcode Cloud or a CI like GitHub Actions with fastlane, automatic or `match`-managed signing, and App Store Connect API keys. Auto-increment build numbers and upload to TestFlight on merge.',
          points: [
            'Store signing assets securely, never in plain repo files.',
            'Use phased release and keep a hotfix path ready.',
          ],
          remember: 'Automate signing, numbering and upload; humans just approve.',
        },
        {
          q: 'How do you evaluate a third-party dependency?',
          level: 'senior',
          a: 'Check maintenance activity, license, Swift 6 and SPM support, binary size, privacy manifest, and whether the job is small enough to write yourself. Wrap it behind your own protocol so it can be replaced.',
          points: [
            'Every SDK adds launch time, size and supply-chain risk.',
            'Analytics SDKs affect your privacy label.',
          ],
          remember: 'Adopt behind a protocol, so you can leave cheaply.',
        },
      ],
    },
    {
      id: 'swift-concurrency',
      title: 'Swift Concurrency',
      short: 'Concurrency',
      intro: 'How async/await, actors and Sendable keep iOS code fast and free of data races.',
      questions: [
        {
          q: 'What does `async`/`await` give you over completion handlers?',
          level: 'junior',
          a: 'It lets asynchronous code read top to bottom like synchronous code, with normal `try`/`catch` error handling. The compiler also guarantees each path returns exactly once, which completion handlers cannot.',
          points: [
            '`await` marks a suspension point where the thread is freed for other work.',
            'Wrap old callback APIs with `withCheckedThrowingContinuation`.',
          ],
          code: {
            lang: 'swift',
            code: 'func loadUser(id: String) async throws -> User {\n    let (data, _) = try await URLSession.shared.data(from: url(for: id))\n    return try JSONDecoder().decode(User.self, from: data)\n}',
          },
          remember: 'Async code that reads like sync code.',
        },
        {
          q: 'What is `@MainActor` and when do you use it?',
          level: 'junior',
          a: '`@MainActor` is a global actor that runs code on the main thread. Mark view models and UI-touching code with it so the compiler guarantees UI updates happen on the main thread.',
          points: [
            'SwiftUI views are already main-actor isolated.',
            'Calling main-actor code from elsewhere requires `await`.',
          ],
          remember: 'UI state lives on the main actor.',
        },
        {
          q: 'What is an actor and what problem does it solve?',
          level: 'mid',
          a: 'An actor is a reference type that protects its mutable state by allowing only one task to access it at a time. It removes data races without manual locks, and outside callers must `await` its methods.',
          points: [
            'Good for shared caches, token stores and counters.',
            'Beware reentrancy: state can change across an `await` inside the actor.',
          ],
          code: {
            lang: 'swift',
            code: 'actor ImageCache {\n    private var images: [URL: UIImage] = [:]\n\n    func image(for url: URL) -> UIImage? { images[url] }\n    func store(_ image: UIImage, for url: URL) { images[url] = image }\n}',
          },
          remember: 'One task at a time inside an actor.',
        },
        {
          q: 'What is the difference between `async let` and a `TaskGroup`?',
          level: 'mid',
          a: '`async let` runs a fixed, known number of child tasks in parallel. A `TaskGroup` handles a dynamic number of child tasks, such as one per item in an array.',
          points: [
            'Both are structured: children are cancelled if the parent is cancelled or exits.',
            'Use `withThrowingTaskGroup` when children can fail.',
          ],
          remember: 'Fixed count: `async let`. Dynamic count: task group.',
        },
        {
          q: 'What does `Sendable` mean and why does strict concurrency checking care?',
          level: 'senior',
          a: '`Sendable` marks a type as safe to pass across concurrency domains, such as between actors or tasks. With strict checking (the default in the Swift 6 language mode), the compiler rejects non-Sendable values crossing isolation boundaries, turning data races into compile errors.',
          points: [
            'Value types with Sendable members are implicitly Sendable.',
            'Classes need immutability or internal locking; `@unchecked Sendable` is an escape hatch you must justify.',
            'Migrate module by module, fixing warnings before switching language mode.',
          ],
          remember: 'Sendable: safe to cross the boundary.',
        },
        {
          q: 'How does task cancellation work in Swift Concurrency?',
          level: 'senior',
          a: 'Cancellation is cooperative: cancelling a task only sets a flag, and the task must check it with `Task.isCancelled` or `try Task.checkCancellation()`. Cancellation propagates to structured child tasks, and SwiftUI cancels a `.task` when its view disappears.',
          points: [
            'Many system APIs like `URLSession` and `Task.sleep` throw `CancellationError` automatically.',
            'Unstructured `Task {}` is not cancelled for you; keep a handle and cancel it.',
            'Use `withTaskCancellationHandler` to cancel non-async work.',
          ],
          remember: 'Cancel sets a flag; your code must check it.',
        },
      ],
    },
  ],
};

export default topic;
