// Generated from "Mobile Frameworks Compared.html". Edit the text freely.
import { Comparison } from '../compare.model';
import { gNativeKotlin, gKmp, gSwiftui, gNativeVsKmp, gReactNative } from './glance.data';
import { dCompose, dSwift, dNative, dReactNative } from './phrasebook.data';

export const FOOTER_NOTE =
  'Based on stable releases as of mid-2026: Flutter 3.27 or later; Jetpack Compose with Material 3 (Navigation 2.8+ for type-safe routes, Compose 1.7+ for the animation APIs shown); Kotlin 2.x with Compose Multiplatform 1.8+; SwiftUI on iOS 17+, with newer APIs marked; React Native 0.8x with Expo SDK 5x, Expo Router and Reanimated 4. Library recommendations change quickly, so check versions before relying on them.';

export const COMPARISONS: Comparison[] = [
  {
    glance: gNativeKotlin,
    phrasebook: dCompose,
    key: 'native-kotlin',
    left: {
      label: 'Flutter / Dart',
      tone: 'fl',
      lang: 'dart',
    },
    right: {
      label: 'Compose / Kotlin',
      tone: 'co',
      lang: 'kotlin',
    },
    tag: 'native-kotlin',
    hero: {
      title: 'Flutter vs Native Kotlin',
      lede: 'Flutter compared with native Android development in Kotlin and Jetpack Compose: how they differ, when each one fits, and how every common Flutter pattern is written in Compose.',
      figureLabel: 'The same badge built in Flutter and in Compose',
      left: {
        title: 'Flutter nests a widget per layer',
        tag: 'Dart',
        lang: 'dart',
        marks: {
          '0': 1,
          '2': 2,
          '3': 3,
          '5': 4,
        },
        code: 'SizedBox(\n  width: 112, height: 112,\n  child: ClipOval(\n    child: ColoredBox(\n      color: tint,\n      child: Center(\n        child: Icon(Icons.waving_hand),\n      ),\n    ),\n  ),\n)',
      },
      right: {
        title: 'Compose chains one Modifier',
        tag: 'Kotlin',
        lang: 'kotlin',
        marks: {
          '2': 1,
          '3': 2,
          '4': 3,
          '5': 4,
        },
        code: 'Box(\n  modifier = Modifier\n    .size(112.dp)\n    .clip(CircleShape)\n    .background(tint),\n  contentAlignment = Alignment.Center\n) {\n  Icon(Icons.Filled.WavingHand, null)\n}',
      },
      icon: 'hand',
      result: 'Same result',
      caption:
        'Both draw a 112-unit circle filled with a translucent `tint` and an icon in the middle. Each number is one layer, outside to inside. Flutter wraps a new widget for every layer, so the code steps inward; Compose lists the same layers as one flat chain of modifiers, so swapping two lines swaps two layers.',
    },
    overview: {
      glanceIntro:
        'Both are declarative, open source and made by Google. The real differences are reach, rendering and language.',
      choose: {
        title: 'Which one to choose',
        intro:
          'Neither is better in general. Pick by where the app has to run and what your team already knows.',
        picks: [
          {
            title: 'Choose Flutter when',
            items: [
              'You ship Android and iOS, and maybe web or desktop, from one codebase.',
              'The UI should look the same on every platform.',
              'Fast iteration with hot reload matters to your team.',
              'You are starting fresh, or your team already knows Dart.',
            ],
          },
          {
            title: 'Choose native Kotlin when',
            items: [
              'Android is your main or only platform.',
              'You need deep Android integration or new platform features on day one.',
              'You have an existing Android app: Compose can be adopted one screen at a time, next to Views.',
              'Your team already writes Kotlin.',
            ],
          },
        ],
        after:
          'Want Kotlin on iOS too? See the Flutter vs KMP and Native Kotlin vs KMP comparisons at the top of the page.',
      },
      pitfalls: {
        title: 'Six things that trip up Flutter developers in Compose',
        intro: 'Habits that work in Flutter and quietly break in Compose.',
        tips: [
          {
            title: "Apply the Scaffold's padding",
            text: "Flutter offsets the body for you. Compose hands you the padding, and content you don't pad slides under the top bar.",
            lang: 'kotlin',
            code: 'Scaffold(topBar = { … }) {\n  Content(Modifier.padding(it))\n}',
          },
          {
            title: 'TextField is fully controlled',
            text: "There is no hidden controller. If you don't store the new value, typing does nothing.",
            lang: 'kotlin',
            code: 'TextField(\n  value = text,\n  onValueChange = { text = it }\n)',
          },
          {
            title: 'Modifier order matters',
            text: 'Modifiers apply from the outside in, so the same two calls in a different order give a different result.',
            lang: 'kotlin',
            code: 'Modifier.padding(8.dp)\n  .background(c) // margin\nModifier.background(c)\n  .padding(8.dp) // inside',
          },
          {
            title: 'Dialogs are state, not calls',
            text: 'Show a dialog by setting a flag and close it by clearing the flag. Bottom sheets work the same way.',
            lang: 'kotlin',
            code: 'if (show) {\n  AlertDialog(…)\n}\n// close it with: show = false',
          },
          {
            title: 'The body can run many times',
            text: 'Never load data directly in a composable. Run side effects in an effect or in the ViewModel.',
            lang: 'kotlin',
            code: 'LaunchedEffect(userId) {\n  viewModel.load(userId)\n}',
          },
          {
            title: 'remember needs a key to update',
            text: 'A bare remember keeps its first value forever. Pass the inputs as keys so it recalculates when they change.',
            lang: 'kotlin',
            code: 'val total = remember(items) {\n  items.sumOf { it.price }\n}',
          },
        ],
      },
    },
    bookIntro: {
      title: 'Phrasebook',
      text: 'Every common Flutter pattern next to its Compose equivalent, from Kotlin syntax to testing. Search from the sidebar, or press / anywhere.',
    },
  },
  {
    glance: gKmp,
    phrasebook: dCompose,
    key: 'kmp',
    left: {
      label: 'Flutter / Dart',
      tone: 'fl',
      lang: 'dart',
    },
    right: {
      label: 'Kotlin Multiplatform',
      tone: 'mp',
      lang: 'kotlin',
    },
    tag: 'kmp',
    hero: {
      title: 'Flutter vs Kotlin Multiplatform',
      lede: 'Two ways to ship one codebase to Android and iOS. Flutter shares everything in Dart. Kotlin Multiplatform shares Kotlin logic and, with Compose Multiplatform, the UI as well.',
      figureLabel: 'The same badge built in Flutter and in Compose Multiplatform',
      left: {
        title: 'Flutter nests a widget per layer',
        tag: 'Dart',
        lang: 'dart',
        marks: {
          '0': 1,
          '2': 2,
          '3': 3,
          '5': 4,
        },
        code: 'SizedBox(\n  width: 112, height: 112,\n  child: ClipOval(\n    child: ColoredBox(\n      color: tint,\n      child: Center(\n        child: Icon(Icons.waving_hand),\n      ),\n    ),\n  ),\n)',
      },
      right: {
        title: 'Compose Multiplatform, in commonMain',
        tag: 'Kotlin',
        lang: 'kotlin',
        marks: {
          '2': 1,
          '3': 2,
          '4': 3,
          '5': 4,
        },
        code: 'Box(\n  modifier = Modifier\n    .size(112.dp)\n    .clip(CircleShape)\n    .background(tint),\n  contentAlignment = Alignment.Center\n) {\n  Icon(Icons.Filled.WavingHand, null)\n}',
      },
      icon: 'hand',
      result: 'Same result on Android and iOS',
      caption:
        'The Compose Multiplatform code is exactly the Jetpack Compose code, placed in commonMain so it runs on Android and iOS. Each number is one layer, outside to inside: Flutter nests a widget per layer, Compose lists the same layers as one chain.',
    },
    overview: {
      glanceIntro:
        'Both target Android and iOS from one codebase. Flutter shares everything by default; Kotlin Multiplatform lets you choose how much to share.',
      choose: {
        title: 'Which one to choose',
        intro:
          'The deciding questions are how much you want to share, and whether your team lives in Dart or Kotlin.',
        picks: [
          {
            title: 'Choose Flutter when',
            items: [
              'You want one codebase for everything, UI included, on mobile, web and desktop.',
              'The UI should look identical on every platform.',
              'You want the largest cross-platform package ecosystem and hot reload everywhere.',
              'Your team knows Dart, or is starting fresh.',
            ],
          },
          {
            title: 'Choose Kotlin Multiplatform when',
            items: [
              'You have an Android team in Kotlin and want to add iOS.',
              'You want shared logic but native UI, such as SwiftUI, on iOS.',
              'You need to adopt gradually: one shared module inside existing native apps.',
              'You want direct access to platform APIs without a bridge.',
            ],
          },
        ],
        after:
          'Not sure? Kotlin Multiplatform can start small: share networking and models first, then decide whether to share UI with Compose Multiplatform.',
      },
      pitfalls: {
        title: 'Six things that trip up Flutter developers in Kotlin Multiplatform',
        intro: 'Shared Kotlin works differently from shared Dart.',
        tips: [
          {
            title: 'Pick multiplatform libraries',
            text: "Android-only libraries such as Hilt, Retrofit and Glide can't be used in shared code. Use Koin, Ktor and Coil 3 instead.",
            lang: 'kotlin',
            code: 'commonMain.dependencies {\n  implementation(libs.ktor.core)\n}',
          },
          {
            title: 'Platform code uses expect and actual',
            text: 'There are no platform channels. Shared code declares what it needs, and each platform provides it directly.',
            lang: 'kotlin',
            code: '// commonMain\nexpect fun platformName(): String',
          },
          {
            title: 'Resources use Res, not assets',
            text: 'Images and strings go in composeResources and are reached through a generated Res class.',
            lang: 'kotlin',
            code: 'Image(\n  painterResource(Res.drawable.logo),\n  contentDescription = null\n)',
          },
          {
            title: 'iOS builds need a Mac and Xcode',
            text: 'Kotlin compiles the iOS framework, but Xcode builds and signs the app. Iterate on Android and build iOS less often.',
            lang: 'kotlin',
            code: '// iosMain\nfun MainViewController() =\n  ComposeUIViewController { App() }',
          },
          {
            title: 'Swift sees Kotlin through Objective-C',
            text: 'Suspend functions and Flows work but feel foreign in Swift. SKIE or KMP-NativeCoroutines make them idiomatic.',
            lang: 'swift',
            code: '// Swift\nlet user = try await repo.loadUser()',
          },
          {
            title: 'Hot reload is limited',
            text: 'Compose Hot Reload works on the desktop target. On Android and iOS you rely on previews and rebuilds.',
            lang: 'kotlin',
            code: '@Preview\n@Composable\nfun CardPreview() { Card() }',
          },
        ],
      },
    },
    bookIntro: {
      title: 'Phrasebook',
      text: 'Flutter patterns next to their Kotlin Multiplatform and Compose Multiplatform equivalents, starting with how sharing and platform code work. Search from the sidebar, or press / anywhere.',
    },
  },
  {
    glance: gSwiftui,
    phrasebook: dSwift,
    key: 'swiftui',
    left: {
      label: 'Flutter / Dart',
      tone: 'fl',
      lang: 'dart',
    },
    right: {
      label: 'SwiftUI / Swift',
      tone: 'sw',
      lang: 'swift',
    },
    tag: 'swiftui',
    hero: {
      title: 'Flutter vs SwiftUI',
      lede: "Google's cross-platform toolkit compared with Apple's native one: how they differ, when each one fits, and how every common Flutter pattern is written in SwiftUI.",
      figureLabel: 'The same badge built in Flutter and in SwiftUI',
      left: {
        title: 'Flutter nests a widget per layer',
        tag: 'Dart',
        lang: 'dart',
        marks: {
          '0': 1,
          '2': 2,
          '3': 3,
          '5': 4,
        },
        code: 'SizedBox(\n  width: 112, height: 112,\n  child: ClipOval(\n    child: ColoredBox(\n      color: tint,\n      child: Center(\n        child: Icon(Icons.waving_hand),\n      ),\n    ),\n  ),\n)',
      },
      right: {
        title: 'SwiftUI wraps from the inside out',
        tag: 'Swift',
        lang: 'swift',
        marks: {
          '1': 1,
          '2': 3,
          '3': 2,
        },
        code: 'Image(systemName: "hand.wave.fill")\n  .frame(width: 112, height: 112)\n  .background(tint)\n  .clipShape(Circle())',
      },
      icon: 'hand',
      result: 'Same result',
      caption:
        'Each number is one layer. Flutter wraps from the outside in, so the code steps inward. Each SwiftUI modifier wraps everything above it, so the chain reads from the inside out and the clip comes last because it is the outermost layer. `.frame` also centres its content, which is layer 4.',
    },
    overview: {
      glanceIntro:
        'Both are declarative and reactive. The big differences are reach, rendering and how closely the app follows the platform.',
      choose: {
        title: 'Which one to choose',
        intro: 'This is mostly a question of platforms: SwiftUI only runs on Apple devices.',
        picks: [
          {
            title: 'Choose Flutter when',
            items: [
              'You need Android as well as iOS.',
              'One team should own one codebase.',
              'The UI should look identical everywhere.',
              'Your team knows Dart, or is starting fresh.',
            ],
          },
          {
            title: 'Choose SwiftUI when',
            items: [
              'You only ship on Apple platforms.',
              'The app should look and behave exactly like the system.',
              'You want new iOS features on day one, such as widgets, Live Activities and App Intents.',
              'You build for watchOS or visionOS, or your team already writes Swift.',
            ],
          },
        ],
        after:
          'Need Android too but want SwiftUI on iOS? Kotlin Multiplatform can share business logic while each platform keeps its native UI.',
      },
      pitfalls: {
        title: 'Six things that trip up Flutter developers in SwiftUI',
        intro: 'Habits that work in Flutter and behave differently in SwiftUI.',
        tips: [
          {
            title: 'Modifiers read inside out',
            text: 'Each modifier wraps the view above it, so padding before background puts the padding inside the colour.',
            lang: 'swift',
            code: 'Text("Hi")\n  .padding(8)\n  .background(.blue) // padded',
          },
          {
            title: 'Views are structs, not objects',
            text: 'A view is rebuilt often, so mutable state lives in property wrappers such as @State, not in plain fields.',
            lang: 'swift',
            code: '@State private var count = 0\n\nButton("Add") { count += 1 }',
          },
          {
            title: 'Two-way edits need a binding',
            text: 'A $ in front of a state property passes a Binding, so the control can write the value back.',
            lang: 'swift',
            code: 'TextField("Name", text: $name)',
          },
          {
            title: 'Lists need stable identity',
            text: 'ForEach must know which item is which. Make your models Identifiable, or pass an id key path.',
            lang: 'swift',
            code: 'ForEach(items, id: \\.id) { item in\n  ItemRow(item: item)\n}',
          },
          {
            title: 'Load data in .task',
            text: "View initialisers run often and can't await. A .task starts when the view appears and is cancelled when it goes.",
            lang: 'swift',
            code: '.task {\n  await model.load()\n}',
          },
          {
            title: 'Check the OS version',
            text: 'Many SwiftUI APIs need iOS 16 or 17. Your deployment target decides what you can use without a check.',
            lang: 'swift',
            code: 'if #available(iOS 17, *) {\n  NewFeature()\n}',
          },
        ],
      },
    },
    bookIntro: {
      title: 'Phrasebook',
      text: 'Every common Flutter pattern next to its SwiftUI equivalent, from Swift syntax to testing. Search from the sidebar, or press / anywhere.',
    },
  },
  {
    glance: gNativeVsKmp,
    phrasebook: dNative,
    key: 'native-vs-kmp',
    left: {
      label: 'Native Kotlin',
      tone: 'co',
      lang: 'kotlin',
    },
    right: {
      label: 'Kotlin Multiplatform',
      tone: 'mp',
      lang: 'kotlin',
    },
    tag: 'native-vs-kmp',
    hero: {
      title: 'Native Kotlin vs Kotlin Multiplatform',
      lede: 'Same language, different reach. What changes when an Android-only Kotlin app moves to Kotlin Multiplatform: project layout, libraries, platform code and tooling. Native Kotlin here means native Android, not the Kotlin/Native compiler that KMP uses for iOS.',
      figureLabel: 'The same project laid out as an Android app and as a Kotlin Multiplatform app',
      left: {
        title: 'Android only: one source set',
        tag: 'Project',
        lang: 'plain',
        marks: {
          '3': 1,
          '4': 2,
          '5': 3,
          '6': 4,
        },
        code: 'app/\n  build.gradle.kts\n  src/main/\n    kotlin/…/ui/HomeScreen.kt\n    kotlin/…/data/UserRepository.kt\n    res/values/strings.xml\n    kotlin/…/MainActivity.kt',
      },
      right: {
        title: 'Kotlin Multiplatform: shared and platform code',
        tag: 'Project',
        lang: 'plain',
        marks: {
          '3': 1,
          '4': 2,
          '5': 3,
          '7': 4,
        },
        code: 'composeApp/\n  build.gradle.kts\n  src/commonMain/\n    kotlin/…/ui/HomeScreen.kt\n    kotlin/…/data/UserRepository.kt\n    composeResources/values/strings.xml\n  src/androidMain/\n    kotlin/…/MainActivity.kt\n  src/iosMain/\n    kotlin/…/MainViewController.kt\niosApp/\n  iosApp.xcodeproj',
      },
      icon: 'move',
      result: 'Same Kotlin, shared across platforms',
      caption:
        'Moving to Kotlin Multiplatform is mostly moving files. UI and logic go to commonMain, the Activity stays in androidMain, and a small iosMain entry point plus an Xcode project add iOS. Code that touches Android or Java APIs has to stay platform-specific, or move to multiplatform libraries.',
    },
    overview: {
      glanceIntro:
        'The language and most of the code stay the same. What changes is where code lives and which libraries it can use.',
      choose: {
        title: 'Which one to choose',
        intro:
          'If you will only ever ship on Android, Kotlin Multiplatform adds structure for no gain. If iOS is on the roadmap, it saves writing everything twice.',
        picks: [
          {
            title: 'Stay native Android when',
            items: [
              'Android is the only platform you ship.',
              'You rely on Android-only libraries such as Hilt, Retrofit or WorkManager, with no iOS plans.',
              'Nobody on the team has a Mac or iOS experience.',
            ],
          },
          {
            title: 'Move to Kotlin Multiplatform when',
            items: [
              'You also ship on iOS and maintain the same logic twice.',
              'You want to share gradually, starting with one module such as networking or models.',
              'You want native UI on iOS, or a shared Compose UI, while staying in Kotlin.',
              'Your team already writes Kotlin, so there is no new language to learn.',
            ],
          },
        ],
        after:
          'You can start small: add a shared module for models and networking to an existing Android app, use it from the iOS app, and leave everything else unchanged.',
      },
      pitfalls: {
        title: 'Six things that trip up Android developers in Kotlin Multiplatform',
        intro: 'The Kotlin is the same. The surroundings are not.',
        tips: [
          {
            title: 'Java and Android stop at commonMain',
            text: "java.time, java.io.File and Context don't exist in shared code. Declare what you need and implement it per platform.",
            lang: 'kotlin',
            code: '// commonMain\nexpect fun nowMillis(): Long\n// androidMain\nactual fun nowMillis() =\n  System.currentTimeMillis()',
          },
          {
            title: "Hilt doesn't run on iOS",
            text: 'Use a multiplatform DI library such as Koin, which works the same on every target.',
            lang: 'kotlin',
            code: 'val appModule = module {\n  single { HttpClient() }\n  viewModel { HomeViewModel(get()) }\n}',
          },
          {
            title: 'R becomes Res',
            text: 'Shared strings and images live in composeResources and are reached through the generated Res class.',
            lang: 'kotlin',
            code: 'stringResource(Res.string.title)',
          },
          {
            title: 'Swift sees Kotlin through Objective-C',
            text: "Sealed classes, Flows and cancellation don't map cleanly. SKIE or KMP-NativeCoroutines make the Swift side idiomatic.",
            lang: 'swift',
            code: '// Swift\nlet user = try await repo.loadUser()',
          },
          {
            title: 'Test shared code once',
            text: 'Tests in commonTest use kotlin.test and run on every target, so one test covers Android and iOS.',
            lang: 'kotlin',
            code: 'class PriceTest {\n  @Test fun total() =\n    assertEquals(3, add(1, 2))\n}',
          },
          {
            title: 'Dependencies go per source set',
            text: 'Shared libraries go in commonMain; platform engines and Android-only libraries go in androidMain or iosMain.',
            lang: 'kotlin',
            code: 'commonMain.dependencies {\n  implementation(libs.ktor.core)\n}\nandroidMain.dependencies {\n  implementation(libs.ktor.okhttp)\n}',
          },
        ],
      },
    },
    bookIntro: {
      title: 'Phrasebook',
      text: 'Android-only Kotlin next to its Kotlin Multiplatform equivalent: project setup, platform code, libraries and iOS interop. Search from the sidebar, or press / anywhere.',
    },
  },
  {
    glance: gReactNative,
    phrasebook: dReactNative,
    key: 'react-native',
    left: {
      label: 'Flutter / Dart',
      tone: 'fl',
      lang: 'dart',
    },
    right: {
      label: 'React Native / TypeScript',
      tone: 'rn',
      lang: 'tsx',
    },
    tag: 'react-native',
    hero: {
      title: 'Flutter vs React Native',
      lede: 'Flutter compared with React Native and Expo: how each one renders, when each one fits, and how every common Flutter pattern is written in React Native with TypeScript.',
      figureLabel: 'The same badge built in Flutter and in React Native',
      left: {
        title: 'Flutter nests a widget per layer',
        tag: 'Dart',
        lang: 'dart',
        marks: {
          '0': 1,
          '2': 2,
          '3': 3,
          '5': 4,
        },
        code: 'SizedBox(\n  width: 112, height: 112,\n  child: ClipOval(\n    child: ColoredBox(\n      color: tint,\n      child: Center(\n        child: Icon(Icons.waving_hand),\n      ),\n    ),\n  ),\n)',
      },
      right: {
        title: 'React Native puts every layer in one style',
        tag: 'TSX',
        lang: 'tsx',
        marks: {
          '1': 1,
          '2': 2,
          '3': 3,
          '4': 4,
        },
        code: "<View style={{\n  width: 112, height: 112,\n  borderRadius: 56,\n  backgroundColor: tint,\n  alignItems: 'center',\n  justifyContent: 'center',\n}}>\n  <Ionicons name=\"hand-left\" size={40} />\n</View>",
      },
      icon: 'hand',
      result: 'Same result',
      caption:
        'Both draw a 112-unit circle filled with a translucent `tint` and an icon in the middle. Each number is one layer, outside to inside. Flutter wraps a new widget for every layer; React Native describes all of them as properties of one `style` object on a single `View`, the way CSS does, and the order of the properties does not matter.',
    },
    overview: {
      glanceIntro:
        'Both build Android and iOS apps from one codebase with a declarative UI. The real differences are how they render, the language, and the ecosystem around them.',
      choose: {
        title: 'Which one to choose',
        intro:
          'Both are mature and used in large apps. Pick by what your team knows and how the app should look and feel.',
        picks: [
          {
            title: 'Choose Flutter when',
            items: [
              'The UI should look exactly the same on every platform, or is heavily custom.',
              'You also want desktop apps from the same code.',
              'You prefer one complete toolkit: widgets, testing and animation come with the SDK.',
              'Your team already knows Dart, or is starting fresh.',
            ],
          },
          {
            title: 'Choose React Native when',
            items: [
              'Your team already writes React, TypeScript or JavaScript.',
              'The app should use real native controls and feel like the platform.',
              'You want to share logic, types or people with a web app.',
              'You want Expo Go, cloud builds and over-the-air updates.',
            ],
          },
        ],
        after:
          'React Native is usually started with Expo, which adds the CLI, file-based routing, device APIs and cloud builds on top of React Native.',
      },
      pitfalls: {
        title: 'Six things that trip up Flutter developers in React Native',
        intro: 'Habits that work in Flutter and quietly break in React Native.',
        tips: [
          {
            title: 'Text must be inside Text',
            text: 'A bare string inside a `View` crashes on native. Every piece of text, even a single character, goes in a `Text`.',
            lang: 'tsx',
            code: '<View>\n  <Text>Hello</Text>\n</View>',
          },
          {
            title: 'Never change state in place',
            text: "Pushing into an array or editing an object keeps the same reference, so React doesn't notice. Always create a new value.",
            lang: 'tsx',
            code: 'setItems([...items, item]);\nsetUser({ ...user, name });',
          },
          {
            title: 'Effects need their dependencies',
            text: 'An effect sees the values from the render it was created in. Leave a value out of the list and it keeps using the old one.',
            lang: 'tsx',
            code: 'useEffect(() => {\n  load(userId);\n}, [userId]);',
          },
          {
            title: 'Use a list component for long lists',
            text: 'Mapping 500 items inside a `ScrollView` renders all of them at once. `FlatList` only renders what is on screen.',
            lang: 'tsx',
            code: '<FlatList\n  data={items}\n  renderItem={…}\n/>',
          },
          {
            title: '&& can render a 0',
            text: 'When the left side is the number 0, React renders it as text, which also crashes outside a `Text`. Compare explicitly.',
            lang: 'tsx',
            code: '{count > 0 && <Badge n={count} />}',
          },
          {
            title: 'Hooks only at the top level',
            text: 'React matches hooks by call order. Calling one inside an `if`, a loop or after an early `return` mixes up their state.',
            lang: 'tsx',
            code: 'const user = useUser();\nif (!user) return null;',
          },
        ],
      },
    },
    bookIntro: {
      title: 'Phrasebook',
      text: 'Every common Flutter pattern next to its React Native equivalent, from TypeScript syntax to testing. Search from the sidebar, or press / anywhere.',
    },
  },
];
