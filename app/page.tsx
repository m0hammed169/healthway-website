type IconName = "spark" | "match" | "plan" | "chart" | "profile" | "shield";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Trust", href: "#trust" },
  { label: "Specialists", href: "#specialists" },
  { label: "Features", href: "#features" },
];

const launchBadges = [
  "Egypt launch track",
  "Arabic + English",
  "Specialist-led programs",
];

const trustItems = [
  "Built for users, specialists, and wellness partners",
  "Arabic & English experience",
  "Egypt launch, Gulf expansion",
];

const heroStats = [
  { value: "1:1", label: "Specialist guidance" },
  { value: "Video", label: "Session-ready" },
  { value: "Plans", label: "Progress-led" },
];

const featureCards: Array<{
  icon: IconName;
  title: string;
  description: string;
}> = [
  {
    icon: "match",
    title: "Guided matching",
    description: "Help users find nutrition and fitness specialists by goals and availability.",
  },
  {
    icon: "plan",
    title: "Program plans",
    description: "Organize sessions, weekly actions, and follow-ups into one clear path.",
  },
  {
    icon: "chart",
    title: "Progress tracking",
    description: "Visualize habits, check-ins, and milestones without making medical claims.",
  },
  {
    icon: "profile",
    title: "Specialist presence",
    description: "Give professionals a polished profile for credentials, services, and focus areas.",
  },
  {
    icon: "spark",
    title: "Premium workflows",
    description: "Keep meals, sessions, notes, and availability calm and easy to scan.",
  },
  {
    icon: "shield",
    title: "Trust-led language",
    description: "Position the platform around support, clarity, and consistency.",
  },
];

const productCards = [
  {
    title: "User App",
    eyebrow: "Mobile",
    description: "Plans, sessions, meal journal, and progress in a focused daily view.",
  },
  {
    title: "Specialist Portal",
    eyebrow: "Desktop",
    description: "Session schedule, client progress, notes, and availability in one workspace.",
  },
  {
    title: "Admin / Partners",
    eyebrow: "Operations",
    description: "A future-ready view for onboarding, quality, and wellness partner workflows.",
  },
];

const steps = ["Join early access", "Choose your role", "Get launch updates"];

function FeatureIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24">
      {name === "spark" && (
        <>
          <path {...common} d="M12 3l1.8 5.1L19 10l-5.2 1.9L12 17l-1.8-5.1L5 10l5.2-1.9L12 3z" />
          <path {...common} d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15z" />
        </>
      )}
      {name === "match" && (
        <>
          <circle {...common} cx="8" cy="8" r="3" />
          <circle {...common} cx="16" cy="16" r="3" />
          <path {...common} d="M11 9.5c1.5.6 2.9 2 3.5 3.5" />
          <path {...common} d="M5 16c1.4-2 4.6-2 6 0" />
          <path {...common} d="M13 8c1.4-2 4.6-2 6 0" />
        </>
      )}
      {name === "plan" && (
        <>
          <rect {...common} height="16" rx="3" width="14" x="5" y="4" />
          <path {...common} d="M9 8h6M9 12h6M9 16h3" />
        </>
      )}
      {name === "chart" && (
        <>
          <path {...common} d="M4 19h16" />
          <path {...common} d="M7 16v-5" />
          <path {...common} d="M12 16V7" />
          <path {...common} d="M17 16v-8" />
          <path {...common} d="M6 10l3 2 3-5 5 2" />
        </>
      )}
      {name === "profile" && (
        <>
          <circle {...common} cx="12" cy="8" r="3.5" />
          <path {...common} d="M5 20c1.4-4.2 12.6-4.2 14 0" />
          <path {...common} d="M17 5l2 2 3-4" />
        </>
      )}
      {name === "shield" && (
        <>
          <path {...common} d="M12 3l7 3v5c0 4.6-2.9 8.1-7 10-4.1-1.9-7-5.4-7-10V6l7-3z" />
          <path {...common} d="M9 12l2 2 4-5" />
        </>
      )}
    </svg>
  );
}

function StoreButton({ label }: { label: string }) {
  return (
    <button
      className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[#d3dfcf] bg-white/78 px-4 py-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#b4cbb8] sm:w-auto"
      type="button"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-[#173424] text-xs font-bold text-[#8bd69f]">
        HW
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase text-[#6a766d]">
          Coming soon
        </span>
        <span className="block font-semibold text-[#142018]">{label}</span>
      </span>
    </button>
  );
}

function PhoneMockup() {
  return (
    <div className="mx-auto w-full max-w-[22rem] rounded-[2.8rem] border border-[#1b2d22]/20 bg-[#13221a] p-3 shadow-2xl shadow-[#173424]/25">
      <div className="overflow-hidden rounded-[2.2rem] bg-[#f8f5ee]">
        <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-[#203326]" />
        <div className="px-4 pb-5 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-[#0f6b4d]">Healthway</p>
              <h3 className="mt-1 text-xl font-semibold text-[#142018]">Today&apos;s plan</h3>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-[#dff0de] text-sm font-bold text-[#0f6b4d]">
              AM
            </div>
          </div>

          <div className="mt-5 rounded-[1.5rem] bg-[#173424] p-4 text-white shadow-lg shadow-[#173424]/20">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-[#b7d7c6]">Program progress</p>
                <p className="mt-1 text-3xl font-semibold">72%</p>
              </div>
              <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">
                Week 04
              </span>
            </div>
            <div className="mt-5 flex h-24 items-end gap-2">
              {[40, 62, 48, 78, 58, 88, 72].map((height, index) => (
                <div className="flex flex-1 items-end rounded-full bg-white/10" key={index}>
                  <div
                    className="w-full rounded-full bg-[#8bd69f]"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            <div className="rounded-[1.3rem] border border-[#dfe7dc] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#142018]">Video session</p>
                <span className="rounded-full bg-[#e8f4e5] px-2.5 py-1 text-xs font-semibold text-[#0f6b4d]">
                  9:30 AM
                </span>
              </div>
              <p className="mt-2 text-sm text-[#657266]">Nutrition follow-up with Dr. Lina</p>
            </div>
            <div className="rounded-[1.3rem] border border-[#dfe7dc] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#142018]">Meal journal</p>
                <span className="text-xs font-semibold text-[#0f6b4d]">3 logged</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {["Breakfast", "Lunch", "Water"].map((item) => (
                  <div
                    className="rounded-2xl bg-[#f0f5ed] p-2 text-center text-[11px] font-medium text-[#526157]"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-[#647064]">
            <span className="rounded-full bg-[#e8f4e5] px-2 py-2 text-[#0f6b4d]">Home</span>
            <span className="rounded-full px-2 py-2">Program</span>
            <span className="rounded-full px-2 py-2">Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecialistDashboardMockup() {
  return (
    <div className="rounded-[1.75rem] border border-[#d5e0d1] bg-[#142018] p-3 shadow-2xl shadow-[#142018]/18">
      <div className="overflow-hidden rounded-[1.35rem] bg-[#f8f5ee]">
        <div className="flex items-center gap-2 border-b border-[#dfe7dc] bg-white px-4 py-3">
          <span className="size-3 rounded-full bg-[#f2a89b]" />
          <span className="size-3 rounded-full bg-[#e7c765]" />
          <span className="size-3 rounded-full bg-[#80c98e]" />
          <p className="ml-3 text-xs font-semibold text-[#647064]">specialists.healthway.app</p>
        </div>
        <div className="grid gap-4 p-4 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="rounded-[1.2rem] bg-[#173424] p-4 text-white">
            <p className="text-sm text-[#b7d7c6]">Today</p>
            <h3 className="mt-1 text-2xl font-semibold">4 sessions</h3>
            <div className="mt-5 grid gap-3">
              {["Maya R.", "Omar H.", "Nina P."].map((name, index) => (
                <div className="rounded-2xl bg-white/10 p-3" key={name}>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{name}</p>
                    <span className="text-xs text-[#b7d7c6]">{9 + index}:30</span>
                  </div>
                  <p className="mt-1 text-xs text-[#c8d7ce]">Program review</p>
                </div>
              ))}
            </div>
          </aside>

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Clients", "18 active", 80],
                ["Check-ins", "11 due", 60],
                ["Programs", "6 drafts", 40],
              ].map(([title, value, width]) => (
                <div className="rounded-[1.2rem] border border-[#dfe7dc] bg-white p-4 shadow-sm" key={title}>
                  <p className="text-xs font-semibold uppercase text-[#0f6b4d]">{title}</p>
                  <p className="mt-2 text-2xl font-semibold text-[#142018]">{value}</p>
                  <div className="mt-4 h-2 rounded-full bg-[#edf3e9]">
                    <div
                      className="h-2 rounded-full bg-[#0f6b4d]"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.2rem] border border-[#dfe7dc] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-[#142018]">Client momentum</p>
                  <span className="rounded-full bg-[#e8f4e5] px-3 py-1 text-xs font-semibold text-[#0f6b4d]">
                    Weekly
                  </span>
                </div>
                <div className="mt-5 flex h-28 items-end gap-2">
                  {[55, 72, 48, 86, 68, 92, 78, 64].map((height, index) => (
                    <div className="flex flex-1 items-end rounded-full bg-[#edf3e9]" key={index}>
                      <div
                        className="w-full rounded-full bg-[#8bd69f]"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[1.2rem] border border-[#dfe7dc] bg-white p-4 shadow-sm">
                <p className="font-semibold text-[#142018]">Availability</p>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Next"].map((day, index) => (
                    <span
                      className={`rounded-2xl px-2 py-3 text-center text-xs font-semibold ${
                        index === 1 || index === 3 || index === 5
                          ? "bg-[#0f6b4d] text-white"
                          : "bg-[#edf3e9] text-[#647064]"
                      }`}
                      key={day}
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductPlaceholderCard({
  title,
  eyebrow,
  description,
  index,
}: {
  title: string;
  eyebrow: string;
  description: string;
  index: number;
}) {
  return (
    <article className="overflow-hidden rounded-[1.6rem] border border-[#dbe5d6] bg-white shadow-xl shadow-[#233f30]/8">
      <div className="bg-[#173424] p-4">
        <div className="rounded-[1.2rem] bg-[#f8f5ee] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-[#0f6b4d]">{eyebrow}</p>
              <p className="mt-1 font-semibold text-[#142018]">{title}</p>
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-[#dff0de] text-xs font-bold text-[#0f6b4d]">
              0{index + 1}
            </span>
          </div>
          <div className="mt-5 grid gap-2">
            <div className="h-3 w-4/5 rounded-full bg-[#dfe9dc]" />
            <div className="h-3 w-3/5 rounded-full bg-[#edf3e9]" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="h-16 rounded-2xl bg-[#e8f4e5]" />
            <div className="h-16 rounded-2xl bg-[#dff0de]" />
            <div className="h-16 rounded-2xl bg-[#eef3ea]" />
          </div>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f6b4d]">
          {eyebrow}
        </p>
        <h3 className="mt-2 text-xl font-semibold">{title}</h3>
        <p className="mt-3 leading-7 text-[#536256]">{description}</p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f2e9] text-[#142018]">
      <header className="sticky top-0 z-50 px-3 py-3">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#d9e3d4] bg-[#fbfaf6]/88 px-4 py-3 shadow-xl shadow-[#233f30]/8 backdrop-blur-xl sm:px-5">
          <a href="#" className="flex min-w-0 items-center gap-3" aria-label="Healthway home">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#0f6b4d] text-lg font-bold text-white shadow-lg shadow-[#0f6b4d]/20">
              H
            </span>
            <span className="truncate text-xl font-semibold tracking-tight">Healthway</span>
          </a>
          <div className="hidden items-center gap-6 text-sm font-medium text-[#536256] md:flex">
            {navLinks.map((link) => (
              <a className="transition hover:text-[#0f6b4d]" href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#waitlist"
            className="shrink-0 rounded-full bg-[#0f6b4d] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0f6b4d]/20 transition hover:-translate-y-0.5 hover:bg-[#0b563d] sm:px-5"
          >
            Join Waitlist
          </a>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#fbfaf6_0%,#eef6ea_42%,#f6f2e9_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 -z-10 h-24 bg-[repeating-linear-gradient(115deg,rgba(15,107,77,0.08)_0,rgba(15,107,77,0.08)_1px,transparent_1px,transparent_18px)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:grid-cols-[0.93fr_1.07fr] lg:pt-14">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2">
              {launchBadges.map((badge) => (
                <span
                  className="rounded-full border border-[#bed7c1] bg-white/75 px-3.5 py-2 text-xs font-semibold uppercase text-[#0f6b4d] shadow-sm"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1] tracking-normal text-[#102017] sm:text-6xl lg:text-7xl">
              Guided health transformation for real routines.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#536256] sm:text-xl">
              Programs, video sessions, and progress tracking for users working
              with nutrition and fitness specialists.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#waitlist"
                className="rounded-full bg-[#0f6b4d] px-7 py-4 text-center text-base font-semibold text-white shadow-xl shadow-[#0f6b4d]/20 transition hover:-translate-y-0.5 hover:bg-[#0b563d]"
              >
                Join the waitlist
              </a>
              <a
                href="#specialists"
                className="rounded-full border border-[#aebfae] bg-white/75 px-7 py-4 text-center text-base font-semibold text-[#173424] shadow-sm transition hover:-translate-y-0.5 hover:border-[#0f6b4d] hover:text-[#0f6b4d]"
              >
                Become an early specialist
              </a>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <StoreButton label="App Store — Coming Soon" />
              <StoreButton label="Google Play — Coming Soon" />
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              {heroStats.map((item) => (
                <div
                  className="rounded-2xl border border-[#dce5d8] bg-white/68 p-4 shadow-sm"
                  key={item.label}
                >
                  <p className="text-2xl font-semibold text-[#0f6b4d]">{item.value}</p>
                  <p className="mt-1 text-xs font-medium leading-5 text-[#647064] sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-2xl items-center gap-5 sm:grid-cols-[0.78fr_1fr]">
            <PhoneMockup />
            <div className="grid gap-4">
              <div className="rounded-[1.5rem] border border-[#d5e0d1] bg-white/82 p-5 shadow-xl shadow-[#233f30]/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Program stack</p>
                  <span className="rounded-full bg-[#e8f4e5] px-3 py-1 text-xs font-semibold text-[#0f6b4d]">
                    Preview
                  </span>
                </div>
                <div className="mt-5 grid gap-3">
                  {["Nutrition program", "Fitness sessions", "Progress check-ins"].map(
                    (item, index) => (
                      <div className="flex items-center gap-3 rounded-2xl bg-[#f4f7f1] p-3" key={item}>
                        <span className="grid size-9 place-items-center rounded-full bg-white text-xs font-bold text-[#0f6b4d]">
                          {index + 1}
                        </span>
                        <span className="text-sm font-semibold text-[#536256]">{item}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-[#d5e0d1] bg-[#173424] p-5 text-white shadow-xl shadow-[#173424]/18">
                <p className="text-sm text-[#b7d7c6]">Launch focus</p>
                <p className="mt-2 text-2xl font-semibold">Built first for Egypt. Ready to scale.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="trust" className="border-y border-[#dce5d8] bg-[#173424] px-5 py-6 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {trustItems.map((item) => (
            <div className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-4" key={item}>
              <span className="size-2.5 shrink-0 rounded-full bg-[#8bd69f]" />
              <p className="text-sm font-semibold text-[#e4efe6]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="product" className="px-5 py-18 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f6b4d]">
                Product Preview
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
                A platform with real product surfaces.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-8 text-[#536256]">
              CSS-only mockups today. Real app screenshots later.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {productCards.map((card, index) => (
              <ProductPlaceholderCard {...card} index={index} key={card.title} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="specialists"
        className="border-y border-[#dce5d8] bg-[#fbfaf6] px-5 py-18 sm:px-8 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f6b4d]">
              Specialist Portal
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              A workspace for programs, sessions, and client momentum.
            </h2>
            <div className="mt-8 grid gap-3">
              {["Today sessions", "Client progress", "Availability"].map((item) => (
                <div
                  className="flex items-center gap-3 rounded-2xl border border-[#dce5d8] bg-white p-4 shadow-sm"
                  key={item}
                >
                  <span className="size-2.5 rounded-full bg-[#0f6b4d]" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <SpecialistDashboardMockup />
        </div>
      </section>

      <section id="features" className="px-5 py-18 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f6b4d]">
              Features
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              Clear tools. No inflated claims.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <article
                className="rounded-[1.5rem] border border-[#dce5d8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#b9d1bd] hover:shadow-xl hover:shadow-[#233f30]/8"
                key={feature.title}
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-[#e8f4e5] text-[#0f6b4d]">
                  <FeatureIcon name={feature.icon} />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-[#536256]">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#dce5d8] bg-[#173424] px-5 py-18 text-white sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8bd69f]">
              How It Works
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              Join now. Launch with us.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <article className="rounded-[1.5rem] border border-white/12 bg-white/8 p-6" key={step}>
                <span className="grid size-11 place-items-center rounded-2xl bg-[#8bd69f] text-sm font-bold text-[#142018]">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{step}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-18 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#d6e1d2] bg-[#fbfaf6] shadow-2xl shadow-[#233f30]/10">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f6b4d]">
                Coming Soon
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
                Mobile access is planned for launch.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536256]">
                No live app store links yet. These buttons are launch placeholders.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:flex-col">
              <StoreButton label="App Store — Coming Soon" />
              <StoreButton label="Google Play — Coming Soon" />
            </div>
          </div>
        </div>
      </section>

      <section id="waitlist" className="bg-[#fbfaf6] px-5 py-18 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f6b4d]">
              Early Access
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              Join the waitlist or apply as an early specialist.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {["No account yet", "No payment required", "Egypt first", "Arabic + English"].map(
                (item) => (
                  <span
                    className="rounded-2xl border border-[#dce5d8] bg-white px-4 py-3 text-sm font-semibold text-[#536256]"
                    key={item}
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <form className="rounded-[1.75rem] border border-[#d8e3d4] bg-white p-5 shadow-2xl shadow-[#233f30]/10 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[#334237]">
                Name
                <input
                  className="h-13 rounded-2xl border border-[#cbd8c7] bg-[#fbfaf6] px-4 font-normal outline-none transition placeholder:text-[#879086] focus:border-[#0f6b4d] focus:ring-4 focus:ring-[#0f6b4d]/10"
                  name="name"
                  placeholder="Alex Morgan"
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#334237]">
                Email
                <input
                  className="h-13 rounded-2xl border border-[#cbd8c7] bg-[#fbfaf6] px-4 font-normal outline-none transition placeholder:text-[#879086] focus:border-[#0f6b4d] focus:ring-4 focus:ring-[#0f6b4d]/10"
                  name="email"
                  placeholder="alex@example.com"
                  type="email"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-[#334237]">
              User type
              <select
                className="h-13 rounded-2xl border border-[#cbd8c7] bg-[#fbfaf6] px-4 font-normal outline-none transition focus:border-[#0f6b4d] focus:ring-4 focus:ring-[#0f6b4d]/10"
                name="userType"
                defaultValue=""
              >
                <option value="" disabled>
                  Select one
                </option>
                <option>User</option>
                <option>Nutritionist</option>
                <option>Fitness specialist</option>
                <option>Wellness partner</option>
              </select>
            </label>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                className="rounded-full bg-[#0f6b4d] px-7 py-4 text-base font-semibold text-white shadow-xl shadow-[#0f6b4d]/20 transition hover:-translate-y-0.5 hover:bg-[#0b563d]"
                type="button"
              >
                Join the waitlist
              </button>
              <button
                className="rounded-full border border-[#aebfae] bg-[#fbfaf6] px-7 py-4 text-base font-semibold text-[#173424] transition hover:-translate-y-0.5 hover:border-[#0f6b4d] hover:text-[#0f6b4d]"
                type="button"
              >
                Become an early specialist
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#6b776d]">
              Static form only. Integration can be added later when Healthway is ready.
            </p>
          </form>
        </div>
      </section>

      <footer className="border-t border-[#dce5d8] bg-[#142018] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-[#8bd69f] text-lg font-bold text-[#142018]">
                H
              </span>
              <p className="text-xl font-semibold tracking-tight">Healthway</p>
            </div>
            <p className="mt-4 max-w-md leading-7 text-[#c8d7ce]">
              Guided programs, video sessions, and progress tracking for users,
              specialists, and wellness partners.
            </p>
          </div>
          <div>
            <p className="font-semibold">Explore</p>
            <div className="mt-4 grid gap-3 text-sm text-[#c8d7ce]">
              {navLinks.map((link) => (
                <a className="transition hover:text-white" href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold">Launch notes</p>
            <div className="mt-4 grid gap-3 text-sm text-[#c8d7ce]">
              <span>Egypt launch track</span>
              <span>Gulf expansion planned</span>
              <span>No live app store links</span>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#aebfb4] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Healthway. All rights reserved.</p>
          <p>Static landing page. No backend or account system.</p>
        </div>
      </footer>
    </main>
  );
}
