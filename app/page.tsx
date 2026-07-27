import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackableLink from "@/components/TrackableLink";
import { categories, replies } from "@/data/replies";
import PopularWorkplaceSituations from "@/components/PopularWorkplaceSituations";
import { Heart, ArrowRight, MessageSquare, Clock, Quote, Feather, CreditCard, FileText } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://kindreply.co/",
  },
};

const mostShared = [
  "how-to-resign-gracefully",
  "email-template-for-burnout-leave",
  "manager-layoff-announcement-email",
  "how-to-address-performance-issues-with-empathy",
  "giving-negative-feedback-that-lands-well",
];

const highStakesReplyScenarios = [
  [
    "/salary-negotiation-reply/",
    "Salary negotiation",
    "Ask for better compensation with confidence and goodwill.",
  ],
  [
    "/resignation-reply/",
    "Resignation",
    "Leave, respond, or decline a counteroffer without burning trust.",
  ],
  [
    "/customer-complaint-reply/",
    "Customer complaint",
    "De-escalate angry messages while protecting policy and revenue.",
  ],
  [
    "/manager-feedback-reply/",
    "Manager feedback",
    "Reply to criticism or unclear expectations without sounding defensive.",
  ],
  [
    "/difficult-coworker-reply/",
    "Difficult coworker",
    "Set a boundary and keep the work moving when a thread gets tense.",
  ],
];

const featuredReplyTools = [
  [
    "/ai-email-writer/",
    "AI Email Writer",
    "Write workplace emails, replies, and follow-ups that sound professional and human.",
  ],
  [
    "/resignation-email-writer/",
    "Resignation Email Writer",
    "Leave gracefully with a clear, respectful resignation email.",
  ],
  [
    "/burnout-email-reply/",
    "Burnout Email Reply",
    "Set capacity limits or ask for support without oversharing.",
  ],
  [
    "/difficult-conversation-email/",
    "Difficult Conversation Email",
    "Write sensitive workplace messages with less friction.",
  ],
  [
    "/polite-professional-email-replies/",
    "Professional Email Replies",
    "Reply politely to requests, reminders, declines, and hard messages.",
  ],
  [
    "/tools/email-reply-generator/",
    "Email Reply Generator",
    "Turn difficult emails into kind, professional replies.",
  ],
  [
    "/tools/customer-service-reply-generator/",
    "Customer Service Reply Generator",
    "Draft replies for complaints, refunds, and escalations.",
  ],
  [
    "/reply-to-rude-email/",
    "Reply to a Rude Email",
    "Answer sharp messages without escalating the tone.",
  ],
  [
    "/reply-to-negative-review/",
    "Negative Review Response",
    "Respond publicly with empathy and a clear next step.",
  ],
  [
    "/refund-response-generator/",
    "Refund Response Generator",
    "Approve, deny, or explain refunds professionally.",
  ],
  [
    "/for-customer-support/",
    "For Customer Support Teams",
    "Keep ticket replies calm, consistent, and brand-safe.",
  ],
  [
    "/for-hr-teams/",
    "For HR and People Teams",
    "Draft careful replies for feedback, policy reminders, and sensitive employee moments.",
  ],
  [
    "/for-founder-comms/",
    "For Founder Comms",
    "Answer difficult customer and team messages without sounding reactive.",
  ],
];

export default function HomePage() {
  const mostSharedReplies = mostShared
    .map((slug) => replies.find((r) => r.slug === slug))
    .filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="editorial-home-hero px-4 pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="editorial-home-grid mx-auto max-w-5xl">
            <div className="editorial-home-copy">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6">
              <Heart className="h-3.5 w-3.5 text-stone-400" />
              <span>AI reply generator for difficult messages</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-5">
              Write the reply you need
              <span className="text-stone-500"> before the message gets worse</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Generate calm, professional replies for customer complaints, rude
              emails, refunds, negative reviews, salary talks, and difficult
              workplace messages.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <TrackableLink
                href="/tools/email-reply-generator/"
                cta="try_email_reply_generator"
                location="home_hero"
                eventProps={{ destination: "/tools/email-reply-generator/" }}
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-foreground/90 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Try Email Reply Generator</span>
              </TrackableLink>
              <TrackableLink
                href="/pricing/"
                cta="view_reply_pack"
                location="home_hero"
                eventProps={{ destination: "/pricing/" }}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                <CreditCard className="h-4 w-4" />
                <span>View $4.99 Reply Pack</span>
              </TrackableLink>
            </div>
            </div>
            <aside className="editorial-before-after" aria-hidden="true">
              <p className="editorial-before-after-label">Before &amp; after</p>
              <p><s>I can&apos;t believe I have to deal with this again. This is completely unacceptable and I want a refund right now.</s></p>
              <p><ins>Thank you for flagging this — I understand how frustrating that is. I&apos;ve looked into it and here&apos;s what I can do today…</ins></p>
              <span>calmer, same point.</span>
            </aside>
          </div>
        </section>

        <section className="px-4 py-12 border-t border-border bg-stone-50/60">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600 mb-3">
                  High-pressure moments
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  Start with the reply you actually need to send
                </h2>
                <p className="mt-2 max-w-2xl text-sm md:text-base text-muted-foreground">
                  Open a focused page for salary negotiation, resignation, customer complaints,
                  manager feedback, or a difficult coworker. Each page includes examples,
                  before/after rewrites, and a generator for your situation.
                </p>
              </div>
              <TrackableLink
                href="/pricing/"
                cta="view_workplace_reply_pack"
                location="home_high_stakes_scenarios"
                eventProps={{ destination: "/pricing/" }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-foreground/90 transition-colors"
              >
                <span>View Workplace Reply Pack</span>
                <ArrowRight className="h-4 w-4" />
              </TrackableLink>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {highStakesReplyScenarios.map(([href, title, description]) => (
                <Link
                  key={href}
                  href={href}
                  className="group rounded-xl border border-stone-200 bg-white p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                      <MessageSquare className="h-5 w-5 text-stone-500" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-12 border-t border-border bg-stone-50/60">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600 mb-3">
                  New reply tools
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  Reply tools for difficult messages
                </h2>
                <p className="mt-2 max-w-2xl text-sm md:text-base text-muted-foreground">
                  Get quick help with rude emails, customer complaints, negative reviews,
                  refund replies, and other high-stakes messages.
                </p>
              </div>
              <TrackableLink
                href="/pricing/"
                cta="view_reply_pack"
                location="home_reply_tools"
                eventProps={{ destination: "/pricing/" }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-foreground/90 transition-colors"
              >
                <span>View Reply Pack</span>
                <ArrowRight className="h-4 w-4" />
              </TrackableLink>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredReplyTools.map(([href, title, description]) => (
                <Link
                  key={href}
                  href={href}
                  className="group rounded-xl border border-stone-200 bg-white p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                      <MessageSquare className="h-5 w-5 text-stone-500" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {description}
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Need more than templates? The Reply Pack gives credits for higher-stakes custom drafts.
              </p>
              <Link
                href="/tools/customer-service-reply-generator/"
                className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-foreground transition-colors"
              >
                <span>Start with customer support replies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Popular Workplace Situations */}
        <PopularWorkplaceSituations />

        {/* Most Shared Replies */}
        <section className="px-4 py-12 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center gap-2 mb-2">
              <Quote className="h-4 w-4 text-[#a8a29e]" />
              <h2 className="text-lg font-semibold text-foreground">
                Most Shared Replies
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              The ones people screenshot, save, and send to a friend
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mostSharedReplies.map((reply) => (
                <Link
                  key={reply!.id}
                  href={`/workplace/${reply!.slug}/`}
                  className="group rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {reply!.categoryLabel}
                    </span>
                  </div>
                  <blockquote className="text-base font-medium text-foreground leading-relaxed mb-3 group-hover:text-stone-700 transition-colors">
                    &ldquo;{reply!.shareQuote}&rdquo;
                  </blockquote>
                  <p className="text-xs text-muted-foreground">
                    — {reply!.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="px-4 py-12 border-t border-border">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Browse by situation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const count = replies.filter(
                  (r) => r.category === cat.value
                ).length;
                return (
                  <Link
                    key={cat.value}
                    href={`/workplace/#${cat.value}`}
                    className="group rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                        {cat.label}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {count}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {cat.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Replies */}
        <section className="px-4 py-12 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Featured replies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {replies.slice(0, 6).map((reply) => (
                <Link
                  key={reply.id}
                  href={`/workplace/${reply.slug}/`}
                  className="group rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {reply.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {reply.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-stone-700 transition-colors">
                    {reply.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {reply.situationShort}
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/workplace/"
                className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-foreground transition-colors"
              >
                <span>View all {replies.length} replies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Tool Cards */}
        <section className="px-4 py-10 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-5xl space-y-4">
            <Link
              href="/type-and-release/"
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                <Feather className="h-5 w-5 text-stone-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                    Type &amp; Release
                  </h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  A private space to write it down before you send it.
                </p>
              </div>
            </Link>
            <Link
              href="/cover-letter-writer/"
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                <FileText className="h-5 w-5 text-stone-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                    Cover Letter Writer
                  </h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Paste a job description, add one real detail, get a human-sounding first draft.
                </p>
              </div>
            </Link>
            <Link
              href="/salary-negotiation-generator/"
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                <FileText className="h-5 w-5 text-stone-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                    Salary Negotiation Generator
                  </h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Ask for better compensation with a professional, calm draft.
                </p>
              </div>
            </Link>
            {[
              ["/resignation-letter-generator/", "Resignation Letter Generator", "Write a graceful resignation letter with a clear final day."],
              ["/two-weeks-notice-generator/", "Two Weeks Notice Generator", "Create a simple two weeks notice message for work."],
              ["/professional-email-generator/", "Professional Email Generator", "Draft workplace emails for follow-ups, requests, and boundaries."],
              ["/workplace-email-templates/", "Workplace Email Templates", "Browse templates for difficult moments at work."],
              ["/how-to-tell-your-boss-you-are-overwhelmed/", "Tell Your Boss You Are Overwhelmed", "Use a calm script to reset priorities before workload becomes burnout."],
              ["/burnout-email-template/", "Burnout Email Template", "Ask for support or time off without oversharing."],
              ["/salary-negotiation-email-template/", "Salary Negotiation Email Template", "Ask for better compensation with evidence and a professional tone."],
              ["/follow-up-email-after-interview/", "Follow-Up Email After Interview", "Send a thank-you or status check that sounds human, not generic."],
              ["/tools/email-reply-generator/", "Email Reply Generator", "Turn difficult emails into kind, professional replies."],
              ["/tools/customer-service-reply-generator/", "Customer Service Reply Generator", "Draft support replies for complaints, refunds, and escalations."],
              ["/reply-to-rude-email/", "Reply to a Rude Email", "Answer sharp messages without escalating the tone."],
              ["/reply-to-negative-review/", "Negative Review Response", "Reply publicly with empathy and a clear next step."],
              ["/refund-response-generator/", "Refund Response Generator", "Approve, deny, or explain refunds professionally."],
              ["/for-customer-support/", "For Customer Support Teams", "Keep difficult ticket replies calm, consistent, and brand-safe."],
            ].map(([href, title, description]) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100">
                  <FileText className="h-5 w-5 text-stone-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">
                      {title}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="px-4 py-12 border-t border-border">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-lg font-semibold text-foreground mb-8 text-center">
              How it works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-sm font-semibold text-stone-600">
                  1
                </div>
                <h3 className="font-medium text-foreground mb-1">
                  Find your situation
                </h3>
                <p className="text-sm text-muted-foreground">
                  Browse by category or search for what you are facing.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-sm font-semibold text-stone-600">
                  2
                </div>
                <h3 className="font-medium text-foreground mb-1">
                  Copy the reply
                </h3>
                <p className="text-sm text-muted-foreground">
                  One-click copy. Each reply is ready to send.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-sm font-semibold text-stone-600">
                  3
                </div>
                <h3 className="font-medium text-foreground mb-1">
                  Personalize &amp; send
                </h3>
                <p className="text-sm text-muted-foreground">
                  Add your details. Send with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why real replies */}
        <section className="px-4 py-12 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Why real replies matter
            </h2>
            <p className="text-sm text-muted-foreground mb-8 max-w-lg mx-auto">
              Most template sites give you generic, robotic text. We write
              replies that sound like a real person wrote them — because they
              are.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              <div className="rounded-xl border border-border bg-card p-5">
                <MessageSquare className="h-5 w-5 text-stone-500 mb-3" />
                <h3 className="font-medium text-foreground mb-1">
                  Real scenarios
                </h3>
                <p className="text-sm text-muted-foreground">
                  Every reply is grounded in a real workplace situation.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <Heart className="h-5 w-5 text-stone-500 mb-3" />
                <h3 className="font-medium text-foreground mb-1">
                  Emotional intelligence
                </h3>
                <p className="text-sm text-muted-foreground">
                  We explain why each reply works, so you learn, not just copy.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <ArrowRight className="h-5 w-5 text-stone-500 mb-3" />
                <h3 className="font-medium text-foreground mb-1">
                  Multiple tones
                </h3>
                <p className="text-sm text-muted-foreground">
                  Formal, personal, or somewhere in between — choose what fits.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
