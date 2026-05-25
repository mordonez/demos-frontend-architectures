# Frontend Architecture Demos

12 interactive demos built with Next.js 14 + TypeScript. Each demo shows the same kind of app built following a different architectural pattern — with live interactions, diagrams, and source code split across the files you'd actually find in a real project.

```bash
npm install && npm run dev   # http://localhost:3000
```

---

## Why architecture matters

Every frontend starts small. Then it grows. The code that was "just a few components" becomes 50 files and nobody knows where anything lives or why something broke. Architecture is the set of rules that decide _where_ code lives and _who_ is allowed to talk to _whom_. Pick the wrong one and you fight it every day. Pick none and you'll invent one by accident — usually a bad one.

The patterns below are not competing religions. They solve different problems. A todo app does not need Clean Architecture. A hospital patient portal should not use a loose component pile.

---

## The 12 Patterns

### 1. MVC — Model · View · Controller

**What it is:** The oldest pattern. The Model holds data and business logic. The View renders it. The Controller sits in the middle — it receives user input, updates the Model, and tells the View to re-render.

**Mental model:** The Controller is a traffic cop. Views shout at it, it redirects to Models, Models shout back, Controller updates Views.

**In this demo:** A todo list. `TodoModel.ts` knows nothing about React. `useTodoController.ts` bridges it to state. `view/` components are purely presentational.

**Use it when:**
- You're building a traditional server-rendered app (Rails, Laravel, Django, ASP.NET MVC).
- You want a clear separation that most developers already know.
- The app has forms, CRUD operations, and relatively predictable user flows.
- Teams coming from backend backgrounds — MVC maps directly to what they already know.

**Don't use it when:**
- Your UI has very complex, deeply nested state that many components need to share — the Controller becomes a bottleneck.
- You're building a heavily client-side SPA with real-time updates — data flow gets messy fast.
- The "Controller" ends up owning too much: it becomes a God Object that's impossible to test.

**Real-world examples:**
- Ruby on Rails apps: https://github.com/rails/rails
- Laravel (PHP): https://github.com/laravel/laravel
- Angular (enforces MVC-like separation): https://angular.dev/guide/components
- React before hooks: class components often followed MVC unconsciously

**When big companies dropped it:** Facebook found that MVC broke down at scale — models triggering other models triggering views created unpredictable cascades. That's what led them to invent Flux (see #10).

---

### 2. MVP — Model · View · Presenter

**What it is:** A stricter evolution of MVC. The View is completely passive — it has zero logic and cannot talk directly to the Model. The Presenter does all the work: it pulls data from the Model, formats it, and _pushes_ it into the View via an interface.

**Key difference from MVC:** In MVC the View can read the Model directly. In MVP the View is blind — it only knows the Presenter's interface.

**In this demo:** A user profile lookup. `UserPresenter.ts` implements `IUserView` and pushes formatted state to it. The View component just renders whatever it receives.

**Use it when:**
- You need to unit test your presentation logic _without_ rendering any UI — the Presenter is plain TypeScript, no DOM required.
- You're working on Android (MVP was the dominant Android pattern before MVVM).
- You have strict requirements about Views containing zero logic (regulated software, audited codebases).
- The team is large and you want to enforce that Views stay dumb.

**Don't use it when:**
- The Presenter ends up with 1:1 coupling to a single View — you gain boilerplate without the benefit.
- Simple apps where the ceremony of `IView` interfaces outweighs the benefit.
- You're using a reactive framework like React or Vue where two-way data binding makes the Presenter pattern feel backwards.

**Real-world examples:**
- Android development (pre-2018): https://github.com/googlesamples/android-architecture/tree/todo-mvp
- WinForms / WPF .NET apps
- iOS apps before SwiftUI: https://github.com/kickstarter/ios-oss (uses MVP/MVVM hybrid)

---

### 3. MVVM — Model · View · ViewModel

**What it is:** The ViewModel is a state container — it holds _observable_ state derived from the Model and exposes commands. The View _binds_ to the ViewModel reactively. When the ViewModel changes, the View updates automatically — no imperative "update the view" calls needed.

**Key insight:** The ViewModel doesn't know the View exists. It just has state. React hooks (`useState`, `useMemo`) are essentially ViewModels.

**In this demo:** A shopping cart. `useShoppingCartViewModel.ts` is the ViewModel — it holds cart state, computes totals, and exposes `addItem`/`removeItem`. Views bind to it via the hook.

**Use it when:**
- You're using React, Vue, SwiftUI, Jetpack Compose — all of these are built around the MVVM mental model.
- Complex UI state that's derived from multiple data sources (totals, filters, sort orders).
- You want to write unit tests for your state logic without mounting any components.
- The same ViewModel state is needed by multiple Views.

**Don't use it when:**
- The app is mostly server-rendered with little client state — MVVM adds overhead for no gain.
- Simple display-only components — a single prop is enough, no ViewModel needed.
- You confuse the ViewModel with a God Object and put API calls, routing, and analytics inside it.

**Real-world examples:**
- Vue 3 Composition API: https://vuejs.org/guide/extras/composition-api-faq (the `setup()` function IS a ViewModel)
- Jetpack Compose / Android: https://developer.android.com/topic/architecture/ui-layer/viewmodels
- SwiftUI + `@ObservableObject`: https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app
- MobX React: https://github.com/mobxjs/mobx — stores are ViewModels

---

### 4. HMVC — Hierarchical MVC

**What it is:** MVC but applied recursively. The app is split into self-contained MVC _modules_. Each module is a mini-app with its own Model, View, and Controller. A parent module can embed child modules — but modules don't reach into each other.

**Key insight:** You can reuse and move modules without breaking the rest of the app. A `SalesWidget` module knows nothing about `UsersWidget`.

**In this demo:** An analytics dashboard with 4 independent widgets (Sales, Users, Revenue, Activity). Each widget has `model.ts`, `useController.ts`, `View.tsx`. The dashboard composes them.

**Use it when:**
- You're building a dashboard or portal with many independent sections.
- Different teams own different modules — clear ownership boundaries.
- You need to swap, add, or remove a module without touching the rest of the app.
- CMS-style apps where pages are assembled from pluggable modules.

**Don't use it when:**
- Modules need to talk to each other constantly — you'll either create tight coupling or a tangled event bus.
- The app is small — HMVC's structure is overhead for a 5-page site.
- Your routing library already handles code splitting — HMVC doesn't add much on top.

**Real-world examples:**
- Kohana (PHP framework, popularized HMVC): https://kohanaframework.org
- Large CMS platforms (Drupal, Joomla) use a similar concept with "blocks/widgets"
- Enterprise dashboards at companies like Salesforce, SAP — each widget is an isolated module

---

### 5. MVVM-C — MVVM + Coordinator

**What it is:** MVVM extended with a Coordinator layer that owns navigation. Views don't know where "Next" leads. They fire an event. The Coordinator decides what screen comes next.

**Key insight:** The Coordinator is the app's flow chart. It's the only place that knows the sequence of screens. You can change the entire user journey by editing one file.

**In this demo:** A multi-step onboarding wizard. The Coordinator defines the steps and handles `next()`/`back()`. Each step's View just calls `onNext` without knowing what comes after.

**Use it when:**
- Multi-step flows: onboarding, checkout, wizards, setup flows.
- A/B testing different user flows — swap the Coordinator, not the Views.
- Deep links or push notifications that need to navigate to a specific step.
- iOS development — Coordinators were invented for iOS and are still widely used.
- The same views are reused in different flows (e.g., address form in checkout AND in profile edit).

**Don't use it when:**
- Simple apps with 3–4 screens and straightforward navigation — a router is enough.
- Web apps using a URL-based router (React Router, Next.js) — the router IS the coordinator.
- You're adding a Coordinator on top of an existing router and now you have two navigation systems fighting each other.

**Real-world examples:**
- iOS (Soroush Khanlou's original article): https://khanlou.com/2015/01/the-coordinator/
- Swift iOS apps: https://github.com/uptechteam/Coordinator-MVVM-Rx-Example
- Airbnb iOS app architecture: https://medium.com/airbnb-engineering/whats-new-in-the-airbnb-ios-app-b1e59f051d7c

---

### 6. VIPER — View · Interactor · Presenter · Entity · Router

**What it is:** The strictest pattern in this list. Five dedicated layers, each with a single responsibility, communicating only via protocols (interfaces). The Interactor contains ALL business logic. The Presenter formats it for display. The Router handles navigation. The View is completely passive.

**Mental model:** Think of it as Clean Architecture translated into a rigid 5-layer formula for mobile.

**In this demo:** A news reader. `ArticleInteractor.ts` fetches and filters. `ArticlePresenter.ts` maps to display VMs. `ArticleRouter.ts` handles navigation. Views render and nothing else.

**Use it when:**
- Large iOS / Android teams where strict layer enforcement prevents spaghetti.
- Codebases that need to be highly testable at every layer — each layer is independently unit-testable.
- Long-lived apps (5+ years) where different developers touch different layers.
- Regulated apps (fintech, healthcare) where you need to prove business logic is isolated and auditable.

**Don't use it when:**
- Small teams or MVPs — VIPER can take 5x longer to set up than simpler patterns.
- Simple CRUD screens — a full VIPER module for a settings page is overkill.
- Web apps — VIPER was designed for iOS and the 5-layer split rarely maps well to React/Vue.
- You're building a prototype — the ceremony slows you down when requirements are still fluid.

**Real-world examples:**
- Introduced by Mutual Mobile in 2014: https://www.objc.io/issues/13-architecture/viper/
- Used in large iOS apps at companies like Badoo (now Bumble): https://github.com/badoo/Chatto
- VIPER Swift template: https://github.com/infinum/iOS-VIPER-Xcode-Templates

---

### 7. Clean Architecture

**What it is:** Robert C. Martin's "Uncle Bob" architecture. Concentric circles: Entities (core business rules) in the center, Use Cases around them, then Interface Adapters (Presenters, Controllers), then Frameworks (React, databases) on the outside. The Dependency Rule: dependencies point _inward only_. The outer rings know about the inner rings; the inner rings know nothing about the outer rings.

**Key insight:** Your business logic (entities + use cases) has zero imports from React, Next.js, or any database library. You can rip out React and replace it with Vue without touching a single use case.

**In this demo:** A product catalog. `domain/entities/Product.ts` has no imports. Use cases like `SearchProductsUseCase.ts` only know about the domain. `InMemoryProductRepository.ts` (infrastructure) implements the domain interface. React components are the outermost layer.

**Use it when:**
- Enterprise apps that must survive framework migrations (React → Next.js → something new).
- Domain-heavy apps: e-commerce, ERP, healthcare — business rules are complex and must be protected.
- Multi-platform apps sharing the same domain/use-case layer across web, mobile, and CLI.
- Large teams where the backend team also works on frontend — Clean Architecture aligns both sides.
- Apps that need extensive test coverage — business logic is pure TypeScript, no React TestRenderer needed.

**Don't use it when:**
- Landing pages, marketing sites, simple dashboards — you'll spend 80% of your time writing adapters.
- Rapidly changing requirements — the strict layer structure slows down early-stage pivots.
- Small teams (1–2 devs) — the overhead isn't worth it unless the domain is genuinely complex.
- CRUD apps with no real business logic — if all you do is display database records, there's nothing to protect.

**Real-world examples:**
- Uncle Bob's original post: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
- Angular + Clean Architecture: https://github.com/Brizuela-and-colleagues/angular-clean-architecture
- NestJS + Clean Architecture: https://github.com/ardalis/CleanArchitecture
- Notion's frontend uses a domain layer approach for their block system

---

### 8. Hexagonal Architecture (Ports & Adapters)

**What it is:** Alistair Cockburn's pattern (2005). The application core is a hexagon. It communicates with the outside world only via _Ports_ (interfaces). _Adapters_ implement those ports — one adapter for the real API, one for a mock, one for tests. The core has zero knowledge of what's plugged in.

**Key insight:** You write your business logic once. Then you plug in whatever "driving adapter" you need: a REST API, a WebSocket, a CLI, a test double. The core doesn't change.

**In this demo:** A weather app. `IWeatherPort` is the port. `MockWeatherAdapter` and `SimulatedLiveWeatherAdapter` are two adapters implementing the same port. Toggle between them — the `WeatherService` core is byte-for-byte identical.

**Use it when:**
- You need to swap data sources without changing business logic (real API ↔ mock ↔ GraphQL ↔ local cache).
- You're building something that must work offline — swap in a local-storage adapter.
- Testing: inject a mock adapter, no network stubs needed.
- Apps with multiple frontends sharing the same core (web + mobile + CLI).
- Microservices: the service communicates with other services only via port interfaces — easy to swap or version.

**Don't use it when:**
- You only have one data source and it'll never change — the port/adapter split is pure overhead.
- Small scripts or utilities.
- When the team doesn't understand the pattern — the indirection layer confuses people who expect direct calls.

**Real-world examples:**
- Cockburn's original article: https://alistair.cockburn.us/hexagonal-architecture/
- Netflix uses hexagonal patterns in their backend services
- Spring Boot hexagonal example: https://github.com/hirannor/springboot-hexagonal-ddd
- Rust hexagonal example: https://github.com/alexliesenfeld/rust-hexagonal-architecture-example

---

### 9. Screaming Architecture

**What it is:** Coined by Uncle Bob. The folder structure should "scream" what the application does, not what framework it uses. Instead of `components/`, `hooks/`, `utils/` — use `features/posts/`, `features/comments/`, `features/checkout/`. A new developer opening the project immediately understands the domain.

**Key insight:** It's not a pattern for code structure inside a module — it's a pattern for _how you name and organize folders_. Often combined with other patterns (each feature can be MVC, MVVM, or Clean internally).

**In this demo:** A blog platform. The root is `features/posts/`, `features/authors/`, `features/comments/`, `features/tags/`. You know it's a blog before reading a single line of code.

**Use it when:**
- Any app bigger than a landing page — good naming is always worth it.
- Domain-complex apps (e-commerce, SaaS, healthcare) where the domain vocabulary matters.
- Teams where onboarding speed matters — new devs find things by domain, not by file type.
- When you're combining with other patterns — each feature folder can follow MVVM or Clean internally.

**Don't use it when:**
- Truly generic utility libraries with no domain — a `date-utils` library doesn't have "features."
- Micro-apps with 2–3 screens — the structure adds folders without adding clarity.
- When the "feature" boundaries aren't clear yet — premature screaming leads to constant folder reshuffling.

**Real-world examples:**
- Uncle Bob's article: https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html
- Bulletproof React (most-starred React architecture guide): https://github.com/alan2207/bulletproof-react
- RedwoodJS enforces screaming architecture: https://redwoodjs.com/docs/tutorial/chapter1/file-structure
- Most large Next.js apps (Vercel, Linear, Loom) use feature-based folder organization

---

### 10. Flux / Redux

**What it is:** Invented by Facebook in 2014 to solve MVC's cascade problem. Strict unidirectional data flow: `Action → Dispatcher → Store → View`. The Store is a single source of truth. State transitions happen only in pure reducer functions — `(state, action) => newState`. No two-way data binding, no shared mutable state.

**Key insight:** Because state transitions are pure functions, you can replay every action and know exactly what state you'll get. This makes debugging, time-travel, and testing trivial.

**In this demo:** An e-commerce cart. `store/types.ts` defines all actions. `store/reducer.ts` is a pure function. `store/Store.ts` is the singleton. Components dispatch actions — they never mutate state directly.

**Use it when:**
- Complex shared state that many components need to read and write (shopping cart, auth state, notifications).
- You need time-travel debugging — Redux DevTools can replay every action.
- Large teams where unpredictable state mutations are a common bug source.
- Apps with complex state transitions that benefit from an audit trail (financial apps, collaborative tools).
- Server-state is complex and you need optimistic updates with rollback.

**Don't use it when:**
- Local UI state — a `useState` is always better than dispatching an action for "is this dropdown open."
- Simple apps — adding a Store, reducer, and action creators for a 3-page app is massive overkill.
- When you're using React Query or SWR for server state — those libraries already handle caching, invalidation, and synchronization. Redux is redundant.
- When the team is small and the "predictability" benefit doesn't justify the boilerplate.

**Real-world examples:**
- Redux: https://github.com/reduxjs/redux
- Facebook (invented Flux): https://github.com/facebook/flux
- Twitter (Lite) used Redux heavily
- Zustand (modern Redux replacement, same idea less ceremony): https://github.com/pmndrs/zustand
- Jotai (atomic state, same philosophy): https://github.com/pmndrs/jotai

---

### 11. Micro-Frontend

**What it is:** Apply microservices thinking to the frontend. Split a large application into independent "Micro-Frontends" (MFEs) that are owned, deployed, and developed by separate teams. They're composed in a Shell app at runtime. MFEs communicate only via a shared EventBus — never via direct imports.

**Key insight:** Team A can deploy the `UserProfile` MFE without touching Team B's `Analytics` MFE. Each MFE is an independent deployable unit.

**In this demo:** A portal with 4 MFEs: UserProfile, Notifications, Analytics, Chat. Each has isolated state, its own styling. The Shell registers them and routes events. No MFE imports from another MFE.

**Use it when:**
- Multiple teams working on the same "app" — each team owns their MFE end-to-end.
- Different parts of the app need different release cadences (the checkout team ships 10x a day, the reports team ships monthly).
- Parts of the app need different tech stacks (legacy Angular dashboard embedded in a new React shell).
- Huge B2B enterprise portals: admin panel + analytics + billing + support all from different teams.

**Don't use it when:**
- Small teams (< 10 engineers) — the infrastructure overhead (module federation, separate CIs, shared deps) costs more than it saves.
- When the "micro-frontends" need to share a lot of state — the EventBus becomes a mess.
- Consumer apps with tight UX coherence — micro-frontends often produce inconsistent UI unless you enforce a shared design system.
- Startups — you'll be building infra instead of product.

**Real-world examples:**
- IKEA uses micro-frontends in their e-commerce platform: https://www.ikea.com/us/en/
- Zalando: https://engineering.zalando.com/posts/2021/03/micro-frontends-part1.html
- Spotify desktop app: different features run as isolated modules
- single-spa (the main MFE framework): https://github.com/single-spa/single-spa
- Module Federation (Webpack 5): https://webpack.js.org/concepts/module-federation/

---

### 12. Atomic Design

**What it is:** Brad Frost's methodology (2013). UI components are organized in 5 levels of complexity: **Atoms** (Button, Input, Badge — single HTML elements), **Molecules** (SearchBar = Input + Button, FormField = Label + Input), **Organisms** (Header = Logo + Nav + SearchBar), **Templates** (page layouts without real data), **Pages** (Templates with real data injected).

**Key insight:** It's not an architectural pattern in the same sense as the others — it's a design system and component organization strategy. But it's the most widely adopted UI organization pattern.

**In this demo:** A dashboard built up from atoms. `atoms/Button.tsx` can only import React. `molecules/SearchBar.tsx` can import atoms. `organisms/Header.tsx` can import atoms and molecules. Strict one-direction dependency graph.

**Use it when:**
- You're building or maintaining a design system or component library.
- Multiple product teams share the same UI components — Atomic Design gives them a common vocabulary.
- Working with designers who use Figma/Storybook — Atomic Design maps directly to Figma components.
- Large apps where component proliferation is a problem — "do we have a Button? somewhere? which one?"

**Don't use it when:**
- You don't have a designer or design system — you'll spend time on organization without the payoff.
- Tiny apps — 3 Atom files, 2 Molecule files, and 1 Organism is pointless hierarchy.
- The team doesn't know what "Organism" means — terminology confusion causes more issues than it solves. Just use `components/ui/` and `components/features/`.
- You're applying it to non-UI code (Atomic Design is _only_ for UI components).

**Real-world examples:**
- Brad Frost's original: https://bradfrost.com/blog/post/atomic-web-design/
- Shopify Polaris design system: https://polaris.shopify.com/components
- IBM Carbon design system: https://carbondesignsystem.com/components/overview/
- Storybook tutorial uses Atomic Design: https://storybook.js.org/tutorials/intro-to-storybook/react/en/simple-component/
- Chakra UI internally organized atomically: https://github.com/chakra-ui/chakra-ui

---

## Quick Decision Guide

```
Is it a landing page or simple site?
  → No architecture needed. Components + a router.

Does it have complex shared state (cart, auth, notifications)?
  → Flux / Redux  or  Zustand (same idea, less boilerplate)

Is it a multi-step flow (wizard, checkout, onboarding)?
  → MVVM-C  (Coordinator owns the flow)

Is it a dashboard with independent widgets?
  → HMVC  (each widget is its own MVC module)

Do different teams need to deploy parts independently?
  → Micro-Frontend

Does it have complex business logic that needs heavy testing?
  → Clean Architecture  (protect the domain)
  → Hexagonal  (if you also need to swap data sources)

Is it a large mobile app (iOS / Android)?
  → MVVM  (React Native, SwiftUI, Jetpack Compose)
  → VIPER  (large iOS team, strict layer enforcement)

Does the team need a shared component library?
  → Atomic Design

Do you want readable folder structure for a domain-heavy app?
  → Screaming Architecture  (combine with any of the above)

Do you just want something everyone knows?
  → MVC  (server-rendered)  or  MVVM  (client-heavy SPA)
```

---

## Routes

| Route | Architecture | Demo scenario |
|-------|-------------|---------------|
| `/mvc` | MVC | Todo list |
| `/mvp` | MVP | User profile lookup |
| `/mvvm` | MVVM | Shopping cart |
| `/hmvc` | HMVC | Analytics dashboard |
| `/mvvm-c` | MVVM-C | Onboarding wizard |
| `/viper` | VIPER | News reader |
| `/clean` | Clean Architecture | Product catalog |
| `/hexagonal` | Hexagonal (Ports & Adapters) | Weather app |
| `/screaming` | Screaming Architecture | Blog platform |
| `/flux-redux` | Flux / Redux | E-commerce cart |
| `/micro-frontend` | Micro-Frontend | Enterprise portal |
| `/atomic` | Atomic Design | Dashboard design system |

---

## Further reading

- **Clean Architecture** — Robert C. Martin (book): https://www.goodreads.com/book/show/18043011-clean-architecture
- **Patterns of Enterprise Application Architecture** — Martin Fowler (book, covers MVC/MVP/MVVM in depth)
- **Micro Frontends** — Cam Jackson (Martin Fowler blog): https://martinfowler.com/articles/micro-frontends.html
- **Bulletproof React** (best practices guide): https://github.com/alan2207/bulletproof-react
- **The Software Architecture Chronicles** — Herberto Graca: https://herbertograca.com/2017/07/03/the-software-architecture-chronicles/
- **Atomic Web Design** — Brad Frost: https://bradfrost.com/blog/post/atomic-web-design/
