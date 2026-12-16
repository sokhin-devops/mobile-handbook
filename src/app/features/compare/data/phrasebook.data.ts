// Generated from "Mobile Frameworks Compared.html". Edit the text freely.
// Phrasebook format, one entry per line:
//   # Section title | Short title @only-for-tag
//   > Section intro
//   [tag] left ⇒ right ¦ note     ([tag] limits a row to one comparison)
// A cell starting with ~ is prose; ⏎ is a line break inside code.

export const dCompose = `# Sharing and platform code | Platform code @kmp
> How Kotlin Multiplatform does what Flutter plugins and platform channels do. Shared code lives in commonMain; platform code in androidMain and iosMain.
MethodChannel('battery') ⇒ // commonMain⏎expect fun batteryLevel(): Int⏎// androidMain: uses BatteryManager⏎// iosMain: uses UIDevice ¦ No message passing: shared code calls each platform's implementation directly.
Platform.isIOS ⇒ expect val isIos: Boolean ¦ Each platform source set provides the \`actual\` value.
Pigeon ⇒ ~An \`interface\` in commonMain, implemented in Swift or Kotlin and passed in at startup
dart:ffi ⇒ ~cinterop, for calling C and Objective-C libraries from iosMain
UiKitView ⇒ UIKitView(factory = { MKMapView() }) ¦ In iosMain. \`AndroidView\` does the same in androidMain.
~Add-to-app: a Flutter screen inside a native app ⇒ ComposeUIViewController { App() } ¦ Embed it in a SwiftUI app with \`UIViewControllerRepresentable\`.
~A native screen inside a Flutter app ⇒ ~Share only the logic: keep SwiftUI screens on iOS and call shared Kotlin view models
pubspec.yaml dependencies ⇒ kotlin {⏎  sourceSets {⏎    commonMain.dependencies { … }⏎  }⏎}
http / dio ⇒ val client = HttpClient {⏎  install(ContentNegotiation) { json() }⏎}⏎client.get(url).body<User>() ¦ Ktor, with an OkHttp engine on Android and Darwin on iOS.
json_serializable ⇒ @Serializable data class User(val name: String) ¦ kotlinx.serialization.
shared_preferences ⇒ ~DataStore, or the multiplatform-settings library
drift / sqflite ⇒ ~Room (multiplatform since 2.7) or SQLDelight
cached_network_image ⇒ AsyncImage(model = url, contentDescription = null) ¦ Coil 3 is multiplatform.
intl dates ⇒ ~kotlinx-datetime
firebase_core and friends ⇒ ~GitLive's firebase-kotlin-sdk, or the native SDKs per platform
pub.dev ⇒ ~klibs.io, a directory of Kotlin Multiplatform libraries
# Mental model
Widget class + build() ⇒ @Composable fun Greeting() { … } ¦ A function that emits UI. It returns nothing.
class Greeting extends StatelessWidget ⇒ @Composable fun Greeting(name: String)
class Counter extends StatefulWidget ⇒ @Composable fun Counter() {⏎  var count by remember { mutableStateOf(0) }⏎}
~Rebuild ⇒ ~Recomposition ¦ Only composables that read the changed state run again.
setState(() => n++) ⇒ n++ ¦ When \`n\` comes from \`mutableStateOf\`, assigning is enough.
child: / children: [ … ] ⇒ Column { A(); B() } ¦ Children go in a trailing lambda.
BuildContext context ⇒ ~None. Read CompositionLocals such as \`LocalContext.current\` or \`MaterialTheme\`.
InheritedWidget ⇒ CompositionLocalProvider(LocalX provides x) { … }
const Text('Hi') ⇒ Text("Hi") ¦ No \`const\`. Composables whose inputs didn't change are skipped automatically.
~The \`Key? key\` parameter convention ⇒ modifier: Modifier = Modifier ¦ The parameter every composable should accept.
ValueKey(task.id) ⇒ key(task.id) { … }⏎items(tasks, key = { it.id }) { … }
[native-kotlin] void main() => runApp(App()); ⇒ setContent { App() } ¦ Called from your Activity's \`onCreate\`.
[kmp] void main() => runApp(App()); ⇒ // androidMain⏎setContent { App() }⏎// iosMain⏎fun MainViewController() =⏎  ComposeUIViewController { App() } ¦ \`App()\` itself lives in commonMain and is shared.
# Kotlin for Dart developers | Kotlin basics
final x = 1; ⇒ val x = 1
var x = 1; ⇒ var x = 1
String name ⇒ name: String ¦ Types go after the name.
void greet() { } ⇒ fun greet() { }
int twice(int n) => n * 2; ⇒ fun twice(n: Int) = n * 2
'Hi $name, \${user.age}' ⇒ "Hi $name, \${user.age}" ¦ Same interpolation. Kotlin strings use double quotes.
String? / a?.b ⇒ String? / a?.b ¦ Same null safety.
a ?? b ⇒ a ?: b
x! ⇒ x!!
late String s; ⇒ lateinit var s: String
c ? a : b ⇒ if (c) a else b ¦ \`if\` is an expression and returns a value.
switch (h) { < 12 => 'am', _ => 'pm' } ⇒ when {⏎  h < 12 -> "am"⏎  else -> "pm"⏎}
(v) => print(v) ⇒ { v -> println(v) }⏎{ println(it) } ¦ \`it\` is the implicit name of a single parameter.
VoidCallback ⇒ () -> Unit
void Function(String) ⇒ (String) -> Unit
f(a: 1) with {required int a} ⇒ f(a = 1) ¦ Any parameter can be passed by name. A parameter without a default is required.
Foo(this._repo); ⇒ class Foo(private val repo: Repo) ¦ Constructor and field in one line.
static const home = 'home'; ⇒ object Routes {⏎  const val HOME = "home"⏎} ¦ An \`object\` is a singleton. Use a \`companion object\` for statics inside a class.
_private ⇒ private ¦ On a top-level declaration it means private to the file, as in Dart.
extension on String { … } ⇒ fun String.shout() = uppercase()
freezed / Equatable + copyWith ⇒ data class Task(val title: String)⏎task.copy(title = "…")
[1, 2] / {'a': 1} ⇒ listOf(1, 2)⏎mapOf("a" to 1) ¦ Read-only. Use \`mutableListOf\` for a list you change.
list.where((t) => t.done).toList() ⇒ list.filter { it.done }
firstWhereOrNull((t) => …) ⇒ firstOrNull { … }
enum / sealed class ⇒ enum class / sealed class ¦ Kotlin also has \`sealed interface\`.
mixin ⇒ ~An \`interface\` with default methods
typedef ⇒ typealias
[native-kotlin] print('x') ⇒ println("x")⏎Log.d("Tag", "x")
[kmp] print('x') ⇒ println("x")⏎Logger.d { "x" } ¦ Kermit or Napier log on every platform.
# Layout
Column(children: [a, b]) ⇒ Column { A(); B() }
Row(children: …) ⇒ Row { … }
Stack ⇒ Box { … } ¦ Later children draw on top.
Center(child: x) ⇒ Box(contentAlignment = Alignment.Center) { X() }
Container(padding:, color:, …) ⇒ Box(Modifier.background(c).padding(16.dp)) { … }
SizedBox(height: 8) ⇒ Spacer(Modifier.height(8.dp))
Expanded(child: x) ⇒ X(Modifier.weight(1f)) ¦ Only inside a Row or Column.
mainAxisAlignment ⇒ verticalArrangement = …    // Column⏎horizontalArrangement = …  // Row
crossAxisAlignment ⇒ horizontalAlignment = …   // Column⏎verticalAlignment = …     // Row
MainAxisAlignment.spaceBetween ⇒ Arrangement.SpaceBetween
spacing: 8 ⇒ Arrangement.spacedBy(8.dp)
ListView.builder(itemBuilder: …) ⇒ LazyColumn {⏎  items(tasks, key = { it.id }) { TaskItem(it) }⏎}
GridView.count(crossAxisCount: 2) ⇒ LazyVerticalGrid(GridCells.Fixed(2)) {⏎  items(tasks) { … }⏎}
SingleChildScrollView ⇒ Modifier.verticalScroll(rememberScrollState())
Wrap ⇒ FlowRow { … }
SafeArea ⇒ Modifier.safeDrawingPadding()
LayoutBuilder ⇒ BoxWithConstraints {⏎  if (maxWidth > 600.dp) … else …⏎}
# Modifier
Padding(padding: EdgeInsets.all(16)) ⇒ Modifier.padding(16.dp)
EdgeInsets.symmetric(horizontal: 24) ⇒ Modifier.padding(horizontal = 24.dp)
SizedBox(width: 48, height: 48) ⇒ Modifier.size(48.dp)
width: double.infinity ⇒ Modifier.fillMaxWidth()
ConstrainedBox(maxWidth: 480) ⇒ Modifier.widthIn(max = 480.dp) ¦ Keeps content readable on tablets.
Container(color: c) / DecoratedBox ⇒ Modifier.background(c)
ClipRRect(borderRadius: …circular(12)) ⇒ Modifier.clip(RoundedCornerShape(12.dp))
ClipOval ⇒ Modifier.clip(CircleShape)
Border.all(width: 1) ⇒ Modifier.border(1.dp, color, shape)
GestureDetector(onTap:) / InkWell ⇒ Modifier.clickable { … }
Opacity(opacity: .5) ⇒ Modifier.alpha(0.5f)
Transform.rotate(angle: …) ⇒ Modifier.rotate(15f) ¦ Degrees, not radians.
Key('save') for tests ⇒ Modifier.testTag("save")
Padding(child: ColoredBox(…))⏎ColoredBox(child: Padding(…)) ⇒ Modifier.padding(16.dp).background(c)⏎Modifier.background(c).padding(16.dp) ¦ Outside to inside. The first leaves a margin outside the colour; the second pads inside it.
# Components
Text('Hi', style: tt.titleLarge) ⇒ Text(⏎  "Hi",⏎  style = MaterialTheme.typography.titleLarge⏎)
Icon(Icons.add) ⇒ Icon(Icons.Filled.Add, contentDescription = null) ¦ The accessibility label is required. Pass \`null\` when the icon is decorative.
[native-kotlin] Image.asset('assets/logo.png') ⇒ Image(⏎  painterResource(R.drawable.logo),⏎  contentDescription = "Logo"⏎)
[kmp] Image.asset('assets/logo.png') ⇒ Image(⏎  painterResource(Res.drawable.logo),⏎  contentDescription = "Logo"⏎) ¦ Images live in composeResources/drawable.
FilledButton(onPressed:, child:) ⇒ Button(onClick = { … }) { Text("Save") }
TextButton / OutlinedButton ⇒ TextButton / OutlinedButton ¦ Same names.
IconButton(icon:, onPressed:) ⇒ IconButton(onClick = { … }) { Icon(…) }
TextField(controller: c) ⇒ TextField(⏎  value = text,⏎  onValueChange = { text = it }⏎) ¦ Fully controlled: skip the assignment and typing does nothing.
Checkbox / Switch ⇒ Checkbox(checked, onCheckedChange = { … })⏎Switch(checked, onCheckedChange = { … })
Card ⇒ Card { … }⏎ElevatedCard { … }⏎OutlinedCard { … }
Divider() ⇒ HorizontalDivider()
CircularProgressIndicator() ⇒ CircularProgressIndicator()
Scaffold(appBar:, body:) ⇒ Scaffold(topBar = { … }) { padding ->⏎  Content(Modifier.padding(padding))⏎}
AppBar(title: Text('Tasks')) ⇒ TopAppBar(title = { Text("Tasks") })
Drawer ⇒ ModalNavigationDrawer(⏎  drawerState = drawerState,⏎  drawerContent = { … }⏎) { … }
BottomNavigationBar / NavigationBar ⇒ NavigationBar {⏎  NavigationBarItem(selected, onClick, icon = { … })⏎}
FloatingActionButton ⇒ FloatingActionButton(onClick = { … }) { Icon(…) }
showDialog(builder: … AlertDialog) ⇒ if (show) AlertDialog(⏎  onDismissRequest = { show = false },⏎  …⏎) ¦ Shown by state, not by a function call.
showModalBottomSheet ⇒ if (show) ModalBottomSheet(⏎  onDismissRequest = { show = false }⏎) { … }
ScaffoldMessenger.of(context).showSnackBar ⇒ snackbarHostState.showSnackbar("Saved") ¦ A suspend function: call it from a coroutine.
RefreshIndicator ⇒ PullToRefreshBox(isRefreshing, onRefresh) { … }
# State and lifecycle | State
int count = 0; + setState ⇒ var count by remember { mutableStateOf(0) }
RestorationMixin ⇒ var name by rememberSaveable { mutableStateOf("") } ¦ Survives rotation and process death.
useState (flutter_hooks) ⇒ remember { mutableStateOf(…) }
useMemoized(() => f(), [k]) ⇒ remember(k) { f() } ¦ Recomputed when \`k\` changes.
void initState() ⇒ LaunchedEffect(Unit) { … }
~\`didUpdateWidget\`, or reacting to a value ⇒ LaunchedEffect(value) { … } ¦ Restarts whenever \`value\` changes.
void dispose() ⇒ DisposableEffect(Unit) {⏎  onDispose { … }⏎}
~Lifting state up ⇒ ~State hoisting: pass \`value\` and \`onValueChange\` down ¦ Keeps composables stateless, previewable and easy to test.
ChangeNotifier / Cubit ⇒ ViewModel exposing StateFlow<UiState> ¦ A ViewModel survives configuration changes such as rotation.
ValueListenableBuilder / BlocBuilder ⇒ val state by vm.uiState.collectAsStateWithLifecycle() ¦ Stops collecting while the app is in the background.
StreamBuilder(stream: s) ⇒ val v by flow.collectAsStateWithLifecycle(initialValue)
[native-kotlin] ~Provider, Riverpod or get_it ⇒ ~Hilt: annotate with \`@HiltViewModel\` and \`@Inject constructor\`, then call \`hiltViewModel()\`
[native-kotlin] context.read<Repo>() ⇒ class HomeViewModel @Inject constructor(⏎  private val repo: Repository⏎) : ViewModel() ¦ Dependencies arrive through the constructor.
[kmp] ~Provider, Riverpod or get_it ⇒ ~Koin: declare dependencies in a \`module { }\`, then call \`koinViewModel()\` ¦ Hilt only runs on Android.
[kmp] context.read<Repo>() ⇒ class HomeViewModel(⏎  private val repo: Repository⏎) : ViewModel() ¦ Koin passes dependencies through the constructor.
# Async and streams | Async
Future<T> load() async ⇒ suspend fun load(): T
await load() ⇒ load() ¦ Inside a suspend function a call simply waits. There is no \`await\` keyword.
unawaited(load()) ⇒ scope.launch { load() }
await Future.wait([a(), b()]) ⇒ coroutineScope {⏎  awaitAll(async { a() }, async { b() })⏎}
Future.delayed(Duration(seconds: 1)) ⇒ delay(1000)
Stream<T> ⇒ Flow<T>
ValueNotifier / BehaviorSubject ⇒ MutableStateFlow(initial)
StreamController.broadcast() ⇒ MutableSharedFlow<T>()
stream.listen((v) => …) ⇒ flow.collect { v -> … } ¦ Must run inside a coroutine.
async* + yield ⇒ flow { emit(x) }
Rx.combineLatest2(a, b, f) ⇒ combine(a, b) { x, y -> … }
compute() / Isolate.run ⇒ withContext(Dispatchers.Default) { … }
if (!mounted) return; ⇒ ~Not needed ¦ \`rememberCoroutineScope()\` and \`viewModelScope\` cancel their work automatically.
# Animation
> Both split animation into a simple, implicit layer and an explicit one for full control. In Compose the explicit layer runs in coroutines, so there is no \`vsync\`, \`TickerProvider\` or \`dispose()\`.
AnimatedContainer(duration: d, color: c, width: w) ⇒ val color by animateColorAsState(target)⏎val width by animateDpAsState(target)⏎Box(Modifier.width(width).background(color)) ¦ Each value animates on its own whenever its target changes.
AnimatedOpacity(opacity: o, duration: d) ⇒ val fade by animateFloatAsState(if (shown) 1f else 0f)⏎Box(Modifier.graphicsLayer { alpha = fade }) ¦ Reading the value inside \`graphicsLayer { }\` skips recomposition on every frame.
AnimatedPositioned(left: x, duration: d) ⇒ val x by animateDpAsState(if (moved) 200.dp else 0.dp)⏎Box(Modifier.offset(x = x))
AnimatedSize(duration: d, child: …) ⇒ Modifier.animateContentSize() ¦ Animates the composable whenever its content changes size.
TweenAnimationBuilder<double>(tween: …) ⇒ val v by animateFloatAsState(⏎  targetValue = target,⏎  animationSpec = tween(300)⏎) ¦ Every \`animate…AsState\` animates one value: Float, Dp, Color, Offset, Int and more.
~\`AnimatedOpacity\` or \`AnimatedSwitcher\` to show and hide ⇒ AnimatedVisibility(visible = shown) {⏎  Banner()⏎} ¦ Fades and expands in, fades and shrinks out. Change it with \`enter = slideInVertically()\`.
AnimatedSwitcher(child: Text('$count', key: ValueKey(count))) ⇒ AnimatedContent(targetState = count) { c ->⏎  Text("$c")⏎} ¦ No keys needed: the target state decides when the content changes.
AnimatedCrossFade(firstChild:, secondChild:, crossFadeState:) ⇒ Crossfade(targetState = loading) { isLoading ->⏎  if (isLoading) Spinner() else Content()⏎}
AnimatedList + insertItem / removeItem ⇒ LazyColumn {⏎  items(list, key = { it.id }) {⏎    ItemRow(it, Modifier.animateItem())⏎  }⏎} ¦ Animates insertion, removal and reordering. Needs stable keys.
AnimationController(vsync: this, duration: d) ⇒ val anim = remember { Animatable(0f) } ¦ No \`vsync\` or \`TickerProvider\`: frames come from the composition.
controller.forward() ⇒ scope.launch { anim.animateTo(1f) } ¦ \`animateTo\` suspends until the animation ends. Cancelling the coroutine stops it.
controller.forward() in initState ⇒ LaunchedEffect(Unit) { anim.animateTo(1f) }
controller.repeat(reverse: true) ⇒ val t = rememberInfiniteTransition()⏎val scale by t.animateFloat(⏎  1f, 1.2f,⏎  infiniteRepeatable(tween(600), RepeatMode.Reverse)⏎)
AnimatedBuilder(animation: c, builder: …) ⇒ ~Not needed. Reading \`anim.value\` in a composable redraws it on every frame. ¦ Read it inside \`graphicsLayer { }\` or \`drawBehind { }\` to skip recomposition.
controller.dispose() ⇒ ~Not needed ¦ Animations stop when their coroutine scope or composable goes away.
~One \`AnimationController\` driving several tweens ⇒ val t = updateTransition(expanded)⏎val size by t.animateDp { if (it) 200.dp else 80.dp }⏎val color by t.animateColor { if (it) Color.Blue else Color.Gray } ¦ Every value animates together from one state change.
CurvedAnimation(parent: c, curve: Interval(0.5, 1.0)) ⇒ tween(durationMillis = 300, delayMillis = 300) ¦ For several steps on one timeline, use \`keyframes { }\`.
TweenSequence([ … ]) ⇒ keyframes {⏎  durationMillis = 600⏎  1.2f at 200⏎  0.9f at 400⏎}
Duration(milliseconds: 300) + curve ⇒ tween(durationMillis = 300, easing = FastOutSlowInEasing)
~Default: a duration plus a curve ⇒ ~Default: a \`spring()\` ¦ Most Compose animations use a spring unless you pass \`tween(…)\`. Springs keep their velocity when interrupted.
Curves.fastOutSlowIn ⇒ FastOutSlowInEasing ¦ The same curve: cubic (0.4, 0, 0.2, 1).
Curves.easeInOut / Curves.linear ⇒ EaseInOut / LinearEasing
Cubic(0.2, 0, 0, 1) ⇒ CubicBezierEasing(0.2f, 0f, 0f, 1f)
Curves.elasticOut / SpringSimulation ⇒ spring(⏎  dampingRatio = Spring.DampingRatioMediumBouncy,⏎  stiffness = Spring.StiffnessLow⏎)
FrictionSimulation (fling) ⇒ anim.animateDecay(velocity, exponentialDecay())
Dismissible ⇒ SwipeToDismissBox(⏎  state = rememberSwipeToDismissBoxState(),⏎  backgroundContent = { … }⏎) { … }
Hero(tag: 'avatar', child: …) ⇒ SharedTransitionLayout { … }⏎Modifier.sharedElement(⏎  rememberSharedContentState("avatar"),⏎  animatedVisibilityScope⏎) ¦ Both screens tag the element with the same key. Arrived in Compose 1.7, marked experimental at first.
PageRouteBuilder(transitionsBuilder: …) ⇒ composable<Detail>(⏎  enterTransition = { slideInHorizontally { it } },⏎  exitTransition = { fadeOut() }⏎) { … } ¦ Without these, Navigation Compose cross-fades between destinations.
[native-kotlin] package:lottie ⇒ ~The \`lottie-compose\` library ¦ Plays the same Lottie JSON files.
[kmp] package:lottie ⇒ ~Compottie, a multiplatform Lottie player for Compose
[native-kotlin] timeDilation = 5.0 ⇒ ~Animation Preview in Android Studio ¦ Scrub transitions and \`animate…AsState\` frame by frame. To slow every animation on a device, use Developer options, Animator duration scale.
# Navigation
[kmp] ~go_router on every platform ⇒ ~JetBrains' multiplatform build of Navigation Compose ¦ Same API as on Android, including type-safe routes.
GoRouter(routes: [ … ]) ⇒ NavHost(navController, startDestination = Home) { … } ¦ Create the controller with \`rememberNavController()\`.
GoRoute(path: '/settings', builder: …) ⇒ @Serializable object Settings⏎composable<Settings> { SettingsScreen() } ¦ Routes are \`@Serializable\` types since Navigation 2.8. String routes still work.
path: '/task/:id' ⇒ @Serializable data class Task(val id: String)
state.pathParameters['id'] ⇒ val task = entry.toRoute<Task>() ¦ In a ViewModel, use \`savedStateHandle.toRoute<Task>()\`.
context.push('/task/1') ⇒ navController.navigate(Task(id = "1"))
context.go('/settings') ⇒ navController.navigate(Settings) {⏎  popUpTo<Home> { saveState = true }⏎  launchSingleTop = true⏎  restoreState = true⏎} ¦ Replaces the stack instead of pushing onto it. The usual pattern for tabs and drawer items.
context.pop() ⇒ navController.popBackStack()
GoRouterState.of(context).uri ⇒ navController.currentBackStackEntryAsState() ¦ Use it to highlight the selected tab or drawer item.
StatefulShellRoute ⇒ ~A \`NavigationBar\` whose items navigate with \`saveState\` and \`restoreState\`
[native-kotlin] PopScope ⇒ BackHandler { … }
# Theme and resources | Theming
ThemeData(colorScheme: …) ⇒ MaterialTheme(⏎  colorScheme = lightColorScheme(…)⏎)
[native-kotlin] darkTheme: ThemeData.dark() ⇒ MaterialTheme(⏎  colorScheme = if (isSystemInDarkTheme())⏎    darkColorScheme() else lightColorScheme()⏎) ¦ On Android 12 and later, \`dynamicLightColorScheme(context)\` picks colours from the wallpaper.
[kmp] darkTheme: ThemeData.dark() ⇒ MaterialTheme(⏎  colorScheme = if (isSystemInDarkTheme())⏎    darkColorScheme() else lightColorScheme()⏎)
Theme.of(context).colorScheme.primary ⇒ MaterialTheme.colorScheme.primary
Theme.of(context).textTheme.bodyLarge ⇒ MaterialTheme.typography.bodyLarge ¦ Same Material 3 names.
Color(0xFF2E7D32) ⇒ Color(0xFF2E7D32) ¦ Identical.
color.withValues(alpha: .12) ⇒ color.copy(alpha = 0.12f)
~16 logical pixels ⇒ 16.dp  // sizes⏎16.sp  // text
FontWeight.w600 ⇒ FontWeight.SemiBold
TextAlign.center ⇒ TextAlign.Center
[native-kotlin] AppLocalizations.of(context)!.title ⇒ stringResource(R.string.title) ¦ Strings live in res/values/strings.xml instead of .arb files.
[kmp] AppLocalizations.of(context)!.title ⇒ stringResource(Res.string.title) ¦ Strings live in composeResources/values/strings.xml.
[native-kotlin] ~An ARB placeholder such as \`{name}\` ⇒ stringResource(R.string.hello, name) ¦ In strings.xml write \`%1$s\` where the value goes.
[kmp] ~An ARB placeholder such as \`{name}\` ⇒ stringResource(Res.string.hello, name) ¦ In strings.xml write \`%1$s\` where the value goes.
[native-kotlin] Image.asset('assets/logo.png') ⇒ painterResource(R.drawable.logo) ¦ Images live in res/drawable, not a pubspec assets list.
[native-kotlin] MediaQuery.of(context).size.width ⇒ LocalConfiguration.current.screenWidthDp
[kmp] MediaQuery.of(context).size.width ⇒ currentWindowAdaptiveInfo().windowSizeClass ¦ From the multiplatform material3-adaptive library.
Theme.of(context).brightness ⇒ isSystemInDarkTheme()
# Tooling and testing | Tooling
[native-kotlin] ~\`pubspec.yaml\` ⇒ ~\`app/build.gradle.kts\` and \`gradle/libs.versions.toml\`
[kmp] ~\`pubspec.yaml\` ⇒ ~\`composeApp/build.gradle.kts\`, with dependencies per source set, and \`gradle/libs.versions.toml\`
flutter pub get ⇒ ~Sync Project with Gradle Files
[native-kotlin] flutter run ⇒ ./gradlew installDebug ¦ Or press Run in Android Studio.
[kmp] flutter run ⇒ ~Pick the Android or iOS run configuration in Android Studio or IntelliJ IDEA ¦ iOS can also run from Xcode through the iosApp project. Needs a Mac.
[native-kotlin] flutter build appbundle ⇒ ./gradlew bundleRelease
[kmp] flutter build appbundle / ipa ⇒ ./gradlew bundleRelease⏎// iOS: Product › Archive in Xcode
[native-kotlin] ~Hot reload ⇒ ~\`@Preview\` and Live Edit ¦ Structural changes need a rebuild.
[kmp] ~Hot reload ⇒ ~Compose Hot Reload on the desktop target, plus \`@Preview\` ¦ Android and iOS need a rebuild.
[native-kotlin] ~Flutter DevTools ⇒ ~Layout Inspector and the Android Studio profilers ¦ Layout Inspector can show recomposition counts.
[native-kotlin] flutter test ⇒ ./gradlew test ¦ UI tests on a device or emulator: \`./gradlew connectedAndroidTest\`.
[kmp] flutter test ⇒ ./gradlew allTests ¦ Runs commonTest on every target.
[native-kotlin] testWidgets + tester.pumpWidget(w) ⇒ composeTestRule.setContent { … }
[kmp] testWidgets + tester.pumpWidget(w) ⇒ runComposeUiTest {⏎  setContent { … }⏎} ¦ The multiplatform UI testing API, still experimental.
find.text('Hi') ⇒ onNodeWithText("Hi")
find.byKey(Key('save')) ⇒ onNodeWithTag("save")
await tester.tap(finder) ⇒ .performClick()
await tester.enterText(finder, 'Alex') ⇒ .performTextInput("Alex")
expect(finder, findsOneWidget) ⇒ .assertIsDisplayed()`;

export const dSwift = `# Mental model
Widget class + build() ⇒ struct Greeting: View {⏎  var body: some View { … }⏎} ¦ A view is a lightweight struct. \`body\` describes its content.
class Greeting extends StatelessWidget ⇒ struct Greeting: View {⏎  let name: String⏎  var body: some View { Text("Hi \\(name)") }⏎}
class Counter extends StatefulWidget ⇒ struct Counter: View {⏎  @State private var count = 0⏎  var body: some View {⏎    Button("\\(count)") { count += 1 }⏎  }⏎}
~Rebuild ⇒ ~SwiftUI re-evaluates \`body\` ¦ Only views that depend on the changed state are recomputed.
setState(() => n++) ⇒ n += 1 ¦ When \`n\` is an \`@State\` property, assigning is enough.
child: / children: [ … ] ⇒ VStack {⏎  Text("A")⏎  Text("B")⏎} ¦ Children are listed in a trailing closure, a view builder.
BuildContext context ⇒ @Environment(\\.colorScheme) var scheme ¦ Read environment values instead of looking them up through a context.
InheritedWidget / Provider ⇒ ContentView().environment(model)⏎@Environment(Model.self) var model ¦ For \`@Observable\` classes, iOS 17 and later.
const Text('Hi') ⇒ Text("Hi") ¦ Views are cheap structs, so there is no \`const\`.
ValueKey(item.id) ⇒ .id(item.id) ¦ In lists, make items \`Identifiable\` instead.
void main() => runApp(App()); ⇒ @main⏎struct MyApp: App {⏎  var body: some Scene {⏎    WindowGroup { ContentView() }⏎  }⏎}
# Swift for Dart developers | Swift basics
final x = 1; ⇒ let x = 1
var x = 1; ⇒ var x = 1
String name ⇒ name: String ¦ Types go after the name.
void greet() { } ⇒ func greet() { }
int twice(int n) => n * 2; ⇒ func twice(_ n: Int) -> Int { n * 2 } ¦ \`_\` removes the argument label, so you call \`twice(4)\`.
'Hi $name' ⇒ "Hi \\(name)"
String? / a?.b ⇒ String? / a?.b ¦ Same optional syntax.
a ?? b ⇒ a ?? b ¦ Identical.
x! ⇒ x! ¦ Identical, and just as risky.
if (x != null) { use(x); } ⇒ if let x { use(x) } ¦ Unwraps the optional inside the block. \`guard let x else { return }\` exits early instead.
late final x = compute(); ⇒ lazy var x = compute()
c ? a : b ⇒ c ? a : b ¦ Identical.
switch (h) { < 12 => 'am', _ => 'pm' } ⇒ let s = switch h {⏎  case ..<12: "am"⏎  default: "pm"⏎} ¦ \`switch\` and \`if\` can return values since Swift 5.9.
(v) => print(v) ⇒ { v in print(v) }⏎{ print($0) } ¦ \`$0\` is the first closure argument.
VoidCallback ⇒ () -> Void
void Function(String) ⇒ (String) -> Void
f(a: 1) ⇒ f(a: 1) ¦ Swift labels arguments the same way. Labels are required unless declared with \`_\`.
Foo(this._repo); ⇒ struct Foo {⏎  let repo: Repo⏎} ¦ Structs get a memberwise initialiser: \`Foo(repo: r)\`.
static const home = 'home'; ⇒ static let home = "home"
_private ⇒ private / fileprivate
extension on String { … } ⇒ extension String {⏎  func shout() -> String { uppercased() }⏎}
freezed / copyWith ⇒ var copy = task⏎copy.title = "…" ¦ Structs are value types: assigning one makes a copy.
[1, 2] / {'a': 1} ⇒ [1, 2] / ["a": 1] ¦ Same literals. \`let\` makes them immutable.
list.where((t) => t.done).toList() ⇒ list.filter { $0.done }
list.map((t) => t.title).toList() ⇒ list.map(\\.title) ¦ Key paths such as \`\\.title\` work as functions.
firstWhereOrNull((t) => …) ⇒ list.first(where: { … })
sealed class ⇒ enum LoadState {⏎  case loaded(Data)⏎  case failed(Error)⏎} ¦ Enums with associated values replace sealed classes.
mixin ⇒ ~A \`protocol\` with a protocol extension
typedef ⇒ typealias
try { … } catch (e) { … } ⇒ do { try f() } catch { … } ¦ Throwing functions are marked \`throws\` and called with \`try\`.
print('x') ⇒ print("x") ¦ Use \`Logger\` from OSLog in production code.
# Layout
Column(children: [a, b]) ⇒ VStack {⏎  A()⏎  B()⏎}
Row(children: …) ⇒ HStack { … }
Stack ⇒ ZStack { … } ¦ Later children draw on top.
Center(child: x) ⇒ X() ¦ Content is centred by default. Add \`.frame(maxWidth: .infinity, maxHeight: .infinity)\` to centre in all the space.
Container(padding:, color:) ⇒ X()⏎  .padding(16)⏎  .background(.blue)
SizedBox(height: 8) ⇒ Spacer().frame(height: 8) ¦ Or set \`spacing:\` on the stack.
Spacer() ⇒ Spacer() ¦ Same name and job: it takes the free space.
Expanded(child: x) ⇒ X().frame(maxWidth: .infinity)
crossAxisAlignment: CrossAxisAlignment.start ⇒ VStack(alignment: .leading) { … }
spacing: 8 ⇒ VStack(spacing: 8) { … }
ListView.builder(itemBuilder: …) ⇒ List(items) { item in⏎  ItemRow(item: item)⏎} ¦ A styled, lazy list. For custom styling use \`ScrollView\` with \`LazyVStack\` and \`ForEach\`.
GridView.count(crossAxisCount: 2) ⇒ LazyVGrid(columns: [GridItem(), GridItem()]) {⏎  ForEach(items) { … }⏎}
SingleChildScrollView ⇒ ScrollView { … }
Wrap ⇒ ~No built-in flow layout. Write one with the \`Layout\` protocol (iOS 16+).
SafeArea ⇒ ~Automatic ¦ Content stays inside the safe area by default. Use \`.ignoresSafeArea()\` to extend past it.
LayoutBuilder ⇒ GeometryReader { geo in … } ¦ \`ViewThatFits\` picks the first child that fits, often a simpler choice.
# Modifiers
> SwiftUI modifiers look like Compose's, but read the other way: each one wraps everything above it, so the chain goes from the inside out.
Padding(padding: EdgeInsets.all(16)) ⇒ .padding(16)
EdgeInsets.symmetric(horizontal: 24) ⇒ .padding(.horizontal, 24)
SizedBox(width: 48, height: 48) ⇒ .frame(width: 48, height: 48)
width: double.infinity ⇒ .frame(maxWidth: .infinity)
ConstrainedBox(maxWidth: 480) ⇒ .frame(maxWidth: 480)
Container(color: c) ⇒ .background(c)
ClipRRect(borderRadius: …circular(12)) ⇒ .clipShape(RoundedRectangle(cornerRadius: 12))
ClipOval ⇒ .clipShape(Circle())
Border.all(width: 1) ⇒ .overlay(⏎  RoundedRectangle(cornerRadius: 12).stroke(.gray)⏎)
GestureDetector(onTap:) ⇒ .onTapGesture { … } ¦ Prefer a \`Button\` for tappable controls: it handles accessibility and highlighting.
Opacity(opacity: .5) ⇒ .opacity(0.5)
Transform.rotate(angle: …) ⇒ .rotationEffect(.degrees(15))
Key('save') for tests ⇒ .accessibilityIdentifier("save")
Padding(child: ColoredBox(…))⏎ColoredBox(child: Padding(…)) ⇒ .background(c).padding(16)⏎.padding(16).background(c) ¦ Inside to outside. The first leaves a margin around the colour; the second pads inside it. Compose reads the other way round.
# Components
Text('Hi', style: tt.titleLarge) ⇒ Text("Hi").font(.title)
Icon(Icons.add) ⇒ Image(systemName: "plus") ¦ SF Symbols: thousands of icons built into the OS.
Image.asset('assets/logo.png') ⇒ Image("logo") ¦ Images live in the asset catalog.
Image.network(url) ⇒ AsyncImage(url: URL(string: url))
FilledButton(onPressed:, child:) ⇒ Button("Save") { … }⏎  .buttonStyle(.borderedProminent)
TextButton / OutlinedButton ⇒ .buttonStyle(.borderless)⏎.buttonStyle(.bordered)
IconButton ⇒ Button { … } label: {⏎  Image(systemName: "trash")⏎}
TextField(controller: c) ⇒ TextField("Name", text: $name) ¦ \`$name\` passes a two-way binding to an \`@State\` property.
Checkbox / Switch ⇒ Toggle("Done", isOn: $done) ¦ iOS has no checkbox; a toggle is the native control.
Slider ⇒ Slider(value: $volume, in: 0...1)
DropdownButton ⇒ Picker("Sort", selection: $sort) { … }
showDatePicker ⇒ DatePicker("Due", selection: $date)
Card ⇒ ~No built-in card. Style a \`VStack\` with padding, a background and a rounded clip shape. ¦ Inside a \`List\`, rows are already grouped.
Divider() ⇒ Divider()
CircularProgressIndicator() ⇒ ProgressView()
Scaffold + AppBar(title: …) ⇒ NavigationStack {⏎  Content()⏎    .navigationTitle("Tasks")⏎}
AppBar(actions: […]) ⇒ .toolbar {⏎  Button("Add") { … }⏎}
BottomNavigationBar ⇒ TabView {⏎  Home().tabItem {⏎    Label("Home", systemImage: "house")⏎  }⏎}
FloatingActionButton ⇒ ~Not an iOS pattern. Put the action in the \`.toolbar\`.
showDialog(builder: … AlertDialog) ⇒ .alert("Delete?", isPresented: $show) {⏎  Button("Delete", role: .destructive) { … }⏎} ¦ Shown by state, not by a function call.
showModalBottomSheet ⇒ .sheet(isPresented: $show) { Settings() } ¦ Add \`.presentationDetents([.medium])\` for a half-height sheet.
SnackBar ⇒ ~No built-in snackbar. Use an alert, or an overlay you animate in.
RefreshIndicator ⇒ .refreshable { await reload() } ¦ On a \`List\` or \`ScrollView\`.
# State and data flow | State
int count = 0; + setState ⇒ @State private var count = 0
~Passing a value and an \`onChanged\` callback down ⇒ @Binding var isOn: Bool ¦ The parent passes \`$isOn\`; the child can read and write it.
ChangeNotifier ⇒ @Observable⏎class CartModel {⏎  var items: [Item] = []⏎} ¦ iOS 17+. Views that read a property update when it changes. Older code uses \`ObservableObject\` with \`@Published\`.
ChangeNotifierProvider(create: …) ⇒ @State private var cart = CartModel() ¦ The view that creates an observable model owns it with \`@State\`.
Provider at the root ⇒ ContentView().environment(cart)
context.watch<CartModel>() ⇒ @Environment(CartModel.self) private var cart
initState ⇒ .onAppear { … } ¦ For async work, use \`.task { }\` instead.
initState with async loading ⇒ .task { await model.load() } ¦ Cancelled automatically when the view disappears.
didUpdateWidget ⇒ .onChange(of: value) { old, new in … }
dispose ⇒ .onDisappear { … }
RestorationMixin ⇒ @SceneStorage("draft") var draft = ""
shared_preferences ⇒ @AppStorage("username") var username = "" ¦ Stored in UserDefaults; for small values only.
StreamBuilder(stream: s) ⇒ .task {⏎  for await v in stream { value = v }⏎}
# Concurrency and networking | Async
Future<T> load() async ⇒ func load() async throws -> T
await load() ⇒ try await load()
unawaited(load()) ⇒ Task { await load() }
await Future.wait([a(), b()]) ⇒ async let x = a()⏎async let y = b()⏎let (rx, ry) = await (x, y)
Future.delayed(Duration(seconds: 1)) ⇒ try await Task.sleep(for: .seconds(1))
Stream<T> ⇒ AsyncStream<T> ¦ Any \`AsyncSequence\` works with \`for await\`.
stream.listen((v) => …) ⇒ for await v in stream { … }
compute() / Isolate.run ⇒ Task.detached { … } ¦ Or move the work into an \`actor\`.
~Isolates keep state separate ⇒ actor Cache { … } ¦ An actor protects its state; calls from outside are awaited.
~Updating the UI after async work ⇒ @MainActor ¦ Marks code that must run on the main thread. Views and \`@Observable\` view models usually are.
if (!mounted) return; ⇒ ~Not needed with \`.task { }\` ¦ The task is cancelled when the view disappears; check \`Task.isCancelled\` in long loops.
http.get(url) ⇒ let (data, _) = try await⏎  URLSession.shared.data(from: url)
jsonDecode + fromJson ⇒ let user = try JSONDecoder()⏎  .decode(User.self, from: data) ¦ Make the type \`Codable\`.
# Animation
> SwiftUI animates state changes: wrap a change in \`withAnimation\`, or attach \`.animation\` to a view. There are no controllers to create or dispose.
AnimatedContainer(duration: d, …) ⇒ .animation(.easeInOut, value: expanded) ¦ Animates every animatable change caused by \`expanded\`.
setState inside an animation ⇒ withAnimation { expanded.toggle() } ¦ Animates everything that changes as a result.
AnimatedOpacity ⇒ .opacity(shown ? 1 : 0)⏎.animation(.default, value: shown)
~Show and hide with a transition ⇒ if shown {⏎  Banner().transition(.slide)⏎} ¦ Change \`shown\` inside \`withAnimation\`.
AnimatedSwitcher for a number ⇒ Text("\\(count)")⏎  .contentTransition(.numericText()) ¦ iOS 16+.
Hero(tag: 'avatar', child: …) ⇒ .matchedGeometryEffect(id: "avatar", in: ns) ¦ Declare \`@Namespace var ns\`. For navigation pushes, iOS 18 adds \`.navigationTransition(.zoom(…))\`.
AnimationController + repeat ⇒ .phaseAnimator([1, 1.2]) { view, scale in⏎  view.scaleEffect(scale)⏎} ¦ iOS 17+. Or \`withAnimation(.easeInOut.repeatForever())\`.
TweenSequence ⇒ .keyframeAnimator(initialValue: …) { … } ¦ iOS 17+.
Curves.easeInOut ⇒ .easeInOut(duration: 0.3) ¦ Durations are in seconds.
Curves.elasticOut / SpringSimulation ⇒ .spring(duration: 0.5, bounce: 0.3) ¦ Since iOS 17 the default animation is a spring.
package:lottie ⇒ ~The lottie-ios package, which includes a SwiftUI \`LottieView\`
# Navigation
Navigator / GoRouter ⇒ NavigationStack(path: $path) { … }
GoRoute(path: '/settings', builder: …) ⇒ .navigationDestination(for: Route.self) { route in … }
context.push('/task/1') ⇒ path.append(Route.task(id: "1")) ¦ Or \`NavigationLink(value: Route.task(id: "1"))\`.
Navigator.push(MaterialPageRoute(…)) ⇒ NavigationLink("Details") { DetailView() }
context.pop() ⇒ @Environment(\\.dismiss) var dismiss⏎dismiss()
~Pop to the first screen ⇒ path.removeAll()
~Tabs that keep their own history ⇒ ~A \`TabView\` with a \`NavigationStack\` inside each tab
fullscreenDialog: true ⇒ .fullScreenCover(isPresented: $show) { … }
~Master and detail on tablets ⇒ NavigationSplitView {⏎  Sidebar()⏎} detail: {⏎  Detail()⏎}
PopScope ⇒ .navigationBarBackButtonHidden() ¦ Then add your own back button. For sheets, use \`.interactiveDismissDisabled()\`.
~Deep links ⇒ .onOpenURL { url in … }
# Theme and resources | Theming
ThemeData(colorScheme: …) ⇒ .tint(.green) ¦ SwiftUI follows the system look. Set an accent colour and custom styles instead of a full theme.
Theme.of(context).colorScheme.primary ⇒ Color.accentColor
Theme.of(context).textTheme.titleLarge ⇒ .font(.title2) ¦ Built-in text styles scale with Dynamic Type automatically.
Color(0xFF2E7D32) ⇒ Color(red: 0.18, green: 0.49, blue: 0.20) ¦ Or define named colours, with dark variants, in the asset catalog.
color.withValues(alpha: .12) ⇒ color.opacity(0.12)
Theme.of(context).brightness ⇒ @Environment(\\.colorScheme) var scheme
FontWeight.w600 ⇒ .fontWeight(.semibold)
TextAlign.center ⇒ .multilineTextAlignment(.center)
AppLocalizations.of(context)!.title ⇒ Text("title") ¦ String literals in \`Text\` are looked up in the String Catalog automatically.
~An ARB placeholder such as \`{name}\` ⇒ Text("Hello, \\(name)") ¦ Interpolated strings become catalog entries with placeholders.
MediaQuery.of(context).size ⇒ @Environment(\\.horizontalSizeClass) var sizeClass ¦ Size classes are the usual way to adapt layouts.
# Tooling and testing | Tooling
~\`pubspec.yaml\` ⇒ ~\`Package.swift\`, or packages added in Xcode
flutter pub get ⇒ ~Xcode resolves Swift packages automatically
flutter run ⇒ ~Run in Xcode (⌘R) ¦ iOS development needs a Mac.
~Hot reload ⇒ #Preview { ContentView() } ¦ Previews update as you type; running the app needs a rebuild.
~Flutter DevTools ⇒ ~Instruments and Xcode's view debugger
flutter test ⇒ ~⌘U in Xcode, or \`xcodebuild test\`
test('adds', () { expect(add(1, 2), 3); }); ⇒ @Test func adds() {⏎  #expect(add(1, 2) == 3)⏎} ¦ Swift Testing, Xcode 16 and later. XCTest still works.
find.text('Hi') ⇒ app.staticTexts["Hi"] ¦ UI tests drive the app through XCUITest.
await tester.tap(find.byKey(Key('save'))) ⇒ app.buttons["save"].tap() ¦ Matches \`.accessibilityIdentifier("save")\`.
~Golden tests ⇒ ~swift-snapshot-testing
flutter build ipa ⇒ ~Product › Archive in Xcode, then upload from the Organizer`;

export const dNative = `# Project and build | Project
app/src/main/kotlin ⇒ composeApp/src/commonMain/kotlin ¦ Platform code goes in \`androidMain\` and \`iosMain\`.
~An Android Studio project template ⇒ ~The Kotlin Multiplatform wizard at kmp.jetbrains.com, or the KMP plugin in Android Studio ¦ It adds an \`iosApp\` Xcode project next to the shared module.
android { … } ⇒ kotlin {⏎  androidTarget()⏎  iosArm64()⏎  iosSimulatorArm64()⏎} ¦ The \`android { }\` block stays for Android settings.
dependencies { implementation(…) } ⇒ kotlin {⏎  sourceSets {⏎    commonMain.dependencies { … }⏎    androidMain.dependencies { … }⏎  }⏎}
setContent { App() } in MainActivity ⇒ // androidMain⏎setContent { App() }⏎// iosMain⏎fun MainViewController() =⏎  ComposeUIViewController { App() } ¦ \`App()\` lives in commonMain and is shared.
src/test with JUnit ⇒ src/commonTest with kotlin.test ¦ Runs on every target with \`./gradlew allTests\`.
./gradlew installDebug ⇒ ./gradlew installDebug⏎// iOS: run the iosApp scheme in Xcode ¦ Android Studio and IntelliJ IDEA can also launch iOS run configurations on a Mac.
# Platform code
Build.VERSION.SDK_INT, anywhere ⇒ // commonMain⏎expect fun platformName(): String⏎// androidMain⏎actual fun platformName() =⏎  "Android \${Build.VERSION.SDK_INT}"⏎// iosMain⏎actual fun platformName() =⏎  UIDevice.currentDevice.systemName() ¦ An \`expect\` declaration in commonMain gets one \`actual\` per platform.
class Haptics(private val vibrator: Vibrator) ⇒ interface Haptics { fun tap() }⏎// Android and iOS implementations⏎// are passed in through DI ¦ Often cleaner than expect/actual for services.
android.content.Context ⇒ ~Only in androidMain. Pass what shared code needs in through an interface or DI.
java.io.File ⇒ ~kotlinx-io or Okio in shared code
AndroidView(factory = { MapView(it) }) ⇒ // androidMain: AndroidView(…)⏎// iosMain⏎UIKitView(factory = { MKMapView() }) ¦ Each platform embeds its native view in the shared Compose UI.
~Any Java library ⇒ ~Java libraries only in androidMain; shared code needs Kotlin Multiplatform libraries
# Libraries
@HiltViewModel + @Inject constructor ⇒ val appModule = module {⏎  viewModel { HomeViewModel(get()) }⏎} ¦ Koin. kotlin-inject is a compile-time alternative.
hiltViewModel() ⇒ koinViewModel()
Retrofit interface ⇒ val client = HttpClient {⏎  install(ContentNegotiation) { json() }⏎}⏎client.get(url).body<User>() ¦ Ktor, with an OkHttp engine on Android and Darwin on iOS.
Gson / Moshi ⇒ @Serializable data class User(val name: String) ¦ kotlinx.serialization.
Room (Android only) ⇒ Room.databaseBuilder<AppDb>(…)⏎  .setDriver(BundledSQLiteDriver())⏎  .build() ¦ Room 2.7+ runs on Android, iOS and JVM. SQLDelight is the long-standing alternative.
SharedPreferences / DataStore ⇒ ~DataStore, which is multiplatform ¦ Each platform provides the file path through expect/actual.
Glide / Coil 2 ⇒ AsyncImage(model = url, contentDescription = null) ¦ Coil 3 is multiplatform.
java.time.LocalDate ⇒ kotlinx.datetime.LocalDate
java.util.UUID ⇒ kotlin.uuid.Uuid.random() ¦ Kotlin 2.0.20 and later, marked experimental at first.
Log.d("Tag", "x") ⇒ Logger.d { "x" } ¦ Kermit. Napier is another option.
R.string.title ⇒ Res.string.title ¦ Compose Multiplatform resources, in composeResources/values/strings.xml.
painterResource(R.drawable.logo) ⇒ painterResource(Res.drawable.logo)
Firebase Android SDK ⇒ ~GitLive's firebase-kotlin-sdk, or the native SDKs called per platform
WorkManager ⇒ ~No multiplatform equivalent. Keep it in androidMain and use BGTaskScheduler on iOS.
Navigation Compose ⇒ ~The same library, published by JetBrains for every target ¦ Same API and type-safe routes.
ViewModel ⇒ ViewModel ¦ The same androidx class, multiplatform since Lifecycle 2.8.
Paging 3 ⇒ Paging 3 ¦ \`paging-common\` is multiplatform.
# iOS interop
> Swift calls shared Kotlin through a generated Objective-C framework. Most things work; a few need help to feel natural in Swift.
~Calling Kotlin from Java ⇒ ~Swift imports the shared module as an Objective-C framework
suspend fun load(): User ⇒ // Swift⏎let user = try await repo.load() ¦ Exported as \`async\` in Swift. Cancellation doesn't cross the boundary without SKIE.
Flow<List<Task>> ⇒ // Swift, with SKIE⏎for await tasks in repo.tasks { … } ¦ Without SKIE or KMP-NativeCoroutines, Flows need a manual wrapper.
sealed class Result ⇒ ~Seen in Swift as a class hierarchy. SKIE turns it into a Swift enum for exhaustive \`switch\`.
Dispatchers.IO ⇒ Dispatchers.IO ¦ Available in shared code; import \`kotlinx.coroutines.IO\`.
viewModelScope.launch { … } ⇒ viewModelScope.launch { … } ¦ Unchanged in the multiplatform ViewModel.
~A whole Compose app ⇒ ~Compose screens embedded in SwiftUI through \`UIViewControllerRepresentable\`, or a SwiftUI UI on top of shared view models`;

export const dReactNative = `# Mental model
Widget class + build() ⇒ function Greeting() {⏎  return <Text>Hi</Text>;⏎} ¦ A component is a function that returns JSX.
class Greeting extends StatelessWidget ⇒ function Greeting({ name }: { name: string }) ¦ Props arrive as one object, usually destructured.
class Counter extends StatefulWidget ⇒ function Counter() {⏎  const [count, setCount] = useState(0);⏎} ¦ Hooks give a function component its state.
~Rebuild ⇒ ~Re-render ¦ The whole function runs again; React updates only the native views that changed.
setState(() => n++) ⇒ setCount((n) => n + 1) ¦ Never change state in place; always pass a new value.
child: / children: [ … ] ⇒ <View>⏎  <A />⏎  <B />⏎</View> ¦ Children are nested JSX tags.
BuildContext context ⇒ ~None. Hooks such as \`useTheme()\` or \`useContext(X)\` read what the tree provides.
InheritedWidget / Provider ⇒ <ThemeContext.Provider value={theme}>⏎  …⏎</ThemeContext.Provider>
const Text('Hi') ⇒ <Text>Hi</Text> ¦ No \`const\`. The React Compiler, or \`memo\`, skips components whose props did not change.
ValueKey(task.id) ⇒ <TaskRow key={task.id} /> ¦ Required on every item of a list.
void main() => runApp(App()); ⇒ // src/app/_layout.tsx⏎export default function RootLayout() { … } ¦ With Expo Router, the root layout file is the entry point.
# TypeScript for Dart developers | TypeScript basics
final x = 1; ⇒ const x = 1;
var x = 1; ⇒ let x = 1;
String name ⇒ name: string ¦ Types go after the name, as in Kotlin and Swift.
int / double ⇒ number ¦ One number type for both.
void greet() { } ⇒ function greet() { }
int twice(int n) => n * 2; ⇒ const twice = (n: number) => n * 2;
'Hi $name, \${user.age}' ⇒ \`Hi \${name}, \${user.age}\` ¦ Interpolation only works in backtick strings.
String? / a?.b ⇒ string | null / a?.b ¦ Same \`?.\` operator. Turn on \`strict\` so the compiler checks for null.
a ?? b ⇒ a ?? b
x! ⇒ x! ¦ Same: tells the compiler it is not null.
switch (h) { < 12 => 'am', _ => 'pm' } ⇒ h < 12 ? 'am' : 'pm' ¦ No switch expression; use a ternary, a lookup object or a function.
f(a: 1) with {required int a} ⇒ f({ a: 1 })⏎function f({ a }: { a: number }) ¦ Named parameters are an object you destructure.
freezed class User ⇒ interface User {⏎  name: string;⏎} ¦ JSON is already an object, so a type is enough: no code generation.
user.copyWith(name: 'x') ⇒ { ...user, name: 'x' } ¦ Spread copies an object.
[1, 2] / {'a': 1} ⇒ [1, 2] / { a: 1 }
list.where((t) => t.done).toList() ⇒ list.filter((t) => t.done)
list.map((t) => t.title).toList() ⇒ list.map((t) => t.title)
list.fold(0, (s, t) => s + t.price) ⇒ list.reduce((s, t) => s + t.price, 0)
enum Status { paid, unpaid } ⇒ type Status = 'PAID' | 'UNPAID'; ¦ A union of string literals is the usual choice; it matches the JSON as is.
sealed class Result ⇒ type Result =⏎  | { kind: 'ok'; data: User }⏎  | { kind: 'error'; message: string }; ¦ A discriminated union; \`switch (r.kind)\` narrows the type.
_private ⇒ ~Don't export it. A name is private to its file unless exported.
import 'package:app/x.dart'; ⇒ import { x } from '@/x'; ¦ \`@/\` is a path alias set in tsconfig.json.
print('x') ⇒ console.log('x')
# Layout
Column(children: [a, b]) ⇒ <View>⏎  <A />⏎  <B />⏎</View> ¦ A View stacks its children vertically by default.
Row(children: …) ⇒ <View style={{ flexDirection: 'row' }}>
Stack ⇒ <View>…</View> with position: 'absolute' on the top child ¦ \`StyleSheet.absoluteFill\` covers the parent.
Center(child: x) ⇒ <View style={{ alignItems: 'center', justifyContent: 'center' }}>
SizedBox(height: 8) ⇒ <View style={{ height: 8 }} /> ¦ Or use \`gap\` on the parent.
Expanded(child: x) ⇒ <View style={{ flex: 1 }}>
mainAxisAlignment ⇒ justifyContent: 'space-between'
crossAxisAlignment ⇒ alignItems: 'center'
spacing: 8 ⇒ gap: 8
Padding(padding: EdgeInsets.all(16)) ⇒ style={{ padding: 16 }} ¦ Also \`paddingHorizontal\` and \`paddingVertical\`.
ListView.builder(itemBuilder: …) ⇒ <FlatList⏎  data={tasks}⏎  keyExtractor={(t) => t.id}⏎  renderItem={({ item }) => <TaskRow task={item} />}⏎/> ¦ Virtualised: only visible rows are rendered. FlashList is a faster drop-in.
ListView with sticky headers ⇒ <SectionList sections={…} />
SingleChildScrollView ⇒ <ScrollView>…</ScrollView>
Wrap ⇒ <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
SafeArea ⇒ const insets = useSafeAreaInsets(); ¦ From react-native-safe-area-context.
LayoutBuilder ⇒ const { width } = useWindowDimensions();
# Styling
Container(color: c, borderRadius: …) ⇒ <View style={{ backgroundColor: c, borderRadius: 16 }}>
TextStyle(fontSize: 16, fontWeight: w600) ⇒ <Text style={{ fontSize: 16, fontWeight: '600' }}> ¦ Text styles go on \`<Text>\` only; a View cannot hold raw text.
~Style properties on each widget ⇒ const styles = StyleSheet.create({⏎  card: { padding: 16, borderRadius: 16 },⏎}); ¦ Defined once, outside the component.
~Combining styles ⇒ style={[styles.card, selected && styles.selected]} ¦ Later entries win; \`false\` and \`null\` are ignored.
BoxDecoration(boxShadow: …) ⇒ boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
ClipRRect ⇒ style={{ borderRadius: 12, overflow: 'hidden' }}
Opacity(opacity: 0.5) ⇒ style={{ opacity: 0.5 }}
LinearGradient decoration ⇒ <LinearGradient colors={[a, b]} /> ¦ From expo-linear-gradient.
~Logical pixels ⇒ ~Density-independent numbers, the same idea: no units in styles.
# Components
Text('Hi') ⇒ <Text>Hi</Text>
Icon(Icons.home) ⇒ <Ionicons name="home" size={24} /> ¦ From @expo/vector-icons.
Image.network(url) ⇒ <Image source={{ uri: url }} style={{ width: 48, height: 48 }} /> ¦ expo-image adds caching. Remote images need a size.
ElevatedButton(onPressed: …) ⇒ <Pressable onPress={…}>…</Pressable> ¦ There is no styled button: build one from Pressable.
GestureDetector(onTap: …) ⇒ <Pressable onPress={…} onLongPress={…}>
InkWell ripple ⇒ <Pressable android_ripple={{ color: '#0002' }}>
TextField(controller: c) ⇒ <TextInput value={text} onChangeText={setText} /> ¦ Controlled: keep the value in state.
Switch(value:, onChanged:) ⇒ <Switch value={on} onValueChange={setOn} />
CircularProgressIndicator ⇒ <ActivityIndicator />
RefreshIndicator ⇒ <ScrollView refreshControl={⏎  <RefreshControl refreshing={r} onRefresh={load} />⏎}>
showDialog(AlertDialog(…)) ⇒ Alert.alert('Title', 'Message', [⏎  { text: 'Cancel', style: 'cancel' },⏎  { text: 'OK', onPress: save },⏎]); ¦ A native alert. For custom dialogs, render a \`<Modal>\`.
showModalBottomSheet ⇒ <Modal transparent visible={open}>…</Modal> ¦ Or @gorhom/bottom-sheet for drag gestures.
SnackBar ⇒ ~No built-in. Use a toast library or a small animated view.
# State and lifecycle
initState ⇒ useEffect(() => { … }, []); ¦ Runs once after the first render.
dispose ⇒ useEffect(() => {⏎  const sub = subscribe();⏎  return () => sub.remove();⏎}, []); ¦ The function you return is the clean-up.
didUpdateWidget ⇒ useEffect(() => { … }, [userId]); ¦ Runs again whenever a listed value changes.
~A value computed in build() ⇒ const total = useMemo(⏎  () => items.reduce((s, i) => s + i.price, 0),⏎  [items],⏎);
ChangeNotifier view model ⇒ function useCart() {⏎  const [items, setItems] = useState<Item[]>([]);⏎  return { items, add: … };⏎} ¦ A custom hook groups state and logic for a screen.
Provider / Riverpod global state ⇒ const useSession = create((set) => ({⏎  user: null,⏎  signOut: () => set({ user: null }),⏎})); ¦ Zustand: a store is a hook.
context.watch<Session>().user ⇒ const user = useSession((s) => s.user); ¦ The component re-renders only when \`user\` changes.
GetIt.I<ApiClient>() ⇒ import { api } from '@/api'; ¦ Modules are singletons already.
mounted check after await ⇒ ~Not needed: React ignores updates to unmounted components. Cancel requests with \`AbortController\` if needed.
WidgetsBindingObserver (resumed) ⇒ AppState.addEventListener('change', (s) => …)
# Async and data
Future<User> ⇒ Promise<User>
await http.get(url) ⇒ const res = await fetch(url);⏎const user: User = await res.json();
dio interceptors ⇒ http.interceptors.request.use((config) => { … }) ¦ Axios.
FutureBuilder ⇒ const { data, isPending, error } = useQuery({⏎  queryKey: ['user', id],⏎  queryFn: () => api.user(id),⏎}); ¦ TanStack Query caches by key and refetches when the app returns to the foreground.
~Refresh a list after a save ⇒ queryClient.invalidateQueries({ queryKey: ['students'] })
StreamBuilder ⇒ useEffect(() => {⏎  const unsub = listen(setValue);⏎  return unsub;⏎}, []);
Future.wait([a, b]) ⇒ await Promise.all([a, b])
try { … } on DioException catch (e) ⇒ try { … } catch (e) { … } ¦ \`e\` is \`unknown\`; check it with \`instanceof\`.
shared_preferences ⇒ await AsyncStorage.setItem('key', value) ¦ Or MMKV, which is faster and synchronous.
flutter_secure_storage ⇒ await SecureStore.setItemAsync('token', t) ¦ expo-secure-store: Keychain and Keystore.
compute() / isolates ⇒ ~Move heavy work to a native module, or to a worklet with react-native-worklets
# Animation
AnimatedOpacity(opacity: v) ⇒ const style = useAnimatedStyle(() => ({⏎  opacity: withTiming(visible ? 1 : 0),⏎})); ¦ Reanimated. The style runs on the UI thread.
AnimationController ⇒ const progress = useSharedValue(0);⏎progress.value = withTiming(1, { duration: 300 });
Curves.easeOut ⇒ withTiming(1, { easing: Easing.out(Easing.cubic) })
~Spring physics ⇒ withSpring(1, { damping: 18, stiffness: 220 })
AnimatedSwitcher / fade in ⇒ <Animated.View entering={FadeIn} exiting={FadeOut}> ¦ Layout animations when a view mounts or unmounts.
AnimatedList ⇒ <Animated.View layout={LinearTransition}> ¦ Items glide to their new position.
Tween<Color> ⇒ interpolateColor(t.value, [0, 1], [grey, green])
Hero ⇒ ~Shared element transitions in Reanimated (experimental), or a fade between screens
GestureDetector(onPanUpdate) ⇒ Gesture.Pan().onUpdate((e) => {⏎  y.value = e.translationY;⏎}) ¦ react-native-gesture-handler, driving shared values directly.
# Navigation
MaterialApp.router(routerConfig: …) ⇒ src/app/_layout.tsx with <Stack /> ¦ Expo Router: the file tree is the route table.
GoRoute(path: '/student/:id') ⇒ src/app/student/[id].tsx
context.push('/student/42') ⇒ router.push('/student/42')
context.go('/home') ⇒ router.replace('/home')
context.pop() ⇒ router.back()
state.pathParameters['id'] ⇒ const { id } = useLocalSearchParams<{ id: string }>();
StatefulShellRoute (tabs) ⇒ src/app/(tabs)/_layout.tsx with <Tabs /> ¦ A folder in parentheses groups routes without adding to the URL.
redirect: (context, state) => … ⇒ <Stack.Protected guard={signedIn}>⏎  <Stack.Screen name="(tabs)" />⏎</Stack.Protected> ¦ Screens outside the guard can't be reached.
PopScope(canPop: false) ⇒ usePreventRemove(dirty, ({ repeat }) => …)
# Theme and resources
ThemeData(colorScheme: …) ⇒ ~No built-in theme object. Keep a palette and read it with a \`useTheme()\` hook.
MediaQuery.platformBrightnessOf ⇒ const scheme = useColorScheme(); ¦ 'light' or 'dark'.
Theme.of(context).colorScheme.primary ⇒ const { colors } = useTheme();⏎colors.primary
assets: in pubspec.yaml ⇒ <Image source={require('./logo.png')} /> ¦ Bundled when you require it.
google_fonts ⇒ useFonts({ Inter_400Regular }) ¦ From @expo-google-fonts.
flutter_launcher_icons / native splash ⇒ ~\`icon\` and the expo-splash-screen plugin in app.json
intl / flutter_localizations ⇒ ~i18next with react-i18next, or expo-localization; \`Intl.NumberFormat\` for money
# Platform code
Platform.isIOS ⇒ Platform.OS === 'ios'
~Different code per platform ⇒ ~Files named \`x.ios.tsx\` and \`x.android.tsx\`; the bundler picks the right one
MethodChannel ⇒ ~An Expo Module: a Kotlin and Swift class with a typed JavaScript API
url_launcher ⇒ Linking.openURL('tel:012345678')
image_picker ⇒ await ImagePicker.launchImageLibraryAsync()
camera / location / notifications ⇒ ~expo-camera, expo-location, expo-notifications
AndroidManifest.xml / Info.plist ⇒ ~app.json and config plugins; the native folders are generated
# Tooling and testing
flutter create ⇒ npx create-expo-app
flutter run ⇒ npx expo start ¦ Then press \`a\` for Android or scan the QR code with Expo Go.
flutter pub add x ⇒ npx expo install x
flutter doctor ⇒ npx expo-doctor
flutter analyze ⇒ npx tsc --noEmit⏎npx expo lint
flutter build apk ⇒ eas build -p android ¦ EAS builds in the cloud; iOS builds need no Mac.
~Ship a fix without a store release ⇒ eas update ¦ Over-the-air JavaScript update.
flutter test ⇒ npx jest
testWidgets + find.text ⇒ render(<Login />);⏎fireEvent.press(screen.getByText('Continue')); ¦ React Native Testing Library.
integration_test ⇒ ~Maestro (YAML flows) or Detox
DevTools ⇒ ~React Native DevTools: press \`j\` in the Expo CLI`;
