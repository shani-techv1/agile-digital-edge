export const mobilePages = [
  {
    slug: "mobile-app-development",
    group: "Mobile apps",
    updated: "2026-12-30",
    name: "Mobile App Development",
    card: "iOS and Android apps, from a first release to long-term support.",
    eyebrow: "iOS and Android",
    h1: "Mobile App Development for iOS and Android",
    seoTitle: "Mobile App Development Services | Agile Digital Edge",
    seoDescription:
      "Mobile app development for iOS and Android with Flutter, React Native, Swift and Kotlin: scope, design, backend, store release and support. Plan your app.",
    intro:
      "We help businesses and startups decide what belongs in the first version of an app, then design, build and release it. The work includes the server, admin tools and store submission that people often forget to budget for.",
    cta: "Plan Your Mobile App",
    secondary: ["Compare the options", "#approach"],
    answer: [
      "What is included in mobile app development?",
      "Mobile app development covers product planning, interface design, iOS and Android development, a backend and admin area, integrations, testing on devices, store submission and maintenance. Cross-platform tools such as Flutter and React Native share most code between both systems. Native development in Swift or Kotlin is used when an app depends heavily on device features or platform-specific performance.",
    ],
    sections: [
      {
        h: "Do you need an app at all?",
        p: [
          "An app earns its place when people use it often, need it offline or rely on features such as camera, location, Bluetooth or push notifications. If customers visit a few times a year, a good mobile website reaches them without an installation. We would sooner tell you that at the start than after a build.",
        ],
        cards: [
          ["An app makes sense", "Field staff, repeat bookings, loyalty, delivery tracking, fitness, connected devices or daily business tools."],
          ["A website may be enough", "Information, occasional purchases, a simple form or an idea you still need to test."],
        ],
      },
      {
        id: "approach",
        h: "Flutter, React Native or native?",
        table: {
          caption: "Mobile app development approaches compared",
          head: ["Approach", "Strength", "Choose it when"],
          rows: [
            ["Flutter", "Consistent custom interface across platforms", "Brand design is important and you are starting fresh"],
            ["React Native", "Uses platform components, shares skills with React", "You have a React team or web product"],
            ["Swift and Kotlin", "Direct access to each platform", "Heavy device features, or one platform only"],
            ["Progressive web app", "No store installation", "Simple tasks and the widest reach"],
          ],
        },
        after: ["Learn more about [Flutter development](/services/flutter-development) and [React Native development](/services/react-native-development)."],
      },
      {
        h: "What has to be built besides the app",
        list: [
          "User accounts, password recovery and account deletion",
          "A server and database",
          "An admin area for your staff",
          "Push notification rules and preferences",
          "Payments that follow store policies",
          "Analytics and crash reporting",
          "Privacy information for both stores",
          "Support for older app versions after an update",
        ],
        after: ["These items often take as much effort as the screens. Quotes that leave them out look cheap and grow later."],
      },
      {
        h: "How we take an app to release",
        steps: [
          ["Define the first version", "One main user, one main job and the fewest features that make it useful."],
          ["Prototype", "Clickable screens tested with people before development."],
          ["Build in slices", "Each slice works from screen to server, so you can try it on a phone."],
          ["Test on real devices", "Different screen sizes, weak connections, interrupted sessions and permission refusals."],
          ["Submit", "Store listings, privacy forms, screenshots and review responses."],
          ["Support", "Crash reports, user feedback and yearly operating system changes."],
        ],
      },
      {
        h: "Cost and timeline",
        p: [
          "The main factors are user roles, integrations, offline use, payments, custom design and whether one or two platforms are needed. A focused first release usually takes months, not weeks. Yearly costs include hosting, third-party services, updates and store accounts. Apple charges [US$99 a year](https://developer.apple.com/programs/) for its developer program, and Google Play has a [one-time US$25 fee](https://support.google.com/googleplay/android-developer/answer/6112435).",
          "We price the first version separately from later ideas, so you can release, learn and then decide.",
        ],
      },
      {
        h: "Taking over an existing app",
        p: [
          "We can review an app whose developer has moved on. The first step is confirming ownership of the code, store accounts, signing keys, server and domain. Lost signing keys or accounts in a former supplier's name can block an update, so check these before ending any contract.",
        ],
      },
    ],
    faqs: [
      { question: "How much does it cost to develop a mobile app?", answer: "It depends on features, roles, integrations, platforms and design. We define the first version with you, then quote for it along with an estimate of yearly running costs." },
      { question: "Should we launch on iOS and Android together?", answer: "With a cross-platform framework it is often practical. Starting on one can make sense if your users clearly favor it, or if you want to test the idea quickly." },
      { question: "Will you publish the app to the stores?", answer: "We prepare the builds and listings and help with review questions. The developer accounts should belong to your company. Apple and Google decide on approval." },
      { question: "Can you build the backend as well?", answer: "Yes. We build APIs, databases and admin tools, or connect the app to a system you already have." },
      { question: "What support does an app need after launch?", answer: "Plan for crash fixes, dependency updates, new operating system versions, store policy changes and improvements based on use. An app left alone for a couple of years can become difficult to update." },
    ],
    related: ["flutter-development", "react-native-development", "ui-ux-design", "product-engineering"],
    articles: ["mobile-app-development-cost", "flutter-vs-react-native-startups"],
    closing: ["Bring the problem, not a feature list", "Tell us who the app is for and what they do today without it. We will help you shape a first version."],
  },
  {
    slug: "flutter-development",
    group: "Mobile apps",
    updated: "2026-12-30",
    name: "Flutter App Development",
    card: "One codebase for iOS and Android with a consistent custom interface.",
    eyebrow: "Cross-platform with Dart",
    h1: "Flutter App Development for iOS and Android",
    seoTitle: "Flutter App Development Services | Agile Digital Edge",
    seoDescription:
      "Flutter app development for startups and businesses: custom interfaces, APIs, offline features, store release and ongoing support after launch.",
    intro:
      "Flutter lets one team build an iOS and Android app that looks the same on both. We use it for new products with a distinct visual design, business tools and first releases that need to reach both stores.",
    cta: "Discuss a Flutter App",
    secondary: ["See when Flutter fits", "#fit"],
    answer: [
      "What is Flutter app development?",
      "Flutter is Google's open-source toolkit for building apps from one codebase written in Dart. It draws its own interface instead of using each platform's standard controls, so designs look consistent on iOS and Android. A Flutter project still needs platform setup, testing on both systems, store submission and native code for some device features.",
    ],
    sections: [
      {
        id: "fit",
        h: "When Flutter is a good fit",
        table: {
          caption: "When Flutter is a good fit",
          head: ["Situation", "Flutter?", "Why"],
          rows: [
            ["New app with custom branding", "Yes", "The interface is fully controlled and matches on both platforms"],
            ["Startup testing one idea on two stores", "Yes", "Most work is shared"],
            ["Company with a strong React team", "Perhaps not", "[React Native](/services/react-native-development) uses skills you already have"],
            ["Public content that must rank in search", "No", "Build a website for that part"],
            ["App centered on brand-new device features", "Check first", "Native support may arrive before a plugin does"],
          ],
        },
      },
      {
        h: "What we build with Flutter",
        cards: [
          ["Customer apps", "Accounts, booking, ordering, content and notifications."],
          ["Field and operations apps", "Checklists, photos, signatures and work that continues without a signal."],
          ["First releases for startups", "A narrow feature set, built so it can grow if the idea works."],
          ["Companion apps", "Mobile access to an existing web platform through its API."],
          ["Tablet interfaces", "Layouts for kiosks, sales teams and point-of-service use."],
          ["Rebuilds", "Two ageing native apps replaced by one codebase."],
        ],
      },
      {
        h: "Design consistency and platform habits",
        p: [
          "Because Flutter draws every pixel, a brand can look identical everywhere. Users still expect some platform habits: the back gesture on Android, date pickers and scrolling on iOS, text that grows with system settings. We decide which parts follow the brand and which follow the platform, then test both with screen readers.",
        ],
      },
      {
        h: "Technical choices we make early",
        list: [
          "State management your future developers will recognize",
          "Offline storage and how conflicts are resolved",
          "Package selection, with a check on maintenance and license",
          "Native code needed for maps, payments or hardware",
          "Separate development, staging and live environments",
          "Automated builds and signing keys owned by you",
          "Tests for the main user journeys",
          "Oldest iOS and Android versions to support",
        ],
      },
      {
        h: "From scope to store",
        steps: [
          ["Scope", "User journeys, data, device features and what waits for version two."],
          ["Prototype the risk", "A small build that proves the difficult feature on real phones."],
          ["Develop and review", "Regular test builds you can install and comment on."],
          ["Release", "Store assets, privacy details, staged rollout and crash monitoring."],
          ["Maintain", "Flutter, package and operating system updates on a planned schedule."],
        ],
      },
      {
        h: "What affects the budget",
        p: [
          "Sharing code reduces duplicate work, but it does not halve the project. Design, backend, testing and store preparation are still needed. Complex animation, offline sync, payments and native plugins add most of the variation. Read about the wider process on our [mobile app development page](/services/mobile-app-development).",
        ],
      },
    ],
    faqs: [
      { question: "Is Flutter good for a startup's first app?", answer: "Often, yes. One codebase helps a small budget cover both platforms. Before choosing it, consider who will maintain the app and whether Dart developers are available to you." },
      { question: "Is Flutter as fast as a native app?", answer: "For most business and consumer apps, users should not notice a difference when it is well built. Very demanding graphics or background processing should be tested early with a prototype." },
      { question: "Can Flutter use the camera, GPS and Bluetooth?", answer: "Yes, through packages or native code. Quality differs between packages, so we test critical device features first." },
      { question: "Can you convert our native app to Flutter?", answer: "The screens and logic are rebuilt, not converted automatically. The backend and design can often be kept. It can also be done one section at a time." },
      { question: "Can we hire a Flutter developer from you?", answer: "Yes, as a dedicated developer or as part of a project team. Tell us the experience level, hours and tasks you have in mind." },
    ],
    related: ["mobile-app-development", "react-native-development", "ui-ux-design", "hire-dedicated-developers"],
    articles: ["flutter-vs-react-native-startups", "mobile-app-development-cost"],
    closing: ["Check whether Flutter suits your app", "Send the main features and any device requirements. We will point out the risky parts and suggest a first milestone."],
  },
  {
    slug: "react-native-development",
    group: "Mobile apps",
    updated: "2026-12-30",
    name: "React Native Development",
    card: "Mobile apps for teams that already use React, plus upgrades and rescues.",
    eyebrow: "Cross-platform with React",
    h1: "React Native Development for Product Teams",
    seoTitle: "React Native App Development | Agile Digital Edge",
    seoDescription:
      "React Native development for new iOS and Android apps, version upgrades, native modules and performance fixes. Hire a project team or dedicated developer.",
    intro:
      "If your product already runs on React, your team can bring much of that knowledge to mobile. We build new React Native apps, add mobile capacity to web teams and upgrade projects stuck on older versions.",
    cta: "Discuss a React Native App",
    secondary: ["Need an upgrade?", "#upgrade"],
    answer: [
      "What is React Native development?",
      "React Native is a framework for building iOS and Android apps with JavaScript or TypeScript and React. Its core components map to each platform's native interface elements. Teams can share business logic and developer skills with a React website, although screens are normally built separately. Native Swift or Kotlin code can be added where the app needs it.",
    ],
    sections: [
      {
        h: "Why product teams choose React Native",
        cards: [
          ["Familiar skills", "React developers understand components, state and TypeScript from the first day."],
          ["Shared logic", "Validation, API clients and types can be used by web and mobile."],
          ["Platform feel", "Core controls come from iOS and Android, so behavior is familiar to users."],
          ["Gradual adoption", "New screens can be added to an existing native app."],
        ],
        after: ["Sharing has limits. Navigation, layout and interaction differ on a phone, and copying a web interface produces a poor app."],
      },
      {
        h: "What we can take on",
        list: [
          "New apps for iOS and Android",
          "Mobile versions of a web product",
          "Expo and bare React Native projects",
          "Custom native modules",
          "Push notifications and deep links",
          "Offline data and background tasks",
          "Payments and subscriptions",
          "Slow lists, start-up time and memory problems",
        ],
      },
      {
        id: "upgrade",
        h: "Upgrading an older React Native app",
        p: [
          "Recent versions use a [new architecture](https://reactnative.dev/architecture/landing-page) by default, and libraries that have not kept up can block an upgrade. Leaving it too long creates a bigger problem, because Apple and Google keep raising their minimum requirements.",
        ],
        steps: [
          ["Audit", "Current version, libraries, native code, build tools and store requirements."],
          ["Replace blockers", "Abandoned packages are swapped before the main upgrade."],
          ["Move in steps", "Several smaller version changes, each tested on both platforms."],
          ["Compare", "Start-up time, crashes and key journeys checked against the old build."],
          ["Roll out gradually", "A small share of users first, with monitoring."],
        ],
      },
      {
        h: "React Native, Flutter or native?",
        table: {
          caption: "React Native compared with Flutter and native development",
          head: ["Consideration", "React Native", "Flutter", "Native"],
          rows: [
            ["Language", "JavaScript or TypeScript", "Dart", "Swift and Kotlin"],
            ["Interface", "Platform components", "Draws its own", "Platform components"],
            ["Best starting point", "An existing React team", "A new, design-led product", "Deep device integration"],
            ["Shared with web", "Skills and some logic", "Limited for typical websites", "Very little"],
          ],
        },
        after: ["See [Flutter development](/services/flutter-development) if you are still choosing."],
      },
      {
        h: "Quality checks before a release",
        p: [
          "We test on physical phones, including an older Android device, because simulators hide memory and scrolling problems. Main journeys are checked with a weak connection, denied permissions, large text and an interrupted payment. Crash reporting is in place before the first public user arrives.",
        ],
      },
      {
        h: "Working with your team",
        p: [
          "We can own the whole app or supply [dedicated developers](/services/hire-dedicated-developers) who follow your repository, reviews and sprint process. The cost depends on screens, native features, integrations, backend work and how much of your existing code can be shared.",
        ],
      },
    ],
    faqs: [
      { question: "Can we reuse our React website code?", answer: "Some of it. API clients, validation, types and business rules can often be shared. Screens and navigation usually need to be rebuilt for mobile." },
      { question: "Is Expo suitable for a business app?", answer: "Yes, for many apps. It simplifies builds and updates and supports custom native code. We check your device features and third-party SDKs first." },
      { question: "Can you fix a slow React Native app?", answer: "Yes. We profile it on real devices and look at lists, images, repeated rendering, start-up work and native modules before changing code." },
      { question: "Can updates be sent without store review?", answer: "Some JavaScript and asset changes can go out over the air within Apple and Google rules. Native changes and major new features need a store release." },
      { question: "Do we need separate iOS and Android developers?", answer: "One React Native team can cover most of the work. Occasional native knowledge is needed for modules, build problems and platform-specific features." },
    ],
    related: ["mobile-app-development", "flutter-development", "react-development", "hire-dedicated-developers"],
    articles: ["flutter-vs-react-native-startups", "mobile-app-development-cost"],
    closing: ["Extend your React product to mobile", "Tell us about the existing codebase, the app you want and any deadline. We will outline what can be shared and what cannot."],
  },
];
