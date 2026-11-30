import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Swords, Gamepad2, BarChart3, BookOpen, Trophy, FileText } from "lucide-react";

// FIX-01 (englishtypingtest.org): /pricing was a 404 — no pricing.tsx route
// existed in src/routes/ and none was registered in routeTree.gen.ts or
// sitemap.xml, despite PRODUCTION.md claiming a "Pricing page".
// Decision by site owner (2026-11-30): everything stays FREE, no paid plan.
// So this page is a single Free plan — no prices invented, no checkout.
// After adding this file, run `bun run build` so TanStack Router regenerates
// routeTree.gen.ts, and add { path: "/pricing", changefreq: "monthly",
// priority: "0.6" } to src/routes/sitemap[.]xml.ts. Also add a Pricing link
// to Header (desktop + mobile drawer) — see FIX-01-HEADER.patch notes.

const FREE_FEATURES = [
  { icon: Zap, title: "Unlimited typing tests", text: "15s, 30s, 60s, 120s and 300s tests, plus Words, Quote, Code, Custom, AI, Numbers and Symbols modes. No daily limit." },
  { icon: BarChart3, title: "Live WPM analytics", text: "Real-time WPM, Net WPM, Raw WPM, accuracy, consistency, per-character heatmap and WPM-over-time charts." },
  { icon: Swords, title: "Multiplayer races", text: "Public and private rooms, quick match and spectator mode — free for every player." },
  { icon: Gamepad2, title: "Arcade typing games", text: "Reaction, CPS, Spacebar, Memory, Keyboard Trainer and more." },
  { icon: BookOpen, title: "Touch typing lessons", text: "Structured lessons for beginners through exam-level practice." },
  { icon: Trophy, title: "Leaderboards and tournaments", text: "Global, country and city leaderboards, achievements, XP, streaks and certificates." },
  { icon: FileText, title: "Templates and exam practice", text: "SSC CGL / CHSL, GCC-TBC, Railway and High Court typing passages — all free to use." },
];

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — 100% Free English Typing Test | EnglishTypingTest.org" },
      {
        name: "description",
        content:
          "EnglishTypingTest.org is 100% free. No subscription, no paywall, no account required — unlimited typing tests, races, games, lessons, analytics and exam templates.",
      },
      { property: "og:title", content: "Pricing — 100% Free English Typing Test" },
      {
        property: "og:description",
        content:
          "One plan: Free, forever. Every typing test, race, game, lesson and template is free with no paywall.",
      },
      { property: "og:url", content: "https://www.englishtypingtest.org/pricing" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Pricing — 100% Free English Typing Test" },
      {
        name: "twitter:description",
        content:
          "One plan: Free, forever. Every typing test, race, game, lesson and template is free with no paywall.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.englishtypingtest.org/pricing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Pricing — 100% Free English Typing Test",
          url: "https://www.englishtypingtest.org/pricing",
          description:
            "EnglishTypingTest.org is 100% free. No subscription, no paywall, no account required.",
          isPartOf: {
            "@type": "WebSite",
            name: "English Typing Test",
            url: "https://www.englishtypingtest.org/",
          },
        }),
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main" className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <Breadcrumbs />
        <div className="mt-6 border-b border-border pb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            No paywall. No subscription.
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl text-foreground">
            Pricing
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            EnglishTypingTest.org is 100% free. Every feature on this site is
            free to use — there is no paid plan, no trial, and no account
            required to take a test.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-xl border border-border bg-surface/40 p-6 text-center shadow-sm">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">One plan</p>
          <p className="mt-2 font-display text-4xl font-bold text-foreground">Free</p>
          <p className="mt-1 text-sm text-muted-foreground">$0 — forever</p>
          <ul className="mt-6 space-y-2 text-left text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Unlimited typing tests with no account required</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Multiplayer races, arcade games and lessons</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Live WPM analytics, leaderboards and certificates</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>All exam templates, including SSC CGL and GCC-TBC</span>
            </li>
          </ul>
          <Button asChild className="mt-6 w-full bg-gradient-primary text-primary-foreground">
            <Link to="/test">Start a free typing test</Link>
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            No card details. No sign-up. Just type.
          </p>
        </div>

        <div className="mt-14 space-y-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground text-center">
            Everything included, free
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {FREE_FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border border-border/70 bg-surface/30 p-5">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-base font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Questions? Read the{" "}
            <Link to="/about" className="text-primary underline underline-offset-4">
              About page
            </Link>{" "}
            or{" "}
            <Link to="/contact" className="text-primary underline underline-offset-4">
              contact us
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
