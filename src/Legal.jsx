import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

// Inline links used inside the legal text, so emails and pages are clickable everywhere they appear.
const SUPPORT = "admin@dennisandvida.com";
const Email = () => (
  <a href={`mailto:${SUPPORT}`} className="font-semibold text-forest underline">{SUPPORT}</a>
);
const DeletePage = () => (
  <a href="/delete-account" className="font-semibold text-forest underline">dennisandvida.com/delete-account</a>
);

function LegalPage({ title, updated, intro, sections }) {
  useEffect(() => {
    document.title = `${title} — Dennis & Vida`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-forest/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-2">
            <img src="/dv-lockup-horizontal-forest.svg" alt="Dennis &amp; Vida" className="h-7 w-auto" />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition hover:text-forest-soft"
          >
            <ArrowLeft className="size-4" /> Back to home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-forest md:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink/50">Last updated: {updated}</p>
        <p className="mt-6 leading-relaxed text-ink/70">{intro}</p>

        {sections.map((s, i) => (
          <section key={i} className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-forest">{s.h}</h2>
            {(s.p || []).map((para, j) => (
              <p key={j} className="mt-3 leading-relaxed text-ink/70">
                {para}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink/70 marker:text-forest">
                {s.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
            {(s.after || []).map((para, j) => (
              <p key={j} className="mt-3 leading-relaxed text-ink/70">
                {para}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-14 rounded-2xl border border-forest/10 bg-white p-6">
          <p className="text-sm leading-relaxed text-ink/60">
            Questions about this document? Contact us at{" "}
            <a href="mailto:admin@dennisandvida.com" className="font-semibold text-forest underline">
              admin@dennisandvida.com
            </a>{" "}
            or through the Help &amp; Support section of the Dennis & Vida app.
          </p>
        </div>
      </main>

      <footer className="border-t border-forest/10 py-8">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 text-xs text-ink/45">
          <span>© {new Date().getFullYear()} Dennis & Vida. Fresh, fast, dependable.</span>
          <span className="flex gap-5">
            <a href="/terms" className="transition hover:text-forest">Terms of Service</a>
            <a href="/privacy" className="transition hover:text-forest">Privacy Policy</a>
            <a href="/delete-account" className="transition hover:text-forest">Delete account</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="10 December 2026"
      intro="These Terms of Service ('Terms') govern your access to and use of the Dennis & Vida mobile applications, websites and delivery services (together, the 'Service'), operated by Dennis & Vida ('Dennis & Vida', 'we', 'us'). By creating an account or placing an order you agree to these Terms. If you do not agree, please do not use the Service."
      sections={[
        {
          h: "1. The Service",
          p: [
            "Dennis & Vida is an on-demand grocery marketplace. We enable you to order groceries and household items from partner stores, have them picked and packed by trained shoppers, and delivered to an address you choose by independent delivery riders. Product listings, prices and availability are provided per store and may change without notice.",
          ],
        },
        {
          h: "2. Eligibility and your account",
          p: [
            "You must be at least 18 years old and capable of entering a binding contract to use the Service. You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. Provide accurate registration and delivery information and keep it up to date. Notify us immediately if you suspect unauthorised use of your account.",
          ],
        },
        {
          h: "3. Orders and availability",
          p: [
            "An order is an offer to purchase which we accept when we confirm it in the app. All products are subject to availability at the fulfilling store. We do not substitute items: what you order is what you get. If an item you ordered is unavailable, we tell you in the app and refund it in full to your Dennis & Vida wallet, or you are not charged for it.",
          ],
        },
        {
          h: "4. Prices, fees and payment",
          p: [
            "Prices are displayed in Ghana cedis (GHS) and include applicable taxes unless stated otherwise. Delivery and service fees, where applicable, are shown clearly before you confirm your order. Payment is collected electronically through our authorised payment processors using mobile money or payment cards, or from your Dennis & Vida wallet balance (section 7); Dennis & Vida does not accept cash on delivery. By submitting an order you authorise us and our payment processors to charge your selected payment method for the total shown at checkout, adjusted for any refunded items.",
          ],
        },
        {
          h: "5. Delivery",
          p: [
            "Estimated delivery times are genuine estimates, not guarantees, and may be affected by weather, traffic, product availability and demand. Deliveries are made only within our published service areas. You (or an adult you authorise) must be available to receive the order at the delivery address. Very heavy or bulky orders are delivered by car and may carry a large-order fee, always shown before you confirm.",
            "Your order may show a 4-digit delivery code in the app; give it to your rider only when you have your order. If you are not available, your rider will try to reach you, including by phone, and wait a reasonable time before marking the delivery as failed. You can then choose a new delivery or cancel.",
            "If the delivery failed for a reason within our control, you receive a full refund or a free new delivery. If you could not be reached, refused the order, did not give access or gave inaccurate address details, a failed-delivery fee shown in the app may be deducted from the refund. Chilled and frozen items are never sent a second time — they are refunded instead — and you may refuse at the door, for a refund, any chilled or frozen item that does not arrive cold.",
          ],
        },
        {
          h: "6. Freshness guarantee, refunds and cancellations",
          p: [
            "If an item arrives damaged, spoiled, incorrect or missing, report it through the app within 24 hours of delivery and we will refund that item to your Dennis & Vida wallet. You may cancel an order free of charge before picking begins; once picking or delivery is underway, cancellation may be unavailable or subject to a fee reflecting costs already incurred. Refunds — including for cancelled or failed orders, declined or unavailable items, and freshness-guarantee claims — are credited to your wallet by default, usually instantly. If you prefer, you can ask through Help & Support for a refund to the card or mobile money account you paid with instead; see section 7. Nothing in these Terms affects your rights under Ghanaian law.",
          ],
        },
        {
          h: "7. Your Dennis & Vida wallet",
          p: [
            "Your account includes a Dennis & Vida wallet that holds a balance in Ghana cedis. The balance comes from refunds and from top-ups you make with mobile money or a card. You can use it to pay for all or part of an order in the app.",
            "Refunds go to your wallet by default. When we refund an order or an item, the amount is credited to your wallet, usually immediately, and each refund appears in your wallet history. If you would rather have the money back on the card or mobile money account you paid with, ask through Help & Support within 30 days of the refund; we will move the unspent refund amount to that account, normally within 7 working days (your card issuer or network may take longer to show it).",
            "Wallet balances do not expire. If you close your account, or we close it other than for fraud, we pay any remaining balance to a mobile money account in your name. Apart from that and refunds back to how you paid, the wallet is for purchases in the app only. Your balance cannot be withdrawn as cash, transferred to another person or account, or exchanged for cash, except where applicable law requires otherwise. It does not earn interest and is not a bank account or deposit.",
            <>
              Closing your account: if you close your account and money remains in your wallet, we pay that balance to
              a mobile money account in your name before the account is closed. See <DeletePage />.
            </>,
            "Promotional credits (section 8) are separate from your wallet balance and follow their own conditions. We may correct or reverse wallet credits issued in error or obtained through fraud or misuse of the Service.",
          ],
        },
        {
          h: "8. Promotions and credits",
          p: [
            "Promotional offers, vouchers and referral credits are subject to their stated conditions, have no cash value, are non-transferable, and may be withdrawn or modified at any time. We may reverse credit obtained through misuse, including self-referral or the creation of multiple accounts.",
          ],
        },
        {
          h: "9. Acceptable use",
          p: ["When using the Service you agree not to:"],
          list: [
            "use the Service for any unlawful purpose or in breach of these Terms;",
            "harass, threaten or abuse riders, shoppers, store staff or support agents;",
            "place fraudulent orders, initiate false refund claims or misuse payment methods;",
            "interfere with, disrupt or attempt to gain unauthorised access to the Service or its systems; or",
            "copy, scrape, reverse-engineer or resell any part of the Service without our written consent.",
          ],
        },
        {
          h: "10. Intellectual property",
          p: [
            "The Service, including the Dennis & Vida name, logo, apps, designs and content, is owned by or licensed to Dennis & Vida and is protected by intellectual-property laws. We grant you a limited, non-exclusive, non-transferable licence to use the apps for personal, non-commercial purposes. No other rights are granted.",
          ],
        },
        {
          h: "11. Disclaimers and limitation of liability",
          p: [
            "The Service is provided 'as is' and 'as available'. To the fullest extent permitted by law, we disclaim all warranties not expressly set out in these Terms and we are not liable for indirect, incidental, special or consequential losses, or for loss of profits, data or goodwill. Our total aggregate liability arising out of or relating to the Service shall not exceed the amount you paid for the order giving rise to the claim. Nothing in these Terms excludes or limits liability that cannot be excluded under applicable law, including for fraud or for death or personal injury caused by negligence.",
          ],
        },
        {
          h: "12. Indemnity",
          p: [
            "You agree to indemnify and hold Dennis & Vida, its officers, employees and partners harmless from claims, damages and expenses (including reasonable legal fees) arising from your breach of these Terms or misuse of the Service.",
          ],
        },
        {
          h: "13. Suspension and termination",
          p: [
            "You may stop using the Service and close your account at any time. We may suspend or terminate your access, with or without notice, if you breach these Terms, misuse the Service or where required by law. Sections that by their nature should survive termination (including 10–12 and 15) will survive.",
          ],
        },
        {
          h: "14. Changes to the Service or these Terms",
          p: [
            "We may modify the Service or these Terms from time to time. If we make material changes we will give notice in the app or by other reasonable means before they take effect. Your continued use of the Service after changes take effect constitutes acceptance of the updated Terms.",
          ],
        },
        {
          h: "15. Governing law and disputes",
          p: [
            "These Terms are governed by the laws of the Republic of Ghana. We encourage you to contact our support team first — most issues are resolved quickly. Any dispute that cannot be resolved amicably shall be subject to the exclusive jurisdiction of the courts of Ghana.",
          ],
        },
        {
          h: "16. Contact",
          p: [
            <>Dennis &amp; Vida — Accra, Ghana. Email: <Email />, or use Help &amp; Support in the app.</>,
          ],
        },
      ]}
    />
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="10 December 2026"
      intro="This Privacy Policy explains how Dennis & Vida ('Dennis & Vida', 'we', 'us') collects, uses, shares and protects your personal data when you use our mobile applications, websites and delivery services (the 'Service'). We process personal data in accordance with the Data Protection Act, 2012 (Act 843) of Ghana and other applicable law. By using the Service you acknowledge the practices described in this Policy."
      sections={[
        {
          h: "1. Information we collect",
          p: ["We collect the following categories of information:"],
          list: [
            "Account information — your name, phone number, email address and password when you register.",
            "Identity and age information — your Ghana Card number if you choose to give it, and your date of birth if you order age-restricted products such as alcohol. We use your date of birth only to check that you are old enough.",
            "Order information — items purchased, order value, delivery addresses, delivery notes for your rider and order history.",
            "Location information — delivery addresses you save, and, with your permission, your device's precise location to confirm delivery coverage, improve address accuracy and enable live order tracking.",
            "Payment information — mobile money number or card details, collected and processed by our licensed payment processors. Dennis & Vida does not store full card numbers or mobile-money PINs on its own systems.",
            "Wallet information — your Dennis & Vida wallet balance and its history of top-ups, refunds and wallet payments.",
            "Communications — messages you exchange with riders and our support team (including our automated support assistant), and feedback or ratings you submit.",
            "Device and usage information — device type, operating system, app version, identifiers, log data and interactions with the app, used for security, debugging and service improvement.",
          ],
        },
        {
          h: "2. How we use your information",
          p: ["We use personal data to:"],
          list: [
            "create and manage your account and authenticate you;",
            "process orders and payments, arrange picking and delivery, and provide live tracking and delivery updates;",
            "provide customer support and resolve complaints, refunds and disputes;",
            "send service communications such as order confirmations, receipts and delivery notifications;",
            "send marketing communications where permitted — you can opt out at any time;",
            "prevent, detect and investigate fraud, abuse and security incidents; and",
            "analyse usage to improve products, delivery coverage and performance, and comply with legal obligations.",
          ],
          after: [
            "We process your data where necessary to perform our contract with you, where we have a legitimate interest (such as security and service improvement), with your consent (such as precise location and marketing), or to comply with a legal obligation.",
          ],
        },
        {
          h: "3. Location data",
          p: [
            "Precise device location is collected only with your permission and is used to check that you are within a delivery area, to help riders find your address, and to show rider progress on the live map during an active order. You can withdraw location permission in your device settings; the Service will still work using manually entered addresses.",
          ],
        },
        {
          h: "4. How we share information",
          p: ["We share personal data only as needed to run the Service:"],
          list: [
            "Riders — your name, your phone number (so the rider can call you about the delivery), your delivery address and map pin, your order contents and your delivery instructions. A rider can see your order only while delivering it.",
            "Partner stores and shoppers — order contents needed to pick and pack your items.",
            "Payment processors — to process payments, refunds and payouts securely.",
            "Service providers — hosting, analytics, messaging and customer-support platforms that process data on our behalf under contractual safeguards.",
            "Legal and safety — where required by law, court order or a competent authority, or to protect the rights, property or safety of Dennis & Vida, our users or the public.",
          ],
          after: ["We do not sell your personal data."],
        },
        {
          h: "5. If you deliver with Dennis & Vida Rider",
          p: ["If you sign up as a rider, we also collect and use:"],
          list: [
            "Identity verification — your Ghana Card number, photos of the front and back of your Ghana Card and a selfie, to confirm who you are before you can deliver.",
            "Vehicle information — your vehicle type and the vehicle details and documents you give us.",
            "Payout information — your mobile money number and network, to pay your earnings.",
            "Location — your device's location while you are online or on a delivery, to offer you nearby orders, guide you to the store and the customer, and show customers their delivery's progress.",
            "Delivery records — the deliveries you accept, decline and complete, your earnings and payouts, and your reliability record.",
          ],
          after: [
            "During a delivery, the customer sees your name, your phone number and your live location, and the partner store sees your name when you collect the order. Other sections of this Policy, including your rights in Section 9, apply to riders too.",
          ],
        },
        {
          h: "6. Where your data is stored",
          p: [
            "Our database and app servers are run by our hosting provider in the European Union (Stockholm, Sweden), and our website is delivered through a global content network. This means your personal data is stored and processed outside Ghana. Our providers protect it with encryption and access controls under written agreements, and we remain responsible for your data under the Data Protection Act, 2012 (Act 843).",
          ],
        },
        {
          h: "7. Data retention",
          p: [
            "We keep your personal data while your account is open and as needed to provide the Service, resolve disputes and enforce agreements.",
            <>
              When you close your account, we delete or anonymise your personal data within 30 days, except records the
              law requires us to keep. Payment records — orders, receipts, wallet history and refunds, and riders'
              payout records — are kept with your name and contact details removed for 6 years under the Revenue
              Administration Act, 2016 (Act 915), and then deleted. See <DeletePage /> for exactly what we delete and
              keep.
            </>,
          ],
        },
        {
          h: "8. Security",
          p: [
            "We use technical and organisational measures appropriate to the risk, including encryption in transit, access controls, audit logging and row-level security on our databases. No system is completely secure, so we cannot guarantee absolute security; please protect your account credentials and notify us promptly of any suspected breach of your account.",
          ],
        },
        {
          h: "9. Your rights",
          p: [
            "Subject to the Data Protection Act, 2012 (Act 843) and other applicable law, you have the right to:",
          ],
          list: [
            "access the personal data we hold about you and request a copy;",
            "request correction of inaccurate or incomplete data;",
            "request deletion of your data or your account;",
            "object to or request restriction of certain processing, including direct marketing; and",
            "withdraw consent at any time where processing is based on consent.",
          ],
          after: [
            <>
              To exercise any of these rights, contact us at <Email /> or through Help &amp; Support in the app. You
              also have the right to lodge a complaint with the Data Protection Commission of Ghana.
            </>,
            <>
              To delete your account, including without the app, see <DeletePage />. It explains what we delete, what
              the law requires us to keep and for how long.
            </>,
          ],
        },
        {
          h: "10. Cookies and analytics",
          p: [
            "Our website uses only essential cookies and privacy-respecting analytics to understand aggregate usage. Our apps use device identifiers and analytics tools for crash reporting and performance monitoring. We do not use third-party advertising trackers.",
          ],
        },
        {
          h: "11. Children",
          p: [
            "The Service is not directed at children under 18, and we do not knowingly collect personal data from them. If you believe a child has provided us personal data, contact us and we will delete it.",
          ],
        },
        {
          h: "12. Changes to this Policy",
          p: [
            "We may update this Policy from time to time. If we make material changes we will notify you in the app or by other reasonable means before they take effect. The 'Last updated' date above shows when this Policy was last revised.",
          ],
        },
        {
          h: "13. Contact",
          p: [
            <>Dennis &amp; Vida — Accra, Ghana. Email: <Email />, or use Help &amp; Support in the app.</>,
          ],
        },
      ]}
    />
  );
}
