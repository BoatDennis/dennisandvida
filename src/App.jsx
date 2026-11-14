import { motion } from "motion/react";
import { Terms, Privacy } from "./Legal.jsx";
import Help from "./Help.jsx";
import DeleteAccount from "./DeleteAccount.jsx";
import {
  ArrowRight,
  Bike,
  Clock,
  CreditCard,
  Leaf,
  MapPin,
  Plus,
  RefreshCcw,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Star,
  Timer,
} from "lucide-react";

/* ---------- shared motion helpers ---------- */

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- nav ---------- */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-forest/10 bg-cream/80 px-5 py-3 shadow-lg shadow-forest/5 backdrop-blur-xl md:px-7">
        <a href="#top" className="flex items-center gap-2">
          <img src="/dv-lockup-horizontal-forest.svg" alt="Dennis &amp; Vida" className="h-7 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-ink/70 md:flex">
          <a href="#how" className="transition hover:text-forest">How it works</a>
          <a href="#features" className="transition hover:text-forest">Why Dennis & Vida</a>
          <a href="#reviews" className="transition hover:text-forest">Reviews</a>
        </nav>
        <a
          href="#download"
          className="group inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-forest-soft"
        >
          Get the app
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- phone mockup ---------- */

const products = [
  { emoji: "🍅", name: "Roma Tomatoes", price: "₵14.50", tag: "1 kg" },
  { emoji: "🥑", name: "Hass Avocado", price: "₵9.00", tag: "each" },
  { emoji: "🍞", name: "Butter Bread", price: "₵18.00", tag: "loaf" },
  { emoji: "🥚", name: "Farm Eggs", price: "₵42.00", tag: "crate" },
];

function Phone() {
  return (
    <div className="relative mx-auto w-[19rem] rounded-[2.6rem] border-[6px] border-ink bg-ink shadow-2xl shadow-forest/30 sm:w-[20.5rem]">
      <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="overflow-hidden rounded-[2.2rem] bg-cream">
        {/* app header */}
        <div className="bg-forest px-5 pb-4 pt-8 text-cream">
          <p className="text-[11px] font-medium uppercase tracking-widest text-lime">Deliver to</p>
          <p className="flex items-center gap-1 text-sm font-semibold">
            <MapPin className="size-3.5 text-lime" /> Home · East Legon
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-cream/10 px-3 py-2.5 text-xs text-cream/70">
            <Search className="size-3.5" /> Search 8,000+ items…
          </div>
        </div>

        {/* live order card */}
        <div className="mx-4 -mt-3 rounded-2xl border border-forest/10 bg-white p-3 shadow-md shadow-forest/10">
          <div className="flex items-center justify-between text-[11px] font-semibold text-forest">
            <span className="flex items-center gap-1.5">
              <span className="relative flex size-2">
                <span className="ping-soft absolute inline-flex size-full rounded-full bg-lime-deep" />
                <span className="relative inline-flex size-2 rounded-full bg-lime-deep" />
              </span>
              Kwesi is on the way
            </span>
            <span className="rounded-full bg-lime/40 px-2 py-0.5 text-forest">12 min</span>
          </div>
          {/* mini map */}
          <div className="relative mt-2 h-16 overflow-hidden rounded-xl bg-[linear-gradient(90deg,#e8f0e4_1px,transparent_1px),linear-gradient(#e8f0e4_1px,transparent_1px)] bg-[size:14px_14px] bg-cream-dim">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 260 64" fill="none">
              <path
                d="M8 52 C 60 52, 70 14, 130 14 S 210 44, 252 30"
                stroke="#0b3d2e"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
            <div
              className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-forest text-[11px] shadow"
              style={{
                offsetPath: "path('M8 52 C 60 52, 70 14, 130 14 S 210 44, 252 30')",
                animation: "ride 6s ease-in-out infinite alternate",
              }}
            >
              🛵
            </div>
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-sm">🏠</div>
          </div>
        </div>

        {/* products */}
        <div className="grid grid-cols-2 gap-3 p-4">
          {products.map((p) => (
            <div key={p.name} className="rounded-2xl border border-forest/10 bg-white p-3">
              <div className="grid h-14 place-items-center rounded-xl bg-cream-dim text-3xl">
                {p.emoji}
              </div>
              <p className="mt-2 truncate text-xs font-semibold text-ink">{p.name}</p>
              <p className="text-[10px] text-ink/50">{p.tag}</p>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-xs font-bold text-forest">{p.price}</span>
                <span className="grid size-6 place-items-center rounded-lg bg-forest text-cream">
                  <Plus className="size-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* cart bar */}
        <div className="mx-4 mb-5 flex items-center justify-between rounded-2xl bg-forest px-4 py-3 text-cream">
          <span className="flex items-center gap-2 text-xs font-semibold">
            <ShoppingBasket className="size-4 text-lime" /> 6 items
          </span>
          <span className="text-xs font-bold">View basket · ₵128.50</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */

const floaters = [
  { emoji: "🍊", cls: "left-[4%] top-[22%]", tilt: "-8deg", delay: "0s", size: "text-5xl" },
  { emoji: "🥦", cls: "left-[12%] top-[64%]", tilt: "6deg", delay: "1.2s", size: "text-6xl" },
  { emoji: "🍓", cls: "right-[10%] top-[18%]", tilt: "10deg", delay: "0.6s", size: "text-5xl" },
  { emoji: "🥭", cls: "right-[4%] top-[58%]", tilt: "-6deg", delay: "1.8s", size: "text-6xl" },
];

function Hero() {
  return (
    <section id="top" className="mesh-hero grain relative overflow-hidden pb-24 pt-36 md:pt-44">
      {floaters.map((f) => (
        <span
          key={f.emoji}
          aria-hidden
          className={`floaty absolute hidden select-none drop-shadow-xl lg:block ${f.cls} ${f.size}`}
          style={{ "--tilt": f.tilt, animationDelay: f.delay }}
        >
          {f.emoji}
        </span>
      ))}

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-4 py-1.5 text-xs font-semibold text-forest shadow-sm">
              <Sparkles className="size-3.5 text-lime-deep" />
              Now delivering across Accra
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-forest sm:text-6xl md:text-7xl">
              Groceries,
              <br />
              delivered{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-forest">fresh</span>
                <span className="absolute inset-x-0 bottom-1.5 -z-0 h-4 -rotate-1 rounded bg-lime/70 md:h-5" />
              </span>
              .
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink/65 lg:mx-0">
              Shop 8,000+ items from trusted local stores. A rider picks, packs and
              pedals to your door in under an hour — tracked live, every step.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#download"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-forest px-7 py-4 text-base font-semibold text-cream shadow-xl shadow-forest/25 transition hover:-translate-y-0.5 hover:bg-forest-soft"
              >
                <Smartphone className="size-5 text-lime" />
                Download the app
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-2xl border border-forest/20 bg-white/70 px-7 py-4 text-base font-semibold text-forest transition hover:border-forest/40"
              >
                See how it works
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
              <div className="flex -space-x-2.5">
                {["🧕", "👨🏾", "👩🏽", "🧔🏿"].map((e) => (
                  <span
                    key={e}
                    className="grid size-9 place-items-center rounded-full border-2 border-cream bg-cream-dim text-base"
                  >
                    {e}
                  </span>
                ))}
              </div>
              <div className="text-left text-sm">
                <span className="flex items-center gap-1 font-semibold text-forest">
                  4.8
                  <span className="flex text-mango">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </span>
                </span>
                <span className="text-ink/55">from 2,000+ happy households</span>
              </div>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <Phone />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- marquee ---------- */

const aisles = [
  "🍎 Fresh Produce", "🥩 Butchery", "🐟 Fish & Seafood", "🍞 Bakery", "🧀 Dairy & Eggs",
  "🍚 Pantry Staples", "🧃 Drinks", "🧼 Home Care", "👶 Baby", "💄 Beauty", "❄️ Frozen",
];

function Marquee() {
  const row = [...aisles, ...aisles];
  return (
    <section className="border-y border-forest/10 bg-forest py-5">
      <div className="flex overflow-hidden" aria-label="Store aisles">
        <div className="marquee-track flex shrink-0 items-center gap-4 pr-4">
          {row.map((a, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-cream/15 px-5 py-2 text-sm font-medium text-cream/85"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- stats ---------- */

const stats = [
  { value: "45 min", label: "average delivery time" },
  { value: "8,000+", label: "items in the catalogue" },
  { value: "99.2%", label: "orders arrive complete" },
  { value: "4.8★", label: "average customer rating" },
];

function Stats() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-16 md:grid-cols-4 md:py-20">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="text-center">
          <p className="font-display text-4xl font-semibold text-forest md:text-5xl">{s.value}</p>
          <p className="mt-2 text-sm text-ink/55">{s.label}</p>
        </Reveal>
      ))}
    </section>
  );
}

/* ---------- how it works ---------- */

const steps = [
  {
    icon: ShoppingBasket,
    step: "01",
    title: "Fill your basket",
    body: "Browse aisles from local stores near you. Prices shown are what you pay — no surprises at checkout.",
  },
  {
    icon: Timer,
    step: "02",
    title: "We pick it fresh",
    body: "A trained shopper hand-picks every item the moment you order, with smart substitutions you approve in-app.",
  },
  {
    icon: Bike,
    step: "03",
    title: "Track it to your door",
    body: "Watch your rider move on the live map, chat if you need to, and get it handed over in under an hour.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="mesh-dark grain relative overflow-hidden py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-lime">
            How it works
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-semibold leading-tight text-cream md:text-5xl">
            From aisle to doorstep in three easy steps
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.12}>
              <div className="group h-full rounded-3xl border border-cream/10 bg-cream/[0.04] p-8 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-lime/40 hover:bg-cream/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-lime text-forest-deep">
                    <s.icon className="size-6" />
                  </span>
                  <span className="font-display text-4xl font-medium text-cream/15 transition group-hover:text-lime/40">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-cream">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/60">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- features bento ---------- */

const features = [
  {
    icon: Leaf,
    title: "Freshness, guaranteed",
    body: "Not happy with an item? Tell us in the app and we refund it to your Dennis & Vida wallet instantly — no photos, no phone calls, no fuss.",
    span: "md:col-span-3",
    accent: "bg-lime/50",
  },
  {
    icon: MapPin,
    title: "Live rider tracking",
    body: "Follow your order on a real map from the store to your street, with an ETA that actually holds.",
    span: "md:col-span-3",
    accent: "bg-mango/50",
  },
  {
    icon: RefreshCcw,
    title: "Smart substitutions",
    body: "If something's out of stock, we suggest the closest match and you approve or decline with one tap.",
    span: "md:col-span-2",
    accent: "bg-tomato/30",
  },
  {
    icon: CreditCard,
    title: "Pay your way",
    body: "Mobile money or card — paid securely in the app. No cash needed at the door.",
    span: "md:col-span-2",
    accent: "bg-lime/50",
  },
  {
    icon: ShieldCheck,
    title: "Verified riders",
    body: "Every rider is identity-checked, trained and rated after each delivery.",
    span: "md:col-span-2",
    accent: "bg-mango/50",
  },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <Reveal>
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-forest-soft">
          Why Dennis & Vida
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-semibold leading-tight text-forest md:text-5xl">
          Built for how you actually shop
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-5 md:grid-cols-6">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08} className={f.span}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-forest/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10">
              <span
                className={`absolute -right-8 -top-8 size-28 rounded-full ${f.accent} blur-2xl transition duration-300 group-hover:scale-150`}
              />
              <span className="relative grid size-12 place-items-center rounded-2xl bg-forest text-lime">
                <f.icon className="size-6" />
              </span>
              <h3 className="relative mt-6 font-display text-2xl font-semibold text-forest">
                {f.title}
              </h3>
              <p className="relative mt-3 leading-relaxed text-ink/60">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

const reviews = [
  {
    quote:
      "I ordered at 4pm expecting next-day delivery. My groceries were at my gate before 5. I haven't set foot in a supermarket since.",
    name: "Abena O.",
    role: "Osu",
    avatar: "👩🏾",
  },
  {
    quote:
      "The substitutions feature is genius. They ran out of my usual bread, suggested a better one, and I approved it right from the app.",
    name: "Kofi M.",
    role: "East Legon",
    avatar: "👨🏿",
  },
  {
    quote:
      "As a new mum, Dennis & Vida is a lifesaver. Live tracking means I know exactly when to be at the door — no waiting around with a sleeping baby.",
    name: "Efua A.",
    role: "Dansoman",
    avatar: "🧕",
  },
];

function Testimonials() {
  return (
    <section id="reviews" className="bg-cream-dim/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-forest-soft">
            Word on the street
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-semibold leading-tight text-forest md:text-5xl">
            Loved by households across the city
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-8 shadow-sm">
                <div className="flex gap-1 text-mango">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 leading-relaxed text-ink/70">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-cream-dim text-xl">
                    {r.avatar}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-forest">{r.name}</p>
                    <p className="text-xs text-ink/50">{r.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- download CTA ---------- */

function Download() {
  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="mesh-dark grain relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center md:px-16 md:py-24">
        <span aria-hidden className="floaty absolute left-[6%] top-[18%] hidden text-5xl md:block" style={{ "--tilt": "-10deg" }}>🍍</span>
        <span aria-hidden className="floaty absolute bottom-[16%] right-[7%] hidden text-5xl md:block" style={{ "--tilt": "8deg", animationDelay: "1.4s" }}>🥕</span>
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight text-cream md:text-6xl">
            Your first delivery is on us
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/65">
            Download Dennis & Vida, place your first order, and we'll cover the delivery
            fee. Fresh groceries are one tap away.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="flex items-center gap-3 rounded-2xl bg-cream px-6 py-3.5 text-left transition hover:-translate-y-0.5 hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="size-7 fill-forest" aria-hidden>
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
              </svg>
              <span>
                <span className="block text-[10px] font-medium uppercase tracking-wide text-ink/50">
                  Download on the
                </span>
                <span className="block text-lg font-bold leading-tight text-forest">App Store</span>
              </span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-2xl bg-cream px-6 py-3.5 text-left transition hover:-translate-y-0.5 hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="size-7 fill-forest" aria-hidden>
                <path d="M3.6 2.32 13.3 12 3.6 21.68a1.7 1.7 0 0 1-.6-1.3V3.62c0-.52.23-.98.6-1.3Zm10.9 10.9 2.5 2.5-9.9 5.62a1.7 1.7 0 0 1-1.63.04l9.03-8.16Zm4.06-4.06 2.6 1.48c1.12.63 1.12 2.09 0 2.72l-2.6 1.48L15.7 12l2.86-2.84ZM4.94 2.62a1.7 1.7 0 0 1 1.63.04l9.9 5.62-2.5 2.5-9.03-8.16Z" />
              </svg>
              <span>
                <span className="block text-[10px] font-medium uppercase tracking-wide text-ink/50">
                  Get it on
                </span>
                <span className="block text-lg font-bold leading-tight text-forest">Google Play</span>
              </span>
            </a>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-cream/50">
            <Clock className="size-4" /> Open daily · 7am – 9pm
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <img src="/dv-lockup-horizontal-forest.svg" alt="Dennis &amp; Vida" className="h-7 w-auto" />
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-ink/55">
          <a href="#how" className="transition hover:text-forest">How it works</a>
          <a href="#features" className="transition hover:text-forest">Why Dennis & Vida</a>
          <a href="#reviews" className="transition hover:text-forest">Reviews</a>
          <a href="/terms" className="transition hover:text-forest">Terms of Service</a>
          <a href="/privacy" className="transition hover:text-forest">Privacy Policy</a>
          <a href="/help" className="transition hover:text-forest">Help</a>
          <a href="/delete-account" className="transition hover:text-forest">Delete account</a>
          <a href="mailto:support@dennisandvida.com" className="transition hover:text-forest">Contact</a>
        </nav>
        <p className="text-xs text-ink/40">
          © {new Date().getFullYear()} Dennis & Vida. Fresh, fast, dependable.
        </p>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/terms") return <Terms />;
  if (path === "/privacy") return <Privacy />;
  if (path === "/help") return <Help />;
  if (path === "/delete-account") return <DeleteAccount />;
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Download />
      </main>
      <Footer />
    </>
  );
}
