export const mobilePlatformPages = [
  {
    slug: "ios-app-development",
    group: "Mobile apps",
    updated: "2026-12-31",
    name: "iOS App Development",
    card: "iPhone and iPad apps in Swift, from first design to App Store approval.",
    eyebrow: "Swift and SwiftUI",
    h1: "iOS App Development for iPhone and iPad",
    seoTitle: "iOS App Development Services | Agile Digital Edge",
    seoDescription:
      "iOS app development in Swift for iPhone and iPad: design, build, device testing, App Store submission and updates. Tell us about your app idea or project.",
    intro:
      "A native iOS app gives you full access to what the iPhone can do and a feel that matches the rest of the device. We build new apps in Swift, improve existing ones and take them through App Store review.",
    cta: "Discuss an iOS App",
    secondary: ["Native or cross-platform?", "#native"],
    answer: [
      "What does iOS app development involve?",
      "iOS app development means designing, building and testing an app for iPhone or iPad, usually in Swift with SwiftUI or UIKit, then submitting it to Apple for review. It also covers the server the app talks to, sign-in, notifications, privacy details and updates for each new iOS version. Apple reviews every app and update before it appears in the App Store.",
    ],
    sections: [
      {
        id: "native",
        h: "Native iOS or one app for both platforms?",
        table: {
          caption: "Native iOS compared with cross-platform",
          head: ["Your situation", "Better starting point"],
          rows: [
            ["Most of your users have iPhones", "Native iOS"],
            ["Heavy use of camera, health data, widgets or Apple Watch", "Native iOS"],
            ["You need iPhone and Android from day one on one budget", "[Flutter](/services/flutter-development) or [React Native](/services/react-native-development)"],
            ["Mostly forms, lists and accounts", "Cross-platform is normally enough"],
            ["You only want a home screen icon for your website", "A [progressive web app](/services/progressive-web-apps)"],
          ],
        },
      },
      {
        h: "What we do for iOS projects",
        cards: [
          ["New apps", "Product planning, screens, code, server and release."],
          ["Device features", "Notifications, maps, camera, Face ID, Apple Pay and widgets."],
          ["In-app purchases", "Subscriptions and one-time purchases that follow Apple's rules."],
          ["App rescue", "Crashes, failed reviews and projects left unfinished."],
          ["iOS updates", "Apps checked and adjusted for each new iOS release."],
          ["Objective-C to Swift", "Older code replaced gradually, starting with the areas that change most."],
        ],
      },
      {
        h: "Getting through App Store review",
        p: ["Most rejections are avoidable. We check these before submitting:"],
        list: [
          "A working test login for the reviewer",
          "No placeholder text or empty screens",
          "A clear reason for each permission request",
          "Accurate privacy details, including those from third-party tools",
          "Account deletion inside the app if people can create an account",
          "The right payment method for digital and physical goods",
          "Screenshots that show the real app",
          "A support page and privacy policy that open",
        ],
      },
      {
        h: "From idea to App Store",
        steps: [
          ["Plan", "Agree the one job the first version must do well."],
          ["Design", "Clickable screens you can try on your own phone."],
          ["Build", "Regular test versions sent through TestFlight."],
          ["Test", "Different iPhone sizes, poor signal, denied permissions and interrupted use."],
          ["Submit", "Store page, privacy answers and replies to the review team."],
          ["Improve", "Crash reports and user feedback guide the next release."],
        ],
      },
      {
        h: "Your Apple account and ownership",
        p: [
          "The app should be published from your own Apple Developer account, which has a yearly fee paid to Apple. You add us as a team member. The app, its reviews and its download history then belong to your business, whoever maintains the code.",
        ],
      },
    ],
    faqs: [
      { question: "How much does an iOS app cost?", answer: "The number of screens, the server work, the integrations and the design detail decide it. We agree what the first version includes, then quote for that scope." },
      { question: "How long does App Store review take?", answer: "Apple reviews many submissions within a day or two, but it can take longer or ask for changes. We never plan a public launch for the day of submission." },
      { question: "Can you update an app built by another developer?", answer: "Yes. We need the source code and access to the Apple account. We check that it builds and review its condition before estimating." },
      { question: "Can we add Android later?", answer: "Yes. The server can be shared, but the Android app would be separate work. If Android is certain within a year, compare a cross-platform build now." },
    ],
    related: ["android-app-development", "mobile-app-development", "mobile-app-maintenance", "mobile-app-design"],
    articles: ["mobile-app-development-cost", "mvp-launch-checklist-non-technical-founders"],
    closing: ["Tell us what your app should do", "Two or three sentences are enough. Tell us who will use it and whether they mainly have iPhones."],
  },
  {
    slug: "android-app-development",
    group: "Mobile apps",
    updated: "2026-12-31",
    name: "Android App Development",
    card: "Kotlin apps tested on real phones and released through Google Play.",
    eyebrow: "Kotlin and Jetpack Compose",
    h1: "Android App Development for Phones, Tablets and Business Devices",
    seoTitle: "Android App Development Services | Agile Digital Edge",
    seoDescription:
      "Android app development in Kotlin for customers and staff: design, device testing, Google Play release and updates. Ask us about a new or existing app.",
    intro:
      "Android runs on everything from low-cost phones to warehouse scanners. We build Kotlin apps that behave well across that range, and we help you meet Google Play's changing rules.",
    cta: "Discuss an Android App",
    secondary: ["Testing on many devices", "#devices"],
    answer: [
      "What is included in Android app development?",
      "Android app development covers planning, interface design, programming in Kotlin, a server connection, testing on different phones and Android versions, and release through Google Play. It also includes store listing details, privacy declarations and yearly updates, because Google requires apps to target recent Android versions. Business apps can also be distributed privately to staff devices.",
    ],
    sections: [
      {
        h: "Android apps we build",
        cards: [
          ["Customer apps", "Shopping, bookings, accounts, loyalty and support."],
          ["Field staff apps", "Jobs, photos, signatures and forms that keep working without signal."],
          ["Warehouse and retail tools", "Barcode scanning, stock counts and delivery checks."],
          ["Companion apps", "Apps that connect to devices over Bluetooth or a local network."],
          ["Tablet and kiosk apps", "Check-in, ordering and display screens locked to one task."],
          ["Repairs and updates", "Crashes, slow screens and apps at risk of removal from the store."],
        ],
      },
      {
        id: "devices",
        h: "Making it work on many different phones",
        p: [
          "An app that runs well on a new flagship phone can struggle on a cheaper one with less memory. Manufacturers also change how background tasks and notifications behave. We agree a list of target devices and Android versions with you, based on your users, and test on that list.",
          "We also check large text settings, dark mode, slow connections, small screens and what happens when the phone closes the app in the background.",
        ],
      },
      {
        h: "Public store or private release?",
        table: {
          caption: "Ways to distribute an Android app",
          head: ["Method", "Best for", "Keep in mind"],
          rows: [
            ["Google Play", "Customers and the public", "Review, store rules and regular version requirements"],
            ["Managed Google Play", "Staff on company devices", "Needs device management"],
            ["Testing tracks", "Trying new versions with a chosen group", "Useful before every public release"],
            ["Direct installation file", "Special devices without Google Play", "You must manage updates and security yourself"],
          ],
        },
      },
      {
        h: "What Google Play will ask for",
        list: [
          "A developer account in your company's name",
          "A data safety form that matches what the app really does",
          "A recent target Android version",
          "Reasons for sensitive permissions such as location in the background",
          "A privacy policy and an account deletion option",
          "Closed testing first, for some new personal accounts",
          "Signing keys stored where you will not lose them",
          "Store images, description and content rating",
        ],
      },
      {
        h: "Android first, iPhone later?",
        p: [
          "Launching on one platform is a fair way to test an idea. Choose Android first if your users, country or staff devices point that way. We keep business rules on the server where possible, so an [iOS app](/services/ios-app-development) can use the same foundation later. If both are certain, compare [Flutter](/services/flutter-development).",
        ],
      },
    ],
    faqs: [
      { question: "Do you use Kotlin or Java?", answer: "Kotlin for new work. We can maintain Java apps and add Kotlin gradually, because both can exist in the same project." },
      { question: "Our app was removed from Google Play. Can you help?", answer: "Usually. We read the policy notice, find the cause and prepare a corrected version. Google makes the final decision, so we cannot promise the outcome." },
      { question: "Can the app work offline?", answer: "Yes, if it is planned from the start. We decide what is stored on the phone, when it is sent and what happens if two people change the same record." },
      { question: "How often does an Android app need updating?", answer: "Plan for at least one technical update a year to meet Google's version rules, plus fixes and improvements." },
    ],
    related: ["ios-app-development", "flutter-development", "mobile-app-maintenance", "mobile-app-development"],
    articles: ["mobile-app-development-cost", "flutter-vs-react-native-startups"],
    closing: ["Tell us who will use the app", "Customers or staff, which country and which devices. That tells us a lot about the right approach."],
  },
  {
    slug: "progressive-web-apps",
    group: "Mobile apps",
    updated: "2026-12-31",
    name: "Progressive Web Apps",
    card: "Websites people can install, use offline and open like an app.",
    eyebrow: "An app experience without an app store",
    h1: "Progressive Web App Development",
    seoTitle: "Progressive Web App Development (PWA) | ADE",
    seoDescription:
      "Progressive web app development: installable, quick and able to work offline. See how a PWA compares with a store app, and what works on iPhone and Android.",
    intro:
      "Not every idea needs an app store. A progressive web app opens from a link, can be added to the home screen and can keep working with a poor connection. It also costs less to maintain than two native apps.",
    cta: "Ask if a PWA Fits",
    secondary: ["PWA or store app?", "#compare"],
    answer: [
      "What is a progressive web app?",
      "A progressive web app, or PWA, is a website built so it can behave like an app. People can add it to their home screen, open it without the browser bars, use parts of it offline and, where supported, receive notifications. It runs on phones and computers from one codebase and does not need app store approval. Some device features remain limited to native apps, particularly on iPhone.",
    ],
    sections: [
      {
        id: "compare",
        h: "PWA or store app?",
        table: {
          caption: "Progressive web app compared with a native app",
          head: ["", "Progressive web app", "Store app"],
          rows: [
            ["How people get it", "Open a link, then add it to the home screen", "Search and install from a store"],
            ["Updates", "Live as soon as you release", "Go through store review"],
            ["Offline use", "Good for saved pages and simple forms", "Better for large or complex data"],
            ["Notifications", "Android widely. iPhone only after adding to the home screen", "Full support"],
            ["Bluetooth, health data and widgets", "Limited, and varies by browser", "Full support"],
            ["Found in Google", "Yes, public pages are searchable", "Mainly the store listing"],
          ],
        },
      },
      {
        h: "Where a PWA works well",
        cards: [
          ["Staff tools", "Checklists, reports and job sheets opened on any device."],
          ["Ordering and booking", "Repeat customers who do not want another app to install."],
          ["Events", "Schedules, maps and tickets that open with a weak signal."],
          ["Testing an idea", "Learn whether people return before paying for native apps."],
          ["Learning and guides", "Lessons and manuals saved for use offline."],
          ["Customer portals", "Accounts and documents on phone and desktop."],
        ],
      },
      {
        h: "Can your current website become a PWA?",
        p: [
          "Often, yes. If the site already works well on phones and uses a secure address, we can add installation, icons and offline pages without rebuilding it. If it is slow or hard to use on a small screen, that has to be fixed first. An icon on the home screen will not rescue a poor website.",
        ],
      },
      {
        h: "What we plan before building",
        list: [
          "Which screens must open with no connection",
          "What happens to a form sent while offline",
          "How old saved data is replaced with new data",
          "When to suggest adding the app to the home screen",
          "Whether notifications are useful or just annoying",
          "Which browsers and phone versions your users have",
          "What must never be stored on a shared device",
        ],
      },
      {
        h: "Moving to a store app later",
        p: [
          "Starting with a PWA does not close the door. If you later need deeper device features, the server, accounts and designs can be reused for [Flutter](/services/flutter-development), [React Native](/services/react-native-development) or native apps. You will also have real usage to guide what you build.",
        ],
      },
    ],
    faqs: [
      { question: "Does a PWA work on iPhone?", answer: "Yes, with limits. People add it to the home screen from the browser's share menu. Notifications work only after that step, and some device features are not available." },
      { question: "Can a PWA be listed in the app stores?", answer: "Google Play allows some PWAs to be packaged and listed. Apple is stricter and may reject an app that is mainly a website." },
      { question: "Is a PWA cheaper than an app?", answer: "Usually, because one codebase serves every device and no store releases are needed. Complex offline features can reduce that saving." },
      { question: "Is a PWA secure?", answer: "It must run over a secure connection, and it needs the same care as any web application. We limit what is stored on the device and check permissions on the server." },
    ],
    related: ["mobile-app-development", "web-development", "react-development", "website-speed-optimization"],
    articles: ["mobile-app-development-cost", "ai-mvp-to-production-ready-product"],
    closing: ["Tell us what people will do with it", "Describe the task and where they will be when they do it. We will say whether a PWA is enough."],
  },
  {
    slug: "mobile-app-maintenance",
    group: "Mobile apps",
    updated: "2026-12-31",
    name: "Mobile App Maintenance",
    card: "Crash fixes, store requirements and updates for iOS and Android apps.",
    eyebrow: "After the launch",
    h1: "Mobile App Maintenance and Support",
    seoTitle: "Mobile App Maintenance Services | Agile Digital Edge",
    seoDescription:
      "Mobile app maintenance for iOS, Android, Flutter and React Native: crash fixes, store requirements, new system versions and small features. Ask for a plan.",
    intro:
      "Apps age even when nobody touches them. New phones, new iOS and Android versions and new store rules all arrive every year. We keep your app working, including apps we did not build.",
    cta: "Ask for App Support",
    secondary: ["What goes wrong without it", "#risks"],
    answer: [
      "What does mobile app maintenance include?",
      "Mobile app maintenance includes fixing crashes, updating the app for new iOS and Android versions, meeting App Store and Google Play requirements, updating third-party packages, renewing certificates, checking the server and making small improvements. It also covers watching reviews and crash reports. Without it, an app can stop working on new phones or be hidden from new users in the store.",
    ],
    sections: [
      {
        h: "What we look after",
        cards: [
          ["Crashes and errors", "Reports reviewed and fixed in order of how many people they affect."],
          ["System updates", "Beta versions of iOS and Android checked before your users receive the final one."],
          ["Store rules", "Target versions, privacy forms, payment rules and policy notices."],
          ["Packages", "Old or unsafe libraries replaced before they block a release."],
          ["Server and API", "Uptime, slow requests, certificates and storage."],
          ["Small improvements", "Text, screens and minor features from your list."],
        ],
      },
      {
        id: "risks",
        h: "What happens when an app is left alone",
        table: {
          caption: "Common results of missing app maintenance",
          head: ["Ignored item", "What users or owners notice"],
          rows: [
            ["Google Play target version", "The app becomes unavailable to people with newer phones"],
            ["Expired certificate or key", "Notifications or sign-in stop without warning"],
            ["Old login or map package", "One feature fails after an outside service changes"],
            ["Lost signing key or account", "Nobody can publish an update"],
            ["Unread crash reports", "Low ratings that take months to recover from"],
          ],
        },
      },
      {
        h: "Taking over an existing app",
        steps: [
          ["Collect access", "Source code, store accounts, signing keys, server and analytics."],
          ["Make it build", "Confirm that the code produces the version people are using today."],
          ["Check its health", "Crashes, old packages, store warnings and security concerns."],
          ["Agree a plan", "Urgent repairs first, then a routine that suits how often you change the app."],
        ],
        after: ["If the source code is missing, tell us early. An app cannot normally be rebuilt from its store version alone, but the server and the design may still be useful."],
      },
      {
        h: "How support can be arranged",
        p: [
          "A stable app may only need a check every few months and a yearly technical update. A busy one benefits from monthly hours and regular releases. We suggest the lighter plan when it is enough, and agree how urgent faults are reported and handled before the start.",
        ],
      },
      {
        h: "What to have ready",
        list: [
          "Links to the app in each store",
          "Who owns the Apple and Google accounts",
          "Where the source code is kept",
          "The technology used, if you know it",
          "Emails from Apple or Google about problems",
          "The complaints you hear most often",
        ],
      },
    ],
    faqs: [
      { question: "Can you maintain an app another company built?", answer: "Yes. We start with a review, because the state of the code and accounts decides how much work is needed." },
      { question: "How often should an app be updated?", answer: "At least once a year for store and system changes. Apps with regular users normally benefit from smaller, more frequent releases." },
      { question: "Which technologies do you support?", answer: "Swift, Kotlin, Flutter and React Native. Send us the details if yours uses something else and we will say whether we can help." },
      { question: "Do you maintain the server too?", answer: "Yes, if you want us to. The app and its server depend on each other, so faults are easier to trace when one team can see both." },
    ],
    related: ["mobile-app-development", "ios-app-development", "android-app-development", "cloud-solutions"],
    articles: ["take-over-existing-software-project", "mobile-app-development-cost"],
    closing: ["Send us your app's store link", "Tell us what is wrong, or what warning you received. We will tell you what to check first."],
  },
];
