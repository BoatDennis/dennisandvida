import { useEffect } from "react";
import { ArrowLeft, MessageCircle, Mail, Siren, Bike, Store } from "lucide-react";

// Public help page (help/support audit P1-9): one place that says how to reach
// Dennis & Vida support from each app, and what to do when you can't sign in — the
// in-app chat needs a signed-in account. The address matches the Terms and
// Privacy pages and app_config.support_email.
const SUPPORT_EMAIL = "support@dennisandvida.com";

const blocks = [
  {
    icon: MessageCircle,
    h: "Customers",
    p: [
      "Open the Dennis & Vida app → Profile → Help & support. The assistant can check your orders, refunds and wallet straight away; say \"talk to a human\" and a person from our team will reply in the same chat.",
      "Problem with a specific order? Open the order and tap the help button, so we see which order you mean. You can attach a photo of damaged or wrong items.",
      "You don't have to keep the chat open: when you come back, our team's replies are waiting there (on Android you also get a notification).",
    ],
  },
  {
    icon: Bike,
    h: "Riders",
    p: [
      "In the Dennis & Vida Rider app: Settings → Help & support. During a trip, the delivery screen has a button to call dispatch.",
    ],
  },
  {
    icon: Store,
    h: "Partner stores",
    p: ["On the Store Ops tablet, open the Help tab to message HQ."],
  },
  {
    icon: Mail,
    h: "Can't sign in?",
    p: [
      `Email ${SUPPORT_EMAIL} from the address you registered with, and tell us which app you use. We'll help you get back in.`,
    ],
  },
  {
    icon: Siren,
    h: "Emergencies",
    p: [
      "If anyone is hurt or in danger, call 112 first — Ghana's emergency number for police, fire and ambulance. Then let us know in the app.",
    ],
  },
];

export default function Help() {
  useEffect(() => {
    document.title = "Help — Dennis & Vida";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-forest/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-2">
            <img src="/dv-lockup-horizontal-forest.svg" alt="Dennis &amp; Vida" className="h-7 w-auto" />
          </a>
          <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition hover:text-forest-soft">
            <ArrowLeft className="size-4" /> Back to home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-forest md:text-5xl">Help & support</h1>
        <p className="mt-6 leading-relaxed text-ink/70">
          The fastest way to get help is inside the app you're using — our assistant answers straight
          away, and a person from our team takes over whenever you need one.
        </p>

        {blocks.map(({ icon: Icon, h, p }) => (
          <section key={h} className="mt-10">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-forest">
              <Icon className="size-5" aria-hidden="true" /> {h}
            </h2>
            {p.map((para, i) => (
              <p key={i} className="mt-3 leading-relaxed text-ink/70">{para}</p>
            ))}
          </section>
        ))}

        <div className="mt-14 rounded-2xl border border-forest/10 bg-white p-6">
          <p className="text-sm leading-relaxed text-ink/60">
            Email: <a className="font-semibold text-forest underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
        </div>
      </main>
    </div>
  );
}
