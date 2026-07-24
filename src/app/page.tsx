import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PourProtect \u2014 Never lose a pour to a missed call",
  description: "AI phone agent for concreters. Answers every call during pours, captures quote details, chases deposits automatically.",
};

const features = [
  {
    title: "Call Capture",
    desc: "AI answers every call immediately even mid-pour. Qualifies the job: driveway, slab, paths, pool surrounds? Size, access, finish preference. Sends you a ready-to-quote summary.",
    tag: "Phone Agent",
  },
  {
    title: "Quote Intake",
    desc: "After the call, SMS sends a photo upload link. Customer sends measurements and site photos. AI drafts a quote for your approval in minutes, not days.",
    tag: "Automation",
  },
  {
    title: "Deposit Chase",
    desc: "Quote accepted? AI sends a deposit request with a payment link. Follows up day 3 and day 5 if unpaid. No awkward conversations. Deposits come in faster.",
    tag: "Revenue",
  },
  {
    title: "Weather Broadcast",
    desc: 'Rain forecast? One tap notifies all affected clients. "Your pour needs rescheduling due to forecast rain. We will be in touch with a new date." No more phone tree.',
    tag: "Dispatch",
  },
  {
    title: "Progress Updates",
    desc: "Automated SMS at every stage: prep done, pour booked, curing, ready to walk on. Customers stop calling to ask how it is going and start trusting your process.",
    tag: "Commms",
  },
  {
    title: "Review Harvest",
    desc: "When the job is done, AI asks for a Google review. No remembering. No awkward asks. Every finished job generates a review request automatically.",
    tag: "Growth",
  },
];

const steps = [
  { step: "01", title: "Call comes in", desc: "While you are pouring, AI answers. Asks the right trade-specific questions." },
  { step: "02", title: "Quote drafted", desc: "AI sends photo upload link, drafts quote-ready summary for your approval." },
  { step: "03", title: "Deposit collected", desc: "Quote accepted? AI sends payment link. Follows up automatically." },
  { step: "04", title: "Job delivered", desc: "Progress updates, weather alerts, review requests all automated." },
];

const plans = [
  {
    name: "Lite",
    price: "200",
    desc: "For solo operators",
    popular: false,
    features: ["AI phone agent (200 min)", "SMS quote intake", "Deposit auto-chase", "Basic call summaries"],
  },
  {
    name: "Pro",
    price: "400",
    desc: "For growing crews",
    popular: true,
    features: ["500 min talk time", "Weather broadcast", "Progress updates", "Quote draft + approval", "Review requests"],
  },
  {
    name: "Max",
    price: "600",
    desc: "For multi-crew teams",
    popular: false,
    features: ["Unlimited minutes", "Multi-crew dispatch", "Job management sync", "Priority support", "Custom call flows"],
  },
];

function StatCard({ number, label, desc }: { number: string; label: string; desc: string }) {
  return (
    <div
      className="p-6 rounded-lg"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      <div className="text-3xl mb-2" style={{ fontWeight: 510, letterSpacing: "-0.03em", color: "#f7f8f8" }}>
        {number}
      </div>
      <div className="text-xs uppercase mb-1" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 510, letterSpacing: "0.06em" }}>
        {label}
      </div>
      <div className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
        {desc}
      </div>
    </div>
  );
}

function FeatureCard({ feature }: { feature: (typeof features)[0] }) {
  return (
    <div
      className="p-6 rounded-lg"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
        transition: "background 100ms ease",
      }}
    >
      <div
        className="inline-block px-2.5 py-1 rounded-full text-xs mb-4"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.6)",
          fontWeight: 510,
        }}
      >
        {feature.tag}
      </div>
      <h3 className="text-lg mb-2" style={{ fontWeight: 510, color: "#f7f8f8" }}>
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
        {feature.desc}
      </p>
    </div>
  );
}

function PlanCard({ plan, index }: { plan: (typeof plans)[0]; index: number }) {
  const isPopular = plan.popular;
  return (
    <div
      className="p-8 rounded-lg"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: isPopular ? "1px solid rgba(94,106,210,0.3)" : "1px solid rgba(255,255,255,0.05)",
        boxShadow: isPopular ? "inset 0 1px 0 rgba(94,106,210,0.1)" : "inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      <div className="text-xs uppercase mb-2" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 510, letterSpacing: "0.06em" }}>
        {plan.name}
      </div>
      <div className="mb-6">
        <span className="text-4xl" style={{ fontWeight: 510, letterSpacing: "-0.03em", color: "#f7f8f8" }}>
          ${plan.price}
        </span>
        <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          /mo
        </span>
      </div>
      <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
        {plan.desc}
      </p>
      <ul className="space-y-3 mb-8">
        {plan.features.map((f, j) => (
          <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
            <span style={{ color: "#22c55e" }}>&#10003;</span>
            {f}
          </li>
        ))}
      </ul>
      <a
        href="#cta"
        className="block text-center py-3 rounded-md text-sm"
        style={{
          background: isPopular ? "#5e6ad2" : "rgba(255,255,255,0.04)",
          border: isPopular ? "none" : "1px solid rgba(255,255,255,0.08)",
          color: isPopular ? "#ffffff" : "rgba(255,255,255,0.7)",
          fontWeight: 510,
          transition: "background 100ms ease",
        }}
      >
        {isPopular ? "Start 14-day trial" : "Get started"}
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#08090a" }}>
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center text-white text-xs font-bold">P</div>
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 510, letterSpacing: "-0.01em" }}>
            PourProtect
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 510 }}>
            Features
          </a>
          <a href="#pricing" className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 510 }}>
            Pricing
          </a>
          <a
            href="#cta"
            className="text-sm px-4 py-2 rounded-md text-white"
            style={{
              background: "#5e6ad2",
              fontWeight: 510,
              transition: "background 100ms ease",
            }}
          >
            Book a demo
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          <h1
            className="text-5xl md:text-6xl leading-tight mb-6"
            style={{ fontWeight: 510, letterSpacing: "-0.03em", color: "#f7f8f8" }}
          >
            Never lose a pour to a missed call again
          </h1>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "580px" }}>
            When concrete is setting, you cannot answer the phone. PourProtect captures every enquiry, qualifies the job, and chases deposits so your crew stays on the tools and your pipeline stays full.
          </p>
          <div className="flex gap-4">
            <a
              href="#cta"
              className="px-6 py-3 rounded-md text-white text-sm"
              style={{
                background: "#5e6ad2",
                fontWeight: 510,
                transition: "background 100ms ease",
              }}
            >
              Book a demo
            </a>
            <a
              href="#features"
              className="px-6 py-3 rounded-md text-sm"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.7)",
                fontWeight: 510,
                transition: "background 100ms ease",
              }}
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-20">
          <StatCard number="47%" label="More quotes sent same day" desc="AI captures job details on the first call" />
          <StatCard number="12hrs" label="Saved per week" desc="No more back-and-forth phone tag during pours" />
          <StatCard number="3.2x" label="Deposit collection rate" desc="Automated SMS chase recovers more deposits" />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl mb-16" style={{ fontWeight: 510, letterSpacing: "-0.02em", color: "#f7f8f8" }}>
          Built for the way concreters actually work
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl mb-16" style={{ fontWeight: 510, letterSpacing: "-0.02em", color: "#f7f8f8" }}>
          How it works
        </h2>
        <div className="grid grid-cols-4 gap-6">
          {steps.map((item, i) => (
            <div key={i}>
              <div className="text-4xl mb-3" style={{ fontWeight: 510, letterSpacing: "-0.03em", color: "#5e6ad2" }}>
                {item.step}
              </div>
              <h3 className="text-base mb-2" style={{ fontWeight: 510, color: "#f7f8f8" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl mb-4" style={{ fontWeight: 510, letterSpacing: "-0.02em", color: "#f7f8f8" }}>
          Simple pricing
        </h2>
        <p className="text-base mb-16" style={{ color: "rgba(255,255,255,0.5)" }}>
          No lock-in contracts. Scale as your crew grows.
        </p>
        <div className="grid grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <PlanCard key={i} plan={plan} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="max-w-3xl mx-auto px-6 py-32 text-center">
        <h2 className="text-4xl mb-4" style={{ fontWeight: 510, letterSpacing: "-0.02em", color: "#f7f8f8" }}>
          Stop losing jobs while you are pouring
        </h2>
        <p className="text-base mb-10" style={{ color: "rgba(255,255,255,0.5)" }}>
          Set up in 48 hours. No hardware. No lock-in contract.
        </p>
        <a
          href="#cta"
          className="inline-block px-8 py-4 rounded-md text-white text-base"
          style={{
            background: "#5e6ad2",
            fontWeight: 510,
            transition: "background 100ms ease",
          }}
        >
          Book a free demo
        </a>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md accent-gradient flex items-center justify-center text-white text-xs font-bold">P</div>
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 510 }}>
              PourProtect by EMVY
            </span>
          </div>
          <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            Designed for Australian concreters
          </div>
        </div>
      </footer>
    </div>
  );
}
