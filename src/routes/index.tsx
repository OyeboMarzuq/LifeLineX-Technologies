import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Compass,
  FileSearch,
  Flag,
  HeartPulse,
  Mail,
  Radio,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";

import { SiteNav } from "@/components/site/SiteNav";
import { AuroraBackdrop } from "@/components/site/AuroraBackdrop";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { Ecg } from "@/components/site/Ecg";

import logo from "@/assets/lifelinex-logo.jpg.asset.json";
import heroImg from "@/assets/hero-emergency.jpg";
import familyImg from "@/assets/mission-family.jpg";
import phoneImg from "@/assets/product-phone.jpg";
import textureImg from "@/assets/texture-cross.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LifeLineX Health Technologies Ltd — Emergency care, never delayed" },
      {
        name: "description",
        content:
          "LifeLineX is a Nigerian health-tech company behind Lifeline: a verified medical fundraising platform with reviewed campaigns and direct payouts to patients.",
      },
      { property: "og:title", content: "LifeLineX Health Technologies Ltd" },
      {
        property: "og:description",
        content:
          "Building technology that transforms how Nigerians access emergency medical care. Verified campaigns. Direct payouts. No middleman.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const socials = [
  { label: "X / Twitter", handle: "@LifeLineMedTech", href: "https://x.com/LifeLineMedTech" },
  {
    label: "Substack",
    handle: "@lifeline01",
    href: "https://substack.com/@lifeline01?utm_source=share&utm_medium=android&r=8rambx",
  },
  {
    label: "Medium",
    handle: "@med.lifeline.supports",
    href: "https://medium.com/@med.lifeline.supports",
  },
  {
    label: "Email",
    handle: "med.lifeline.supports@gmail.com",
    href: "mailto:med.lifeline.supports@gmail.com",
  },
];

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Nigerian emergency responders loading a patient into an ambulance at dusk"
          width={1920}
          height={1088}
          className="animate-drift size-full object-cover"
        />
        <div className="absolute inset-0 bg-background/72" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </motion.div>
      <AuroraBackdrop />

      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-24"
      >
        <Reveal>
          <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-wide text-muted-foreground uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Ogun State, Nigeria · Founded 2026
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 max-w-4xl text-5xl leading-[0.95] font-bold sm:text-7xl lg:text-8xl">
            Building Technology
            <br />
            that transforms
            <br />
            <span className="text-gradient">healthcare access.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            LifeLineX Health Technologies Ltd builds the infrastructure that gets money to a
            hospital bed in hours — not after a week of WhatsApp appeals.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#lifeline"
              className="glow-ring group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:scale-[1.04]"
            >
              Meet Lifeline
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-surface-2"
            >
              Talk to the team
            </a>
          </div>
        </Reveal>

        <div className="pointer-events-none mt-20 text-accent/70">
          <Ecg className="h-16 w-full" />
        </div>
      </motion.div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: 100, suffix: "%", label: "Campaigns human-reviewed before going live" },
    { value: 0, suffix: "", label: "Middlemen between donor and patient" },
    { value: 24, suffix: "h", label: "Target verification turnaround" },
    { value: 1, suffix: "", label: "Flagship product, obsessively built" },
  ];
  return (
    <section className="relative border-y border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 py-14 lg:grid-cols-4">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="px-4 py-4">
            <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="relative overflow-hidden py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <motion.img
              src={familyImg}
              alt="A Nigerian family together in a hospital corridor"
              width={1200}
              height={1408}
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="glass-panel absolute -right-4 -bottom-6 max-w-[15rem] rounded-2xl p-5 sm:-right-8">
              <HeartPulse className="size-5 text-accent" />
              <p className="mt-3 text-sm leading-relaxed">
                “The money arrived before the surgery window closed.” — the outcome we design for.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs tracking-[0.25em] text-accent uppercase">Who we are</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
              A Nigerian health-tech company solving a very Nigerian emergency.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lg text-muted-foreground">
              LifeLineX Health Technologies Ltd builds technology that transforms how people access
              emergency medical care. When a family is told to deposit before treatment begins, the
              gap between need and money is measured in hours — and lives are lost inside it.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 text-lg text-muted-foreground">
              We close that gap with structure: verification, transparency and accountability built
              into every naira that moves through our platform.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                t: "Trust by default",
                d: "Documents, hospitals and identities verified before a campaign is visible.",
              },
              {
                icon: Banknote,
                t: "Money moves straight",
                d: "Automatic splits to the patient's verified bank account.",
              },
              {
                icon: Timer,
                t: "Built for urgency",
                d: "Every workflow measured against the clock a patient is racing.",
              },
              {
                icon: Sparkles,
                t: "Dignity first",
                d: "No begging posts. A clear, respectful case for support.",
              },
            ].map((v, i) => (
              <Reveal key={v.t} delay={0.22 + i * 0.06}>
                <div className="glass-panel h-full rounded-2xl p-5 transition-transform hover:-translate-y-1">
                  <v.icon className="size-5 text-primary" />
                  <h3 className="mt-4 text-base font-semibold">{v.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Lifeline() {
  return (
    <section id="lifeline" className="relative overflow-hidden py-28">
      <img
        src={textureImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1600}
        height={1600}
        className="animate-drift pointer-events-none absolute inset-0 size-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-accent uppercase">Flagship product</p>
        </Reveal>
        <div className="mt-5 grid items-end gap-8 lg:grid-cols-2">
          <Reveal delay={0.06}>
            <h2 className="text-4xl font-bold sm:text-6xl">
              Lifeline — verified medical fundraising.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lg text-muted-foreground">
              Lifeline replaces the chaos of WhatsApp appeals and unstructured crowdfunding with a
              structured, transparent and accountable system. Every campaign is reviewed by our team
              before going live. Every donation is split automatically — straight to the patient's
              verified bank account. No middleman. No delays.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="grid gap-8 sm:grid-cols-2">
                {[
                  {
                    icon: FileSearch,
                    t: "Reviewed, not rubber-stamped",
                    d: "Medical documents, hospital confirmation and identity checks by a human team.",
                  },
                  {
                    icon: BadgeCheck,
                    t: "Verified badge that means it",
                    d: "A campaign only goes live once the case and the bank account are confirmed.",
                  },
                  {
                    icon: Banknote,
                    t: "Automatic donation splits",
                    d: "Funds route directly to the patient's account — the platform never holds them hostage.",
                  },
                  {
                    icon: Radio,
                    t: "Live accountability",
                    d: "Donors follow the raise, the payout and the outcome in one place.",
                  },
                ].map((f) => (
                  <div key={f.t}>
                    <f.icon className="size-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold">{f.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 text-primary/60">
                <Ecg className="h-12 w-full" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl">
              <img
                src={phoneImg}
                alt="A young Nigerian woman holding a phone showing the Lifeline app"
                width={1200}
                height={1200}
                loading="lazy"
                className="animate-drift size-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-6 pt-20">
                <p className="font-display text-lg font-semibold">One tap to a verified case.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Built mobile-first for how Nigerians actually give.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CompanyGoals() {
  const goals = [
    {
      icon: Target,
      t: "Cut the gap between need and money",
      d: "Compress the time from diagnosis to a funded bill to hours — not the week a WhatsApp appeal takes.",
    },
    {
      icon: ShieldCheck,
      t: "Make giving verifiable",
      d: "Ensure every campaign is human-reviewed and every naira lands on a verified patient account.",
    },
    {
      icon: Banknote,
      t: "Move money straight to care",
      d: "Eliminate middlemen so donations pay the hospital bill, not pass through a chain of trust.",
    },
    {
      icon: Radio,
      t: "Build accountability in public",
      d: "Report every payout and outcome so donors can see exactly what their contribution changed.",
    },
    {
      icon: TrendingUp,
      t: "Scale beyond one state",
      d: "Prove the model in Ogun State, then take Lifeline to every hospital and family in Nigeria.",
    },
    {
      icon: Sparkles,
      t: "Restore dignity in emergencies",
      d: "Replace begging posts with a clear, structured, respectful case for support.",
    },
  ];
  return (
    <section id="goals" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-accent uppercase">Company goals</p>
        </Reveal>
        <div className="mt-5 grid items-end gap-8 lg:grid-cols-2">
          <Reveal delay={0.06}>
            <h2 className="text-4xl font-bold sm:text-5xl">
              What LifeLineX is <span className="text-gradient">built to achieve</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lg text-muted-foreground">
              Our goals are measured in minutes and hours saved, not vanity metrics. Every decision
              is weighed against one question: does it get a patient closer to care, faster?
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((g, i) => (
            <Reveal key={g.t} delay={i * 0.06}>
              <div className="glass-panel group relative h-full overflow-hidden rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <div className="absolute -top-10 -right-10 size-28 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <g.icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{g.t}</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{g.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanyJourney() {
  const milestones = [
    {
      icon: Flag,
      t: "The founding bet",
      period: "2026",
      d: "LifeLineX Health Technologies Ltd is founded in Ogun State on a simple conviction: no family should lose a loved one because the deposit couldn't be raised in time.",
    },
    {
      icon: Rocket,
      t: "Lifeline takes shape",
      period: "Early days",
      d: "The flagship product is built from the ground up — verification, automatic splits and live accountability designed around the clock a patient is racing.",
    },
    {
      icon: Compass,
      t: "First campaigns reviewed",
      period: "Now",
      d: "The first cases are human-reviewed and launched, proving the model end to end: document, verify, publish, pay the hospital directly.",
    },
    {
      icon: TrendingUp,
      t: "Scale across Nigeria",
      period: "Next",
      d: "Bring Lifeline to more hospitals, more states and more families — and keep every naira as transparent as the day the platform shipped.",
    },
  ];
  return (
    <section id="journey" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-accent uppercase">Company journey</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-5 max-w-2xl text-4xl font-bold sm:text-5xl">
            From a conviction to a system that saves hours.
          </h2>
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-14">
          <motion.div
            className="absolute top-0 left-0 w-px origin-top bg-gradient-to-b from-primary via-accent to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            style={{ height: "100%" }}
          />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute top-2 -left-8 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-surface-2 ring-1 ring-border sm:-left-14">
                    <m.icon className="size-3.5 text-accent" />
                  </span>
                  <span className="font-display text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    {m.period}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold">{m.t}</h3>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "A case is submitted",
      d: "A patient, family member or hospital raises a request with medical documentation.",
    },
    {
      n: "02",
      t: "Our team verifies",
      d: "We confirm the diagnosis, the treating facility, the cost estimate and the beneficiary's bank details.",
    },
    {
      n: "03",
      t: "The campaign goes live",
      d: "A structured page with a clear target, timeline and verification trail — nothing vague.",
    },
    {
      n: "04",
      t: "Donations split automatically",
      d: "Every contribution routes straight to the verified account. No middleman, no delay, no discretion.",
    },
    {
      n: "05",
      t: "The outcome is reported",
      d: "Donors see where the money landed and what it changed. Accountability closes the loop.",
    },
  ];
  return (
    <section id="how" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-accent uppercase">How it works</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            Five steps between a diagnosis and a paid bill.
          </h2>
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-14">
          <motion.div
            className="absolute top-0 left-0 w-px origin-top bg-gradient-to-b from-primary via-accent to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            style={{ height: "100%" }}
          />
          <div className="space-y-12">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute top-2 -left-8 size-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_color-mix(in_oklab,var(--accent)_18%,transparent)] sm:-left-14" />
                  <div className="font-display text-sm text-muted-foreground">{s.n}</div>
                  <h3 className="mt-1 text-2xl font-semibold">{s.t}</h3>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const cards = [
    {
      img: heroImg,
      tag: "Field",
      t: "Night shift in Ogun State",
      d: "Where the deposit-before-treatment rule costs the most.",
    },
    {
      img: familyImg,
      tag: "People",
      t: "The families behind the numbers",
      d: "Every campaign is somebody's worst week.",
    },
    {
      img: phoneImg,
      tag: "Product",
      t: "Designing for one shaky hand",
      d: "Mobile-first, low-bandwidth, zero confusion.",
    },
    {
      img: textureImg,
      tag: "Build",
      t: "Day 23/100 — building in public",
      d: "We ship, write and share the journey openly.",
    },
  ];
  return (
    <section id="stories" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs tracking-[0.25em] text-accent uppercase">Field notes</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-5 max-w-2xl text-4xl font-bold sm:text-5xl">
            We build in public, and we document everything.
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max gap-6 hover:[animation-play-state:paused]">
          {[...cards, ...cards].map((c, i) => (
            <article
              key={i}
              className="group relative h-80 w-[22rem] shrink-0 overflow-hidden rounded-3xl"
            >
              <img
                src={c.img}
                alt={c.t}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-[11px] tracking-[0.2em] text-accent uppercase">{c.tag}</span>
                <h3 className="mt-2 text-xl font-semibold">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <AuroraBackdrop />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <img
            src={logo.url}
            alt="LifeLineX logo"
            width={80}
            height={80}
            loading="lazy"
            className="mx-auto size-20 rounded-2xl ring-1 ring-border"
          />
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-8 text-4xl font-bold sm:text-6xl">
            Partner with the team building <span className="text-gradient">Lifeline</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Hospitals, NGOs, investors, press and volunteers — if you want emergency care in Nigeria
            to stop depending on a wallet, we should talk.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <a
            href="mailto:med.lifeline.supports@gmail.com"
            className="glow-ring mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            <Mail className="size-4" />
            med.lifeline.supports@gmail.com
          </a>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s, i) => (
            <Reveal key={s.label} delay={0.22 + i * 0.06}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-panel group flex h-full flex-col items-start gap-1 rounded-2xl p-5 text-left transition-transform hover:-translate-y-1"
              >
                <span className="flex w-full items-center justify-between text-sm font-semibold">
                  {s.label}
                  <ArrowUpRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="text-xs break-all text-muted-foreground">{s.handle}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} LifeLineX Health Technologies Ltd · Ogun State, Nigeria</p>
        <p>Creators of Lifeline.</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="relative">
      <SiteNav />
      <Hero />
      <Stats />
      <Mission />
      <Lifeline />
      <CompanyGoals />
      <CompanyJourney />
      <HowItWorks />
      <Stories />
      <Contact />
      <Footer />
    </main>
  );
}
