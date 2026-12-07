import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'android',
  title: 'Android & Jetpack Compose',
  tone: 'co',
  lede: 'The Android platform and modern UI with Jetpack Compose: lifecycle, state, navigation, Jetpack libraries, networking, performance, testing and Play release.',
  sections: [
    {
      id: 'lifecycle',
      title: 'Components & lifecycle',
      short: 'Lifecycle',
      intro: 'Activities, process death and configuration changes.',
      questions: [
        {
          q: 'What are the four main Android app components?',
          level: 'junior',
          a: 'Activities (screens), services (background work), broadcast receivers (system or app events) and content providers (shared data). Each is declared in the manifest and can be an entry point into the app.',
          points: [
            'Modern apps usually have a single activity hosting Compose screens.',
            'Most background work belongs in WorkManager rather than a custom service.',
          ],
          remember: 'Activity, Service, Receiver, Provider: four doors into your app.',
        },
        {
          q: 'Describe the Activity lifecycle callbacks.',
          level: 'junior',
          a: '`onCreate`, `onStart`, `onResume` as the activity becomes visible and interactive, then `onPause`, `onStop` and `onDestroy` as it leaves. The system may kill a stopped activity process at any time.',
          points: [
            'Start UI-related observation in `onStart`, stop in `onStop`.',
            'Use `repeatOnLifecycle` or `collectAsStateWithLifecycle` instead of manual callbacks.',
          ],
          remember: 'Create, start, resume; pause, stop, destroy.',
        },
        {
          q: 'What happens on a configuration change such as rotation?',
          level: 'junior',
          a: 'By default the activity is destroyed and recreated with the new configuration. `ViewModel` instances survive, but plain fields and `remember` state do not.',
          points: [
            'Use `rememberSaveable` or `SavedStateHandle` for UI state.',
            'Avoid `android:configChanges` as a shortcut; it hides bugs.',
          ],
          remember: 'Rotation recreates the activity; the ViewModel survives.',
        },
        {
          q: 'What is process death, and how do you handle it?',
          level: 'mid',
          a: 'When the app is in the background, the system can kill its process to reclaim memory, and restore the task later. ViewModels are lost, so small UI state must be saved with `SavedStateHandle` or `rememberSaveable`, and data reloaded from persistent storage.',
          points: [
            'Test with "Don\'t keep activities" or `adb shell am kill <package>`.',
            'Saved state is a Bundle: keep it small (well under 1 MB).',
            'Store only ids and inputs, not large objects.',
          ],
          remember: 'Process death: save ids, reload data.',
        },
        {
          q: 'What does `ViewModel` survive, and what does it not?',
          level: 'mid',
          a: 'A ViewModel survives configuration changes and is cleared when its owner, such as a navigation destination, is finished. It does not survive process death on its own.',
          points: [
            'Never hold an `Activity` or `View` reference: it leaks.',
            'Use `viewModelScope` for work that ends when the ViewModel clears.',
          ],
          remember: 'ViewModel outlives rotation, not process death.',
        },
        {
          q: 'How do you safely collect flows in the UI layer?',
          level: 'mid',
          a: 'In Compose use `collectAsStateWithLifecycle()`, which stops collecting when the lifecycle drops below STARTED. In views use `repeatOnLifecycle(Lifecycle.State.STARTED)`.',
          points: [
            '`lifecycleScope.launch { flow.collect {} }` keeps collecting in the background.',
            'Stopping collection lets `WhileSubscribed` stop upstream work.',
          ],
          remember: 'Collect only while the user can see it.',
        },
        {
          q: 'What changed with edge-to-edge and predictive back on recent Android versions?',
          level: 'senior',
          a: 'Apps targeting Android 15+ are edge-to-edge by default, so you must handle window insets yourself. Predictive back shows a preview of the destination, so apps should use `OnBackPressedDispatcher` or `BackHandler` instead of overriding `onBackPressed`.',
          points: [
            'Call `enableEdgeToEdge()` and apply `WindowInsets` padding.',
            'Material 3 components like `Scaffold` handle insets for you.',
            'Opt in with `android:enableOnBackInvokedCallback`.',
          ],
          remember: 'Draw behind the bars, pad with insets.',
        },
      ],
    },
    {
      id: 'compose-fundamentals',
      title: 'Compose fundamentals',
      short: 'Compose',
      intro: 'Composition, recomposition, stability and side effects.',
      questions: [
        {
          q: 'What is a composable function?',
          level: 'junior',
          a: 'A function annotated `@Composable` that describes UI from its inputs. The Compose runtime calls it to build and update a tree of UI nodes.',
          points: [
            'It returns `Unit` and emits UI instead of returning views.',
            'It should be fast, idempotent and free of side effects.',
            'Name it with a noun in PascalCase.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Composable\nfun Greeting(name: String, modifier: Modifier = Modifier) {\n    Text("Hello, $name", modifier = modifier)\n}',
          },
          remember: 'UI is a function of state.',
        },
        {
          q: 'What is recomposition?',
          level: 'junior',
          a: 'When state read by a composable changes, Compose calls that composable again to update the UI. It skips composables whose inputs did not change.',
          points: [
            'Recomposition can happen often and in any order.',
            'Never rely on it running or not running for logic.',
          ],
          remember: 'State changes, functions re-run, UI updates.',
        },
        {
          q: 'What is the difference between `remember` and `rememberSaveable`?',
          level: 'junior',
          a: '`remember` keeps a value across recompositions but loses it when the composable leaves composition or the activity is recreated. `rememberSaveable` also saves it in the saved instance state Bundle.',
          points: [
            'Saveable values must be Bundle-compatible or use a `Saver`.',
            'Pass keys to `remember(key)` to recompute when inputs change.',
          ],
          code: {
            lang: 'kotlin',
            code: 'var query by rememberSaveable { mutableStateOf("") }\nTextField(value = query, onValueChange = { query = it })',
          },
          remember: 'remember survives recomposition; rememberSaveable survives recreation.',
        },
        {
          q: 'What does stability mean in Compose, and why does it matter?',
          level: 'mid',
          a: 'A type is stable when Compose can trust that equal instances mean unchanged data, which lets it skip recomposition. Unstable parameters, such as classes with `var` or from modules not compiled with Compose, can block skipping.',
          points: [
            'Strong skipping mode (default since Kotlin 2.0.20) lets composables with unstable params skip using instance equality.',
            'Use immutable data classes and `kotlinx.collections.immutable` for lists.',
            'A stability configuration file can mark external types stable.',
          ],
          remember: 'Stable inputs let Compose skip work.',
        },
        {
          q: 'Compare `LaunchedEffect`, `DisposableEffect` and `SideEffect`.',
          level: 'mid',
          a: '`LaunchedEffect(key)` runs a coroutine when it enters composition or the key changes. `DisposableEffect` registers something and must clean it up in `onDispose`. `SideEffect` runs after every successful recomposition to sync with non-Compose code.',
          points: [
            'Use `rememberCoroutineScope` for coroutines started from callbacks like clicks.',
            '`rememberUpdatedState` reads the latest lambda in a long-lived effect.',
          ],
          code: {
            lang: 'kotlin',
            code: 'DisposableEffect(lifecycleOwner) {\n    val obs = LifecycleEventObserver { _, e -> onEvent(e) }\n    lifecycleOwner.lifecycle.addObserver(obs)\n    onDispose { lifecycleOwner.lifecycle.removeObserver(obs) }\n}',
          },
          remember: 'Launched for coroutines, Disposable for cleanup, SideEffect for syncing.',
        },
        {
          q: 'What is `derivedStateOf` and when should you use it?',
          level: 'mid',
          a: 'It creates state computed from other state, and only notifies readers when the result actually changes. Use it when the input changes more often than the output, such as scroll position to "show button".',
          code: {
            lang: 'kotlin',
            code: 'val showTop by remember {\n    derivedStateOf { listState.firstVisibleItemIndex > 0 }\n}',
          },
          remember: 'derivedStateOf filters noisy state into meaningful changes.',
        },
        {
          q: 'What are the three phases of a Compose frame, and how can you skip some?',
          level: 'senior',
          a: 'Composition decides what to show, layout measures and places, and drawing renders. Reading state in a later phase, for example with lambda modifiers like `Modifier.offset { }` or `drawBehind`, skips composition for that change.',
          points: [
            'Defer state reads by passing lambdas instead of values.',
            'Animations that update every frame should not trigger recomposition.',
          ],
          remember: 'Read state as late as possible.',
        },
      ],
    },
    {
      id: 'state-architecture',
      title: 'State hoisting & architecture',
      short: 'State',
      intro: 'Unidirectional data flow with ViewModel and StateFlow.',
      questions: [
        {
          q: 'What is state hoisting?',
          level: 'junior',
          a: 'Moving state out of a composable to its caller, passing the value down and events up as lambdas. The composable becomes stateless, reusable and easy to preview and test.',
          code: {
            lang: 'kotlin',
            code: '@Composable\nfun Counter(count: Int, onIncrement: () -> Unit) {\n    Button(onClick = onIncrement) { Text("Count: $count") }\n}',
          },
          remember: 'State down, events up.',
        },
        {
          q: 'What is unidirectional data flow (UDF)?',
          level: 'junior',
          a: 'State flows from a single source, such as a ViewModel, down to the UI, and user events flow back up to change that state. The UI never mutates state directly.',
          points: [
            'Makes state predictable and debuggable.',
            'Pairs well with an immutable `UiState` data class.',
          ],
          remember: 'One source of truth, one direction.',
        },
        {
          q: 'How should a ViewModel expose state to Compose?',
          level: 'mid',
          a: 'Expose a read-only `StateFlow<UiState>` backed by a private `MutableStateFlow`, and expose functions for user actions. The screen collects with `collectAsStateWithLifecycle()`.',
          points: [
            'Keep Android framework types out of the ViewModel.',
            'Pass the ViewModel only to the screen-level composable, then hoisted state below.',
            'Get it with `hiltViewModel()` or `viewModel()`.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Composable\nfun ProfileRoute(vm: ProfileViewModel = hiltViewModel()) {\n    val state by vm.state.collectAsStateWithLifecycle()\n    ProfileScreen(state, onRefresh = vm::refresh)\n}',
          },
          remember: 'ViewModel exposes StateFlow; screen collects with lifecycle.',
        },
        {
          q: 'How do you handle one-time events like navigation or snackbars?',
          level: 'mid',
          a: 'Google recommends modeling them as state: the ViewModel sets a field, the UI acts on it and then tells the ViewModel the event was consumed. A `Channel` received in a `LaunchedEffect` is a common alternative.',
          points: [
            '`SharedFlow` without replay can drop events when the UI is not collecting.',
            'Navigation can often be done directly from a UI callback.',
          ],
          remember: 'Events are state that the UI acknowledges.',
        },
        {
          q: 'Describe the recommended app architecture layers.',
          level: 'mid',
          a: 'A UI layer (composables and ViewModels), an optional domain layer (use cases), and a data layer (repositories over data sources). Repositories are the single source of truth for their data.',
          points: [
            'Offline-first: the UI reads from the local database, the network refreshes it.',
            'Use cases are worth it only when logic is reused or complex.',
          ],
          remember: 'UI asks, repository answers, sources stay hidden.',
        },
        {
          q: 'When would you use a plain state holder class instead of a ViewModel?',
          level: 'senior',
          a: 'For UI element logic that does not need to survive configuration changes or access business data, such as a complex text field or expandable panel. Create it with a `remember` function, like `rememberLazyListState()`.',
          points: [
            'ViewModels are for screen-level business state.',
            'Plain state holders compose and test easily.',
          ],
          remember: 'UI logic in state holders, screen logic in ViewModels.',
        },
      ],
    },
    {
      id: 'layout-navigation',
      title: 'Layout, modifiers & navigation',
      short: 'Layout',
      questions: [
        {
          q: 'What are `Row`, `Column` and `Box`?',
          level: 'junior',
          a: '`Row` places children horizontally, `Column` vertically, and `Box` stacks them on top of each other. Use `Arrangement` and `Alignment` to position children.',
          points: [
            '`Modifier.weight` shares remaining space in rows and columns.',
            '`Spacer` adds fixed gaps.',
          ],
          remember: 'Row across, Column down, Box on top.',
        },
        {
          q: 'Why does modifier order matter?',
          level: 'junior',
          a: 'Modifiers are applied in order, each wrapping the next. `padding` before `background` leaves the padding outside the colored area; after it, the padding is inside.',
          code: {
            lang: 'kotlin',
            code: 'Modifier\n    .padding(16.dp)\n    .clip(RoundedCornerShape(12.dp))\n    .background(MaterialTheme.colorScheme.surfaceVariant)\n    .clickable { onClick() }',
          },
          remember: 'Modifiers wrap from outside in.',
        },
        {
          q: 'How do `LazyColumn` items stay efficient?',
          level: 'mid',
          a: '`LazyColumn` only composes visible items. Give items a stable `key` so state and animations follow the item, and a `contentType` so compositions are reused between similar items.',
          points: [
            'Never put a `LazyColumn` inside a vertically scrollable `Column`.',
            'Avoid heavy work inside item lambdas.',
          ],
          code: {
            lang: 'kotlin',
            code: 'LazyColumn {\n    items(messages, key = { it.id }, contentType = { it.type }) { msg ->\n        MessageRow(msg)\n    }\n}',
          },
          remember: 'Lazy lists need stable keys.',
        },
        {
          q: 'How does type-safe Navigation Compose work?',
          level: 'mid',
          a: 'Since Navigation 2.8, routes are `@Serializable` classes or objects instead of strings. You declare `composable<Detail>` destinations and navigate with `navController.navigate(Detail(id))`.',
          points: [
            'Read arguments with `backStackEntry.toRoute<Detail>()` or `SavedStateHandle.toRoute()`.',
            'Pass ids, not whole objects.',
            'Navigation 3 is a newer library where you own the back stack as a list.',
          ],
          code: {
            lang: 'kotlin',
            code: '@Serializable data class Detail(val id: String)\n\nNavHost(nav, startDestination = Home) {\n    composable<Home> { HomeScreen(onOpen = { nav.navigate(Detail(it)) }) }\n    composable<Detail> { DetailScreen(it.toRoute<Detail>().id) }\n}',
          },
          remember: 'Routes are serializable types, not strings.',
        },
        {
          q: 'How do you support deep links?',
          level: 'mid',
          a: 'Declare an intent filter in the manifest and attach `deepLinks` to a destination with a URI pattern. For verified HTTPS links, use Android App Links with a `assetlinks.json` file on your domain.',
          points: [
            'Unverified links show a chooser dialog.',
            'Test with `adb shell am start -d <uri>`.',
            'Validate deep link arguments: they are external input.',
          ],
          remember: 'App Links = deep links your domain vouches for.',
        },
        {
          q: 'How do you build adaptive layouts for tablets and foldables?',
          level: 'senior',
          a: 'Use window size classes from `currentWindowAdaptiveInfo()` and the Material 3 adaptive libraries, such as `NavigationSuiteScaffold` and `ListDetailPaneScaffold`. Base decisions on available window size, not device type.',
          points: [
            'Android 16 ignores orientation and resizability locks on large screens for apps targeting it.',
            'Test on resizable emulators and in multi-window.',
          ],
          remember: 'Adapt to the window, not the device.',
        },
      ],
    },
    {
      id: 'jetpack',
      title: 'Jetpack libraries',
      short: 'Jetpack',
      intro: 'Room, DataStore, WorkManager, Paging and Hilt.',
      questions: [
        {
          q: 'What is Room?',
          level: 'junior',
          a: 'A SQLite abstraction with entities, DAOs and a database class. It validates SQL at compile time and supports `suspend` functions and `Flow` queries.',
          code: {
            lang: 'kotlin',
            code: '@Dao\ninterface NoteDao {\n    @Query("SELECT * FROM notes ORDER BY updatedAt DESC")\n    fun observeAll(): Flow<List<Note>>\n\n    @Upsert\n    suspend fun save(note: Note)\n}',
          },
          remember: 'Room: SQL checked at compile time, results as Flow.',
        },
        {
          q: 'Why replace `SharedPreferences` with DataStore?',
          level: 'junior',
          a: 'DataStore is asynchronous, uses coroutines and Flow, and handles errors and transactions safely. SharedPreferences can block the main thread and has no error signaling.',
          points: [
            'Preferences DataStore for key-value data; Proto or typed DataStore for schemas.',
            'Not meant for large or relational data: use Room.',
            'Create only one instance per file.',
          ],
          remember: 'DataStore: preferences without main-thread I/O.',
        },
        {
          q: 'When should you use WorkManager?',
          level: 'mid',
          a: 'For deferrable, guaranteed background work that must run even if the app exits or the device restarts, such as syncing or uploads. It respects constraints like network and battery.',
          points: [
            'Use `CoroutineWorker` for suspend code.',
            'Unique work prevents duplicates.',
            'Long-running work can run as a foreground service via `setForeground`.',
          ],
          remember: 'WorkManager: must happen eventually, even after reboot.',
        },
        {
          q: 'What is Hilt and how does it work?',
          level: 'mid',
          a: 'Hilt is a dependency injection library built on Dagger that generates components tied to Android lifecycles. Annotate the `Application` with `@HiltAndroidApp`, entry points with `@AndroidEntryPoint`, and provide bindings in `@Module` classes.',
          points: [
            'Scopes like `@Singleton` and `@ViewModelScoped` control lifetimes.',
            'Errors are caught at compile time.',
            'Use KSP rather than kapt for faster builds.',
          ],
          remember: 'Hilt is Dagger with Android lifecycles built in.',
        },
        {
          q: 'How does Paging 3 work?',
          level: 'mid',
          a: 'A `PagingSource` loads pages by key, a `Pager` exposes `Flow<PagingData>`, and the UI collects it with `collectAsLazyPagingItems()`. A `RemoteMediator` adds network-plus-database paging.',
          points: [
            'Use `cachedIn(viewModelScope)` to survive configuration changes.',
            'Load states (loading, error) are exposed for headers and footers.',
          ],
          remember: 'PagingSource loads, Pager streams, LazyColumn shows.',
        },
        {
          q: 'How do you handle Room schema migrations safely?',
          level: 'senior',
          a: 'Bump the version and provide a `Migration` or an `@AutoMigration`, export schemas to version control, and test with `MigrationTestHelper`. Avoid `fallbackToDestructiveMigration` in production because it deletes user data.',
          points: [
            'AutoMigration needs a spec for renames and deletes.',
            'Test migrations from every released version.',
          ],
          remember: 'Export schemas, test migrations, never wipe user data.',
        },
      ],
    },
    {
      id: 'networking',
      title: 'Networking & serialization',
      short: 'Networking',
      questions: [
        {
          q: 'What roles do Retrofit and OkHttp play?',
          level: 'junior',
          a: 'OkHttp is the HTTP client handling connections, caching and interceptors. Retrofit sits on top and turns an annotated interface into API calls with converters for JSON.',
          code: {
            lang: 'kotlin',
            code: 'interface Api {\n    @GET("users/{id}")\n    suspend fun user(@Path("id") id: String): UserDto\n}',
          },
          remember: 'OkHttp moves bytes; Retrofit maps them to functions.',
        },
        {
          q: 'Why use kotlinx.serialization instead of Gson?',
          level: 'junior',
          a: 'kotlinx.serialization uses a compiler plugin instead of reflection, respects Kotlin nullability and default values, and works on all Kotlin platforms. Gson can create objects with null in non-null fields.',
          points: [
            'Use `ignoreUnknownKeys = true` to tolerate new server fields.',
            'Retrofit has an official kotlinx.serialization converter.',
          ],
          remember: 'Compile-time serialization that respects Kotlin types.',
        },
        {
          q: 'What are OkHttp interceptors used for?',
          level: 'mid',
          a: 'Interceptors observe or modify requests and responses, for example to add auth headers, log traffic or retry. Application interceptors run once per call; network interceptors run per network request, including redirects.',
          points: [
            'Use an `Authenticator` to refresh tokens on 401 responses.',
            'Never log bodies with tokens in release builds.',
          ],
          remember: 'Interceptors are middleware for HTTP.',
        },
        {
          q: 'When would you choose Ktor Client over Retrofit?',
          level: 'mid',
          a: 'When the code must be shared across platforms with Kotlin Multiplatform, or when you prefer a coroutine-first, plugin-based client. Retrofit remains the common choice for Android-only apps.',
          points: [
            'Ktor can use OkHttp as its Android engine.',
            'Ktor needs more manual setup per endpoint.',
          ],
          remember: 'Retrofit for Android, Ktor for everywhere.',
        },
        {
          q: 'How do you model network results and errors?',
          level: 'mid',
          a: 'Map exceptions and HTTP errors at the data layer into a sealed result or domain error type, so the UI does not depend on Retrofit or IO exceptions. Rethrow `CancellationException`.',
          points: [
            '`runCatching` also catches cancellation; be careful in coroutines.',
            'Distinguish offline, server and parsing errors for the UI.',
          ],
          remember: 'Catch at the edge, expose domain errors.',
        },
        {
          q: 'How do you secure network traffic in an Android app?',
          level: 'senior',
          a: 'Use HTTPS only (cleartext is blocked by default), configure a network security config, and consider certificate pinning for high-risk apps. Store tokens in encrypted storage backed by the Android Keystore.',
          points: [
            'Pinning needs a backup pin and a rotation plan, or you lock users out.',
            'Secrets in the APK are not secret: keep keys on the server.',
          ],
          remember: 'HTTPS always; pin carefully; keep secrets server-side.',
        },
      ],
    },
    {
      id: 'performance',
      title: 'Performance',
      short: 'Performance',
      intro: 'Startup, R8, baseline profiles and recomposition debugging.',
      questions: [
        {
          q: 'What causes an ANR?',
          level: 'junior',
          a: 'An "Application Not Responding" dialog appears when the main thread is blocked, for example for about 5 seconds on input. Move disk, network and heavy computation off the main thread.',
          points: [
            'Enable `StrictMode` in debug builds to catch main-thread I/O.',
            'Play Console vitals report ANR rates.',
          ],
          remember: 'Block the main thread, get an ANR.',
        },
        {
          q: 'What does R8 do?',
          level: 'junior',
          a: 'R8 shrinks, optimizes and obfuscates code and removes unused resources in release builds. It makes the app smaller and faster.',
          points: [
            'Enable `isMinifyEnabled` and `isShrinkResources`.',
            'Reflection-based code needs keep rules.',
            'Upload the mapping file to deobfuscate crash stack traces.',
          ],
          remember: 'R8: smaller, faster, harder to read.',
        },
        {
          q: 'What are baseline profiles?',
          level: 'mid',
          a: 'A list of classes and methods used on critical paths, shipped with the app so ART compiles them ahead of time on install. They typically improve startup and jank by around 20 to 30 percent.',
          points: [
            'Generate them with the Baseline Profile Gradle plugin and Macrobenchmark.',
            'Startup profiles also improve DEX layout.',
            'Compose libraries ship their own profiles.',
          ],
          remember: 'Baseline profiles pre-compile the hot paths.',
        },
        {
          q: 'How do you find excessive recomposition?',
          level: 'mid',
          a: 'Use the Layout Inspector recomposition counts and Compose compiler stability reports. Then fix unstable parameters, defer state reads or use `derivedStateOf`.',
          points: [
            'Always measure in release builds; debug Compose is much slower.',
            'Composition tracing shows composables in Perfetto traces.',
          ],
          remember: 'Count recompositions before optimizing them.',
        },
        {
          q: 'How do you measure app startup?',
          level: 'mid',
          a: 'Use Macrobenchmark to measure cold, warm and hot startup on a real device, and check time to initial display and time to full display. Call `reportFullyDrawn()` when content is ready.',
          points: [
            'Avoid heavy work in `Application.onCreate`.',
            'Lazy-initialize SDKs with App Startup or on first use.',
          ],
          remember: 'Measure cold start on real devices, in release.',
        },
        {
          q: 'How do you detect and fix memory leaks?',
          level: 'senior',
          a: 'Use LeakCanary in debug builds and the Android Studio memory profiler for heap dumps. Common causes are long-lived references to activities, contexts, views or listeners that are never removed.',
          points: [
            'Use the application context for long-lived objects.',
            'Remove listeners in `onDispose` or `onStop`.',
            'Static and singleton caches are frequent culprits.',
          ],
          remember: 'Long-lived objects must not hold short-lived ones.',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Testing',
      short: 'Testing',
      intro: 'Unit, flow, Compose UI and instrumented tests.',
      questions: [
        {
          q: 'What is the difference between local and instrumented tests?',
          level: 'junior',
          a: 'Local tests run on the JVM in `src/test` and are fast. Instrumented tests run on a device or emulator in `src/androidTest` and can use real Android APIs.',
          points: [
            'Robolectric runs many Android APIs on the JVM.',
            'Keep most tests local for speed.',
          ],
          remember: 'JVM for speed, device for reality.',
        },
        {
          q: 'How do you write a Compose UI test?',
          level: 'junior',
          a: 'Use `createComposeRule()`, set content, find nodes with semantics matchers like `onNodeWithText`, perform actions and assert.',
          code: {
            lang: 'kotlin',
            code: '@get:Rule val rule = createComposeRule()\n\n@Test fun increments() {\n    rule.setContent { CounterScreen() }\n    rule.onNodeWithText("Add").performClick()\n    rule.onNodeWithText("Count: 1").assertIsDisplayed()\n}',
          },
          remember: 'Compose tests find nodes by semantics.',
        },
        {
          q: 'How do you test a ViewModel that exposes a StateFlow?',
          level: 'mid',
          a: 'Replace `Dispatchers.Main` with a test dispatcher, use fake repositories, and either read `state.value` or collect emissions with Turbine in `runTest`.',
          code: {
            lang: 'kotlin',
            code: '@Test fun loads() = runTest {\n    val vm = ListViewModel(FakeRepo(items))\n    vm.state.test {\n        assertEquals(UiState.Loading, awaitItem())\n        assertEquals(UiState.Content(items), awaitItem())\n    }\n}',
          },
          remember: 'Fake the data, control the dispatcher, assert the state.',
        },
        {
          q: 'Why prefer fakes over mocks?',
          level: 'mid',
          a: 'Fakes are simple working implementations, such as an in-memory repository, so tests check behavior instead of call details. Mocks couple tests to implementation and break on refactors.',
          points: [
            'Mocks are still useful for verifying interactions with external systems.',
            'Shared fakes can live in a test fixtures module.',
          ],
          remember: 'Fakes test behavior; mocks test calls.',
        },
        {
          q: 'When is Espresso still relevant?',
          level: 'mid',
          a: 'For View-based screens and hybrid apps that mix Views and Compose. Compose tests and Espresso can interoperate in the same test.',
          points: [
            'Espresso syncs with the main thread and idling resources.',
            'UI Automator handles cross-app and system UI flows.',
          ],
          remember: 'Espresso for Views, Compose rules for Compose.',
        },
        {
          q: 'How would you structure a testing strategy for a large app?',
          level: 'senior',
          a: 'Mostly fast local unit tests, a focused set of UI and integration tests, and a few end-to-end tests on devices. Add screenshot tests for UI regressions and run instrumented tests on managed devices or a device farm in CI.',
          points: [
            'Gradle managed devices give reproducible emulators.',
            'Screenshot testing with tools like Roborazzi or the Compose Preview Screenshot plugin.',
            'Flaky tests should be fixed or quarantined, not ignored.',
          ],
          remember: 'Many unit tests, some UI tests, few end-to-end.',
        },
      ],
    },
    {
      id: 'release-ecosystem',
      title: 'Play release & ecosystem',
      short: 'Release',
      intro: 'App bundles, signing, permissions and common third-party libraries.',
      questions: [
        {
          q: 'What is an Android App Bundle?',
          level: 'junior',
          a: 'An `.aab` publishing format that Google Play uses to generate optimized APKs for each device configuration. It is required for new apps on Play.',
          points: [
            'Users download smaller apps.',
            'Play Feature Delivery allows on-demand modules.',
            'Use `bundletool` to test locally.',
          ],
          remember: 'Upload a bundle, Play builds the APKs.',
        },
        {
          q: 'How do runtime permissions work?',
          level: 'junior',
          a: 'Dangerous permissions must be declared in the manifest and requested at runtime when the feature is used. In Compose use `rememberLauncherForActivityResult` with `RequestPermission`.',
          points: [
            'Explain why before asking; handle denial gracefully.',
            'Prefer permission-free APIs like the photo picker.',
            'Android 13+ requires `POST_NOTIFICATIONS` for notifications.',
          ],
          remember: 'Ask in context, accept no.',
        },
        {
          q: 'What is Play App Signing?',
          level: 'mid',
          a: 'Google holds the app signing key and signs the APKs it delivers, while you sign uploads with a separate upload key. A lost upload key can be reset; a lost app signing key cannot.',
          points: [
            'Never commit keystores or passwords; inject them from CI secrets.',
            'Register both SHA certificates with services like Firebase or Google Sign-In.',
          ],
          remember: "Upload key is yours; app signing key is Google's.",
        },
        {
          q: 'How do you load images in Compose?',
          level: 'mid',
          a: 'Use Coil, which is Kotlin-first and coroutine-based, with `AsyncImage`. It handles memory and disk caching, decoding at the right size and placeholders.',
          code: {
            lang: 'kotlin',
            code: 'AsyncImage(\n    model = user.avatarUrl,\n    contentDescription = user.name,\n    contentScale = ContentScale.Crop,\n    modifier = Modifier.size(48.dp).clip(CircleShape),\n)',
          },
          remember: 'Coil: AsyncImage and caching out of the box.',
        },
        {
          q: 'Which Firebase services are commonly used in Android apps?',
          level: 'mid',
          a: 'Crashlytics for crash reporting, Cloud Messaging for push notifications, Analytics, Remote Config for feature flags, and sometimes Auth and Firestore.',
          points: [
            'Use the Firebase BoM to align versions.',
            'Respect user consent for analytics.',
            'Remote Config enables staged rollouts and kill switches.',
          ],
          remember: 'Crashlytics, FCM, Remote Config: the usual trio.',
        },
        {
          q: 'How do you roll out a release safely on Google Play?',
          level: 'senior',
          a: 'Ship through internal and closed testing tracks, then a staged rollout to a small percentage of production users while watching crash and ANR vitals. Halt the rollout if metrics regress, and use remote feature flags to disable risky features.',
          points: [
            'Bad behavior thresholds in Android vitals can hurt visibility.',
            "Target API level must meet Play's yearly requirement.",
            'In-app updates can prompt users to upgrade.',
          ],
          remember: 'Stage the rollout, watch vitals, keep a kill switch.',
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility & localization',
      short: 'A11y',
      intro: 'Making Android apps usable by everyone, in every language and screen setting.',
      questions: [
        {
          q: 'What is TalkBack, and how do you make an image accessible in Compose?',
          level: 'junior',
          a: 'TalkBack is the Android screen reader that announces UI elements and lets users navigate by gestures. Give meaningful images a `contentDescription`, and pass `null` for purely decorative ones so they are skipped.',
          points: [
            'Describe purpose, not appearance: "Delete item", not "trash can".',
            'Icon buttons need a description because they have no visible text.',
          ],
          code: {
            lang: 'kotlin',
            code: 'IconButton(onClick = onDelete) {\n    Icon(\n        imageVector = Icons.Default.Delete,\n        contentDescription = stringResource(R.string.delete_item),\n    )\n}',
          },
          remember: 'Describe what it does; null if it is decoration.',
        },
        {
          q: 'How do you localize strings in an Android app?',
          level: 'junior',
          a: 'Put user-facing text in `res/values/strings.xml` and add translated copies in folders such as `values-fr`. Read them with `stringResource` in Compose or `getString` elsewhere, and use plurals resources for counts.',
          points: [
            'Never hard-code UI text or concatenate translated fragments.',
            'Use format arguments like `%1$s` so translators can reorder words.',
            'Per-app language preferences let users pick a language separately from the system.',
          ],
          remember: 'Strings live in resources, never in code.',
        },
        {
          q: 'What do the `semantics` modifiers do in Compose?',
          level: 'mid',
          a: 'Semantics describe meaning to accessibility services and tests. `Modifier.semantics` adds properties like a role or state description, and `mergeDescendants = true` makes a group read as one item.',
          points: [
            '`Modifier.clickable` and Material components already add sensible semantics.',
            '`clearAndSetSemantics` replaces children semantics with a custom summary.',
            'The same semantics tree powers Compose UI tests.',
          ],
          code: {
            lang: 'kotlin',
            code: 'Row(\n    Modifier.semantics(mergeDescendants = true) {}\n) {\n    Text(name)\n    Text(price)\n}',
          },
          remember: 'Semantics are the UI as a screen reader sees it.',
        },
        {
          q: 'How do you support large font sizes and minimum touch targets?',
          level: 'mid',
          a: 'Use `sp` for text so it scales with the user font setting, and avoid fixed heights that clip scaled text. Keep interactive elements at least 48dp, which Material components enforce via minimum interactive size.',
          points: [
            'Test with the largest font scale; Android allows non-linear scaling up to 200%.',
            'Prefer `heightIn(min = ...)` over fixed `height` for text containers.',
            'Check color contrast for text and icons.',
          ],
          remember: 'sp for text, 48dp for touch, no fixed heights.',
        },
        {
          q: 'How do you support right-to-left languages?',
          level: 'senior',
          a: 'Use start and end instead of left and right, and Compose mirrors layouts automatically for RTL locales through `LocalLayoutDirection`. Mirror directional icons such as back arrows, and use auto-mirrored icon variants where available.',
          points: [
            'Set `android:supportsRtl="true"` in the manifest for the View system.',
            'Do not mirror non-directional content like logos, media controls or numbers.',
            'Preview with a pseudo-locale such as `ar-XB` to catch issues early.',
          ],
          remember: 'Start and end, never left and right.',
        },
        {
          q: 'How would you build accessibility checks into a team workflow?',
          level: 'senior',
          a: 'Combine automated checks with manual testing: run the Accessibility Scanner and lint, enable accessibility checks in UI tests, and regularly test key flows with TalkBack and Switch Access.',
          points: [
            'Compose and Espresso tests can run ATF accessibility checks automatically.',
            'Add accessibility criteria to the definition of done and design reviews.',
            'Automation catches labels and contrast; only humans catch confusing flows.',
          ],
          remember: 'Automate the basics, test the flows by hand.',
        },
      ],
    },
  ],
};

export default topic;
