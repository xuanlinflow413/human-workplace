import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, FileText } from "lucide-react";
import SupportReplyTool from "@/components/SupportReplyTool";
import CaseWorkbench from "@/components/CaseWorkbench";
import EmailCapture from "@/components/EmailCapture";
import TrackableLink from "@/components/TrackableLink";

export type WorkplaceSeoPageConfig = {
  eyebrow: string;
  h1: string;
  description: string;
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  cards: Array<{ title: string; text: string }>;
  templates: Array<{ title: string; body: string }>;
  beforeAfter?: Array<{ before: string; after: string; note: string }>;
  leadMagnet?: {
    title: string;
    description: string;
    buttonLabel?: string;
  };
  tips: string[];
  related: Array<{ href: string; label: string; text: string }>;
  tool?: {
    eyebrow: string;
    title: string;
    description: string;
    workbenchScenario?: "complaint" | "refund" | "negative_review";
  };
};

export default function WorkplaceSeoPage({ config }: { config: WorkplaceSeoPageConfig }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section data-testid="workplace-seo-hero" className="px-4 pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-center text-xs font-medium text-muted-foreground mb-6">
              <FileText className="h-3.5 w-3.5 shrink-0 text-stone-400" />
              <span className="min-w-0 break-words">{config.eyebrow}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-5">{config.h1}</h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{config.description}</p>
            <div className="mt-8 flex w-full min-w-0 flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackableLink
                href={config.primaryCta.href}
                cta="seo_primary_cta"
                location="workplace_seo_hero"
                eventProps={{
                  page: config.h1,
                  destination: config.primaryCta.href,
                }}
                className="inline-flex w-full max-w-full items-center justify-center gap-2 whitespace-normal rounded-lg bg-foreground px-5 py-2.5 text-center text-sm font-medium leading-5 text-primary-foreground transition-colors hover:bg-foreground/90 sm:w-auto"
              >
                <span className="min-w-0 break-words">{config.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </TrackableLink>
              <TrackableLink
                href={config.secondaryCta.href}
                cta="seo_secondary_cta"
                location="workplace_seo_hero"
                eventProps={{
                  page: config.h1,
                  destination: config.secondaryCta.href,
                }}
                className="inline-flex w-full max-w-full items-center justify-center whitespace-normal rounded-lg border border-border px-5 py-2.5 text-center text-sm font-medium leading-5 text-foreground transition-colors hover:bg-muted sm:w-auto"
              >
                <span className="min-w-0 break-words">{config.secondaryCta.label}</span>
              </TrackableLink>
            </div>
          </div>
        </section>

        {config.tool && (
          <section id="support-reply-tool" className="px-4 pb-12">
            <div className={`mx-auto rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm ${config.tool.workbenchScenario ? "max-w-5xl" : "max-w-3xl"}`}>
              <div className="mb-4 text-center">
                <div className="inline-flex items-center rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {config.tool.eyebrow}
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{config.tool.title}</h2>
                <p className="mt-2 text-sm md:text-base leading-6 text-muted-foreground">{config.tool.description}</p>
              </div>
              {config.tool.workbenchScenario ? (
                <CaseWorkbench defaultScenario={config.tool.workbenchScenario} />
              ) : (
                <SupportReplyTool
                  context={{
                    pageTitle: config.h1,
                    pageDescription: config.description,
                    pageEyebrow: config.eyebrow,
                  }}
                />
              )}
            </div>
          </section>
        )}

        <section className="px-4 py-12 border-t border-border">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            {config.cards.map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-5">
                <h2 className="text-lg font-semibold text-foreground">{card.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        {config.beforeAfter && config.beforeAfter.length > 0 && (
          <section className="px-4 py-12 border-t border-border bg-muted/20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-6 max-w-2xl">
                <h2 className="text-lg font-semibold text-foreground">Before / after replies</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  See how KindReply turns anxious, blunt, or risky drafts into replies you can actually send.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {config.beforeAfter.map((example) => (
                  <div key={example.note} className="rounded-xl border border-border bg-card p-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Before</p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{example.before}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">After</p>
                        <p className="mt-2 text-sm leading-6 text-foreground">{example.after}</p>
                      </div>
                    </div>
                    <p className="mt-4 rounded-lg bg-muted/50 px-3 py-2 text-xs leading-5 text-muted-foreground">{example.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {config.leadMagnet && (
          <section className="px-4 py-12 border-t border-border">
            <div className="mx-auto max-w-3xl">
              <EmailCapture
                context="inline"
                title={config.leadMagnet.title}
                description={config.leadMagnet.description}
                buttonLabel={config.leadMagnet.buttonLabel}
              />
            </div>
          </section>
        )}

        <section className="px-4 py-12 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-lg font-semibold text-foreground mb-6">Copy-ready starting points</h2>
            <div className="space-y-4">
              {config.templates.map((template) => (
                <div key={template.title} className="rounded-xl border border-border bg-muted/20 p-5">
                  <h3 className="font-medium text-foreground">{template.title}</h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">{template.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-12 border-t border-border">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-lg font-semibold text-foreground mb-4">Before you send it</h2>
            <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
              {config.tips.map((tip) => (
                <li key={tip} className="rounded-lg border border-border bg-card p-4">{tip}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 py-12 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-lg font-semibold text-foreground mb-6">Related workplace templates</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {config.related.map((item) => (
                <TrackableLink
                  key={item.href}
                  href={item.href}
                  cta="seo_related_template"
                  location="workplace_seo_related"
                  eventProps={{
                    page: config.h1,
                    destination: item.href,
                    label: item.label,
                  }}
                  className="group rounded-xl border border-border bg-card p-5 hover:border-stone-300 hover:shadow-sm transition-all"
                >
                  <h3 className="font-semibold text-foreground group-hover:text-stone-700 transition-colors">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </TrackableLink>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
