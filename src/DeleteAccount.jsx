import { useEffect } from "react";
import { ArrowLeft, Mail, Smartphone, Bike, ListChecks, Trash2, Archive, Clock } from "lucide-react";

// Public account-deletion page (Google Play "Account deletion" requirement: a web link where people can ask
// for their account and data to be deleted without the app; read 10 Nov 2026,
// support.google.com/googleplay/android-developer/answer/13327111). Same address as the Terms, Privacy and
// Help pages. What is removed and kept follows mgr_close_customer_account (migration 20261103150000, owner
// decision "close and anonymise", 3 Nov 2026) and rider_request_account_deletion (20261027120000).
const PRIVACY_EMAIL = "admin@dennisandvida.com";

const mailto =
  `mailto:${PRIVACY_EMAIL}` +
  `?subject=${encodeURIComponent("Account deletion request")}` +
  `&body=${encodeURIComponent(
    "Please delete my Dennis & Vida account.\n\n" +
      "App (Dennis & Vida or Dennis & Vida Rider): \n" +
      "Phone number on the account: \n\n" +
      "I am sending this from the email address I registered with.",
  )}`;

function Section({ icon: Icon, h, children }) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-forest">
        <Icon className="size-5 shrink-0" aria-hidden="true" /> {h}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-forest">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function DeleteAccount() {
  useEffect(() => {
    document.title = "Delete your account — Dennis & Vida";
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
        <h1 className="font-display text-4xl font-semibold tracking-tight text-forest md:text-5xl">
          Delete your Dennis & Vida account
        </h1>
        <p className="mt-6 leading-relaxed text-ink/70">
          This page is for the <strong className="text-forest">Dennis & Vida</strong> and{" "}
          <strong className="text-forest">Dennis & Vida Rider</strong> apps, published by Dennis & Vida, Accra, Ghana. You can ask us
          to delete your account and personal data here, without the app.
        </p>

        <div className="mt-8 rounded-2xl border border-forest/15 bg-white p-6">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-forest">
            <Mail className="size-5 shrink-0" aria-hidden="true" /> Ask us by email
          </h2>
          <p className="mt-3 leading-relaxed text-ink/70">
            Email <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold text-forest underline break-all">{PRIVACY_EMAIL}</a> with the subject
            "Account deletion request". Send it from the email address you registered with, and tell us which app you
            use and the phone number on the account, so we can find it and confirm it's yours.
          </p>
          <a
            href={mailto}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-forest-soft"
          >
            <Mail className="size-4" aria-hidden="true" /> Email a deletion request
          </a>
        </div>

        <Section icon={Smartphone} h="Or in the Dennis & Vida app">
          <p>Profile → Delete account → type DELETE to confirm. You're signed out straight away.</p>
        </Section>

        <Section icon={Bike} h="Or in the Dennis & Vida Rider app">
          <p>Settings → Delete account → type DELETE to confirm. You're signed out straight away.</p>
        </Section>

        <Section icon={ListChecks} h="Before we can close it">
          <List
            items={[
              "Any open order must be delivered or cancelled first.",
              "If your Dennis & Vida wallet has money in it, we pay it to a mobile money account in your name before closing. We'll ask you which number.",
              "Riders: finish any delivery you're on. Payouts you've earned are settled first.",
            ]}
          />
        </Section>

        <Section icon={Trash2} h="What we delete">
          <p>Your sign-in stops working, and we remove:</p>
          <List
            items={[
              "your name, phone number and profile photo;",
              "your saved addresses, and the street address and map pin on your past orders;",
              "saved cards, device tokens, favourites and notification settings;",
              "your Ghana Card number, if you gave one;",
              "for riders: your rider profile and the personal data in it.",
            ]}
          />
        </Section>

        <Section icon={Archive} h="What we keep, and for how long">
          <p>
            The law requires us to keep records of payments. We keep these, with your name and contact details
            removed, for 6 years (Revenue Administration Act, 2016, Act 915), then delete them:
          </p>
          <List
            items={[
              "orders and receipts;",
              "wallet history and refunds;",
              "your acceptance of our Terms;",
              "for riders: payout records.",
            ]}
          />
          <p>
            You can also ask us to delete or correct particular data without closing your account. See section 9 of
            our{" "}
            <a href="/privacy" className="font-semibold text-forest underline">Privacy Policy</a>.
          </p>
        </Section>

        <Section icon={Clock} h="How long it takes">
          <p>
            We complete requests within 30 days and email you when it's done. If something must happen first (an open
            order or a wallet payout), we tell you what and keep you updated.
          </p>
        </Section>

        <div className="mt-14 rounded-2xl border border-forest/10 bg-white p-6">
          <p className="text-sm leading-relaxed text-ink/60">
            Questions? Email{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold text-forest underline">{PRIVACY_EMAIL}</a>. You
            also have the right to complain to the Data Protection Commission of Ghana.
          </p>
        </div>
      </main>
    </div>
  );
}
