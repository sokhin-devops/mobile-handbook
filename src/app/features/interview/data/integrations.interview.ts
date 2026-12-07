import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'integrations',
  title: 'Packages & integrations',
  icon: 'pi pi-box',
  lede: 'Choosing and managing dependencies, and wiring in the services most apps need: Firebase, push, purchases, maps, payments, social login, analytics, links, media and feature flags.',
  sections: [
    {
      id: 'dependencies',
      title: 'Choosing and managing dependencies',
      short: 'Dependencies',
      questions: [
        {
          q: 'How do you evaluate a third-party package before adding it?',
          level: 'junior',
          a: 'Check maintenance (recent releases, open issues, responsiveness), popularity, license, platform support, size, transitive dependencies and code quality. Ask whether you could write it yourself in an afternoon.',
          points: [
            'On pub.dev look at likes, pub points, verified publisher and supported platforms.',
            'On GitHub check who maintains it and whether a company backs it.',
            'Every dependency is code you now own when it breaks.',
          ],
          remember: 'Maintained, licensed, small, needed.',
        },
        {
          q: 'Where do mobile dependencies come from on each platform?',
          level: 'junior',
          a: 'Flutter uses pub.dev via `pubspec.yaml`. Android uses Maven repositories (Google, Maven Central) via Gradle, often with a version catalog. iOS uses Swift Package Manager, with CocoaPods now in maintenance mode.',
          code: {
            lang: 'plain',
            code: '# gradle/libs.versions.toml\n[versions]\nretrofit = "3.0.0"\n\n[libraries]\nretrofit = { module = "com.squareup.retrofit2:retrofit", version.ref = "retrofit" }',
          },
          remember: 'pub.dev, Maven, SPM.',
        },
        {
          q: 'What do caret ranges and lock files do?',
          level: 'junior',
          a: 'A caret range like `^2.3.0` allows compatible updates (`>=2.3.0 <3.0.0`). A lock file (`pubspec.lock`, `Package.resolved`, Gradle lockfiles) records the exact resolved versions so every build uses the same ones.',
          points: [
            'Commit lock files for apps; packages usually do not.',
            'Semantic versioning: major breaks, minor adds, patch fixes. Not every author follows it.',
          ],
          remember: 'Ranges say what is allowed; the lock file says what is used.',
        },
        {
          q: 'Which licenses should make you cautious in a commercial app?',
          level: 'mid',
          a: 'Copyleft licenses such as GPL and AGPL can require you to release your source. MIT, BSD and Apache 2.0 are permissive. LGPL needs care because of linking rules on mobile.',
          points: [
            'Most licenses require attribution: ship an open source licenses screen (`showLicensePage`, OSS Licenses plugin).',
            'No license means no permission to use.',
            'Check transitive dependencies, not just direct ones.',
          ],
          remember: 'Permissive is easy; copyleft needs legal review.',
        },
        {
          q: 'How do you keep dependencies up to date safely?',
          level: 'mid',
          a: 'Update regularly in small batches with automation such as Dependabot or Renovate, read changelogs for majors, and rely on CI tests before merging.',
          points: [
            '`flutter pub outdated`, Gradle version catalogs and SPM all show available updates.',
            'Falling far behind makes the eventual upgrade much harder.',
            'Platform SDK bumps (target SDK, Xcode) often force updates.',
          ],
          remember: 'Small, frequent, tested updates.',
        },
        {
          q: 'How do you reduce supply-chain security risk from dependencies?',
          level: 'senior',
          a: 'Minimize dependencies, pin versions with lock files, scan for known vulnerabilities, review permissions and native code, and prefer verified publishers. Generate an SBOM for audits.',
          points: [
            'Tools: GitHub dependency review, OSV-Scanner, Snyk.',
            'Watch for typosquatted names and ownership transfers.',
            'SDKs can collect data: you are responsible for privacy manifests and Play Data safety answers.',
          ],
          remember: 'Fewer, pinned, scanned dependencies.',
        },
        {
          q: 'How would you isolate a third-party SDK so you can replace it later?',
          level: 'senior',
          a: 'Wrap it behind your own interface (an adapter) and let the rest of the app depend only on that interface. Keep SDK types out of your domain layer.',
          points: [
            'Typical candidates: analytics, crash reporting, maps, payments.',
            'Makes testing easy with fakes.',
            'Do not over-abstract tiny utilities; wrap what is costly to change.',
          ],
          remember: 'Depend on your interface, not their SDK.',
        },
      ],
    },
    {
      id: 'firebase',
      title: 'Firebase',
      short: 'Firebase',
      questions: [
        {
          q: 'What Firebase services do mobile apps commonly use?',
          level: 'junior',
          a: 'Authentication, Firestore, Cloud Messaging (FCM), Remote Config, Crashlytics, Analytics, Cloud Storage, Cloud Functions and App Check.',
          points: [
            'In Flutter, run `flutterfire configure` to generate `firebase_options.dart`.',
            'Native apps use `google-services.json` and `GoogleService-Info.plist`.',
          ],
          remember: 'Auth, data, messaging, config, crashes.',
        },
        {
          q: 'How do Firestore security rules work?',
          level: 'mid',
          a: 'Rules run on Google servers for every client read and write and decide access based on `request.auth`, the request data and existing documents. Without correct rules, anyone with your config can read your data.',
          code: {
            lang: 'plain',
            code: 'match /users/{uid}/notes/{noteId} {\n  allow read, write: if request.auth != null\n                     && request.auth.uid == uid;\n}',
          },
          points: [
            'The Firebase config in the app is public; rules are the real security.',
            'Rules are not filters: queries must match what rules allow.',
            'Test rules with the emulator suite.',
          ],
          remember: 'The config is public; the rules are your security.',
        },
        {
          q: 'How does Firestore handle offline use?',
          level: 'mid',
          a: 'Firestore caches data locally and queues writes while offline, applying them to the local cache immediately and syncing when back online. Conflicts default to last write wins per document.',
          points: [
            'Persistence is on by default on mobile.',
            'Transactions need the server; they fail offline.',
            'Snapshot metadata tells you if data is from cache or has pending writes.',
          ],
          remember: 'Firestore writes locally first, syncs later.',
        },
        {
          q: 'What is Remote Config good for, and what are its pitfalls?',
          level: 'mid',
          a: 'It changes app behavior without a release: feature flags, copy, thresholds, force-update versions and A/B tests. Pitfalls are stale values, fetch throttling and treating it as secure.',
          points: [
            'Ship in-app defaults so the app works before the first fetch.',
            'Activate fetched values at a predictable time, such as next launch, to avoid UI jumping.',
            'Real-time Remote Config listeners can push updates.',
          ],
          remember: 'Defaults in the app, overrides from the server.',
        },
        {
          q: 'What does Firebase App Check do?',
          level: 'senior',
          a: 'App Check attaches an attestation token from App Attest/DeviceCheck or Play Integrity to requests, so Firebase services and your own backend can reject traffic not coming from your genuine app.',
          points: [
            'Roll out in monitoring mode first, then enforce.',
            'Use debug providers for emulators and CI.',
            'It reduces abuse; it does not replace auth or security rules.',
          ],
          remember: 'App Check proves the app; auth proves the user.',
        },
        {
          q: 'When would you not choose Firebase?',
          level: 'senior',
          a: 'When you need complex relational queries, strict data residency, predictable costs at high read volume, or want to avoid vendor lock-in. Alternatives include Supabase, AWS Amplify or your own backend.',
          points: [
            'Firestore bills per document read: chatty listeners get expensive.',
            'Firebase Data Connect adds PostgreSQL if you need SQL in Firebase.',
          ],
          remember: 'Great for speed; check queries, cost and lock-in.',
        },
      ],
    },
    {
      id: 'push',
      title: 'Push notifications',
      short: 'Push',
      questions: [
        {
          q: 'How does a push notification reach a device?',
          level: 'junior',
          a: 'The app registers with the OS push service and gets a device token, sends it to your server, and your server sends messages through FCM or APNs, which deliver them to the device.',
          points: [
            'FCM can deliver to both Android and iOS (it forwards to APNs).',
            'Tokens change: send updated tokens to the server on refresh.',
          ],
          remember: 'Token to server, server to FCM/APNs, APNs to device.',
        },
        {
          q: 'How do notification permissions differ on iOS and Android?',
          level: 'junior',
          a: 'iOS always requires a runtime permission prompt. Android 13 and later require the `POST_NOTIFICATIONS` runtime permission; earlier versions allowed notifications by default.',
          points: [
            'Ask in context, after explaining the value, not on first launch.',
            'iOS provisional authorization delivers quietly without a prompt.',
            'Android requires notification channels for user control.',
          ],
          remember: 'Ask at the moment it makes sense.',
        },
        {
          q: 'What is the difference between notification and data messages?',
          level: 'mid',
          a: 'Notification messages are displayed by the system automatically when the app is in the background. Data messages carry custom key-value data that your app handles in code.',
          code: {
            lang: 'plain',
            code: '{\n  "message": {\n    "token": "fcm-token",\n    "notification": {"title": "New reply", "body": "Ana answered"},\n    "data": {"route": "/threads/42"},\n    "apns": {"payload": {"aps": {"mutable-content": 1}}}\n  }\n}',
          },
          points: [
            'Background data-only messages are not guaranteed: iOS throttles silent pushes heavily.',
            'Never rely on push for critical data sync; fetch on launch too.',
          ],
          remember: 'Notification shows itself; data needs your code.',
        },
        {
          q: 'How do you open a specific screen when the user taps a notification?',
          level: 'mid',
          a: 'Include a route or deep link in the payload and handle it in both cases: when the tap launches the app from terminated state and when it resumes a running app.',
          code: {
            lang: 'dart',
            code: "final initial = await FirebaseMessaging.instance.getInitialMessage();\nif (initial != null) router.go(initial.data['route'] ?? '/');\n\nFirebaseMessaging.onMessageOpenedApp.listen((m) {\n  router.go(m.data['route'] ?? '/');\n});",
          },
          points: [
            'Reuse your deep link router so notifications and links share one path.',
            'Validate the route and check auth before navigating.',
          ],
          remember: 'Handle cold start and warm start, through one router.',
        },
        {
          q: 'How do you show rich notifications with images on iOS?',
          level: 'senior',
          a: 'Send `mutable-content: 1` and add a Notification Service Extension that downloads the image, attaches it as `UNNotificationAttachment` and returns the modified content within the time limit.',
          points: [
            'The extension is also where you decrypt end-to-end encrypted payloads.',
            'On Android, `BigPictureStyle` handles images directly.',
            'Always provide fallback text if the download fails.',
          ],
          remember: 'mutable-content + service extension = rich push.',
        },
        {
          q: 'How would you design a notification system for millions of users?',
          level: 'senior',
          a: 'Store tokens per device and user, send through a queue with batching and rate limits, remove invalid tokens on error responses, respect user preferences and quiet hours, and track delivery and open rates.',
          points: [
            'Use FCM topics or segments for broadcasts instead of per-token loops.',
            'Make sends idempotent to avoid duplicate notifications on retries.',
            'Use `collapse_key` / `apns-collapse-id` to replace outdated notifications.',
          ],
          remember: 'Queue, batch, clean tokens, respect preferences.',
        },
      ],
    },
    {
      id: 'purchases',
      title: 'In-app purchases and subscriptions',
      short: 'Purchases',
      questions: [
        {
          q: 'What product types do app stores support?',
          level: 'junior',
          a: 'Consumables (coins), non-consumables (unlock forever), auto-renewable subscriptions and, on iOS, non-renewing subscriptions.',
          points: [
            'Digital goods used in the app must use store billing in most regions.',
            'Physical goods and services use regular payments such as Stripe.',
          ],
          remember: 'Digital goods go through the store.',
        },
        {
          q: 'How do you make a purchase with StoreKit 2?',
          level: 'mid',
          a: 'Load products with `Product.products(for:)`, call `purchase()`, verify the transaction result, unlock content, then call `finish()`. Listen to `Transaction.updates` for renewals and purchases made elsewhere.',
          code: {
            lang: 'swift',
            code: 'let product = try await Product.products(for: ["pro.monthly"]).first!\nswitch try await product.purchase() {\ncase .success(let result):\n    if case .verified(let tx) = result {\n        await entitlements.grant(tx.productID)\n        await tx.finish()\n    }\ncase .pending, .userCancelled: break\n@unknown default: break\n}',
          },
          points: [
            '`Transaction.currentEntitlements` tells you what the user owns.',
            'Unfinished transactions are redelivered.',
          ],
          remember: 'Purchase, verify, grant, finish.',
        },
        {
          q: 'What must you do after a purchase with Google Play Billing?',
          level: 'mid',
          a: 'Verify the purchase, grant entitlement, then acknowledge it within three days (or consume it for consumables). Unacknowledged purchases are refunded automatically.',
          points: [
            'Handle `PENDING` purchases (cash payments) and grant only when `PURCHASED`.',
            'Query purchases on app start to catch ones missed while the app was closed.',
          ],
          remember: 'Acknowledge within three days or it is refunded.',
        },
        {
          q: 'Why validate purchases on a server?',
          level: 'mid',
          a: 'Client-side checks can be bypassed. The server verifies signed transactions with the App Store Server API or Google Play Developer API and stores the entitlement against the user account.',
          points: [
            'Lets entitlements follow the user across devices and platforms.',
            'Prevents replayed or forged receipts.',
          ],
          remember: 'Never trust the client with what was paid for.',
        },
        {
          q: 'How do you keep subscription status accurate over time?',
          level: 'senior',
          a: 'Subscribe to App Store Server Notifications V2 and Google Real-time Developer Notifications, update entitlements on renewals, refunds, grace periods and cancellations, and reconcile periodically.',
          points: [
            'States to model: active, grace period, billing retry, paused (Android), expired, revoked.',
            'Keep access during grace period to avoid churn.',
          ],
          remember: 'The store pushes state changes; listen to them.',
        },
        {
          q: 'When would you use RevenueCat or a similar service?',
          level: 'senior',
          a: 'When you want cross-platform entitlements, server validation, webhooks, paywall experiments and analytics without building and maintaining the backend yourself.',
          points: [
            'Trade-off: revenue share or fees and a dependency on a vendor.',
            'Alternatives: Adapty, Qonversion, or your own server.',
            'Still model entitlements, not product IDs, in your app.',
          ],
          remember: 'Buy the billing backend unless billing is your product.',
        },
      ],
    },
    {
      id: 'maps-location',
      title: 'Maps and location',
      short: 'Location',
      questions: [
        {
          q: 'Which map SDKs are commonly used?',
          level: 'junior',
          a: 'Google Maps SDK on Android and iOS (`google_maps_flutter` in Flutter), MapKit on iOS, and Mapbox or MapLibre for custom styles and offline maps.',
          points: [
            'Google Maps needs an API key restricted to your app signatures and bundle IDs.',
            '`flutter_map` with OpenStreetMap tiles avoids vendor lock-in; check tile usage policies.',
          ],
          remember: 'Google, Apple or Mapbox: restrict your keys.',
        },
        {
          q: 'How do location permissions work?',
          level: 'junior',
          a: 'Users grant foreground ("while using") or background ("always") access, and precise or approximate accuracy. You request foreground first and background separately.',
          points: [
            'iOS needs `NSLocationWhenInUseUsageDescription` (and `Always` variant) in Info.plist.',
            'Android needs `ACCESS_FINE_LOCATION`/`ACCESS_COARSE_LOCATION` and separately `ACCESS_BACKGROUND_LOCATION`.',
            'Handle approximate location gracefully.',
          ],
          remember: 'Foreground first, background later, explain why.',
        },
        {
          q: 'How do you get location updates efficiently?',
          level: 'mid',
          a: 'Request the lowest accuracy and frequency that meets the need, stop updates when not needed, and use system features like significant-change or geofencing instead of continuous GPS.',
          code: {
            lang: 'swift',
            code: 'for try await update in CLLocationUpdate.liveUpdates(.otherNavigation) {\n    guard let location = update.location else { continue }\n    tracker.record(location)\n    if tracker.isDone { break }\n}',
          },
          points: [
            'On Android use the Fused Location Provider with a suitable `Priority`.',
            'GPS is one of the biggest battery drains.',
          ],
          remember: 'Least accuracy, least often, stop early.',
        },
        {
          q: 'How do you render many markers without slowing the map?',
          level: 'mid',
          a: 'Cluster markers, load only those in the visible region, reuse marker icons, and debounce camera-move queries.',
          points: [
            'Google Maps Utils and MapKit both support clustering.',
            'Thousands of custom bitmap markers cost memory.',
          ],
          remember: 'Cluster and load only what is visible.',
        },
        {
          q: 'How would you implement background location tracking for a delivery app?',
          level: 'senior',
          a: 'On Android use a foreground service of type `location` with a persistent notification. On iOS enable the location background mode with `allowsBackgroundLocationUpdates`. Batch uploads, and justify the use to app review.',
          points: [
            'Both stores review background location strictly and require a clear user benefit.',
            'Persist points locally and upload in batches to survive bad networks.',
            'Adapt frequency to speed and battery.',
          ],
          remember: 'Visible service, strict review, batched uploads.',
        },
        {
          q: 'How do geofences work and what are their limits?',
          level: 'senior',
          a: 'You register circular regions with the OS, which wakes your app on enter or exit even when it is not running. Limits include about 20 regions per app on iOS, 100 on Android, and delayed or imprecise triggers.',
          points: [
            'Re-register geofences after reboot on Android.',
            'Rotate a nearby subset when you have more locations than the limit.',
          ],
          remember: 'OS-managed regions: cheap, limited, imprecise.',
        },
      ],
    },
    {
      id: 'payments-login',
      title: 'Payments and social login',
      short: 'Payments',
      questions: [
        {
          q: 'When must you use store billing versus a payment provider like Stripe?',
          level: 'junior',
          a: 'Digital goods and features consumed in the app generally require store billing. Physical goods, real-world services and person-to-person payments use providers such as Stripe, Adyen or Braintree.',
          points: [
            'Rules vary by region and change over time, such as external purchase links in the US and EU.',
            'Check current App Store and Play policies before designing checkout.',
          ],
          remember: 'Digital in the app: store. Physical world: Stripe.',
        },
        {
          q: 'When is Sign in with Apple required?',
          level: 'junior',
          a: 'Apple requires an equivalent privacy-focused login option when an app offers third-party social logins such as Google or Facebook, with some exceptions such as company-only accounts.',
          points: [
            'Users may hide their email behind a relay address.',
            'The name is returned only on the first sign-in: store it then.',
          ],
          remember: 'Offer Google login on iOS, offer Apple too.',
        },
        {
          q: 'How does a typical Stripe payment flow work on mobile?',
          level: 'mid',
          a: 'Your server creates a PaymentIntent and returns its client secret. The app presents the Payment Sheet with that secret, and your server confirms fulfillment via webhooks.',
          points: [
            'Never put the secret API key in the app; only the publishable key.',
            'Webhooks are the source of truth, not the client callback.',
            'The SDK handles 3D Secure and card data, keeping you out of PCI scope.',
          ],
          remember: 'Server creates, app presents, webhook confirms.',
        },
        {
          q: 'What do Apple Pay and Google Pay add?',
          level: 'mid',
          a: 'They let users pay with stored cards using biometrics, returning an encrypted token that your payment provider processes. They raise conversion and reduce card entry.',
          points: [
            'Apple Pay needs a merchant ID and a capability; Google Pay needs production approval.',
            'Most providers expose them through the same payment sheet.',
          ],
          remember: 'One tap, tokenized card, provider processes it.',
        },
        {
          q: 'How do you integrate social login securely?',
          level: 'mid',
          a: 'Use the official SDK or Credential Manager to get an ID token, send it to your server, and verify its signature, audience and expiry before creating your own session.',
          points: [
            'On Android, Credential Manager replaces the legacy Google Sign-In APIs.',
            'Use a nonce to prevent replay, especially with Sign in with Apple.',
            'Link providers to one account by verified email carefully.',
          ],
          remember: 'Verify the ID token on the server, then issue your own session.',
        },
        {
          q: 'How do passkeys change authentication on mobile?',
          level: 'senior',
          a: 'Passkeys are WebAuthn credentials synced by the platform and unlocked with biometrics. They resist phishing and remove passwords, and are supported through Credential Manager on Android and `ASAuthorization` on iOS.',
          points: [
            'Requires associated domains (iOS) and Digital Asset Links (Android).',
            'Keep a recovery path for users who lose all devices.',
          ],
          remember: 'Passkeys: phishing-resistant, no password to steal.',
        },
        {
          q: 'What must you support for account deletion?',
          level: 'senior',
          a: 'Both stores require apps with account creation to offer in-app account deletion, and Google Play also requires a web deletion link. With Sign in with Apple you should revoke the Apple token.',
          points: [
            'Explain what data is deleted and retained, and how long it takes.',
            'Cancel or explain active subscriptions, which the stores manage separately.',
          ],
          remember: 'If users can sign up, they must be able to delete.',
        },
      ],
    },
    {
      id: 'analytics-crash',
      title: 'Analytics and crash reporting',
      short: 'Analytics',
      questions: [
        {
          q: 'What crash reporting tools are common, and what do they capture?',
          level: 'junior',
          a: 'Firebase Crashlytics, Sentry, Bugsnag and Datadog capture crashes, non-fatal errors, stack traces, device info and breadcrumbs leading up to the error.',
          points: [
            'Sentry also offers performance tracing and session replay.',
            'Report caught exceptions too, not only crashes.',
          ],
          remember: 'Crashes, non-fatals, breadcrumbs.',
        },
        {
          q: 'Why do you need to upload symbol files?',
          level: 'mid',
          a: 'Release builds are obfuscated or stripped, so stack traces are unreadable without the mapping: dSYMs for iOS, R8 mapping files for Android, and split debug info for Flutter.',
          code: {
            lang: 'plain',
            code: 'flutter build appbundle --obfuscate \\\n  --split-debug-info=build/symbols\n# then upload build/symbols with the crash tool CLI',
          },
          points: [
            'Automate uploads in CI for every release build.',
            'Missing symbols make crash triage nearly impossible.',
          ],
          remember: 'No symbols, no readable stack traces.',
        },
        {
          q: 'How do you design an analytics event schema?',
          level: 'mid',
          a: 'Define a small, documented set of events with consistent naming (such as `object_action`), typed parameters and clear owners. Wrap tracking behind one interface.',
          points: [
            'Tracking plans prevent duplicate and misspelled events.',
            'Tools: Firebase Analytics, Amplitude, Mixpanel, PostHog.',
            'Never send personal data such as emails in event parameters.',
          ],
          remember: 'Few events, consistent names, one tracking interface.',
        },
        {
          q: 'How do privacy rules affect analytics and SDKs?',
          level: 'senior',
          a: 'You need consent where required (GDPR), App Tracking Transparency before cross-app tracking on iOS, accurate privacy manifests and nutrition labels, and Play Data safety declarations covering all SDKs.',
          points: [
            'Third-party SDKs on Apple required-reason lists must ship privacy manifests and signatures.',
            'Initialize tracking SDKs only after consent.',
            'Provide opt-out in settings.',
          ],
          remember: 'Consent first, declare everything, including your SDKs.',
        },
        {
          q: 'How would you investigate a crash that only happens for 1% of users?',
          level: 'senior',
          a: 'Segment the crash by OS, device, app version and locale, read breadcrumbs and custom keys, reproduce with matching conditions, and add targeted logging or a feature flag to narrow it down.',
          points: [
            'Watch crash-free users by release to catch regressions early.',
            'Use staged rollouts so you can halt a bad release.',
            'Out-of-memory and ANR issues need separate monitoring.',
          ],
          remember: 'Segment, reproduce, instrument, roll out slowly.',
        },
      ],
    },
    {
      id: 'deep-links',
      title: 'Deep links, universal links and app links',
      short: 'Deep links',
      questions: [
        {
          q: 'What is the difference between a custom URL scheme and a universal or app link?',
          level: 'junior',
          a: 'A custom scheme (`myapp://`) can be claimed by any app and fails if the app is missing. Universal links (iOS) and App Links (Android) are verified `https` URLs that open your app or fall back to the website.',
          points: [
            'Verified links are more secure and have a web fallback.',
            'Custom schemes are still used for OAuth redirects in some setups.',
          ],
          remember: 'Verified https links beat custom schemes.',
        },
        {
          q: 'How do you set up universal links and App Links?',
          level: 'mid',
          a: 'Host an `apple-app-site-association` file and an `assetlinks.json` file on your domain over HTTPS, add the associated domains entitlement on iOS and an `autoVerify` intent filter on Android.',
          code: {
            lang: 'plain',
            code: '// https://example.com/.well-known/assetlinks.json\n[{\n  "relation": ["delegate_permission/common.handle_all_urls"],\n  "target": {\n    "namespace": "android_app",\n    "package_name": "com.example.app",\n    "sha256_cert_fingerprints": ["AB:CD:..."]\n  }\n}]',
          },
          points: [
            'Use the Play App Signing certificate fingerprint, not just your upload key.',
            'Serve files without redirects and with the correct content type.',
          ],
          remember: 'Files on the domain, entitlement in the app.',
        },
        {
          q: 'How do you handle deep links in a Flutter app?',
          level: 'mid',
          a: 'Enable platform deep linking and let a router such as `go_router` map incoming paths to screens. Handle both cold starts and links received while running.',
          points: [
            'Guard protected routes: redirect to login, then continue to the link.',
            'Validate parameters; links are untrusted input.',
          ],
          remember: 'The router owns the URL.',
        },
        {
          q: 'What are deferred deep links, and how do you implement them now that Firebase Dynamic Links is gone?',
          level: 'senior',
          a: 'A deferred deep link survives an install: the user taps a link, installs the app, and lands on the intended content on first launch. Use providers such as Branch, AppsFlyer or Adjust, or the Play Install Referrer plus your own server.',
          points: [
            'Firebase Dynamic Links shut down in August 2025.',
            'iOS has no install referrer; providers rely on probabilistic or clipboard methods with privacy limits.',
          ],
          remember: 'Link, install, still land in the right place.',
        },
        {
          q: 'What security issues come with deep links?',
          level: 'senior',
          a: 'Links are untrusted input: attackers can trigger actions, inject parameters or open internal screens. Never perform sensitive actions from a link without confirmation and auth.',
          points: [
            'Allowlist routes and validate every parameter.',
            'Do not load arbitrary URLs from links into WebViews.',
            'Custom schemes can be hijacked by another app.',
          ],
          remember: 'Treat every link like a stranger at the door.',
        },
      ],
    },
    {
      id: 'media-flags',
      title: 'Media, feature flags and A/B testing',
      short: 'Media & flags',
      questions: [
        {
          q: 'How do you let users pick photos without broad storage permissions?',
          level: 'junior',
          a: 'Use the system photo picker: `PhotosPicker` on iOS and the Android Photo Picker. They need no permission because the user picks specific items. In Flutter, `image_picker` uses them.',
          code: {
            lang: 'kotlin',
            code: 'val pick = rememberLauncherForActivityResult(\n    ActivityResultContracts.PickVisualMedia()\n) { uri -> uri?.let(viewModel::onPhotoPicked) }\n\nButton(onClick = {\n    pick.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))\n}) { Text("Choose photo") }',
          },
          points: [
            'Google Play restricts broad photo and video permissions to apps that truly need them.',
            'iOS limited library access lets users share only some photos.',
          ],
          remember: 'System picker: no permission needed.',
        },
        {
          q: 'How do you handle camera capture in an app?',
          level: 'mid',
          a: 'For simple capture use the system camera intent or `image_picker`. For custom UI use CameraX on Android, AVFoundation on iOS, or the `camera` plugin in Flutter, with runtime camera permission.',
          points: [
            'Add `NSCameraUsageDescription` on iOS and request `CAMERA` on Android.',
            'Release the camera when the screen pauses.',
          ],
          remember: 'System camera for simple, CameraX/AVFoundation for custom.',
        },
        {
          q: 'How do you upload large images or videos efficiently?',
          level: 'mid',
          a: 'Resize and compress before upload, upload directly to object storage with a presigned URL, use chunked or resumable uploads, and run them as background work.',
          points: [
            'Background `URLSession` and WorkManager continue uploads when the app is backgrounded.',
            'Strip EXIF location data unless the user wants it shared.',
            'Protocols such as tus support resumable uploads.',
          ],
          remember: 'Compress, presign, chunk, background.',
        },
        {
          q: 'How do you play video, including streaming?',
          level: 'mid',
          a: 'Use Media3 ExoPlayer on Android, AVPlayer on iOS, and `video_player` (or `media_kit`) in Flutter, streaming HLS or DASH for adaptive bitrate.',
          points: [
            'HLS adapts quality to bandwidth.',
            'DRM needs Widevine on Android and FairPlay on iOS.',
          ],
          remember: 'Native players plus adaptive streams.',
        },
        {
          q: 'What are feature flags used for in mobile apps?',
          level: 'junior',
          a: 'Turning features on or off remotely, rolling out gradually, gating by user segment and killing a broken feature without a new release.',
          points: [
            'Tools: Firebase Remote Config, LaunchDarkly, Statsig, Unleash, PostHog.',
            'Remove flags after rollout to avoid dead code.',
          ],
          remember: 'Ship dark, turn on remotely.',
        },
        {
          q: 'How do you run a reliable A/B test in a mobile app?',
          level: 'senior',
          a: 'Define one primary metric and a hypothesis, assign users to variants deterministically and stickily, log exposure when the user actually sees the variant, and run until reaching the planned sample size.',
          points: [
            'Peeking and stopping early inflates false positives.',
            'Assignment must be stable across launches and devices for logged-in users.',
            'Watch guardrail metrics such as crashes and retention.',
          ],
          remember: 'Sticky assignment, logged exposure, planned sample size.',
        },
        {
          q: 'How would you design feature flags so a bad flag cannot break the app?',
          level: 'senior',
          a: 'Ship safe in-app defaults, cache the last known values, type-check and validate remote values, and evaluate flags in one place behind an interface.',
          points: [
            'Never block app startup waiting on a flag fetch.',
            'Keep flags out of security decisions; they are client-visible.',
            'Log flag values with crash reports for debugging.',
          ],
          remember: 'Safe defaults, cached values, never block startup.',
        },
      ],
    },
    {
      id: 'webviews',
      title: 'WebViews and embedded web content',
      short: 'WebViews',
      intro: 'When and how to embed web content safely, and how native and web code talk to each other.',
      questions: [
        {
          q: 'Which WebView options exist on each platform?',
          level: 'junior',
          a: 'Android uses `android.webkit.WebView`, iOS uses `WKWebView` (the old `UIWebView` is removed), and Flutter typically uses the `webview_flutter` plugin that wraps both.',
          points: [
            'Android WebView is updated through the Play Store, separately from the OS.',
            'Every iOS browser engine view is WebKit-based.',
          ],
          remember: 'Android WebView, iOS WKWebView, Flutter wraps both.',
        },
        {
          q: 'When should you open a link in an in-app browser tab instead of a WebView?',
          level: 'junior',
          a: 'Use Custom Tabs on Android or `SFSafariViewController` on iOS for external pages and OAuth sign-in; use a WebView only for your own content that needs native integration.',
          points: [
            'Browser tabs share cookies and saved passwords with the browser.',
            'Your app cannot read or inject script into a browser tab, which protects users.',
            'Google and other providers block OAuth inside embedded WebViews.',
          ],
          remember: 'Other people\'s pages go in a browser tab, yours can go in a WebView.',
        },
        {
          q: 'How do native code and JavaScript communicate in a WebView?',
          level: 'mid',
          a: 'Native calls into the page with `evaluateJavascript` (Android) or `evaluateJavaScript` (iOS), and the page calls native through a registered bridge such as `addJavascriptInterface` or a `WKScriptMessageHandler`.',
          code: {
            lang: 'swift',
            code: "let config = WKWebViewConfiguration()\nconfig.userContentController.add(handler, name: \"app\")\nlet webView = WKWebView(frame: .zero, configuration: config)\n// JS: window.webkit.messageHandlers.app.postMessage({ type: 'close' })",
          },
          points: [
            'Treat every message from the page as untrusted input.',
            'Use a small, versioned message format such as JSON with a type field.',
          ],
          remember: 'Evaluate script one way, message handler the other way.',
        },
        {
          q: 'How do you restrict which URLs a WebView can load?',
          level: 'mid',
          a: 'Intercept navigation (`shouldOverrideUrlLoading` on Android, `decidePolicyFor navigationAction` on iOS), allow only your trusted HTTPS hosts, and send everything else to the system browser.',
          code: {
            lang: 'kotlin',
            code: "webView.webViewClient = object : WebViewClient() {\n  override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {\n    val host = request.url.host ?: return true\n    if (host == \"app.example.com\") return false\n    startActivity(Intent(Intent.ACTION_VIEW, request.url))\n    return true\n  }\n}",
          },
          points: [
            'Compare the parsed host exactly, not with `contains`.',
            'Block `file://` and `javascript:` URLs from untrusted sources.',
          ],
          remember: 'Allowlist hosts, push the rest to the browser.',
        },
        {
          q: 'What are the main security risks of a JavaScript bridge?',
          level: 'senior',
          a: 'If untrusted content loads in the WebView, it can call every exposed native method, so a bridge can leak tokens or trigger actions; expose minimal methods, check the origin of each call and never load third-party content in a bridged WebView.',
          points: [
            'On Android, prefer `WebViewCompat.addWebMessageListener` with allowed origin rules over `addJavascriptInterface`.',
            'Keep file access and universal file access disabled.',
            'Do not pass long-lived auth tokens into the page.',
          ],
          remember: 'A bridge is an API: any page you load can call it.',
        },
        {
          q: 'When does a hybrid screen in a WebView make sense, and what does it cost?',
          level: 'senior',
          a: 'It fits content that changes often or is shared with the web, such as help pages, checkout or campaign pages; the cost is weaker performance, offline support, accessibility and native feel, plus review risk if the app is mostly a website.',
          points: [
            'Preload or cache web content so screens do not open blank.',
            'Match native navigation, back handling and theming.',
            'Apple can reject apps that are only a wrapped website.',
          ],
          remember: 'Web for content that changes, native for core flows.',
        },
      ],
    },
  ],
};

export default topic;
